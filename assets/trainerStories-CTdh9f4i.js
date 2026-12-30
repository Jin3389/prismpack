var Ot=Object.defineProperty;var Bt=(a,t,e)=>t in a?Ot(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var h=(a,t,e)=>Bt(a,typeof t!="symbol"?t+"":t,e);import{A as R,C as G,e as $t,c as x,B as Ht,m as V,b as Y,a as U,d as X,f as K,g as lt,P as jt,D as _t,S as o,h as Nt,i as Gt,s as O,k as Vt,j as Yt,l as Ut,w as Xt,n as Kt,o as Jt,p as Qt,q as Zt,r as te,t as ee,u as oe,v as ae,x as le,y as se,z as y,E as ht,F as ie,G as vt,H as re,I as ce,J as ne,K as fe,T as pe}from"./PokemonTrainerVfx-DMrzDqO1.js";import{f as S}from"./flightBatch-B9tus_eM.js";import{B as J,J as ut,M as C,d as P,D as dt,F as st,e as he,L as ve,aM as W,j as ue,P as de,c as D}from"./three-BEmFrNu2.js";import{G as Q,U as it}from"./vfxGlslShared-DFV3pA1X.js";import{S as mt,F as me,E as ge,c as ye,D as xe,d as be}from"./fields-CgeMxL5l.js";import"./index-Dq9WAB2F.js";import"./BgmPlayer-B3KQUpjw.js";import"./Museum-EiZS-PGu.js";import"./cardFrame-D2nArY6t.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-6jZPzdno.js";import"./ProofRedraw-DtKgzPQi.js";import"./wind-DejFf-jx.js";import"./echoTrack-B15I3xtS.js";const gt=`
 float returnCurrent(float age){
   float fall=min(age-.58,0.);
   float lift=clamp((age-.671)/1.286,0.,1.);
   return 1.42*fall*fall+3.56*lift*lift*(3.-2.*lift)+.215*max(0.,age-1.957);
 }
 float well(float age){
   return exp(-sq((age-.864)/.169))+.317*exp(-sq((age-1.114)/.254));
 }
`,we=gt+`
 vec3 eventAt(vec2 p){
   float sky=p.y;
   vec2 q=vec2(asp*p.x,sky);
   float pull=returnCurrent(t);
   float contact=well(t);
   float settle=smoothstep(1.78,2.84,t);
   float drift=.086*t;
   float air=fbm3(q*vec2(3.157,2.341)+vec2(drift,-.416*drift));
   // The far sun and dust stay under ordinary gravity. Break the cone
   // with several slow-moving shadows, giving the gold a cooler surround.
   vec2 focus=vec2(-.412*asp+.014*sin(.588*t),.858+.017*sin(.371*t));
   vec2 light=q-focus;
   float head=pool(length(light),.135);
   float bright=royal*pulse(1.786,.247);
   float shaft=light.x+.385*light.y;
   float shear=shaft/(.647-light.y);
   float rays=fbm3(vec2(13.41*shear+t*.127,1.41*sky+air*.431+drift));
   float slats=noise(vec2(42.187*shear+drift,sky-.2*t));
   float cloud=pow(max(.002,rays+.271),3.)*(.215+.785*slats);
   float fan=pool(shaft-.122*(air-.44),.331)*(.164+.76*cloud+.136*rays);
   fan*=smoothstep(-.64,.761,sky)*(1.-smoothstep(.881,1.052,sky));
   float morning=pulse(.424,.359);
   vec3 steel=vec3(.043,.114,.269),ice=vec3(.419,.697,.982);
   vec3 ochre=vec3(.956,.391,.07),honey=vec3(1.,.713,.245),ivory=vec3(1.,.951,.694);
   vec3 c=vec3(.004,.011,.039)+steel*sq(air+.05)*(.773+full*.87);
   c+=fan*(ice*(.35+.424*full+.432*morning)+honey*(.719*morning+bright));
   c+=mix(ice,ivory,.677)*head*(.463+.62*cloud+.746*morning+bright*1.766);
   // Constrict the current at palm height. Open its far end into a
   // wide fan rather than tracing a fixed luminous halo around the card.
   float y=(sky+.034)/.758;
   float x=(p.x+.048)/(.927*(1.+.54*sq(y)));
   float radius=length(vec2(x,y));
   float mass=smoothstep(.08,1.,abs(y));
   float angle=y*(1.383-.532*x);
   float shift=angle-.801*pull-.117*t;
   float width=.114+.093*mass;
   float eddy=.047*sin(4.327*angle-drift*4.011)+.057*sin(shift*2.019+1.347);
   float offset=radius-1.+eddy*(.249+mass);
   float distance=offset/width;
   float thinning=smoothstep(-1.06,-.016,p.x+.101*y);
   float capture=pool(length(vec2((p.x-.889)*asp,sky+.032)),.078);
   float top=pool(sky-.756,.202);
   float bottom=pool(sky+.731,.173);
   float braid=fbm3(vec2(shift*1.49+air*.51,distance*1.151+drift));
   float swirl=fbm3(vec2(2.783*shift+1.217*braid,2.11*distance+.89*braid-drift));
   float silk=noise(vec2(2.611*shift+.651*air,13.673*offset+swirl*.847));
   float broken=pool(distance+.67*(braid-.493),.827);
   float outer=pool(distance-.403+.477*swirl,1.56);
   float lace=pool(distance+1.46*(swirl-.443)+.21,.15)*sq(.67*braid+.856*silk);
   float fine=noise(vec2(27.63*shift+4.2*braid,11.396*distance+2.48*swirl));
   float seeds=noise(vec2(81.17*shift+2.04*air,25.6*distance+1.42*swirl));
   float rock=pow(max(.01,fine),6.)*(.197+2.4*swirl)+1.967*smoothstep(.793,.998,seeds)*sq(swirl);
   // The initial impact propagates up the curve. Only T4 has a second,
   // displaced crest crossing the crown and the return in the lower air.
   float grip=pulse(.61,.302);
   float front=-1.438+.953*pull;
   float wave=pool(angle-front,.754)*(1.-settle);
   float echo=pool(angle-front+.746,.45)*pulse(1.68,.587)*royal;
   float phase=angle*2.25-1.113*t+air*1.4;
   float knots=.267+.733*sq(.5+.5*cos(phase));
   float breath=full*(.276+.195*royal)*knots;
   float flare=(.596+.664*full)*wave+echo+grip*.289;
   float halo=(.094+breath+.346*flare)*outer;
   float fog=broken*(.262+.965*sq(braid+.14)+.882*sq(swirl));
   float river=thinning*(.064+.993*breath+.917*flare)*(.617+.48*mass);
   c+=ochre*thinning*halo;
   c+=river*(honey*(fog*.692+lace*.754)+ivory*(.883*rock*broken+.394*lace));
   c+=capture*(honey*.376+ivory*1.628*contact+ochre*(.257+.215*sin(phase)));
   c+=ivory*(.287+.754*swirl)*top*head*bright;
   float caustic=pool(sky+.746+.057*p.x+.121*(air-.56),.082);
   c+=bottom*(.396+.721*air)*steel+caustic*ice*(.236+.441*royal)*sq(rays+.052);
   return c*(1.-.942*smoothstep(.804,1.027,abs(sky)));
 }
`,ke=gt+`
  vec2 orbit(float s,float lateral){
    float y=sin(s);
    vec2 track=vec2(.927*cos(s)*(1.+.54*y*y),.758*y);
    return vec2(-.048,-.034)+track*(1.+lateral);
  }
  void main(){
    float a=scatter.x,b=scatter.y,c=scatter.z;
    float i=floor(scatter.w*94.);
    float extent=.006+.013*c*c;
    float opacity=.72;
    float orient=1.71*t+19.81*a;
    vec2 pos;
    vec3 hue=vec3(1.,.717,.21);
    if(mod(i,4.)<.5){
      float v=fract(a+(.063+.023*b)*t);
      pos=vec2(2.287*b-1.486+.991*v,1.103-2.223*v);
      opacity=(.311+.507*b)*smoothstep(.013,.106,v)*(1.-smoothstep(.841,.969,v));
      hue=mix(vec3(.364,.635,1.),vec3(.986,.937,.811),a);
      if(a>.803){extent*=3.875;opacity*=.47;}
    }else{
      float first=t-.24*(c-.51);
      float age=first-.164*b;
      float s=-2.26+2.568*a+returnCurrent(age)*(.84+.32*b);
      float dissolve=smoothstep(1.76,2.217,s);
      float drift=smoothstep(1.714,2.332,t);
      float size=.123+.179*sq(sin(s));
      float radial=(b-.48)*size+.038*sin(3.71*s+6.28*c-t*.51);
      float nearPalm=exp(-8.*s*s);
      float glow=.395+.594*sq(sin(3.18*age+8.647*b));
      opacity=(.72+.32*glow)*(1.-dissolve)*(1.-drift);
      pos=orbit(s,radial);
      float travel=abs(returnCurrent(age+.014)-returnCurrent(age))/.014;
      orient=-s+.047*sin(6.18*c+t);
      extent*=1.024+.131*travel+.54*nearPalm;
      if(first>2.49){
        float v=fract(.073*(first-2.49)*(.838+.626*c)+a);
        float up=(v-.296)*4.3;
        float caught=step(.647,b);
        float arc=mix(-1.984+3.972*v,-.237+1.245*sq(up),caught);
        pos=orbit(arc,(b-.482)*.254+.062*sin(6.28*v+11.13*a));
        float room=1.-smoothstep(1.672,2.069,abs(arc));
        opacity=full*room*glow*smoothstep(2.49,3.183,first)*smoothstep(0.,.09,v)*(1.-smoothstep(.857,1.,v));
        orient=-arc+.48*sin(2.1*t+15.*a);
        extent=.007+.017*sq(c);
      }
      if(c>.914){extent*=2.455;opacity*=.51;}
      hue+=vec3(0.,.193,.492)*glow;
    }
    place(pos,extent*vec2(.664+.216*b,1.164),orient,vec4(hue,opacity));
  }
`;function qe(a){return[S(94,a,ke,R)]}const yt=`
 float intake(){return asp<.56?.454:.592;}
 float exitHeight(){return asp<.56?.561:.717;}
 float cue(){return .773+.221*full;}
 float pinch(float age){return smoothstep(.06,.842,age);}
 float centre(float h,float age){
   return -.51*h-1.74*h*h+.082*sin(7.82*h+.834*age)*smoothstep(.0,.315,h);
 }
`,ze=yt+G+`
 const vec3 rose=vec3(1.,.061,.031);
 const vec3 honey=vec3(1.,.479,.117);
 const vec3 pearl=vec3(1.,.906,.734);
 const vec3 azure=vec3(.049,.284,1.);
 const vec3 surf=vec3(.079,.714,1.);
 const vec3 frost=vec3(.81,.941,1.);

 // A warm charge is drawn up from a broad, curved sheet of light.
 // The nearest wrinkles reach the lip first. The last one pinches out.
 vec3 recallLight(vec2 p,float haze){
   float time=t+.14*(1.-full);
   float pulled=pinch(time);
   float finish=pool(time-.773,.125);
   float gather=smoothstep(.0,.196,time)*(1.-smoothstep(.612,.918,time));
   float idle=full*smoothstep(1.96,3.21,t);
   float h=-p.y-intake();
   float offset=p.x-.316*asp;
   float d=max(0.,h);
   float across=offset-centre(d,t);
   float turn=.3*sin(.827*t+5.*d)+.18*sin(1.41*t-7.7*d);
   float swell=.54+.46*sin(.943*t+6.87*d+.721*haze);
   float drift=.087*t+.713*pulled;
   float width=.057+(.886+.079*turn)*d;
   float x=across/width;
   float y=d+drift;
   float n=fbm3(vec2(x*1.86-.167*t,y*3.614+.354*haze));
   float ribbon=x+.31*(n-.453)+.171*sin(5.14*y-.711*x)+turn*.36;
   float trail=noise(vec2(14.61*ribbon+2.67*n,6.61*y));
   float contact=pool(h-.018,.139)*pool(offset,.154);
   float seam=h+.071*offset+.21*offset*offset-.011;
   float band=pool(seam,.047)*pool(offset,.193);
   float lid=edgeLight(abs(seam))*pool(offset,.104);
   float draw=pool(d-(.408-.423*pulled),.122);
   float sheet=pool(ribbon,.871)*(.313+1.693*n*n);
   float ridge=pool(ribbon+.037,.102+.118*n)*(.198+.993*trail);
   float twine=pool(ribbon-.493-.074*sin(y*5.),.044)*(.127+.753*trail);
   float sheen=pool(ribbon+.64-.11*n,.083)*(.229+.862*trail);
   float alive=gather*(.441+.947*draw)+idle*(.073+.23*sq(swell));
   float fade=smoothstep(-.079,.031,h)*(1.-smoothstep(.31,.594,d));
   float wind=alive*fade;
   vec3 body=rose*sheet*1.86+honey*ridge*(.816+.68*draw);
   body+=pearl*(twine*full+.714*sheen*royal);
   body+=honey*pool(ribbon,.49)*sq(trail)*.633;
   vec3 c=body*wind;
   c+=rose*(.558*sheet+.414*pool(across,.216))*wind;
   float ember=idle*(.128+.327*sq(swell));
   c+=(honey*contact+rose*.752*band)*(.602*gather+1.783*finish+ember);
   c+=pearl*lid*(.105*gather+.996*finish+.162*ember);
   // The base briefly takes on the light of the release above it.
   float reply=royal*pulse(cue()+.522,.29);
   c+=surf*reply*pool(h-.168+.168*p.x,.143)*(.157+.669*sq(haze));
   return c;
 }

 // A sheet of blue-white light opens from the opposite side. The
 // irregular edge moves away from a single point on the lip, breaking
 // into a thinner delayed wave on T4. The emission direction is fixed.
 vec3 breakFront(vec2 p,float haze){
   float dt=t-cue();
   float h=p.y-exitHeight();
   float x=p.x+.342*asp;
   float height=max(0.,h);
   float r=length(vec2(x*.709,height));
   float travel=dt-.973*r;
   float launch=pool(travel-.184,.231)*smoothstep(-.16,.106,dt);
   float wake=pool(travel-.592,.446)*smoothstep(-.09,.461,dt);
   float spark=pool(dt-.17,.118);
   float settle=smoothstep(.731,1.584,dt);
   float outflow=.068*t+.59*smoothstep(-.038,1.162,dt);
   float seed=(x-.137*height)/(height+.211);
   float curl=fbm3(vec2(3.97*seed+.37*haze-.071*t,3.61*r-3.817*outflow));
   float air=fbm3(vec2(seed*9.761+curl*.784+.061*t,1.813*height-.611*outflow));
   float silk=noise(vec2(26.351*seed+.873*air,4.681*r-1.07*outflow));
   float spoke=air*air*(.481+.902*silk);
   float lobe=pool(seed-.446-.174*curl,.627);
   float spread=pool(seed+.613,.423);
   float lobes=lobe+(.211+.632*full)*spread;
   float swell=pool(dt-.31-.769*r,.376);
   float drip=.49+.51*cos(1.178*t-1.863*seed+2.652*haze);
   float pale=.49+.51*sin(5.812*r-.758*t+1.76*air);
   float alive=settle*full*(.184+.23*royal)*(.21+.377*drip+.594*sq(pale));
   float wing=lobes*(.271+.897*curl+1.691*spoke);
   float plume=(.232*launch+.914*swell+.411*wake+alive)*wing;
   float grain=pool(air-.613,.149)*silk;
   vec3 c=azure*plume*(1.08+sq(haze));
   c+=surf*plume*(.592*air+.81*spoke+.45*grain);
   c+=frost*plume*(.046+.69*spoke+.359*grain);
   float fold=r+.061*x+.073*(curl-.447)+.029*(air-.439);
   float front=fold-.574*(dt+.044);
   float second=fold-.437*(dt-.286);
   float broken=pool(front,.033)+.314*pool(front+.012,.009);
   float split=pool(second,.019)*.754+.229*pool(second-.025,.038);
   float edge=broken*smoothstep(-.026,.196,dt)*(1.-smoothstep(.55,1.117,dt));
   float back=royal*split*smoothstep(.33,.586,dt)*(1.-smoothstep(.93,1.614,dt));
   float corona=(edge+back)*(.238+1.281*air)*(.172+.844*lobes)*(.189+.97*silk);
   c+=mix(surf,frost,.68)*corona;
   float socket=pool(x,.162)*pool(h-.038,.126);
   float kick=spark+.27*wake;
   c+=frost*socket*(kick*2.31+.19*alive);
   c+=surf*pool(r,.225)*(.927*launch+.563*alive);
   float streak=edgeLight(abs(h-.061*x-.039))*pool(x,.368);
   c+=pearl*streak*(1.95*spark+.132*alive);
   return c*smoothstep(-.048,.026,h);
 }

 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float h=fbm3(q*vec2(3.722,4.342)+vec2(.051*t,-.089*t));
   float top=smoothstep(-.279,.296,p.y);
   float age=t-cue();
   float open=smoothstep(-.169,.32,age);
   float live=.169+.732*pulse(.523,.359)+.499*open;
   vec3 velvet=mix(vec3(.028,.004,.014),vec3(.002,.011,.038),top);
   vec3 c=velvet*(.514+h*live)+vec3(.002,.002,.006);
   if(p.y<-.292)c+=recallLight(q,h)*smoothstep(.292,.431,-p.y);
   if(p.y>.282)c+=breakFront(q,h)*smoothstep(.282,.421,p.y);
   // A short reflection caught in the thickness of the print.
   // No line follows the perimeter, and nothing crosses the artwork.
   float flank=pool(abs(p.x)-.811,.162)*pool(p.y,.547);
   float latch=pulse(cue()-.107,.091);
   float glint=pulse(cue()+.243,.264);
   c+=flank*sq(h+.117)*(honey*latch*.753+surf*glint*.898);
   c+=azure*full*pool(p.x+.94,.186)*pool(p.y-.383,.576)*sq(h)*(.147+.673*glint);
   return c*(1.-.955*smoothstep(.844,1.051,abs(p.y)));
 }
`,Ae=yt+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float i=floor(scatter.w*38.);
   bool outwards=mod(i,2.)>.5;
   float y=outwards?exitHeight():intake();
   float t0=t+.14*(1.-full);
   float pc=clamp((t0-.209*b)/(.648+.15*a),0.,1.);
   float pf=clamp((t-cue()-.064-.354*c)/(.983+.527*b),0.,1.);
   float alpha=0.;
   float size=.005+.012*sq(b);
   float stretch=1.;
   float angle=0.;
   vec2 path;
   vec3 hue;
   if(outwards){
     float stepOut=1.-sq(1.-pf);
     float heading=2.461*(a-.434);
     vec2 dir=vec2(sin(heading),cos(heading));
     float reach=(.198+.437*b)*stepOut;
     path=vec2(-.342*asp,y)+dir*reach;
     path+=vec2(.054*c,-.177*b)*pf*pf;
     alpha=sin(3.141593*pf)*(.451+1.027*royal);
     angle=-heading;
     stretch=1.+3.71*(1.-pf)*royal;
     hue=mix(vec3(.286,.731,1.),vec3(.944,.971,1.),c);
   }else{
     float h=(.143+.33*a)*(1.-pc*pc);
     path=vec2(.316*asp+centre(h,t)+(b-.499)*h*1.613,-y-h);
     alpha=sin(3.14159*pc)*.989;
     angle=-.33-1.588*h+.732*(b-.489);
     stretch=1.+2.75*pc*pc;
     hue=mix(vec3(1.,.277,.092),vec3(1.,.898,.69),c);
   }
   // Last release grain expires before 2.923s. Reuse only unlit vertices.
   if(t>2.943&&i<10.){
     float v=fract(a+.128*t*(.816+.634*b));
     float h=.383*(outwards?v:1.-v);
     vec2 fog=outwards?vec2(-.342*asp+(a-.317)*h*1.762,y+h):
       vec2(.316*asp+centre(h,t)+(b-.45)*h*1.381,-y-h);
     path=fog;
     alpha=.562*full*sq(sin(3.14159*v))*smoothstep(2.943,3.627,t);
     stretch=1.194;
     size=.006+.012*sq(c);
   }
   place(path/vec2(asp,1.),size*vec2(.91,stretch),angle,vec4(hue,alpha));
 }
`,Se=`
 void main(){
   vec2 p=corner;
   float r=dot(p,p);
   float pin=exp(-13.41*r);
   float shine=exp(-3.661*r);
   float beam=exp(-157.*sq(p.x)-4.17*sq(p.y));
   float fleck=exp(-6.42*sq(p.x)-162.*sq(p.y));
   vec3 c=tint.rgb*(.471+.743*pin)+.637*pin;
   gl_FragColor=vec4(min(c,vec3(1.)),clamp(tint.a*(.296*shine+.867*pin+.489*beam+.371*fleck),0.,.968));
 }
`;function Te(a){return[S(38,a,Ae,Se)]}const Le={shader:x(Ht),particles:$t},Me={shader:x(we),particles:qe},Re={shader:x(ze),particles:Te},Ee=`
 vec2 cubic(vec2 a,vec2 b,vec2 c,vec2 d,float u){
   float v=1.-u;
   return v*v*(v*a+3.*u*b)+u*u*(3.*v*c+u*d);
 }
 vec2 recallArc(float u){
   vec2 start=vec2(-.336,.696),dive=vec2(-.785,.067);
   if(u<.5)return cubic(start,vec2(-.946,.806),vec2(-1.017,.369),dive,2.*u);
   return cubic(dive,vec2(-.553,-.235),vec2(-.474,-.866),-start,2.*u-1.);
 }
 vec2 riseArc(float u){
   vec2 start=vec2(.336,-.696),lift=vec2(.88,-.193);
   if(u<.5)return cubic(start,vec2(.661,-.717),vec2(.77,-.546),lift,2.*u);
   return cubic(lift,vec2(.99,.16),vec2(.783,.878),-start,2.*u-1.);
 }
 float onset(float cool){return .18+full*(.472-.434*cool);}
 float dock(float cool){return 1.403+full*(.66-.604*cool);}
 float handoff(float age,float cool){
   float a=onset(cool);
   float x=clamp((age-a)/(dock(cool)-a),0.,1.);
   float rise=.194-.066*cool,fall=.298+.04*cool;
   float area=(x*x-sq(max(x-rise,0.)))/(2.*rise)-sq(max(0.,x+fall-1.))/(2.*fall);
   float v=clamp(area/(1.-.5*(rise+fall)),0.,1.);
   // The vertical leg covers more screen pixels per parameter step.
   // Give it time by taking up slack on the short entry curve.
   return v+(.671-.252*cool)*v*sq(1.-v);
 }
 vec2 course(float u,float cool){
   return cool>.5?recallArc(u):riseArc(u);
 }
`,Ce=`
 float handoff(float age,float cool){
   float u=clamp((age-.376+.092*cool)/(1.113-.101*cool),0.,1.);
   return u*u*(3.-2.*u);
 }
 vec2 course(float u,float cool){
   float k=2.*u-1.;
   float bend=smoothstep(.482,1.,abs(k));
   float y=.696*sin(k*1.5707963)+.142*k*abs(sin(3.141593*k));
   float x=mix(.915-.037*sq(k),-.336*k,bend);
   return vec2(x,y)*(1.-2.*cool);
 }
`,Z=a=>G+(a?Ce:Ee)+`
 vec3 keyLight(float cool){
   return mix(vec3(1.,.456,.069),vec3(.064,.648,1.),cool);
 }
`,xt=a=>Z(a)+`
 // A small dense optical core with a rotating caustic and two unequal
 // grazing reflections. Its apparent radius, falloff and focus change
 // together, including the soft out-of-focus reflection at the far end.
 vec3 carrier(vec2 p,float cool,float fog){
   float u=handoff(t,cool);
   vec2 anchor=course(u,cool);
   ${a?`
   float rest=smoothstep(1.671,2.344,t);`:`
   float arrival=dock(cool);
   float rest=smoothstep(arrival+.23,arrival+1.046,t);`}

   ${a?"float clock=1.443*t+.243*sin(.813*t)+3.141593*cool;":`
   float tide=1.061*t+.419*sin(.79*t)-.346*cos(.519*t);
   float clock=tide+cool*(2.563+.524*sin(.581*t+.68));`}
   float drift=sin(clock);
   float passing=sq(sq(.5+.5*cos(clock)));
   // Reflection travels first, then a much shorter caustic crosses the lens.
   anchor+=rest*vec2(.052*drift,.017*sin(.873*t+cool*2.591));
   vec2 q=(p-anchor)*vec2(asp,1.);
   ${a?"float arrival=1.504-.193*cool;":""}
   float seat=pulse(arrival,.173);
   float focus=1.-cool;
   float caught=smoothstep(arrival-.361,arrival+.05,t);
   ${a?"float nearEnd=mix(.573,.215,cool)*closeAt(t-.012)+(.227+.773*focus)*caught;":`
   float gather=closeAt(t-onset(cool)+.172);
   float nearEnd=mix(.573,.215,cool)*gather+(.227+.672*focus)*caught;`}
   float racing=sin(3.141593*u);
   float scale=(.031+.092*nearEnd+.014*racing)*(1.+.217*seat);
   ${a?"":"scale*=1.-.213*smoothstep(.753,.915,abs(anchor.x));"}
   float d=length(q);
   float r=d/scale;
   vec3 tint=keyLight(cool);
   float twist=.476*t+2.652*u+cool*1.296;
   float wobble=sin(.925*t+.672*cool);
   float a=-.283-.49*cool-.323*u+.123*wobble;
   vec2 v=mat2(cos(a),sin(a),-sin(a),cos(a))*q/scale;
   vec3 pearl=mix(vec3(1.,.88,.582),vec3(.715,.914,1.),cool);
   vec3 body=mix(vec3(.274,.066,.009),vec3(.006,.124,.365),cool);
   float glint=sin(twist)*.715;
   float cover=1.-smoothstep(.841,1.028,r);
   float z=sqrt(max(.0002,1.-r*r));
   float optical=dot(vec3(v,z),vec3(.534,.663,.424));
   float lobe=pool(optical-.565,.114)*smoothstep(.1,.634,v.y+.339);
   float fresnel=pool(r-.904,.093)*(.329+.678*sq(sin(optical*3.+twist)));
   float sliver=pool(v.y+.415*z-.166*v.x-glint,.121);
   float nucleus=pool(length(v-vec2(glint*.327,.081*wobble)),.316);
   float glow=pool(r,1.53);
   float floorLight=.593+.321*wobble;
   ${a?`
   float rev=royal*focus*pulse(1.691,.19);
   float amp=(.491+.359*full+.279*royal+1.054*racing+1.16*seat+.58*rev)*(1.-.419*rest);
   `:`
   float rev=royal*focus*pulse(arrival+.193,.206);
   float amp=(.491+.359*full+.217*royal+.786*racing+.814*seat+.37*rev)*(1.-.387*rest);
   `}
   vec3 c=body*(1.34*glow+.557*pool(r,3.231))*(.339+1.043*fog);
   c+=tint*(.421*glow+.375*cover+.81*fresnel);
   c+=pearl*(nucleus*(.631+1.767*racing)+(.886*lobe+.521*sliver)*cover);
   // Refract the far wall through the moving centre. The opposite
   // reflection is broken into crescents to leave an open silhouette.
   float cusp=length(vec2(v.x+.15*sin(twist),v.y+.147));
   float caustic=pool(cusp-.741,.064)*smoothstep(.078,.688,-v.y);
   c+=pearl*caustic*(.584+.632*nearEnd);
   float reach=1.074+.46*nearEnd+.433*seat;
   float distance=length(vec2(v.x,(v.y-.364*v.x)*3.161));
   float lip=distance-reach;
   float arc=smoothstep(.05,1.355,abs(v.x))*(.43+.57*sq(cos(v.x-twist*1.32)));
   float nearSide=smoothstep(-.129,.252,.364*v.x-v.y);
   float behind=mix(1.-cover,1.,nearSide);
   float broken=.074+.926*smoothstep(.285,.941,abs(sin(2.21*v.x+twist+v.y)));
   float edge=broken*arc*behind*(.171+.738*full+.287*royal);
   c+=edge*(tint*pool(lip,.288)+pearl*(.847*pool(lip,.049)+.246*pool(lip-.346,.081)));
   float kick=${a?"pulse(.483-.071*cool,.118)+seat+.812*rev":"pulse(onset(cool)+.06,.183)*.656+seat*.813+.546*rev"};
   float slit=edgeLight(abs(q.y-.092*q.x))*pool(q.x,.14+.095*kick);
   c+=pearl*(.043+.853*kick)*slit;
   c+=tint*(.187+kick*.719)*pool(d,.183)*(.321+fog);
   float hit=pool(d,.056);
   c+=pearl*hit*(.617+1.83*kick);
   // The captured highlight migrates around a stationary metal collar.
   // The two carriers never change ends again during inspection.
   float returnGlare=pool(v.x-.62*sin(1.27*t),.227)*pool(v.y+.715,.096)*cover;
   c+=pearl*returnGlare*floorLight*full;
   if(rest>0.){
     float scatterLight=pool(q.y-.114*q.x-.019,.028)*pool(q.x-.32*drift,.136);
     float diagonal=v.x+.293*v.y-1.451*drift;
     float lens=pool(diagonal,.23)*pool(v.y-.316,.617)*cover;
     float travel=pool(d,.136)*(.28+fresnel);
     c+=rest*passing*(tint*(travel+.58*scatterLight)+pearl*(.88*lens+.66*scatterLight))*(.734+1.097*royal);
   }
   return amp*c;
 }
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float f=fbm3(vec2(3.1*q.x+q.y*.254,5.78*q.y)+vec2(t*.074,-t*.038));
   float side=smoothstep(-.309,.341,p.y);
   vec3 c=vec3(.004,.007,.019);
   // A sweep of reflected light across the support follows the landing
   // with a short delay. No return stroke across the face of the card.
   float angle=.101+.066*sin(.686*t);
   float ground=abs(p.y)+q.x*angle-.693+.114*(f-.472);
   float anchor=q.x+.154*(2.*side-1.);
   ${a?`
   float incoming=pulse(1.564+.205*abs(anchor),.174);
   float pull=pulse(.31,.254);
   float echo=royal*pulse(1.841+.344*abs(anchor),.218);
   `:`
   float landed=dock(1.-side);
   float incoming=pulse(landed+.071+.266*abs(anchor),.191);
   float pull=pulse(onset(side),.263);
   float echo=royal*pulse(landed+.351+.433*abs(anchor),.257);
   `}
   float reveal=smoothstep(.45,.64,max(abs(p.x),abs(p.y)*3.));
   float reflectLight=.054+.21*full+.094*royal+.89*incoming+.281*pull;
   vec3 shade=keyLight(mix(side,1.-side,${a?"smoothstep(.674,1.26,t)":"smoothstep(landed-.913,landed-.082,t)"}));
   float shift=.324*sin(.844*t+.611*side)+.133*cos(t*.457);
   float cut=ground-.048*abs(anchor)-.05;
   c+=shade*reflectLight*pool(ground,.174)*(.195+sq(f))*pool(anchor,.528);
   float skim=pool(cut,.028)*pool(anchor-shift,.143);
   c+=mix(shade,vec3(.835,.923,1.),.636)*skim*(.119+.23*full+.42*echo);
   float bounce=ground-.129*abs(anchor)+.026;
   float spill=pool(bounce,.049)*pool(anchor-.18*side,.314);
   c+=(shade+.205)*echo*spill*(.213+f);
   float front=pool(ground+.036,.103)*pool(abs(anchor)-(t-${a?"1.47":"landed+.014"})*.978,.104);
   c+=shade*front*(.379+.773*royal)*(.345+f);
   ${a?`
   float flank=pool(abs(p.x)-.911,.162)*pool(p.y,.58);
   float hush=pulse(.861+.126*p.y,.269);
   c+=keyLight(1.-step(0.,p.x))*flank*sq(f+.178)*(.147+.757*hush);
   `:`
   // Cool light falls away behind the print. A faint, displaced reflection
   // along its lower edge anticipates the exit, without outlining the card.
   float shadePulse=pulse(.984-.295*p.y,.296);
   float low=pool(p.y+.593-.103*q.x+.061*(f-.5),.109);
   c+=keyLight(1.)*full*low*pool(q.x+.194,.226)*shadePulse*(.143+.578*f);
   float turn=pool(p.x-.884+.383*sq(p.y+.133),.195)*pool(p.y+.096,.463);
   c+=keyLight(0.)*turn*sq(f+.091)*(.089+.399*pulse(dock(0.)-.692,.311));
   `}
   if(reveal>0.){
     c+=reveal*carrier(p,0.,f);
     if(full>.5)c+=reveal*carrier(p,1.,f);
   }
   return c*(1.-.948*smoothstep(.879,1.037,abs(p.y)));
 }
`,Pe=a=>Z(a)+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float cool=mod(floor(scatter.w*38.),2.)*full;
   float u=handoff(t-.217*a,cool);
   float v=clamp((t-${a?"1.417+.219*cool-.154*c":"dock(cool)+.069-.127*c"})*1.926,0.,1.);
   vec2 path=course(u,cool);
   vec2 velocity=(course(min(1.,u+.017),cool)-course(max(0.,u-.017),cool))*vec2(asp,1.);
   vec2 n=normalize(velocity+vec2(.00013));
   vec2 off=vec2(-n.y,n.x)*(.219*(b-.527));
   float a1=6.28*a;
   vec2 spray=vec2(cos(a1),.437*sin(a1))*v*(.196+.227*b);
   vec2 p=path+(off*sin(3.14159*u)+spray)/vec2(asp,1.);
   float alpha=.762*sin(3.14159*u)+.787*sin(3.14159*v)*royal;
   float r=.004+.019*sq(c);
   place(p,r*vec2(1.174,.845),a1+u,vec4(keyLight(cool)+.361,alpha));
 }
`,We=a=>Z(a)+`
 varying vec3 trail;
 void main(){
   float cool=position.z;
   float back=position.x;
   float age=t-back*(${a?".282+.171*royal":".258+.142*royal-.109*cool"});
   float u=handoff(age,cool);
   vec2 p=course(u,cool);
   vec2 a=course(min(1.,u+.012),cool),b=course(max(0.,u-.012),cool);
   vec2 tangent=normalize((a-b)*vec2(asp,1.)+vec2(.00001));
   vec2 normal=vec2(-tangent.y,tangent.x);
   float moving=max(0.,sin(3.141593*u));
   ${a?"float w=.033+(.041+.033*royal)*sqrt(moving);":`
   float w=(.031+(.043+.019*royal)*sqrt(moving))*(.98-.269*cool);
   float bow=back*(.347+.422*cool)*sin(4.218*u+.8*cool);
   p+=normal*w*bow/vec2(asp,1.);`}
   p+=normal*position.y*w/vec2(asp,1.);
   trail=vec3(back,position.y,(.73+.27*moving)*(1.-cool*(1.-full)));
   tint=vec4(keyLight(cool),uOpen*min(1.,moving*12.));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,0.,1.);
 }
`,De=`
 varying vec3 trail;
 void main(){
   float u=trail.x,y=trail.y;
   float fold=sin(8.813*u-5.72*t);
   float hair=y-.417*fold*u;
   float body=exp(-3.74*y*y);
   float edge=exp(-sq(15.1*hair));
   float glimmer=exp(-sq(27.4*(hair-.234-.093*fold)));
   float rim=exp(-sq(32.*(y+.583+.278*fold)));
   float fluid=exp(-sq(5.31*hair));
   float opacity=(.43*body+.53*fluid+.44*edge+.317*glimmer+.34*rim*royal)
     *trail.z*smoothstep(0.,.049,u)*(1.-smoothstep(.023,.984,u))*(1.-smoothstep(.811,1.,abs(y)));
   vec3 color=tint.rgb+vec3(.383,.421,.654)*(.354*fluid+.969*edge+.747*glimmer+.38*rim);
   gl_FragColor=vec4(min(color,vec3(1.)),clamp(opacity*tint.a,0.,.938));
 }
`,Fe=xt(!1),Ie=xt(!0),Oe=a=>bt(a,!1),Be=a=>bt(a,!0);function bt(a,t){const e=S(38,a,Pe(t),R),l=new J,i=56,f=[],p=[];for(let r=0;r<2;r++)for(let c=0;c<=i;c++){const n=f.length/3;f.push(c/i,-1,r,c/i,1,r),c<i&&p.push(n,n+2,n+1,n+2,n+3,n+1)}l.setAttribute("position",new ut(new Float32Array(f),3)),l.setIndex(p);const s=`
    precision highp float;
    uniform float t,full,royal,asp,uOpen;
    varying vec4 tint;
    float sq(float x){return x*x;}
  `,v=new C(l,new P({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:s+We(t),fragmentShader:s+De}));return v.frustumCulled=!1,[e,v]}const $e={v60:{shader:x(Ie),particles:Be},v61:{shader:x(Fe),particles:Oe}};function He(a){return a==="v60"||a==="v61"?$e[a]:void 0}const wt=`
 float breach(float a){return smoothstep(.056,.626,a);}
 float coinTime(){return 1.482;}
 float wink(float age){
   return exp(-sq((age-coinTime())/.093))+.282*exp(-sq((age-coinTime()-.223)/.158));
 }
`,je=wt+`
 // Each turn catches a short sliver of light through the opening smoke.
 // Never expose a whole blank rectangle or draw over the face.
 vec3 turnEdge(vec2 p,float delay,float slant,float bend){
   float u=clamp((t-delay)/.53,0.,1.);
   float roll=smoothstep(0.,1.,u);
   float a=(roll-.5)*1.64+slant;
   vec2 axis=vec2(cos(a),sin(a));
   vec2 q=p-vec2((roll-.5)*.34,.687+bend);
   float x=dot(q,axis);
   float y=dot(q,vec2(-axis.y,axis.x))-.18*x*x;
   float spec=pool(roll-.54,.325);
   float rim=pool(y,.004+.008*spec)+.32*pool(y,.035);
   float glare=pool(y+.026,.066)*(1.-smoothstep(-.024,.013,y));
   float pass=pool(x-.46*(roll-.512),.164)*sq(sin(3.14159*u));
   return pass*(vec3(1.44,.865,.523)*rim+vec3(.721,.151,.067)*glare);
 }
 vec3 goldPeek(vec2 p,float veil){
   float age=t-coinTime();
   float outcrop=smoothstep(-.26,-.013,age);
   vec2 q=(p-vec2(-.624,-.646-.067*sq(1.-outcrop)))*vec2(asp,1.);
   float ghost=pow(max(.001,.5+.5*sin(t*1.037+1.3)),7.)*smoothstep(2.6,4.61,t);
   float pin=wink(t);
   float d=length(q);
   float ray=pool(q.y-.067*q.x,.0024)*pool(q.x,.092);
   float hot=pool(d,.008)+.427*pool(d,.023)+.119*pool(d,.099);
   float glint=pool(q.x+.211*q.y,.0037)*pool(q.y,.021);
   vec3 c=vec3(1.6,.49,.068)*(.327*pool(d,.104)+.66*pool(d,.041));
   c+=vec3(1.54,1.161,.56)*(2.63*hot+ray+.65*glint);
   return c*(pin+.18*ghost*veil);
 }
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float left=breach(t);
   float right=breach(t-.218)*full;
   float drift=t*.079;
   float side=smoothstep(-.53,.44,p.x-.38*p.y);
   float sideY=mix(.35,-.415,side);
   float split=mix(left,right,side);
   float tilt=mix(1.,-1.,side);
   vec2 v=q*vec2(1.94,1.046);
   v+=vec2(tilt*(.296*split+.072*sin(1.36*t+sideY)),.103*tilt*split-drift);
   vec2 whorl=v-vec2(-.41+.73*side,.427+sideY*.32-drift);
   float angle=tilt*(1.859*exp(-3.81*dot(whorl,whorl)))*(.65+.63*split+.17*sin(.837*t));
   v+=mat2(cos(angle)-1.,sin(angle),-sin(angle),cos(angle)-1.)*whorl;
   float n=fbm3(v*2.64+vec2(4.17,1.47));
   float f=fbm3(v*4.71+vec2(2.38*n+drift,-1.713*n-drift));
   float smoke=fbm3(v*8.17+vec2(n*.961+f*1.97,-f*1.829+.267*t));
   float veil=smoothstep(.12,.86,.49*n+.69*f+.276*smoke-.18);
   float fold=pow(max(.004,.657*f+.594*smoke),3.);
   float billow=.4+.6*veil;
   float edge=pool(.65*f+.443*smoke-.574,.102);
   float rise=pool(p.y-.646-.178*p.x+.239*(n-.47),.329);
   float trail=pool(p.y+.622+.166*p.x+.204*(f-.43),.235);
   float wall=pool(abs(p.x)-.963+.256*(f-.52),.367);
   float impact=pulse(.385,.286)*(1.-side)+pulse(.71,.324)*side*full;
   float open=1.02*impact+royal*pulse(.934,.416)*.37;
   float returnLight=(.64+.36*sin(.81*t+sideY*3.91+4.82*n))*full;
   float window=(rise+.814*wall+trail*.773)*(.118+.33*returnLight+.16*royal+open);
   float lit=(.092+.46*veil+1.77*fold+.181*edge)*window;
   vec3 smokeColor=mix(vec3(1.067,.091,.176),vec3(.357,.237,.932),side);
   vec3 c=vec3(.012,.006,.026)+smokeColor*lit/(1.+.24*lit);
   c+=mix(vec3(1.,.457,.183),vec3(.634,.771,1.),side)*window*sq(fold+.052)*1.16;
   if(p.y>.308&&t<1.423){
     vec3 flash=turnEdge(q,.179,.19,-.044);
     if(full>.5)flash+=turnEdge(q,.411,-.266,.028);
     if(royal>.5)flash+=turnEdge(q,.659,.083,.084);
     c+=flash*(.29+.97*billow);
   }
   if(royal>.5&&p.y<-.321)c+=goldPeek(p,veil);
   return c*(1.-smoothstep(.807,1.054,abs(p.y))*.881);
 }
`,_e=wt+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float s=a>.5?1.:-1.;
   float wake=breach(t-.13*(s+1.));
   float u=fract(b+.078*t+.151*wake);
   vec2 pos=vec2(s*(.756+.211*sin(5.33*u+17.39*c)+.071*wake),2.*u-1.);
   float glow=.17+.59*exp(-sq((t-.477-.175*s)/.411))+.24*sq(sin(1.69*t+49.73*a));
   vec3 tone=mix(vec3(.995,.458,.293),vec3(.666,.708,1.),step(.5,a));
   float r=.0036+.013*sq(c);
   if(scatter.w>.766&&royal>.5){
     float k=clamp((t-coinTime()-.087*a)/.637,0.,1.);
     pos=vec2(-.624,-.646)+vec2(k*(b-.63)*.616,k*(.16+.35*c)-.447*sq(k));
     r=.005+.011*a;
     glow=sin(3.14159265*k);
     tone=vec3(1.,.731,.255);
   }
   place(pos,vec2(.79,1.28)*r,.486*s,vec4(tone,glow*smoothstep(.0,.134,u)*(1.-smoothstep(.89,1.,u))));
 }
`;function Ne(a){return[S(29,a,_e,R)]}const kt=`
 vec2 palm(){return vec2(.876,-.042);}
 float returnAt(float seed){return .594+.417*seed;}
 float threadAt(float y){
   float h=y-palm().y;
   return palm().x-.477*sq(h)+.069*sin(h*6.78+.76*t)*h;
 }
 float lifting(float age){return smoothstep(.541,.938,age)*(1.-smoothstep(1.031,2.526,age));}
`,Ge=kt+`
  vec3 eventAt(vec2 p){
    float sky=p.y;
    float h=sky-palm().y;
    float height=clamp(h,0.,1.);
    float shaft=.591*sky-.413-p.x*asp;
    float slide=.088*sin(.381*t+.31*sky)+.021*sin(.757*t);
    float fan=shaft/(1.437-sky)+.072*slide;
    float slow=t*.093;
    float air=fbm3(vec2(2.739*p.x*asp+.177*sky,1.418*sky)+vec2(.041*t,slow));
    float folds=fbm3(vec2(fan*7.7+.136*t,.784*sky+slow));
    float filaments=noise(vec2(29.47*fan+.146*t,sky*.43+1.5*air));
    float chisel=pow(max(.002,folds+.144),3.)*(.316+.693*filaments);
    float curtain=pool(shaft,.318+.193*air)*(.096+.416*air+chisel);
    float glimmer=(.58+.42*filaments)*pool(fan-.116,.032)*(.271+folds);
    float edge=pool(p.y-.794-.22*sq(p.x-.35)-.173*(air-.5),.128);
    float coming=pulse(.459+.241*(.8-sky),.417);
    float sweep=pulse(1.443,.264)*royal;
    float sun=pool(p.x-.332-slide,.369)*pool(sky-.866,.128);
    vec3 azure=mix(vec3(.01,.019,.063),vec3(.067,.169,.372),air*air+edge*.184);
    vec3 color=azure+vec3(.193,.385,.541)*curtain*(.34+.21*full+.29*royal);
    float beamPower=.091+.287*full+.816*coming+.318*sweep;
    color+=vec3(1.,.634,.25)*(curtain*.59+glimmer*.61+sun*.801)*beamPower;
    color+=vec3(1.,.943,.752)*sun*(.281+chisel*2.97+coming);
    // A lifted veil of powder lags behind the first grains. Its tip
    // travels back into the shaft. Leave a clear strip in front of the face.
    float thread=(p.x-threadAt(sky))*asp;
    float a=t-height*.683;
    float up=lifting(a);
    float pressure=pulse(returnAt(.34),.208);
    vec2 knot=(p-palm())*vec2(asp,1.);
    float nearHand=length(knot);
    float contact=pool(nearHand,.082)*(.048+.098*full+1.631*pressure);
    float ribbon=fbm3(vec2(17.182*thread+.18*air,3.764*sky-t*.42));
    float trace=pool(thread+.083*(ribbon-.47),.033+.089*height);
    float ashes=smoothstep(-.064,.213,h)*(.424+.67*ribbon)*(.617+.672*air);
    float power=up*(.31+.449*full+.615*royal)+full*(.136+.114*royal);
    vec3 amber=vec3(1.012,.508,.092);
    color+=amber*(contact+trace*ashes*power*(.238+.77*sq(ribbon)));
    color+=vec3(.986,.889,.593)*(.739*pool(nearHand,.022)*pressure+trace*pow(max(.01,ribbon),4.)*power);
    float trail=pool(sky+.712+.121*p.x+.08*air,.106);
    float low=trail*(.069+.728*sq(air))*(.77+.42*sq(sin(t*.576+2.73*air+2.1*p.x)));
    color+=mix(vec3(.078,.201,.581),amber,smoothstep(.354,.973,p.x))*low*(.67+.47*full+pressure);
    return color*(1.-.85*smoothstep(.819,1.056,abs(sky)));
  }
`,Ve=kt+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float seed=scatter.w;
   float r=.004+.011*sq(c);
   float fade=1.;
   vec3 gold=vec3(1.,.691,.232);
   vec3 hue=gold;
   vec2 pos;
   if(mod(floor(seed*94.),3.)<.5){
     // Distant dust descends with the rays for the full inspection.
     float u=fract(a+.062*t*(.47+.86*b));
     pos=vec2(2.87*b-.876-u*(.827+.581*c),1.032-2.136*u);
     fade=(.382+.491*c)*smoothstep(.0,.111,u)*(1.-smoothstep(.831,1.,u));
     hue=mix(vec3(.41,.691,1.),vec3(1.,.954,.684),b);
     if(a>.829){r*=3.65;fade*=.411;}
   }else{
     float d=t-returnAt(a);
     // The last grains peel away from the palm a little later.
     float speed=.714+.493*c-.104*royal*b;
     float u=clamp((d+1.13)*speed,0.,3.1);
     float arc=d*speed;
     float turn=smoothstep(-.32,.427,d);
     float y=palm().y+.102*(b-.37)+sq(arc)*(.63+.722*turn);
     float x=threadAt(y)+.185*(b-.43)+arc*(c-.5)*.358;
     x+=.043*sin(10.7*b+6.11*arc+8.3*c)*(.47+.53*turn);
     pos=vec2(x,y);
     float emphasis=1.-smoothstep(.33,1.87,d);
     fade=(.24+.754*emphasis)*smoothstep(.01,.22,u)*(1.-smoothstep(.81,1.012,y));
     if(d>1.26){
       // The opening wave has passed. Only a sparse subset returns
       // through the palm; the other grains continue to settle.
       float cycle=5.28+3.14*b;
       float v=fract((d-1.26)/cycle+.872*a);
       float e=(v-.462)*2.46;
       float capture=step(.583,c);
       float drop=.947-1.876*v;
       float hs=mix(drop,.026+.864*e*e,capture);
       float xs=mix(.709+.176*sin(4.772*v+14.*b)+.137*c,threadAt(hs)+.167*(a-.45),capture);
       pos=vec2(xs,hs);
       fade=full*smoothstep(1.26,1.938,d)*smoothstep(.023,.17,v)*(1.-smoothstep(.766,.98,v))*(.44+.339*c);
       r*=.935;
     }else{
       fade*=1.-smoothstep(1.031,1.26,d);
       r*=1.+.274*royal*turn;
     }
     hue+=vec3(.0,.228,.458)*sq(sin(3.4*d+6.28*b));
   }
   float angle=t*(.5+1.34*a)+8.48*b;
   float shimmer=.343+.657*sq(sin(angle));
   place(pos,r*vec2(.572+.281*a,1.237),angle,vec4(hue,fade*(.533+.53*shimmer)));
 }
`;function Ye(a){return[S(94,a,Ve,R)]}const qt=G+`
 float depart(float age){return closeAt(age-.082);}
 float receive(float age){return 1.-closeAt((age-.706)*1.047);}
 vec2 origin(float end){
   return mix(vec2(.387,-.642),vec2(-.329,.729),end);
 }
 float lensSize(float end){
   return mix(.201,.015,1.-mix(depart(t),receive(t),end));
 }
`,Ue=qt+`
 vec3 exchangeLens(vec2 p,float end){
   float proximity=mix(depart(t),receive(t),end);
   float acquire=mix(pulse(.621,.114),pulse(1.264,.207),end);
   float lock=royal*end*pulse(1.548,.171);
   float start=1.-smoothstep(.49,.827,t);
   float held=smoothstep(1.13,2.13,t);
   float breath=(.5+.5*sin(.872*t+.153))*full;
   float width=lensSize(end)*(1.+.214*acquire+.094*lock);
   vec2 q=(p-origin(end))*vec2(asp,1.);
   float x=q.x;
   float y=q.y;
   float a=mix(.17,-.107,end);
   vec2 v=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
   float focus=mix(.03,.116,1.-proximity);
   float h=clamp(v.x/max(.023,width),-1.35,1.35);
   float arch=(v.y+.041*proximity*end)-width*(.082-.214*sq(h));
   float d=abs(arch);
   float r=length(vec2(v.x,v.y*1.781));
   float bend=length(vec2(v.x+.023*proximity,(v.y-.017*proximity)*2.19));
   float window=1.-smoothstep(.81,1.27,abs(h));
   float settle=mix(start,1.-.74*held,end);
   float front=.083+.142*full+.79*settle+acquire;
   float shift=.65*sin(.965*t+.481)+.192*sin(.71*t);
   float gleam=pool(h-shift,.289);
   float body=pool(arch,width*.247)*window;
   float foil=edgeLight(d)*window;
   float contact=pool(r,.043+proximity*.108);
   float collar=(bend-width)/(.012+.019*proximity);
   float cut=smoothstep(.041,.558,abs(h-.168))*smoothstep(-.019,.052,abs(v.y));
   float axis=dot(v,vec2(.537,1.));
   float stroke=pool(collar,1.)*cut;
   float gold=pool(collar+.78,.227)*cut;
   float lobes=.43+.57*sq(sin(3.84*h+25.64*v.y+.7*t));
   float grain=noise(vec2(37.*v.x+.34*t,72.*v.y+.11*t));
   vec3 brass=vec3(1.21,.476,.061);
   vec3 white=vec3(1.,.923,.739);
   vec3 ice=vec3(.22,.791,1.02);
   vec3 dye=mix(brass,ice,end);
   vec3 base=vec3(.003,.01,.022);
   vec3 c=dye*(contact*.67*front+body*(.31+grain)*front);
   c+=white*foil*(.254+gleam*1.047)*front*proximity;
   c+=(brass*(.181+.482*grain)*stroke+white*gold*.815)*proximity*lobes*(.427+front);
   // Soft return on the underside; two offset bevels catch up just
   // after the returning light reaches its new depth.
   float flange=pool(arch+.078*proximity,.013+.008*proximity)*window*sq(h)*proximity;
   c+=flange*(brass*.649+white*.22)*(lock+.392+.29*gleam)*full;
   float lobe=pool(v.y+.121*proximity,.034)*pool(v.x,.156)*proximity;
   c+=lobe*dye*(.13+.51*lock+.15*breath)*royal;
   float flash=acquire*(.556+.331*full)+lock*.767;
   float pin=pool(length(q),.008+focus*.029)+.26*pool(length(q),.047);
   float point=mix(1.-smoothstep(.56,.899,t),smoothstep(.681,.891,t),end);
   float remnant=point*.051+(1.-proximity)*(.029+.069*breath);
   // The lower point keeps only the amber reflection of the receiving end.
   float echo=full*held*(1.-end)*pool(x+.063*shift,.152);
   c+=brass*echo*(.21+.28*breath)*pool(y+.041+.036*sq(x+.1),.011+.018*grain);
   c+=(dye*pool(r,.136)+white*pin*3.926+white*pool(y,.0032)*pool(x,.152))*(flash+remnant);
   c+=vec3(.345,.665,.943)*pool(axis,.116)*pool(r,.277)*(.059+.11*lock)*proximity;
   return c+base;
 }
 vec3 eventAt(vec2 p){
   float top=step(.0,p.y);
   float flight=pulse(.807,.187);
   float f=abs(p.x+.63*p.y+.084);
   vec3 c=vec3(.007,.014,.029);
   if(abs(p.y)>.247)c+=exchangeLens(p,top)*smoothstep(.247,.504,abs(p.y));
   float air=fbm3(vec2(p.x*1.37+.266*p.y,p.y*2.37+.117*t));
   float spill=pool(f,.489)*sq(air+.11)*smoothstep(.21,.868,abs(p.y));
   c+=mix(vec3(.563,.193,.043),vec3(.028,.247,.583),top)*spill*
     (.29+.51*mix(depart(t),receive(t),top)*full+.18*royal);
   float response=pool(abs(p.x)-.974,.073+.085*air)*pool(p.y-.171,.605);
   c+=response*vec3(.83,.683,.413)*flight*royal*(.281+.54*air);
   return c*(1.-.986*smoothstep(.839,1.013,abs(p.y)));
 }
`,Xe=qt+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float end=mod(floor(scatter.w*38.),2.);
   float elapsed=t-.128*c;
   float u=mix(1.-depart(elapsed),receive(elapsed),end);
   float angle=6.28318*a+.79*u;
   float proximity=mix(1.-u,u,end);
   float reach=(.099+.23*b)*proximity;
   vec2 q=origin(end)+reach*vec2(cos(angle)/asp,.477*sin(angle));
   float size=.004+.012*c*proximity;
   float alpha=sin(3.14159*u)*(.496+.354*b);
   vec3 hue=mix(vec3(1.,.565,.184),vec3(.445,.873,1.),end);
   place(q,size*vec2(1.92,1.),angle,vec4(hue,alpha));
 }
`;function Ke(a){return[S(38,a,Xe,R)]}const E=768,B=100,$=.5,rt=(a,t,e)=>Math.max(t,Math.min(e,a)),ct=a=>a-Math.round(a);class Je{constructor(){h(this,"attack",new Float32Array(E));h(this,"bass",new Float32Array(E));h(this,"origin",-1);h(this,"voice",-1);h(this,"period",$);h(this,"peak",0);h(this,"locked",!1);h(this,"last",-1);h(this,"beat",0);h(this,"low",0);h(this,"high",0)}reset(){this.last=this.voice=this.origin=-1,this.period=$,this.low=this.high=0,this.locked=!1}listen({buffer:t,seconds:e,start:l}){if(this.origin=e,this.voice=l,this.locked=!1,!t.length||!t.numberOfChannels||t.duration<2){this.attack.fill(0),this.bass.fill(0);return}const i=t.getChannelData(0),f=t.sampleRate/B;let p=0,s=0,v=0,r=0,c=0;for(let m=0;m<E;m++){const q=(e*t.sampleRate+(m-48)*f)%i.length;let T=0,z=0,b=0;for(let d=0;d<24;d++){let A=Math.floor(q+d*f/24);A<0?A+=i.length:A>=i.length&&(A-=i.length);const M=i[A];T+=Math.abs(M-v),b+=M,(d&3)===3&&(z+=Math.abs(b),b=0),v=M}const L=m<6?0:Math.max(0,T-p)+.73*Math.max(0,z-s);this.attack[m]=L,this.bass[m]=z,r=Math.max(L,r),c=Math.max(c,z),p+=.37*(T-p),s+=.43*(z-s)}if(r<.02||c<.005){this.attack.fill(0),this.bass.fill(0);return}let n=0;for(let m=0;m<E;m++){const q=rt(this.attack[m]/r-.048,0,1);n+=q*q,this.attack[m]=q,this.bass[m]=this.bass[m]/c}if(n<1.55)return;let g=0,u=50;for(let m=36;m<=74;m++){let q=0;for(let T=m+1;T<E-1;T++){const z=T-m;q+=this.attack[T]*(this.attack[z]+.48*(this.attack[z-1]+this.attack[z+1]))}q>g&&(g=q,u=m)}if(g/n<.255)return;let k=0;for(let m=0;m<E;m++)k+=this.attack[m];let w=0;for(let m=-5;m<=5;m++){const q=u+m*.2;let T=0,z=0,b=1,L=0;const d=Math.cos(2*Math.PI/q),A=Math.sin(2*Math.PI/q);for(let I=0;I<E;I++){const at=this.attack[I];T+=at*b,z+=at*L;const It=b*d-L*A;L=b*A+L*d,b=It}const M=Math.hypot(T,z)/k;M>w&&(w=M,this.period=q/B,this.peak=e-.48+this.period*Math.atan2(z,T)/(2*Math.PI))}this.locked=w>.22}advance(t){const e=t.readMusic?.(),l=this.last<0?t.age:Math.max(0,t.age-this.last);if(e){(this.voice!==e.start||e.seconds<this.origin||e.seconds-this.origin>=4)&&this.listen(e);const p=Math.round((e.seconds-this.origin)*B)+48,s=this.attack,v=Math.max(s[p-1],s[p],s[p+1]);this.high=Math.max(v,this.high*Math.exp(-19*l)),this.low+=(this.bass[p]-this.low)*(1-Math.exp(-21*l))}else this.voice=-1,this.locked=!1,this.high*=Math.exp(-19*l),this.low*=Math.exp(-6*l);const i=this.locked?this.period:$,f=this.locked&&e?(e.seconds-this.peak)/i:void 0;if(this.last<0)this.beat=f===void 0?(t.age-.218)/i:ct(f-.5)+.5-1,this.beat>-.103&&(this.beat-=1);else{const p=this.beat+l/i,s=f===void 0?0:ct(f-p);this.beat=p+rt(s*l*4.8,-.44*l,.44*l)}return this.last=t.age,this.beat}}const Qe=[[0,.92,1.19,.36],[1.5,.45,.745,.71],[2.5,1.06,1.37,.64]],Ze=[[.5,.57,.81,.41],[1.5,.33,.486,.16],[2,1.12,1.44,.84]],to=[[0,.68,1.28,.487],[1.5,.359,.721,.16],[3,.573,.894,.677],[4.5,.422,.892,.837],[6,.785,1.39,.62]],eo=[[.5,.445,.917,.648],[2,.753,1.157,.37],[3,.318,.65,.89],[4,.644,1.27,.776],[5.5,.391,.662,.32],[6.5,.551,1.218,.59]],oo=[[0,.531,1.14,.34],[2.5,.402,.824,.711],[4,.47,1.19,.556],[6,.397,.728,.484]],ao=[[0,.71,1.18,.56],[2,.562,1.08,.27]];function H(a,t,e){a.set(9,0,1,0);for(let l=e.length-1;l>=0;l--){const i=e[l];if(t>=i[0]){a.set(t-i[0],i[1],i[2],i[3]);break}}}class lo{constructor(){h(this,"meter",new Je)}reset(){this.meter.reset()}advance(t,e,l,i,f,p){const s=this.meter.advance(t),v=s<4,r=v?s:(s-4)%8;t.level===4?(H(l,r,v?Qe:to),H(i,r,v?Ze:eo)):(l.set(9,0,1,0),t.level===3?H(i,r,v?ao:oo):i.set(s,.477,.929,.25)),e.set(s,this.meter.low,this.meter.high,t.breathBlend);const c=l.x>=0&&l.x<l.z,n=i.x>=0&&i.x<i.z;f.visible=c||n;const g=80*9*6;f.geometry.setDrawRange(c?0:g,(c?g:0)+(n?g:0)),p.geometry.setDrawRange(0,6*(t.level===2?12:t.level===3?22:v?48:32))}}const zt=`
 uniform vec4 pulseBar,footL,footR;
 vec4 lane(float s){return s<0.?footL:footR;}
 float drum(float phase,float length){
   float k=mod(phase,length);
   return smoothstep(.0,.064,k)*exp(-5.92*max(.0,k-.064));
 }
 vec2 toe(float side){
   vec4 foot=lane(side);
   return vec2(side*(.398+.171*foot.w),-.632+.041*(foot.w-.5));
 }
 float lift(float u){
   float x=clamp(u,0.,1.);
   return (1.-sq(1.-smoothstep(.0,.348,x)))*(1.-smoothstep(.276,.998,x));
 }
`,At=zt+`
 // The toe seals the water first. A narrowing lip curls towards the
 // shoulder, detaches and falls in on itself. Only the lip travels high.
 vec3 waterAt(float v,float h,float s,float elapsed){
   vec4 shoe=lane(s);
   float age=elapsed/shoe.z;
   float style=shoe.w;
   float u=(age-.153*v)/.847;
   float shove=lift(u);
   float height=shove*shoe.y;
   float curl=smoothstep(.216,.831,u);
   float phase=7.91*v+3.65*style+age*1.172+s;
   float fold=sin(phase*2.71+.79*h+sin(phase));
   float tip=sq(max(0.,sin(phase*3.09+1.79*sin(phase))));
   float sail=smoothstep(.084,.567,v)*(1.-smoothstep(.723,1.,v));
   float rib=.767+.228*sq(sin(phase+.93))+.062*tip+.058*fold;
   float flare=.701+.502*sq(shoe.y);
   float head=height*sail*flare*rib;
   float bend=smoothstep(.0,.221,head*h);
   float root=toe(s).x*s+.346*v+.074*shove*h;
   // Spreading wavelet at the ankle, then a turn over the top.
   // In the tall leap the leading edge curls across the open sky.
   float crown=smoothstep(1.101,1.537,head*h);
   float fan=sin(phase*.617+3.89*h+curl*2.571);
   float roll=.881+.083*fan+.047*sin(5.783*h+1.719*style);
   roll-=crown*(.178+.226*style+.082*fan)*sq(h);
   float xpos=mix(root,roll+.028*fold-.163*sq(h)*curl,bend);
   float z=.184*(v-.5)+.069*h*fold+.034*sin(phase+3.4*h);
   float y=toe(s).y+head*h*(.894+.132*sq(h))-.186*crown*sq(h)-.055*z-.038*curl*height;
   return vec3(xpos*asp*s,y,z);
 }
`,so=At+`
 void main(){
   float s=position.z,h=position.y,v=position.x*.318309886;
   vec4 shoe=lane(s);
   vec3 p=waterAt(v,h,s,shoe.x);
   vec3 a=waterAt(v+.003,h,s,shoe.x)-waterAt(v-.003,h,s,shoe.x);
   vec3 b=waterAt(v,h+.009,s,shoe.x)-waterAt(v,h-.009,s,shoe.x);
   vec3 n=cross(b,a);
   norm=n*inversesqrt(max(dot(n,n),1.e-17));
   film=vec3(h,0.,lift(shoe.x/shoe.z)*shoe.y);
   world=p;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p.xy/vec2(asp,1.)/2.16,0.,1.);
 }
`,io=At+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float s=royal>.5&&mod(floor(scatter.w*48.),2.)>.5?-1.:1.;
   vec4 foot=lane(s);
   float start=(.22+.22*c)*foot.z;
   vec3 edge=waterAt(.382+.354*b,1.,s,start);
   float u=clamp((foot.x-start)/(.91*foot.z-start),0.,1.);
   float flight=4.*u*(1.-u);
   vec2 pos=mix(edge.xy/vec2(asp,1.),toe(s)+vec2(s*(.19+.271*b),.04*(c-.5)),u);
   pos+=flight*vec2(.091*s*sin(5.679*a),(.096+.315*sq(a))*foot.y);
   float d=.0036+.0084*sq(c)+.00098*b;
   float fade=smoothstep(.0,.124,u)*(1.-smoothstep(.79,1.,u));
   float glint=drum(pulseBar.x-.086*c,.5);
   place(pos,d*vec2(1.,1.+.994*abs(2.*u-1.)),.473*(b-.5),
     vec4(.691+.256*sin(9.41*u+3.14*c)+.322*glint,.94,1.,fade));
 }
`;function ro(a){return[V(a,so,[[0,1,80,-1],[0,1,80,1]],9),S(48,a,io,Y)]}const co=zt+U+X+`
 vec2 heel(vec2 p,float s){
   vec4 f=lane(s);
   float age=.731*f.x;
   float damper=1.-smoothstep(.76,.988,f.x/f.z);
   return touchWater(p,toe(s),age,.587*f.y*damper);
 }
 vec3 floorLight(vec2 p,float kick,float clap,float hat){
   float k=pulseBar.x;
   float d=-.446-p.y;
   float compress=pool(mod(k+.5,1.)-.399,.103);
   vec2 uv=p;
   uv.y+=.031*(compress-kick)*pool(p.x,.573);
   vec2 slope=lake(uv,max(.0,d+.51*(p.y-uv.y)))*.385;
   slope+=heel(p,1.);
   if(royal>.5)slope+=heel(p,-1.);
   // A low pressure front moves out from the centre on the bass drum.
   float age=mod(k,1.);
   float r=length(vec2(p.x*asp,3.5*(uv.y+.601)));
   float front=pool(r-.924*age,.081)*(1.-smoothstep(.483,.971,age));
   slope.y+=.171*front;
   vec3 n=normalize(vec3(slope.x,1.,slope.y));
   vec3 ray=reflect(normalize(vec3(p.x*asp*.413,-.157-.448*d,-1.)),n);
   float glint=pool(ray.y-.392,.093);
   float amber=pool(ray.x+.026,.079)*pool(ray.y-.347,.142);
   float edge=pool(ray.y-.28,.136);
   float left=lift(footL.x/footL.z)*footL.y;
   float right=lift(footR.x/footR.z)*footR.y;
   float l=left*pool(p.x+.667,.36);
   float h=right*pool(p.x-.667,.36);
   vec3 c=vec3(.005,.026,.061)+vec3(.016,.168,.203)*edge;
   c+=vec3(.347,.835,.988)*glint*(.131+.632*front+.133*hat);
   c+=vec3(1.,.786,.476)*amber*(.237+.921*kick+front*.895);
   c+=(vec3(1.,.17,.32)*l+vec3(.018,.714,.967)*h)*(.341+.987*glint+.431*clap);
   return c*pool(d-.143,.217)*(1.-.891*smoothstep(.716,.955,-p.y));
 }
 vec3 overtones(vec2 p,float kick,float clap,float hat){
   float s=p.x<0.?-1.:1.;
   vec4 f=lane(s);
   float y=p.y;
   float x=abs(p.x);
   float run=clamp((y+.59)/1.37,0.,1.);
   float fall=f.x/f.z;
   float impulse=lift((fall-.386*run)/.614)*f.y;
   float flare=pool(run-1.93*(fall-.109),.183)*f.y;
   float shoulder=pool(y-.657,.349);
   float base=.148+.164*full+.196*royal;
   float reflected=clap*shoulder+kick*pool(y+.266,.251);
   // The lower folds compress on impact. A narrow fan opens upward
   // with the backbeat and breaks into little glints after it.
   float width=.131+.256*impulse+.221*reflected;
   float fold=x-.936+.524*sq(run)-.17*impulse-.14*reflected;
   float curl=.114*sin(7.41*run+.847*t+2.644*impulse+s);
   vec2 uv=vec2(fold*(1.-.269*impulse)+curl,y-.132*t-.15*impulse);
   float soft=fbm3(uv*vec2(4.17,2.18));
   float grit=fbm3(uv*vec2(8.33,2.93)+vec2(soft*1.18,.029*t));
   float ridge=pool(grit-.444,.036);
   float silk=(.158+sq(soft+.086))*(.54+.79*grit+.358*ridge);
   float body=pool(fold+.033+curl,width+.063*soft);
   float weight=.041+base*.264+impulse*1.32+flare*.995+.683*reflected;
   vec3 dye=mix(vec3(1.,.144,.279),vec3(.034,.737,.986),smoothstep(-.7,.59,p.x));
   vec3 glow=dye*weight*silk*body;
   glow+=vec3(.524,.841,.961)*ridge*body*sq(soft)*(.116+.284*hat+1.64*flare);
   glow+=vec3(.108,.052,.219)*shoulder*(.173+.64*clap)*pool(p.x,.546);
   return glow*smoothstep(.0,.241,x)*(1.-smoothstep(.714,1.04,y));
 }
 vec3 eventAt(vec2 p){
   float k=pulseBar.x;
   float amp=(1.-.386*pulseBar.w)*(.864+.318*pulseBar.y);
   float kick=drum(k,1.)*amp;
   float clap=drum(k-1.,2.)*amp*full;
   float hat=(drum(k-.51,1.)+.52*pulseBar.z)*full;
   vec3 c=vec3(.005,.015,.044);
   if(p.y>-.553)c+=overtones(p,kick,clap,hat);
   if(p.y<-.421)c=mix(c,floorLight(p,kick,clap,hat),smoothstep(.421,.553,-p.y));
   return c;
 }
`,St=`
 float beat(float side){return side<0.?.186:.287+.306*royal;}
 vec2 toe(float side){return vec2(.286*side,-.637+.014*side);}
 float rollTime(float side){return side<0.?.831:1.048;}
 float force(float side){return side<0.?royal*.742:.479+.272*full+.249*royal;}
 vec2 returnSpot(float s){return vec2(.737*s,-.636+.014*s);}
 float tapTime(float side){
   return mod(t-3.19-(side<0.?1.941:0.),side<0.?5.68:4.36);
 }
`,tt=`
 float liftAt(float v,float side,float clock){
   float dt=(clock-beat(side))/rollTime(side)-.125*v;
   return force(side)*smoothstep(0.,.39,dt)*(1.-smoothstep(.413,.895,dt));
 }
 // Along the foot, up the film, then out at the curling lip.
 vec3 hem(float v,float h,float side,float clock){
   float age=(clock-beat(side))/rollTime(side);
   float rise=liftAt(v,side,clock);
   float u=v*3.3+side*1.83-.46*age;
   float tip=sin(9.7*u+1.42*sin(5.4*u)+2.4*h);
   float depth=sin(4.7*u+age+.52*h);
   float spread=smoothstep(-.01,.89,age);
   float crest=.093+.281*sq(v)+.055*depth+.017*sin(9.*u)+.063*sq(max(.0,tip));
   float turn=smoothstep(.41,.85,age);
   float curl=.096*sin(3.23*h-1.52*turn)+.057*h*depth+.028*sq(h)*tip;
   float edge=smoothstep(-.01,.213,v)*(1.-smoothstep(.811,1.01,v));
   float x=.305*v+spread*(.16+.076*v)+(.267*h+curl*.639)*rise;
   float z=.302*(v-.5)+.066*rise*h*depth+.09*rise*sq(h)*tip;
   float y=h*(crest+.09*sq(h)*turn)*rise*edge;
   return vec3(side*asp*x,y,z);
 }
 vec2 projectHem(vec3 v,float side){return toe(side)+vec2(v.x/asp,v.y-.264*v.z);}
`,Tt=St+tt,Lt=`
 void main(){
   float v=position.x*.318309886,h=position.y,s=position.z;
   vec3 a=hem(v,h,s,t);
   vec3 dx=hem(v+.002,h,s,t)-hem(v-.002,h,s,t);
   vec3 dy=hem(v,h+.007,s,t)-hem(v,h-.007,s,t);
   vec3 n=cross(dy,dx);
   norm=n*inversesqrt(max(dot(n,n),1.e-17));
   world=a;
   film=vec3(h,0.,liftAt(v,s,t));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(projectHem(a,s)/2.16,0.,1.);
 }
`,no=Tt+Lt,fo=Tt+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float s=scatter.w>.62?-1.:1.;
   float v=.143+.62*b;
   float start=beat(s)+(.22+.24*a)*rollTime(s);
   float duration=(.53+.853*c+.234*royal*sq(sq(c)))*(.72+.28*force(s));
   vec2 origin=projectHem(hem(v,1.,s,start),s);
   vec2 end=returnSpot(s)+vec2(.347*(b-.5),.115*(a-.5));
   float u=clamp((t-start)/duration,0.,1.);
   float scale=.004+.008*sq(b)+.002*c;
   float fade=smoothstep(.0,.056,u)*(1.-smoothstep(.95,1.,u));
   vec2 pos=mix(origin,end,u);
   float slip=(.903+.169*(a-.5))-.5*(abs(origin.x)+abs(end.x));
   pos.x+=s*4.*u*(1.-u)*slip*smoothstep(.22,.77,c);
   pos.y+=1.81*sq(duration)*u*(1.-u);
   float angle=(a-.5)*.53;
   if(t>2.82){
     s=scatter.w>.055?-1.:1.;
     float age=tapTime(s);
     float f=clamp((age-.051*a)/(.427+.08*c),0.,1.);
     pos=returnSpot(s)+vec2(s*(.114*(b-.52)+.137*(f-.5)),.54*f*(1.-f)*(.32+.62*c));
     fade=smoothstep(.0,.119,f)*(1.-smoothstep(.81,1.,f))*full*(s<0.?royal:1.);
     scale*=.819;u=f;
   }
   place(pos,scale*vec2(1.,1.+.71*abs(2.*u-1.)),angle,vec4(.65+.328*cos(17.*u+6.28*c),.94,1.,fade));
 }
`,po="float swing(float y){return 0.;}"+St+U+X+`
 vec2 footWake(vec2 p,float s){
   float age=t-beat(s);
   vec2 slope=touchWater(p,toe(s),age,.49*force(s));
   slope+=touchWater(p,returnSpot(s),age-1.34,.32*force(s)*full);
   if(full>.5&&t>3.19){
     float tick=tapTime(s);
     slope+=touchWater(p,returnSpot(s),tick,.287);
     slope+=touchWater(p,returnSpot(s),tick-.47,.16);
   }
   return slope;
 }
 // A moving pool of reflected colour follows the weight transfer.
 // The weak echo uses the same footfall clock as the returning beads.
 float stamp(float s,float delay,float radius){
   float hit=force(s)*pulse(beat(s)+delay,radius);
   if(t>3.19&&full>.5){
     float tick=tapTime(s);
     hit+=.534*force(s)*pool(tick-.14-delay*.735,radius*.82);
   }
   return hit;
 }
`,Mt=`
 vec3 shallow(vec2 p,float d){
   vec2 slope=lake(p,d)*.45+footWake(p,1.);
   if(royal>.5)slope+=footWake(p,-1.);
   vec3 n=normalize(vec3(slope.x,1.,slope.y));
   vec3 ray=reflect(normalize(vec3(.397*p.x*asp,-.116-.412*d,-1.)),n);
   float left=stamp(-1.,.26,.242);
   float right=stamp(1.,.442,.292);
   float weight=left+right;
   float turn=.137*sin(1.834*t+.942*d)-.104*left+.132*right+.143*swing(-.44);
   float track=ray.x-turn;
   float cap=pool(ray.y-.362,.097);
   float light=pool(track,.091+.075*weight)*pool(ray.y-.349,.124);
   float press=pool(d-.18,.121)*(left*smoothstep(.04,.66,-p.x)+right*smoothstep(.07,.72,p.x));
   float ground=smoothstep(-.085,.391,ray.y);
   vec3 c=mix(vec3(.003,.012,.041),vec3(.012,.14,.201),ground);
   c+=vec3(.131,.717,.848)*cap*(.215+.43*weight)*(.354+.73*ground);
   c+=vec3(.8,.103,.244)*pool(ray.x+.21,.082)*(.182+1.71*left)*cap;
   c+=vec3(1.,.694,.442)*light*(.17+weight+.56*pool(track,.037));
   c+=mix(vec3(1.,.44,.367),vec3(.372,.858,1.),smoothstep(-.4,.32,p.x))*press*(.332+cap+1.83*light);
   return c*pool(d-.139,.236);
 }
 // Prismatic caustics clear the shoulder just after the kick. The
 // footprint moves up first and then across as the dancer changes foot.
 vec3 refraction(vec2 p){
   float y=p.y;
   float x=p.x-.267*swing(y);
   float beatL=stamp(-1.,.31+.263*y+.139*x,.241);
   float beatR=stamp(1.,.373+.387*y-.164*x,.322);
   float sweep=.081*sin(1.971*t-2.18*y);
   float pivot=.615*x+.351*y-.223;
   vec2 flow=vec2(pivot+.162*sin(y*3.94-.91*t),y-.144*t);
   float w=fbm3(flow*vec2(3.87,1.61)+sweep);
   float a=fbm3(flow*vec2(9.144,2.85)+vec2(1.219*w,.052*t));
   vec2 lean=vec2(x-.526*y,y);
   float left=pool(lean.x+.932,.544)*pool(y-.486,.577);
   float right=pool(x+.816*y-1.147,.711)*pool(y-.353,.749);
   float rim=pool(a-.471,.041)+.36*pool(a-.334,.071);
   float glow=(.16+sq(w+.16))*(.23+1.214*a+.48*rim);
   float refrain=full*(.177+.089*sin(2.19*t-3.98*y)+.063*sin(1.774*t+3.8*x));
   vec3 warm=vec3(1.,.236,.264)*left*(refrain+1.46*beatL);
   vec3 cool=vec3(.048,.757,1.)*right*(.081+refrain+1.34*beatR);
   vec3 c=vec3(.009,.012,.041)+(warm+cool)*glow;
   c+=vec3(.917,.899,1.)*(left*beatL+right*beatR)*rim*sq(w+.066);
   return c*(1.-.94*smoothstep(.74,1.05,y));
 }
 vec3 eventAt(vec2 p){
   float d=-.449-p.y;
   vec3 c=vec3(.007,.014,.039);
   if(d<.113)c=refraction(p);
   if(d>-.02)c=mix(c,shallow(p,max(.0,d)),smoothstep(-.02,.113,d));
   return c*(1.-.935*smoothstep(.674,.947,-p.y));
 }
`,ho=po+Mt;function vo(a){return[V(a,no,[[0,1,78,-1],[0,1,96,1]],8),S(52,a,fo,Y)]}const uo=[[.17,.76,.88,.277],[1.562,.886,.851,.271],[3.12,.396,.66,.355],[5.66,.533,.89,.327],[8.91,.376,.694,.346],[9.962,.421,.708,.354]],mo=[[.414,.615,.591,.349],[1.074,1.085,1.06,.257],[3.475,.564,.912,.31],[6.854,.361,.685,.369],[8.44,.47,.74,.36],[10.264,.32,.704,.374]],go=[[.282,.784,.99,.29],[3.46,.436,.841,.35],[7.86,.392,.701,.4]],nt=8.79;function j(a,t,e,l){const f=Math.max(0,Math.floor((t-e[l][0])/nt))*nt;for(let p=e.length-1;p>=0;p--){const s=e[p];if(t>=s[0]+f){a.set(f+s[0],s[1],s[2],s[3]);return}}a.set(-10,0,1,.28)}function yo(a,t,e,l,i,f){t===4?j(e,a,uo,2):e.set(-10,0,1,.28),t===4?j(l,a,mo,2):t===3?j(l,a,go,1):l.set(.263,.527,.91,.34);const p=a-e.x<1.024*e.z,s=a-l.x<1.024*l.z;i.visible=p||s;const v=78*8*6;i.geometry.setDrawRange(p?0:v,(p?v:0)+(s?96*8*6:0)),f.geometry.setDrawRange(0,6*(a>3.659?12:t===4?52:t===3?28:12))}const et=`
 uniform vec4 footL,footR;
 vec4 foot(float s){return s<0.?footL:footR;}
 float beat(float s){return foot(s).x;}
 float force(float s){return foot(s).y;}
 float rollTime(float s){return foot(s).z;}
 vec2 toe(float s){return vec2(s*foot(s).w,-.642+.03*sin(beat(s)*4.18));}
 vec2 returnSpot(float s){return toe(s)+vec2(s*(.534-.209*force(s)),-.012);}
`,xo=et+tt+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float s=royal>.5&&mod(floor(scatter.w*52.),2.)>.5?-1.:1.;
   float f=force(s);
   float v=.157+.616*b;
   float start=beat(s)+(.237+.232*a)*rollTime(s);
   float duration=(.477+.883*c+.173*royal*sq(sq(c)))*(.364+.638*f);
   vec2 origin=projectHem(hem(v,1.,s,start),s);
   vec2 end=returnSpot(s)+vec2(.419*(b-.5),.092*(a-.5));
   float u=clamp((t-start)/duration,0.,1.);
   float bounce=4.*u*(1.-u);
   float fade=smoothstep(.01,.082,u)*(1.-smoothstep(.873,1.,u));
   vec2 pos=mix(origin,end,u);
   float drift=.906+.132*(a-.5)-.5*(abs(origin.x)+abs(end.x));
   pos.x+=s*bounce*(drift*smoothstep(.21,.74,c)+.049*sin(3.17*u+.81*b));
   pos.y+=.461*sq(duration)*bounce;
   // A lifted heel breaks the little pickup into spray just before the stomp.
   if(royal>.5&&s>0.&&beat(s)<.6)fade*=1.-smoothstep(.885,1.068,t);
   if(royal>.5&&s<0.&&beat(s)<.3)fade*=1.-smoothstep(1.304,1.554,t);
   if(beat(s)>2.75)fade*=1.-smoothstep(.823,1.012,t-beat(s));
   float d=(.0036+.009*sq(b)+.002*c)*(.61+.44*f);
   place(pos,d*vec2(1.,1.+.78*abs(2.*u-1.)),(a-.5)*.614,
     vec4(.69+.295*cos(17.*u+6.28*c),.97,1.,fade));
 }
`,bo=et+U+X+`
 float swing(float y){
   float delay=.284+.219*y;
   float l=(t-footL.x)/footL.z-delay;
   float r=(t-footR.x)/footR.z-delay;
   return (footR.y*smoothstep(.0,.147,t-footR.x)*pool(r-.132,.375)-footL.y*smoothstep(.0,.133,t-footL.x)*pool(l-.108,.347))
          +full*.217*sin(t*2.143-1.822*y);
 }
 vec2 footWake(vec2 p,float s){
   float age=t-beat(s);
   float f=force(s);
   vec2 slope=touchWater(p,toe(s),age,.55*f);
   vec2 back=returnSpot(s);
   slope+=touchWater(p,back,age-.52-.737*f,.29*f*full);
   return slope;
 }
 float stamp(float s,float delay,float radius){
   float scale=rollTime(s);
   float u=(t-beat(s))/scale;
   float f=force(s);
   return f*(1.21*pool(u-delay,radius)*smoothstep(.0,.12,u)
          +full*.25*pool(u-delay-.579,.198));
 }
`+Mt;function wo(a){return[V(a,et+tt+Lt,[[0,1,78,-1],[0,1,96,1]],8),S(52,a,xo,Y)]}const F=`
 float turning(float index){
   return smoothstep(.253+.148*index,1.131+.241*index,t);
 }
 float paperWind(float x){
   return .57*sin(.932*t-.87*x)+.32*sin(1.733*t+1.24*x)+.11*sin(2.817*t-.671*x);
 }
 float hinge(){
   return .03+.528*sin(3.14159*turning(1.))+.93*royal*exp(-sq((t-1.421)/.262));
 }
 float reading(vec2 p){
   float light=-.695+.81*turning(1.)+.31*paperWind(p.y);
   float axis=p.x+.541*p.y-light;
   return exp(-sq(axis/.361))+.37*exp(-sq((axis-.35)/.136));
 }
`,ko=F+`
 // Pressure widens the ink. The nib travels quickly, the gold wicks out
 // into the fibres a fraction later. A further note catches light on a
 // different part of the line when the last leaf lifts.
 vec3 note(vec2 p,float height,float progress,float scale,float tilt){
   float x=p.x;
   float y=height+tilt*x+.054*sin(4.61*x+.817)+.037*sin(2.14*x-1.313);
   float s=progress-x;
   float flick=sin(4.61*x+2.331);
   float weight=.014+.014*flick+.005*cos(6.2*x);
   float width=.003+weight*scale;
   vec2 uv=vec2(x,p.y-y);
   float wick=noise(uv*vec2(34.71,97.45));
   float hand=uv.y+.0035*(wick-.5);
   width*=.133+.93*smoothstep(-.008,.277,s);
   float fibres=noise(vec2(.12*x+3.91*hand,hand*327.4+1.51*x));
   float bright=pool(s-.053,.116);
   float spill=pool(s-.18,.47);
   float thread=pool(hand,width+.007*wick);
   float core=pool(hand+.004,.0032+width*.183);
   float stain=pool(hand,width+.046+.046*spill);
   float alive=smoothstep(-.106,.138,s)*(1.-smoothstep(.372,1.91,s));
   vec3 bronze=vec3(1.,.341,.087);
   vec3 gold=vec3(1.,.754,.291);
   vec3 quill=vec3(1.,.957,.712);
   vec3 colour=bronze*stain*(.413+.742*spill);
   colour+=mix(bronze,gold,wick)*thread*(.263+1.183*fibres+.82*spill);
   colour+=quill*(1.81*core*bright+1.18*thread*spill*sq(fibres)+.664*bright*stain);
   return colour*alive*scale+quill*pool(hand,.014)*pool(s-.063,.049)*scale;
 }
 vec3 eventAt(vec2 p){
   float air=fbm3(p*vec2(2.62,3.26)+vec2(.045*t,.086*t));
   float hot=hinge();
   float shade=pool(p.x+2.77*turning(1.)-1.491-.186*p.y,.476);
   float halo=pool(p.y-.609-.127*p.x,.26)*pool(p.x+.111,.962);
   vec3 base=vec3(.032,.008,.024)+vec3(.135,.025,.018)*air;
   float idle=full*(.275+.23*paperWind(p.x));
   if(p.y>.0){
     float light=reading(p)*(.313+air)*(.12+idle+hot)*(1.-.91*shade);
     base+=vec3(.917,.319,.076)*smoothstep(.0,.202,p.y)*halo*(light+.293*hot+.41*idle);
     base+=vec3(1.,.637,.316)*sq(halo)*sq(light);
     base*=1.-.864*smoothstep(.729,1.032,p.y);
   }
   if(p.y<.0){
     float ease=smoothstep(.108,.865,t);
     float follow=smoothstep(.92,1.762,t);
     float pressure=.231+.24*hot+.18*paperWind(p.x);
     float fold=pool(p.y+.561-.069*p.x,.142);
     float x=p.x+.284*paperWind(p.y);
     base+=vec3(.761,.14,.029)*fold*(.123+pressure)*(.118+sq(air)+.721*pool(x,.416));
     float after=pool(p.y+.561-.028*p.x-.054*sin(4.61*p.x+.817)-.037*sin(2.14*p.x-1.313),.012);
     base+=vec3(.938,.478,.089)*after*ease*sq(air)*(.079+.66*idle)*pool(x,.697);
     base*=1.-.436*shade*smoothstep(.0,.217,-p.y);
     base+=note(p,-.561,-1.438+4.09*ease,1.,.028);
     if(royal>.5)base+=note(p,-.614,-1.341+4.143*follow,.776,-.067);
     if(t>2.24&&full>.5){
       float time=mod(t-2.24,5.717);
       float next=smoothstep(.62,2.834,time);
       base+=note(p,-.567,-1.391+4.16*next,.441,.018);
       if(royal>.5)base+=note(p,-.608,-1.49+4.21*smoothstep(2.446,3.86,time),.307,-.078);
     }
   }
   return base*(1.-.979*smoothstep(.637,.848,-p.y));
 }
`,Rt=`
 precision highp float;
 uniform float t,full,royal,asp,uOpen,uStrength;
 varying vec3 local;
 varying vec3 n;
 varying vec2 px;
 varying float openBook;
`,qo=Rt+Q+F+`
 // The centreline bends around the spine. The tip lags the root and
 // the far corner leads the near one, changing the projected thickness.
 vec3 pageAt(float u,float v,float rank){
   float q=turning(rank);
   float drag=4.*q*(1.-q);
   float angle=3.14159*(q+drag*(.175*v-.191*u));
   float quiver=.043*paperWind(u+.741*rank-v);
   float excitement=exp(-sq((mod(t+.02,5.717)-3.714-.2*rank)/.711));
   float breeze=(quiver+excitement*.064*royal)*(.41+.71*sq(rank*.5))*full;
   float lift=.924*sin(2.84*u)+.37*u-.153*sin(5.04*u);
   float bound=.494-.874*v;
   float depth=u*sin(angle);
   float slope=.153+.043*rank+.027*drag+breeze;
   float arch=slope*lift-.031*u+.117*depth+.113*sq(sq(u))*drag;
   float x=-.143+.25*v+1.082*u*cos(angle);
   float y=bound+arch+.105*depth+.037*sin(3.14*v)*u;
   return vec3(asp*x,y,depth*.553+.218*arch);
 }
 void main(){
   float u=position.x,v=position.y,i=position.z;
   if((i<.5&&royal<.5)||(i>1.5&&full<.5)){
     gl_Position=vec4(2.,2.,0.,1.);local=n=vec3(0.);px=vec2(0.);openBook=0.;return;
   }
   vec3 a=pageAt(u,v,i);
   vec3 du=pageAt(u+.006,v,i)-pageAt(u-.006,v,i);
   vec3 dv=pageAt(u,v+.007,i)-pageAt(u,v-.007,i);
   n=normalize(cross(du,dv)+vec3(1.e-7));
   px=a.xy/vec2(asp,1.);
   local=position;
   openBook=turning(i);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(px/2.16,0.,1.);
 }
`,zo=Rt+Q+F+`
 void main(){
   float u=local.x,v=local.y,i=local.z;
   float d=max(fwidth(v),.0008);
   vec3 N=normalize(n+vec3(.000001));
   float lit=abs(dot(N,normalize(vec3(-.516,.792,-.373))));
   float back=sin(openBook*3.14159);
   float through=exp(-v*8.131);
   float umbra=exp(-sq((u-.52+.36*openBook-.41*v)/.235));
   float weave=noise(local.xy*vec2(61.,157.));
   float grain=hash21(floor(local.xy*vec2(417.,713.)));
   float rim=1.-smoothstep(.0,.0036+1.45*d,v);
   float glint=exp(-sq((u-.479-.232*paperWind(i)-.327*back)/.139));
   float shade=.176+.297*lit+.214*reading(px)+.237*hinge()+.74*glint;
   float pale=through*(.31+.173*back+.084*i)+.159*lit;
   vec3 paper=mix(vec3(.138,.037,.046),vec3(1.,.879,.571),pale);
   vec3 col=paper*shade*(.371+.163*weave+.074*grain+.928*through);
   col*=1.-.511*umbra;
   col+=vec3(1.,.613,.198)*(.16+.371*lit+1.21*glint)*rim;
   col+=vec3(1.,.884,.601)*through*back*(.41+.54*lit);
   col=softShoulder(col*uStrength,.423);
   float alpha=(1.-smoothstep(.081,.491,v))*(.743+.22*through);
   float margin=1.-smoothstep(.0,.0031+fwidth(u),1.-u);
   float trace=smoothstep(.114,.185,v)*smoothstep(.138,.201,u)*(1.-smoothstep(.831,.921,u));
   float fibre=noise(vec2(26.4*u+2.81*i,39.7*v));
   float ink=exp(-sq(sin(116.*v)*1.61))*(1.-smoothstep(.003,.014,fwidth(v)));
   col*=1.-.67*trace*ink*smoothstep(.343,.614,fibre);
   col+=vec3(.42,.237,.123)*margin*through;
   alpha*=1.-smoothstep(.88,1.017,px.y);
   gl_FragColor=vec4(col,uOpen*alpha);
 }
`;function Ao(a){const t=new J,e=[],l=[],i=43,f=9;for(const s of[0,1,2]){const v=e.length/3;for(let r=0;r<=i;r++)for(let c=0;c<=f;c++){if(e.push(r/i,c/f,s),r===i||c===f)continue;const n=v+r*(f+1)+c,g=n+f+1;l.push(n,g,n+1,n+1,g,g+1)}}t.setAttribute("position",new ut(new Float32Array(e),3)),t.setIndex(l);const p=new C(t,new P({uniforms:a,vertexShader:qo,fragmentShader:zo,transparent:!0,depthWrite:!1,side:dt,forceSinglePass:!0}));return p.frustumCulled=!1,p}const So=F+`
 void main(){
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float flow=fract(b+t*(.047+.063*c));
   float wave=smoothstep(.33+.419*c,1.812+.314*b,t);
   float x=2.274*a-1.02-.33*wave+.107*paperWind(b*9.);
   float y=mix(-.894,1.071,flow)+.087*sin(3.24*b+t*1.31);
   vec2 p=vec2(x,y);
   float dart=smoothstep(.222,.632,t)*(1.-smoothstep(1.21,2.263,t));
   float power=reading(p)*(.39+.834*hinge())+.41*dart;
   p.x-=.397*dart*smoothstep(-.2,.96,p.y);
   float d=.002+.0048*c+.013*step(.904,b);
   float live=smoothstep(.0,.194,flow)*(1.-smoothstep(.823,1.,flow));
   float spark=.213+.18*sin(7.28*a+2.143*t)+power;
   float rank=step(scatter.w,.22+.42*full+.36*royal);
   place(p,vec2(d),.0,vec4(1.,.667+.224*c,.353+.301*c,rank*live*min(1.,spark)));
 }
`,To=`
 void main(){
   float r=dot(corner,corner);
   gl_FragColor=vec4(tint.rgb,tint.a*exp(-4.21*r));
 }
`;function Lo(a){return[Ao(a),S(57,a,So,To)]}const Et=`
  float carry(float age,float mass,float reverse){
    float a=smoothstep(.025,.53+.31*mass,age);
    float b=smoothstep(.695+.237*mass,1.56+.37*mass,age);
    return a*(1.34+.27*mass)-reverse*b*(2.37-1.52*mass);
  }
  float tailWind(float age){
    return .124*age+.132*sin(1.17*age)+.042*sin(2.02*age+.33);
  }
`,Mo=Et+`
  // Backlit edge of a rolling dust front. Fold the material along its
  // normal before sampling fine striations, so no lines glide over it.
  vec3 lee(vec2 p,float advance,float bank,float strength){
    float q=p.x-advance;
    float id=bank*4.68;
    float crest=bank>.5?-.53+.21*p.x+.144*sin(2.9*q+1.78):.63-.19*p.x+.112*sin(2.21*q+.86);
    float h=p.y-crest;
    float swirl=fbm3(vec2(1.36*q+id,5.8*h+.13*t));
    float curl=.064*sin(4.7*q+7.9*swirl+id)+.28*(swirl-.45);
    float d=h+curl;
    float rib=fbm3(vec2(2.88*q+1.2*swirl,16.*d+id));
    float lip=d+.096*(rib-.4);
    float wall=1.-smoothstep(-.29,.11,lip);
    float haze=pool(d,.235)*(.47+.93*swirl);
    float fold=pool(lip,.044+.041*rib)*(.46+.93*rib);
    float mica=noise(vec2(6.2*q+id,58.*lip+rib*3.9));
    float sandDust=noise(vec2(q*8.71-35.11*h,q*19.54+14.7*h));
    float grain=pool(lip+.05,.12)*smoothstep(.33,.91,mica)*(.48+rib);
    vec3 shadow=vec3(.105,.034,.029)*wall*(.2+.82*rib);
    return shadow+strength*(vec3(.61,.168,.046)*haze+
      vec3(1.,.47,.124)*(fold*(.56+.24*sandDust)+grain*.69+.19*pool(lip,.163)*sq(sandDust))+vec3(1.,.758,.398)*pool(lip,.015)*rib*.8);
  }
  vec3 eventAt(vec2 p){
    float s=tailWind(t);
    float run=carry(t,.07,royal);
    float rush=pulse(.35,.235);
    float back=royal*pulse(1.026-.141*p.x,.263);
    float late=full*smoothstep(1.93,3.,t);
    float breeze=late*sq(sq(.5+.5*sin(1.29*t+2.27*p.x+1.4)));
    float haze=noise(vec2(1.82*p.x-.34*s,5.32*p.y+.14*s));
    float high=smoothstep(.19,.96,p.y);
    vec3 c=mix(vec3(.072,.019,.040),vec3(.014,.084,.134),high)*(.76+.42*haze);
    vec2 v=(p-vec2(-.54,.787))*vec2(asp,1.);
    float r=length(v);
    float air=(.56+.26*haze+.67*rush+1.11*back+.29*breeze);
    float tail=.83*run-.69*(s-.22)*late;
    float veil=fbm3(vec2(1.43*(p.x-tail),4.7*(p.y+.202*p.x)+.12*t));
    float shaft=pool(v.y+.53*v.x+.049*(veil-.46),.099+.38*abs(v.x));
    c+=vec3(1.,.552,.204)*(.5*shaft*veil+.42*exp(-4.24*r))*air;
    c+=vec3(1.,.82,.56)*exp(-17.*r)*air*1.45;
    vec3 top=lee(p,tail,0.,.34+.38*rush+.68*back+.19*breeze);
    c+=top*(.51+.73*veil)*(.7+.3*high);
    c+=vec3(.76,.292,.096)*pool(p.y+.012+.39*p.x+.48*veil-.23,.20)*(.21+.54*back+.27*rush)*veil;
    if(full>.5){
      float bottom=carry(t-.12,.44,royal);
      c+=lee(p,.614*bottom-.44*s*late,1.,.264+.46*pulse(.67,.22)+.57*back+.18*breeze)*(.74+.54*veil);
      // A dry, grounded undersurface with only grazing reflections.
      float sand=p.y+.741-.098*sin(2.73*p.x+.51)-.027*haze;
      float grit=noise(vec2(p.x*4.95+19.*sand,p.x*8.13-17.*sand));
      c=mix(c,vec3(.104,.043,.041)*(.504+.26*haze+.074*grit),1.-smoothstep(-.008,.042,sand));
      c+=vec3(.96,.476,.136)*exp(-abs(sand)*38.)*(.135+.19*grit)*(.41+.74*back+.41*breeze);
    }
    return c*(1.-.91*smoothstep(.62,1.,-p.y));
  }
`,Ro=Et+`
 void main(){
   float a=scatter.x,b=scatter.y,h=scatter.z;
   float mass=b*b;
   float nearBank=step(.58,h);
   float count=.34+.32*full+.34*royal;
   float age=t-.13*h-.066*a;
   float shift=carry(age,mass,royal);
   float speed=(carry(age+.01,mass,royal)-shift)*100.;
   float x=-1.75+1.94*a+shift;
   float y=mix(.72-.152*x,-.58+.13*x,nearBank);
   y+=.186*sin(9.1*h+1.3*x)+.29*(h-.5)+.033*sin(11.*b+2.4*age);
   y-=mass*.42*sq(max(0.,age-.39));
   float flash=sq(sin(13.42*a+8.34*h+age*(4.1+6.1*b)));
   float k=smoothstep(.04,.27,age)*(1.-smoothstep(1.32,2.24,age));
   float radius=.00197+.00308*mass+.0013*a;
   if(scatter.w<.26&&full>.5){
     // Background grit runs continuously. Birth and death happen at
     // zero opacity, including the grains along the lower lip.
     float phase=fract(3.31*h+.63*b+.143*t+.073*tailWind(t));
     float lower=step(.39,b);
     x=1.48-2.96*phase;
     float ground=-.708+.098*sin(2.73*x+.51);
     y=mix(.758+.232*(a-.5)-.14*x+.053*sin(8.*phase+17.*a),ground+.062*a+.096*abs(sin(9.*phase+2.91*h))*(1.-mass),lower);
     float eddy=sq(sq(.5+.5*sin(t*1.29+2.27*x+1.4)));
     k=sin(phase*3.14159)*(.27+.39*eddy+.2*flash);
     radius*=.83;
     speed=-.41;
   }
   if(scatter.w>.87){
     // A few defocused grains cross the edges later than the fine veil.
     x=.852+.314*sin(3.78*age+16.*a)+.46*(age-1.);
     x*=h>.52?1.:-1.;
     y=.76-.94*a-.82*sq(age-.72)+.067*sin(13.*h+age);
     radius*=2.17;
     k*=.59;
   }
   if(scatter.w>count) k=0.;
   vec3 tone=mix(vec3(.61,.208,.064),vec3(1.,.917,.59),flash*.72+a*.28);
   place(vec2(x,y),vec2(radius+.00083*abs(speed),radius),mix(-.15,.14,nearBank)+.187*sin(7.*h+t),vec4(tone,k*(.51+.61*flash)));
 }
`,Eo=`
 void main(){
   float d=dot(corner,corner);
   gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.015,.96,d)));
 }
`;function Co(a){return S(488,a,Ro,Eo)}const Po=`
  vec2 touchWater(vec2 p,vec2 at,float age,float force){
    if(age<-.21||age>1.6)return vec2(0.);
    vec2 v=(p-at)*vec2(asp,2.82);
    float d=length(v);
    float a=max(0.,age);
    float width=.012+.014*a;
    float r=d-.52*a;
    float live=smoothstep(.0,.078,a)*(1.-smoothstep(.24,1.59,a));
    float rim=pool(r,width)+.43*pool(r+.061,width*1.22);
    float pit=pool(r+.025,width*1.37)+.26*pool(r+.083,width);
    return force*vec2((rim-pit)*live-.9*pool(d,.065)*pool(age,.077),
      rim*live*(.54+.46*abs(v.y)/max(.001,d)));
  }
`,Ct=`
  vec2 rootAt(float time){
    float pull=smoothstep(.432,.87,time);
    return vec2(.19+.43*pull,-.622+.052*pull);
  }
  float fringe(float s){
    return .53+.112*sin(10.*s+1.22)+.077*sin(21.*s)+.052*cos(37.*s+1.)+.227*exp(-sq((s-.13)*4.4));
  }
  vec2 crown(float s,float rise){
    float scale=.26+.23*full+.16*royal;
    float k=fringe(s)*rise;
    float x=(.27+.27*s)*k+.119*sin(3.19*k)-.031*k*k;
    return vec2(.19*s+x,scale*k);
  }
  float peel(float time){
    return smoothstep(.568,.959,time)*(1.-smoothstep(.97,1.34,time));
  }
  float lands(float group){return 1.456+.344*group;}
  vec2 poolAt(float group){return mix(vec2(.785,-.577),vec2(.246,-.644),group);}
`,Wo=mt+Po+Ct+`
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
  vec3 drawLip(vec2 p){
    float rise=peel(t);
    if(rise<.002||p.y<-.647||p.x<.12)return vec3(0.);
    vec2 q=p-rootAt(t);
    float scale=.26+.23*full+.16*royal;
    float k=clamp(q.y/(scale*rise),0.,1.1);
    if(k>1.02)return vec3(0.);
    // Invert the drag to find the local width along this film.
    float v=k*rise;
    float s=(q.x-.27*v-.119*sin(3.19*v)+.031*v*v)/(.19+.27*v);
    float corrugation=.028*sin(s*18.+k*9.)+.036*sin(s*7.1-k*14.);
    s+=corrugation;
    float h=fringe(s);
    float rim=k-h;
    float edge=.86-s*s;
    float uv=noise(vec2(s*8.+2.6*k,4.*k+1.6*t));
    float breakup=smoothstep(.869,1.27,t);
    float body=smoothstep(-.11,.08,edge)*(1.-smoothstep(-.08,.014,rim));
    float membrane=smoothstep(-.11,.074,uv-.69*breakup-.48*k+.31);
    float fold=.5+.5*sin(s*23.+2.*sin(s*12.+k*4.)+7.*uv-4.9*k);
    float silk=pool(rim,.021)+.32*pool(rim,.079)+.73*pool(edge,.065);
    vec3 light=vec3(.106,.52,.68)*(.087+.39*uv)+vec3(.72,.964,1.)*(silk+.97*sq(sq(fold))*sq(uv+.27));
    return light*body*membrane*smoothstep(-.04,.046,q.y)*smoothstep(.02,.29,rise);
  }
  vec3 eventAt(vec2 p){
    float horizon=-.352+.017*p.x;
    float deep=horizon-p.y;
    float lift=full*pulse(.984,.343);
    float echo=royal*pulse(1.668,.249);
    vec3 c=highWater(p);
    c+=vec3(.147,.516,.72)*pool(deep,.125);
    // Spray catches the same low morning sun as the broken reflection.
    float gap=pool(p.y-.72+.17*p.x,.17);
    float ray=pool(p.x+.56-.86*(.78-p.y),.36);
    c+=vec3(1.,.855,.526)*(lift*.65+echo*.28)*gap*(.25+.73*ray);
    if(deep>-.048){
      vec2 root=rootAt(t);
      vec2 a=touchWater(p,rootAt(0.),t-.14,.55)+touchWater(p,rootAt(0.),t-.351,.68);
      a+=touchWater(p,rootAt(.87),t-.717,1.28);
      if(full>.5){
        a+=touchWater(p,poolAt(0.),t-lands(0.),.89);
        a+=royal*1.17*touchWater(p,poolAt(1.),t-lands(1.),1.);
        float n=t-3.33;
        float cycle=mod(n,4.69);
        float x=.56*sin(5.97+floor(n/4.69)*2.4);
        a+=touchWater(p,vec2(x,-.609),cycle,.69)*smoothstep(.0,.047,cycle);
        a+=royal*touchWater(p,vec2(x-.08,-.62),cycle-.23,.58);
        float farCycle=mod(n+1.92,6.31);
        a+=royal*touchWater(p,vec2(-.774,-.542),farCycle,.48)*smoothstep(.0,.067,farCycle);
      }
      vec2 tail=p-root;
      float cut=pool(tail.y-.122*tail.x,.014+.021*abs(tail.x))*pool(tail.x,.39)*pulse(.642,.205);
      a+=vec2(-.83,.86)*cut;
      float nearD=max(deep,.045);
      vec2 uv=vec2(asp*p.x*5.15,(deep+.011*a.x)*44.)/(nearD+.46);
      // Project a continuous surface, then filter the short waves at the
      // horizon. Slope variations are oblique to the long reflections.
      vec2 g=glints(uv,.21*t);
      float swell=noise(uv*vec2(1.91,.85)+vec2(-.27*t,.39*t));
      vec2 fine=mat2(.859,.512,-.512,.859)*(uv*vec2(3.5,2.78));
      float attenuation=smoothstep(.027,.21,nearD);
      float facets=mix(.5,noise(fine+vec2(.21*t,swell-.18*t)),attenuation);
      float slope=g.x*.42+swell*.34+facets*.24;
      float path=pool(p.x+.57+.39*(g.x-.5),.151+nearD*.77);
      float sparkle=smoothstep(.54,.81,slope+.046*g.y);
      float reflection=path*(.167+.2*g.x+sparkle*(1.26+.32*lift));
      vec3 water=mix(vec3(.006,.048,.108),vec3(.011,.314,.426),smoothstep(.25,.77,slope));
      water+=vec3(.103,.46,.651)*(sparkle*.7+g.y*.047)+vec3(.997,.879,.623)*reflection;
      water=water*max(.16,1.+.87*a.x)+vec3(.52,.94,1.)*a.y*(.27+.99*slope);
      c=mix(c,water,smoothstep(-.048,.044,deep));
    }
    c+=drawLip(p);
    c+=vec3(.28,.83,1.)*pulse(.917,.234)*pool(p.x-.89,.223)*pool(p.y+.32,.46)*full*.54;
    return c*(1.-.91*smoothstep(.61,.987,-p.y));
  }
`,Do=Ct+`
 void main(){
   float a=scatter.x,b=scatter.y,h=scatter.z;
   float rank=scatter.w,group=step(.56,rank);
   float s=1.64*a-.78;
   float launch=.685+.28*sqrt(b);
   vec2 start=rootAt(launch)+crown(s,peel(launch));
   float age=clamp((t-launch)/(lands(group)+.13*(h-.5)-launch),0.,1.);
   float bow=age*(1.-age);
   vec2 dest=poolAt(group)+vec2(.3,.059)*(vec2(b,a)-.5);
   vec2 p=mix(start,dest,age)+bow*vec2(.78*(a-.37),.3+.99*h);
   float fade=smoothstep(.0,.08,age)*(1.-smoothstep(.94,1.,age));
   float size=.00254+.0094*sq(h);
   float spec=.5+.5*sin(10.*age+6.28*h);
   if(rank>.155+.405*full+.44*royal)fade=0.;
   place(p,size*vec2(1.,1.17+.42*abs(age-.42)),-.27+.63*(a-.5),vec4(.49+.32*spec,.91,1.,fade));
 }
`,Fo=`
 void main(){
   float d=length(corner);
   float rim=exp(-sq((d-.71)*7.3));
   float glint=exp(-11.*dot(corner-vec2(-.26,.38),corner-vec2(-.26,.38)));
   float reflection=exp(-sq((corner.y+.51)*4.8));
   vec3 c=tint.rgb*(.24+.59*rim+.59*reflection)+vec3(1.,.98,.87)*glint;
   gl_FragColor=vec4(c,tint.a*(.54+.46*rim)*(1.-smoothstep(.73,.98,d)));
 }
`;function Io(a){return S(71,a,Do,Fo)}const Oo=`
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
`,Bo=Oo+`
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
  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float slide=.21*t+.42*smoothstep(.18,1.63,t);
    vec2 air=vec2(x*asp,y);
    float eddy=fbm3(air*vec2(3.2,5.9)+vec2(.22*slide,-.13*slide));
    float mist=fbm3(air*vec2(7.8,6.1)+vec2(slide,3.1*eddy-.27*t));
    float floorY=-.446-.063*x*x;
    float stage=smoothstep(floorY-.037,floorY+.056,y);
    float vapor=mist*(.43+.83*eddy);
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
`,ot=K+`
 uniform vec4 uDemo,uStudy,uRecall,uOne,uTwo;
 vec4 handAt(float k){return mix(uDemo,uRecall,k);}
 vec4 poseAt(float k){return mix(uOne,uTwo,k);}
 float clockAt(float k){return max(0.,t-.355*k);}
 float awake(float k){return smoothstep(.015,.42,clockAt(k));}
 float shortRoom(){return smoothstep(.63,.81,uCrest.y);}
 vec2 spot(float k){
   vec4 m=poseAt(k),hand=handAt(k);
   float a=clockAt(k),s=k*2.-1.;
   float idle=a*1.43+2.51*k;
   float narrow=shortRoom();
   float head=mix(.746,.885,narrow);
   float x=asp*(s*.457+.069*m.x+.103*hand.x+.027*sin(idle));
   float y=head+(.028*m.y+.033*hand.y+.014*sin(idle*.883)+.01*s-.126*(1.-awake(k)))*(1.-.61*narrow);
   return vec2(x,clamp(y,head-.051,head+.042-.028*narrow));
 }
 float angleAt(float k){
   return .64*poseAt(k).x-.17+.62*handAt(k).x+.111*sin(1.24*clockAt(k)+k*.82);
 }
 float shineAt(float k){
   vec4 m=poseAt(k);
   return awake(k)*(.69+.41*max(0.,m.w)+.42*handAt(k).z+.21*royal+.081*sin(2.03*clockAt(k)));
 }
 vec3 pigment(float k){
   float returnTurn=royal*smoothstep(.02,.89,-poseAt(k).x);
   float borrowed=mix(k,1.-k,.55*returnTurn);
   return mix(vec3(1.,.167,.038),vec3(.024,.655,1.),borrowed);
 }
`,$o=ot+`
 vec3 satinLight(vec2 q,float k,float cloud){
   vec2 a=spot(k),v=q-a;
   vec4 m=poseAt(k);
   vec3 hue=pigment(k);
   float lamp=shineAt(k)*uFront;
   float shaft=pool(v.x+v.y*(.13+.24*m.x),.107+.098*abs(v.y));
   float side=pool(abs(q.x)-asp*.972,.103);
   float fleck=pool(length(v),.112);
   float haze=pool(length(v),.289)*(.176+cloud*.34);
   vec3 c=hue*(haze+.41*fleck+.26*shaft*(.12+cloud)*smoothstep(-.84,-.06,v.y));
   c+=hue*side*cloud*(.143+.317*royal)*pool(q.x-a.x,.286);
   if(q.y<-.18){
     // A single piece of velvet gathers light in different folds as
     // the speaker turns. The reflection can linger after a sudden stop.
     float x=q.x-a.x-.068*m.x-.12*uStudy.x;
     float depth=(-q.y-.405-.119*shortRoom());
     float u=x+.118*depth*sin(9.71*q.x+1.13*t)+.042*cloud;
     float p=18.*u+1.3*sin(u*13.+.61*t)+depth*(7.*k-4.)+.7*sin(t*.57)+.49*cloud;
     float shimmer=pool(sin(p),.439)+.24*pool(sin(1.62*p+1.16),.27);
     float fall=pool(depth-.192,.187)*pool(u,.185+.064*royal);
     vec3 silk=mix(hue,vec3(1.,.89,.63),.27*shimmer);
     c+=silk*fall*(.28+.43*royal)*(.19+shimmer)*(.42+.56*cloud+.57*m.w+.3*uStudy.z);
   }
   return lamp*c;
 }
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float sky=fbm3(q*vec2(4.7,4.1)+vec2(.063*t,-.094*t));
   vec3 c=vec3(.008,.006,.034)+vec3(.112,.06,.155)*sq(sky);
   c+=satinLight(q,0.,sky);
   if(full>.5)c+=satinLight(q,1.,sky);
   else c+=vec3(.72,.45,.15)*pulse(.83,.22)*pool(length(q-spot(1.)),.064);
   return c*(1.-smoothstep(.869,1.031,abs(p.y)));
 }
`,Pt=`
 precision highp float;
 uniform float t,asp,full,royal,uOpen,uStrength;
 varying vec3 world;
 varying vec4 stitch;
 varying vec4 dye;
`,Ho=Pt+ot+`
 attribute vec2 costume;
 void main(){
   float k=costume.x,part=costume.y;
   float u=position.x,v=position.y;
   float s=position.z;
   float a=clockAt(k);
   vec4 m=poseAt(k),hand=handAt(k);
   float bend=.45+.39*sin(3.71*a+.57*k-1.44*u);
   float folded=.13+.53*m.z+.14*bend+.13*hand.z;
   float rot=angleAt(k);
   float grain=sin(v*5.9+.78*s+u*2.);
   vec3 p;
   if(part<.5){
     float arc=u*3.14159;
     float span=sin(arc);
     float width=.066+.306*span;
     float reach=(.939+.112*v-.073*v*v)*span;
     float bow=.15+.078*sin(2.33*a+u*3.14);
     p=vec3(s*(.056+reach),span*(bow+.124*s)+v*width,
            -.361*sin(arc*2.)*span+.06*grain*(1.-.61*span)+.104*v*v);
     float flap=folded*(1.45+.18*s)+.083*sin(2.*a-arc);
     p.xz=mat2(cos(flap),s*sin(flap),-s*sin(flap),cos(flap))*p.xz;
     p.y+=.194*span*folded+.02*grain*span;
   }else if(part<1.5){
     float d=u*(.835+.08*s-.135*(1.-abs(v)));
     float wave=sin(4.45*u-a*3.52+s);
     float offset=.089*sin(u*4.71-.6)+.116*wave;
     p=vec3(s*(.057+d*(.54+offset))+.24*d*(m.x+hand.x)+v*(.092+.082*d),
       -.047-d*(.85+.061*wave)+.071*v*s,.066*grain+.24*d*wave-.163-.114*d);
   }else{
     float b=(u-.5)*2.;
     p=vec3(.157*b*(1.-.13*v*v),.203*v*(1.-.166*b*b),.266-.129*(b*b+v*v)+.019*sin(4.3*v));
   }
   float radius=min(asp*.337,.143)*(.79+.21*royal)*(.69+.31*awake(k))*(1.-.451*shortRoom());
   float cs=cos(rot),sn=sin(rot);
   p.xy=mat2(cs,sn,-sn,cs)*p.xy;
   world=p*radius;
   vec2 q=spot(k)+world.xy;
   stitch=vec4(u,v,part,k);
   dye=vec4(pigment(k),shineAt(k));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(q/vec2(asp,1.)/2.16,world.z,1.);
 }
`,jo=Pt+`
 uniform float uFront;
 void main(){
   float u=stitch.x,v=stitch.y,part=stitch.z,k=stitch.w;
   vec3 n=cross(dFdx(world),dFdy(world));
   n*=inversesqrt(max(1.e-20,dot(n,n)));
   n*=n.z<0.?-1.:1.;
   float lit=max(0.,dot(n,vec3(-.34,.578,.738)));
   float spec=pow(max(.0001,dot(n,vec3(-.15,.359,.921))),23.);
   float fres=1.-abs(n.z);
   float trim=1.-smoothstep(.011,.014+clamp(fwidth(v),.03,.119),abs(abs(v)-.815));
   float hem=smoothstep(.9,.994,abs(v));
   float damask=.5+.5*sin(18.9*u+1.5*sin(6.28*v)+1.51*t);
   vec3 base=mix(vec3(.58,.007,.09),vec3(.019,.18,.49),k);
   vec3 satin=mix(dye.rgb,mix(vec3(1.,.638,.293),vec3(.429,1.,.85),k),.39+.36*damask);
   float fold=sin(v*5.2+.66*sin(5.3*u)+.67*u+sin(t*.91+u*2.3));
   vec3 col=base*(.26+.59*lit)+satin*(.193+.526*lit*lit+.286*fres+.145*fold);
   col+=vec3(1.,.942,.87)*(.265+.163*lit)*exp(-36.*(fold-.83)*(fold-.83));
   col+=mix(satin,vec3(1.),.72)*(.66*spec+.29*fres*fres);
   vec3 border=mix(vec3(1.,.736,.32),dye.rgb,.54*clamp(1.-(k>.5?dye.b:dye.r),0.,1.))*(.55+.42*lit+.541*spec);
   col=mix(col,border,.59*trim+.78*hem);
   if(part>1.5)col=border*.92+vec3(.28,.218,.122)*spec;
   float alpha=uFront*uOpen*min(1.,dye.a*1.65)*mix(1.,full,k);
   gl_FragColor=vec4(min(vec3(1.),col*(.76+.214*dye.a)),alpha*.94);
 }
`;function _o(a){const t=[],e=[],l=[];for(const s of[0,1])for(const v of[1,0,2])for(const r of v===2?[1]:[-1,1]){const c=v===2?10:28,n=v===2?12:16,g=t.length/3;for(let u=0;u<=c;u++)for(let k=0;k<=n;k++){const w=g+u*(n+1)+k;t.push(u/c,2*k/n-1,r),e.push(s,v),u<c&&k<n&&l.push(w,w+n+1,w+1,w+1,w+n+1,w+n+2)}}const i=new J;i.setAttribute("position",new st(t,3)),i.setAttribute("costume",new st(e,2)),i.setIndex(l);const f=new P({uniforms:a,transparent:!0,depthWrite:!1,side:dt,vertexShader:Ho,fragmentShader:jo});f.forceSinglePass=!0;const p=new C(i,f);return p.frustumCulled=!1,p}const No=ot+`
 void main(){
   float i=floor(scatter.w*27.);
   float k=mod(i,2.)*full;
   float a=scatter.x,b=scatter.y,c=scatter.z;
   float f=i<9.?fract(b+.155*t*(.76+.4*c)):clamp((clockAt(k)-.22-.44*a)/1.39,0.,1.);
   vec2 point=spot(k)+vec2((b-.5)*(.19+f*.26),-.18*f+.068*c+.035*sin(4.5*f+6.28*b));
   float size=.006+.015*a*a;
   float amp=uFront*sq(sin(3.14159*f))*(.17+.802*shineAt(k));
   place(point/vec2(asp,1.),size*vec2(.61,1.41),3.*b+f,vec4(mix(pigment(k),vec3(1.),.57),amp));
 }
`;function Go(a){return[S(27,a,No,R),_o(a)]}const Wt=K+`
 uniform vec4 uDemo,uStudy,uRecall;
 vec4 learn(float rank){
   vec4 hand=rank<.5?uDemo:(rank<1.5?uStudy:uRecall);
   float age=t-(rank<.5?0.:rank<1.5?.204:.423);
   float rise=smoothstep(.094,.681,age);
   float turn=smoothstep(.747,1.308,age);
   float land=smoothstep(1.16,1.84,age);
   float accent=exp(-sq((age-.57)/.304))+.624*exp(-sq((age-1.124)/.251));
   float rest=smoothstep(1.27,2.33,age);
   float lx=-.47+1.14*rise-1.12*turn+.45*land;
   float ly=.62*rise-.92*turn+.30*land;
   float idle=age*(.727+.139*rank)+2.438*rank;
   vec2 pose=hand.xy*(.34+.66*rest)+vec2(lx,ly)+.079*vec2(sin(idle),cos(.91*idle));
   float light=accent+.64*hand.z+full*rest*(.223+.152*sq(.5+.5*sin(idle)));
   return vec4(pose,light,hand.z);
 }
 vec2 stageAt(float rank){
   float head=clamp(.706+.56*(uCrest.y-.585),.658,.811);
   float foot=clamp(-.652+.59*(uLip.y+.474),-.789,-.604);
   if(rank<.5)return vec2(-.481*asp,head);
   if(rank<1.5)return vec2(.427*asp,head+.045);
   return vec2(-.196*asp,foot);
 }
 vec2 drift(vec4 g){return vec2(.214*asp*g.x,.116*g.y);}
`,Vo=Wt+`
 vec3 silk(vec2 q,float rank,vec3 deep,vec3 bright){
   vec4 g=learn(rank);
   vec2 w=q-stageAt(rank)-drift(g);
   float signY=rank>1.5?-1.:1.;
   float angle=.537*g.x+.241*g.y+(.22-.263*rank)*signY;
   float sn=sin(angle),cs=cos(angle);
   vec2 r=vec2(dot(w,vec2(cs,sn)),signY*dot(w,vec2(-sn,cs)));
   float span=asp*(rank>1.5?.637:.438);
   float x=r.x/span;
   float phase=.517*t+rank*2.55;
   float sway=.013*sin(phase+3.61*x)+.051*sin(2.087*x+.96*g.x);
   float y=r.y+.139*x*x-sway;
   float fold=fbm3(vec2(1.625*x+.17*phase,5.13*y-.38*phase)+rank*9.21);
   float ridge=y+.066*(fold-.465)+.028*sin(3.411*x+phase);
   float wisp=noise(vec2(3.04*x+fold,52.6*ridge+phase));
   float ruffle=ridge+.009*(wisp-.5);
   float b=pool(x,.947);
   float roll=pool(x-.32*g.x+.22*sin(phase),.419);
   float core=pool(ruffle,.023+.028*fold);
   float lip=pool(ruffle-.019*fold,.004+.008*roll);
   float lining=pool(ruffle+.07+.039*x-.073*fold,.029)*pool(x+.49,.679);
   float light=pool(ruffle,.112)*(.261+.501*fold);
   float weave=(.212+1.01*sq(wisp))*(.278+1.14*roll+g.w*.41);
   vec3 tone=mix(deep,bright,smoothstep(-.357,.756,x+.584*fold));
   vec3 c=tone*(light+core*(.38+1.02*weave)+.53*lining);
   c+=mix(bright,vec3(1.,.922,.82),.57)*(.386*core+.767*lip)*weave;
   c+=deep*.376*pool(y+.082,.163);
   return c*b*(g.z+.07*full)*(.85+.22*royal);
 }
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float haze=fbm3(q*vec2(3.76,4.96)+vec2(.029*t,-.037*t));
   vec3 c=vec3(.009,.009,.041)+vec3(.086,.091,.192)*sq(haze);
   float visible=1.-smoothstep(.84,1.042,abs(p.y));
   if(p.y>.143){
     vec3 first=silk(q,0.,vec3(1.,.045,.095),vec3(1.,.648,.13));
     c+=uFront*first;
     if(full>.5){
       c+=uFront*silk(q,1.,vec3(.039,.255,.927),vec3(.153,1.,.68));
     }else{
       vec2 point=q-stageAt(1.)-drift(learn(1.));
       c+=uFront*vec3(.141,.742,.863)*pulse(.809,.181)*pool(length(point),.053);
     }
   }
   if(p.y<-.068&&royal>.5){
     c+=uFront*silk(q,2.,vec3(.378,.083,.878),vec3(1.,.264,.517));
   }
   vec3 sheen=mix(vec3(.114,.019,.149),vec3(.026,.162,.181),smoothstep(-.55,.28,p.x));
   c+=full*sheen*sq(haze)*(.59+.426*sin(p.y*6.13+.781*t+3.72*haze))*pool(abs(p.x)-.891,.23);
   return c*visible;
 }
`,Yo=Wt+`
 void main(){
   float i=floor(scatter.w*27.);
   float k=mod(i,1.+full+royal);
   float a=scatter.x,b=scatter.y,c=scatter.z;
   vec4 g=learn(k);
   float dt=t-.205*k;
   float release=clamp((dt-.19-.388*a)/1.477,0.,1.);
   bool rest=i<9.;
   float f=rest?fract(b+.151*dt*(.73+.541*c)):release;
   vec2 v=vec2(.416*(b-.48)+.057*sin(4.63*f+6.13*c),(.15+.129*a)*(f-.447));
   vec2 point=stageAt(k)+.783*drift(g)+v;
   vec3 ink=k<.5?vec3(1.,.57,.22):k<1.5?vec3(.41,.92,.91):vec3(1.,.52,.938);
   float size=.006+.016*sq(a);
   float amp=uFront*sq(sin(3.14159*f))*(.21+.937*g.z);
   place(point/vec2(asp,1.),size*vec2(.66,1.28),2.3*b+f,vec4(ink,amp));
 }
`;function Uo(a){return[S(27,a,Yo,R)]}const Dt=K+me+`
 float airborne(float age){
   float f=clamp((age-.089)/1.163,0.,1.);
   return heightAt(f,4.,4.);
 }
 vec2 firePath(float f){
   vec2 edge=uLip.xy;
   vec2 top=uCrest.xy;
   float roof=min(.892,max(top.y+.169,.792));
   vec2 start=vec2(max(-asp*.899,edge.x-.023),edge.y+.047);
   float rise=smoothstep(.557,1.232,f);
   return vec2(mix(start.x,top.x,rise),mix(start.y,roof,f));
 }
`,Xo=Dt+ge+ye+`
 const vec3 rust=vec3(.945,.083,.016);
 const vec3 warm=vec3(1.,.428,.038);
 const vec3 hot=vec3(1.,.902,.497);
 vec3 crown(vec2 q,float wind){
   float time=exhaust(t,.386);
   float up=airborne(t),down=airborne(t-.183);
   float rest=smoothstep(1.41,2.718,t)*full;
   float slow=.5+.5*sin(.916*t+2.656*wind);
   float flick=pulse(.411,.336);
   vec2 origin=firePath(0.);
   float high=firePath(1.).y-origin.y;
   float h=(q.y-origin.y)/max(.235,high);
   float r=clamp(h,0.,1.);
   float peak=mix(.195+.143*wind,up,full);
   float tail=mix(.081,down,full);
   float curl=.059*sin(4.713*r+1.481*time)+.025*sin(7.5*h-.761*time);
   float offset=(q.x-firePath(r).x)-r*(.031+curl+.093*(down-up));
   float flame=full*(.751*pulse(.589,.428)+.544*pulse(.984,.284));
   float life=flick+flame+.408*rest*(.367+.588*slow);
   float width=.063+.11*r+.028*flame;
   float arg=offset/width;
   vec4 e=eddies(arg*.39,h*.676,time*.316,.264);
   float fold=2.46*e.w+.123*sin(7.16*h+3.934*e.x);
   float tooth=.179*(e.y-.427)+.144*(e.x-.42);
   float heat=pool(h-peak-tooth,.165+.136*full)*(.513+sq(e.x+.24));
   float plume=smoothstep(-.18,.182,h)*(1.-smoothstep(tail-.222,tail+.236,h-tooth));
   float tip=pool(fold,.739)*(.44+.77*e.x);
   float silk=pool(fold-.286,.184+.34*e.y)*(.183+.91*e.z);
   float flameEdge=pool(fold+.52-.37*e.y,.122+.12*e.x)*(.086+.844*e.z);
   float burn=(heat+.81*plume)*life;
   vec3 fire=rust*(.593*pool(fold,1.36)+tip)+warm*(.58*tip+silk)+hot*(.589*flameEdge+.399*silk*heat);
   vec3 c=fire*burn;
   // A curling after-flame stays above the lip well past the catch.
   float breath=pool(h-.772-.235*slow-tooth,.265)*rest;
   c+=fire*breath*(.228+.386*slow+.125*royal);
   vec2 rim=atPrint(q,uLip);
   float hit=full*pulse(1.249,.164);
   float touch=pool(rim.y-.045-.492*rim.x,.03+.057*hit)*pool(rim.x,.095);
   c+=touch*(warm+.744*hot)*(.284+.481*slow+1.594*hit);
   c+=rust*pool(length(vec2(rim.x,rim.y-.065)),.239)*(.367*life+.872*hit);
   return c;
 }
 vec3 rebound(vec2 q,float air){
   float side=smoothstep(-.31,.234,q.x);
   float d=q.y+.615+.016*sin(t*.86+2.938*q.x);
   float fold=d-.647*sq(q.x-.069)+.068*(air-.48);
   float time=t-1.206-.263*side-.673*(q.x+.261);
   float rest=smoothstep(1.628,2.954,t);
   float reach=smoothstep(-.163,.119,time);
   float swell=reach*pool(time-.212,.305);
   float phi=.091*t+.243*reach;
   vec2 v=vec2(2.92*q.x-.724*phi,6.11*fold-phi);
   float smoke=fbm3(v+air*1.93);
   float tongue=fbm3(v*2.34+vec2(smoke*2.97,-.657*phi));
   float twist=fold+.126*(smoke-.51)+.038*(tongue-.45)+.097*pool(time-.024,.183);
   float wave=pool(twist,.075)*(.36+.781*smoke);
   float lip=pool(twist+.035*(smoke-.47),.021)*(.146+.85*sq(tongue));
   float drift=.5+.5*sin(1.367*t+5.49*q.x+4.137*smoke);
   float idle=rest*(.096+.411*sq(drift));
   float flicker=.148+.879*sq(.32+tongue);
   vec3 c=(rust*wave+warm*(.47*wave+lip)+hot*lip*.584)*flicker*(idle+1.259*swell);
   c+=rust*(idle+.534*swell)*pool(fold,.187)*(.344+sq(smoke));
   return c;
 }
 vec3 eventAt(vec2 p){
   vec2 q=p*vec2(asp,1.);
   float air=fbm3(q*3.42+vec2(.086,-.132)*t);
   vec3 c=vec3(.022,.008,.011)+vec3(.109,.043,.055)*sq(air);
   if(p.y>-.127)c+=uFront*crown(q,air);
   if(royal>.5&&p.y<.044)c+=uFront*rebound(q,air);
   c+=rust*sq(air)*(.131+.697*pulse(1.31+.312*q.x,.224)*full)*pool(p.x+.882,.262);
   return c*(1.-.966*smoothstep(.844,1.039,abs(p.y)));
 }
`,Ko=Dt+`
 void main(){
   float i=floor(scatter.w*48.);
   float a=scatter.x,b=scatter.y,c=scatter.z;
   bool base=royal>.5&&mod(i,3.)>1.5;
   bool rest=i<12.;
   float f=rest?fract(a+t*(.212+.175*c)):clamp((t-(base?1.263+.447*a:.127+.339*b))/(1.087+.311*c),0.,1.);
   vec2 point;
   float angle=0.;
   if(base){
     float x=(a-.528)*asp*1.6;
     float y=-.749+heightAt(f,.893+.288*b,1.149);
     point=vec2(x+(b-.44)*f*.288+.039*sin(6.26*f+7.13*c),y+.612*x*x);
     angle=.732*(b-.41);
   }else{
     float h=rest?f*1.136:heightAt(f,3.94,3.921);
     h*=mix(.38,.773+.384*a,full);
     point=firePath(clamp(h,0.,1.));
     point+=vec2((b-.358)*(.049+.362*h)+.048*sin(4.71*f+6.46*a),.059*(a-.427));
     angle=-.836*h+.61*(b-.49);
   }
   float life=rest?.293+.421*sq(sin(t*.783+a*7.7)):.823;
   float alpha=uFront*life*sq(sin(3.141593*f));
   vec3 tint=mix(vec3(1.,.231,.023),vec3(1.,.901,.453),c*c);
   float size=.005+.012*sq(b);
   place(point/vec2(asp,1.),size*vec2(.661,1.346+.893*a),angle,vec4(tint,alpha));
 }
`;function Jo(a){return[S(48,a,Ko,R)]}const Qo=`
  vec3 transmit(vec3 behind,float edge,vec2 cuts,vec2 grain,float depth,
                float delay,vec3 tint){
    if(edge<-.022)return behind;
    float start=smoothstep(-.19,.055,t-delay+.088*(1.-full));
    float flare=pulse(delay+.105,.163);
    float ret=royal*pulse(1.841-.47*delay,.183);
    float bend=.65*sin(t*1.17+delay*6.53)+.39*cos(t*1.74-7.91*delay);
    vec2 side=smoothstep(vec2(-.003),vec2(.003),cuts);
    float density=fbm3(grain*vec2(10.1,8.17)+delay);
    float inclusion=noise(grain*vec2(158.,4.37)+delay);
    float streak=.64*inclusion+.36*noise(grain*vec2(380.,6.1));
    float optical=depth+.31*side.x-.44*side.y+.43*bend;
    float flash=pool(optical,.166);
    float thread=pool(optical+.126,.035)*(.4+.8*streak);
    float spine=pool(cuts.x,.0034),stepEdge=pool(cuts.y,.003);
    float rim=pool(edge,.0055);
    float highlight=.18+.94*flash+.89*flare+.46*ret;
    float fire=pool(cuts.x+.38*cuts.y,.021)*(.15+.96*streak);
    float point=pool(length(cuts),.025);
    vec3 milk=vec3(.81,.931,1.),gold=vec3(1.,.667,.282);
    vec3 core=mix(.26*tint,vec3(.023,.01,.106),.61*side.x+.21*side.y);
    vec3 lit=mix(tint,milk,.15+.26*side.y);
    vec3 gem=core*(.42+density);
    gem+=tint*(.22+.69*side.x+.29*side.y)*(.62+streak)*(.12+.31*density+.18*flare);
    gem+=lit*(.51*flash+.66*thread+.29*fire)*(.31+density+.31*streak);
    gem+=dispersed(.51*optical+.08)*full*(.17+.29*density+.31*ret);
    gem+=mix(tint,milk,.55)*(.49*spine+.37*stepEdge+.58*rim)*(.21+highlight);
    gem+=gold*(.49*thread+.33*fire+.26*stepEdge)*(.31+flare+.65*ret);
    gem+=milk*(point+rim*spine)*(.18+sq(flash)+1.5*flare+.82*ret);
    gem+=lit*royal*(spine+.51*stepEdge)*pool(optical-.25,.068)*1.3;
    float mask=smoothstep(-.004,.004,edge);
    vec3 scatter=tint*pool(edge,.016)*(.053+.086*highlight);
    return mix(behind,gem+.24*behind,start*mask)+scatter*start;
  }
`,Zo=xe+mt+be+Qo+`
  // Layered fluorite. The lower cleavage steps out horizontally. The
  // narrow shelf refracts the band above it at a different angle.
  vec3 terraces(vec3 c,vec2 p,vec3 ice){
    float x=p.x+.658,y=p.y-.658;
    float ledge=y-.174*x;
    float lip=min(.11-x+.49*y,.197-.23*x-y);
    float cleft=min(ledge,.54*ledge-.31*x);
    float edge=min(cleft,lip);
    float c1=.39*x+.143*y;
    float c2=ledge-.068+.21*abs(x+.18);
    vec2 bands=vec2(ledge,x);
    c=transmit(c,edge,vec2(c1,c2),bands,1.44*ledge+.84*x-.23,.47,ice);
    float seam=ledge-.117;
    float overhang=min(.266-x+.25*y,y-.071-.438*x);
    float sill=min(seam+.017*abs(x),overhang);
    float top=.61*seam-.17*(x+.18);
    float slice=.33*x-.021+.13*seam;
    c=transmit(c,sill,vec2(top,slice),vec2(seam,x),2.7*seam-1.19*x,.57,vec3(.19,.549,.94));
    return c;
  }

  // Two divergent blades with a shared root, one truncated, one tapering
  // almost to a hairline. A wedge of night sky separates the two.
  vec3 twins(vec3 c,vec2 p,vec3 violet){
    float y=p.y-.646,x=p.x+.413;
    float u=x-.42*y;
    float lower=min(.39*u+.212*y,.132*y-.43*u);
    float d=min(lower,.044-.45*abs(u)+.071*y);
    c=transmit(c,d,vec2(.41*u+.04*y,y-.174-.71*u),vec2(u*.44,y),
      u*3.2+.47*y-.11,.354,violet);
    float v=p.x-.032+.79*y;
    float tip=min(y-.211+.71*v,y-.166-.43*v);
    float spine=.45*v+.12*y-.04;
    d=min(tip,.049-.45*abs(v)+.084*y);
    return transmit(c,d,vec2(spine,y-.301-.27*v),vec2(.47*v,y),
      v*2.37-y+.23,.398,mix(violet,vec3(.16,.24,1.),.53));
  }

  // Slanting quartz. The bevels run into an off-centre ridge, then
  // converge to a single tip below the main refraction point.
  vec3 crown(vec3 c,vec2 p,vec3 blue,vec2 focus){
    float y=p.y-.708,x=p.x-.205;
    float u=x-.91*y;
    float base=min(y-.481*x,y+2.47*x);
    float left=.061+.42*u+.23*y;
    float right=.132-.44*u+.067*y;
    float edge=min(min(base,left),min(right,.6*y-.466*x+.06));
    // Pin the first flash to the intersection even when the crown is recut.
    vec2 joint=p-focus;
    float prism=.45*(joint.x-.91*joint.y);
    float cut=joint.y-.37*joint.x;
    float spine=prism+.23*min(cut,0.);
    float cap=cut+.94*max(0.,-spine);
    c=transmit(c,edge,vec2(spine,cap),vec2(.48*u,y),
               1.37*u-.66*y+.53*cap,.19,blue);
    if(royal>.5){
      float z=p.x-.877-.32*y;
      float lip=y+.237-.49*z;
      float wing=min(lip,.071-.47*abs(z+.017));
      wing=min(wing,y+.138+1.02*z);
      float fold=.46*z+.02;
      c=transmit(c,wing,vec2(fold,lip-.214-.62*z),vec2(.47*z,y),
                 -.41*y+2.81*z,.793,vec3(.33,.661,1.));
    }
    return c;
  }

  // The bottom-right selenite spray grows radially from one foot.
  // The central blade is long and flat. The two flanking splinters
  // diverge in width, angle, height and termination.
  vec3 fan(vec3 c,vec2 p,vec3 ice){
    float h=p.y+.943;
    float x=p.x-.83;
    float u=x+1.95*h;
    float d=min(.037+.068*h-.43*abs(u),.301-h-.137*u);
    d=min(d,.264-h+.72*u);
    c=transmit(c,d,vec2(.43*u-.011,h-.208-.27*u),vec2(.46*u,h),
      u*2.51+h-.19,1.03,vec3(.55,.343,1.));
    float v=x-.287*h;
    d=min(.056-.104*h-.47*abs(v),.403-h-1.48*abs(v));
    c=transmit(c,d,vec2(.47*v,.291-h-.91*v),vec2(v*.46,h),
      .64*h-3.1*v,.98,vec3(.17,.32,1.));
    float w=x+.46*h;
    d=min(.089-.063*h-.46*abs(w),min(.337-h+.51*w,.314-h-.82*w));
    return transmit(c,d,vec2(.44*w-.015,.27-h-.18*w),vec2(.46*w,h),
      .98*h+1.71*w-.22,.897,ice);
  }

  // An oblique amethyst bed with a fractured, overhanging table.
  vec3 fault(vec3 c,vec2 p,vec3 violet){
    float y=p.y+.739,x=p.x+.36;
    float u=y+.371*x;
    float top=min(u+.061-x*.83,.024-u);
    float end=min(.171-.32*x+y,.093+.57*x-y);
    float d=min(top,end);
    c=transmit(c,d,vec2(.36*x+.29*y,u+.018),vec2(u,x),u+1.22*x,1.15,vec3(.36,.35,1.));
    float band=y+.236*x;
    d=min(.017-band,.074-.37*x-.094*y);
    d=min(d,.183-.52*x+y);
    c=transmit(c,d,vec2(.59*band+.034,.31*x+.076-.35*y),vec2(.51*x+.17*y,band),
      .76*x-2.14*band,1.41,violet);
    return c;
  }

  vec3 eventAt(vec2 p){
    float x=p.x,y=p.y;
    float air=fbm3(vec2(4.1*x+.163*t,5.4*y-.129*t));
    vec3 blue=vec3(.096,.434,1.),violet=vec3(.573,.123,1.),ice=vec3(.171,.96,1.);
    vec3 c=vec3(.013,.009,.036)+violet*sq(air)*.232;
    vec2 first=vec2(.483,.868),second=vec2(-.658,.658),third=vec2(.73,-.67);
    vec2 fourth=vec2(-.36,-.739);
    float glow=pulse(.381,.218);
    c+=blue*pool(x-.56,.463)*pool(y-.83,.262)*(.32+glow);
    if(y>.412){
      if(x<-.232)c=terraces(c,p,ice);
      if(full>.5&&x>-.555&&x<.25)c=twins(c,p,violet);
      if(x>-.051)c=crown(c,p,blue,first);
    }
    if(y<-.34 && full>.5){
      if(x>-.023)c=fan(c,p,ice);
      if(x<.043)c=fault(c,p,violet);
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
`,Ft=`
  float swath(float x,float depth){
    float a=x+.42*depth-2.94*smoothstep(.29,1.57,t)+1.33;
    float b=x-.21*depth+2.86*smoothstep(1.09,2.11,t)-1.33;
    float running=x*3.31+depth*1.86-2.09*t+.67*sin(depth*2.42+.71*t);
    float flex=sin(running)+.36*sin(2.42*running+.67*t);
    return exp(-sq(a*2.43))-.77*royal*exp(-sq(b*2.41))+
      (.17+.14*full+.08*royal)*flex;
  }
`,ta=`
  ${Ft}
  vec3 pitch(vec2 p) {
    float x=p.x,y=p.y;
    float depth=clamp((-y-.29)*1.42,0.,1.);
    float pulseWind=swath(x,depth);
    float gustLight=.18+.68*abs(pulseWind);
    float start=.16+.93*(x*.5+.5);
    float lamp=smoothstep(start-.24,start+.04,t);
    float chase=pulse(start+.025,.159);
    float returnLight=pulse(1.55-.32*x,.192)*royal;
    float sweep=x-.81*sin(.97*t+.57*sin(t*.39));
    float sky=fbm3(vec2(1.84*x+.142*t,3.1*y+.36*sin(.48*t)));
    vec3 ice=vec3(.38,.841,1.);
    vec3 c=mix(vec3(.021,.084,.144),vec3(.008,.031,.081),smoothstep(.52,.97,y));
    float ridge=.715+.174*x*x-.035*x;
    float h=y-ridge;
    float az=x*(1.-.098*x*x)*8.5;
    float tile=fract(az+.5)-.5;
    float bay=floor(az+.5);
    float gap=1.-smoothstep(.177,.356,abs(tile));
    float halo=exp(-abs(h)*12.);
    float arch=pool(h,.021)*gap;
    float tone=hash21(vec2(bay,1.));
    float voltage=.42+.24*sin(1.74*t+.68*bay)+.19*sin(.88*t+3.*tone);
    float on=(.26+.63*lamp+.875*chase+returnLight)*(.57+.54*tone+.28*voltage);
    float count=1.-smoothstep(.201,.37,abs(fract(tile*6.+.5)-.5));
    float mask=pool(abs(h)-.0076,.0049)*count*gap;
    float lip=pool(abs(h)-.036,.0042)*(.047+.071*gap);
    c+=ice*(.04+.32*sky)*halo*(.44+on);
    c+=ice*on*(.16*arch+lip+.83*mask)+vec3(.59,.83,1.)*sq(arch)*on*.51;
    c+=vec3(.67,.94,1.)*halo*(.93*chase+returnLight);
    // Two banks turn through different angles. Their light only reaches
    // under the corresponding reflector, with a softer shaft in the mist.
    float dist=abs(x)-.77;
    float tilt=dist+.27*max(.0,-h)+.084*sin(t*1.13+2.4*x);
    float cone=pool(tilt,.136+.41*max(.0,-h));
    float haze=pool(tilt+.076,.062+.13*max(.0,-h));
    float flood=cone+.56*haze+full*.45*pool(sweep+.38*h,.15);
    flood*=.86+.83*on+royal*.67*pulse(1.27,.343);
    c+=ice*flood*(.25+1.5*sq(sky))*(1.-smoothstep(.0,.081,h))*smoothstep(-.48,.62,y);
    // A return bank opens in the opposite order, illuminating the humid
    // air outside the card. A slow follow spot remains during inspection.
    float turn=royal*(returnLight+.49*sq(.5+.5*sin(t*1.79+2.2*x)));
    float upper=1.-smoothstep(.014,.146,h);
    float distanceX=abs(x)-.91-(.27+.11*sin(1.2*t))*h;
    float spot=pool(distanceX,.046+.12*max(.0,-h));
    c+=ice*turn*(.36*halo+spot*(.45+sky))*upper;
    float crowd=noise(vec2(36.*x,84.*h));
    c+=ice*full*pool(h+.17,.134)*(.078+sq(sq(crowd))*.32)*(.38+voltage);
    float green=fbm3(vec2(8.82*x,19.*y+depth*.21));
    vec3 lawn=mix(vec3(.018,.082,.035),vec3(.31,.67,.059),sq(green+.18));
    lawn*=.47+gustLight+.51*chase+.45*returnLight;
    c=mix(c,lawn,smoothstep(.024,.51,-y+.141*sky));
    c+=vec3(.12,.22,.044)*sky*pool(y+.33,.34)*gustLight;
    return c*(1.-.66*smoothstep(.69,.972,-y));
  }
`,ea=`
  precision highp float;
  uniform float t,full,royal,asp;
  attribute vec4 root;
  attribute vec4 form;
  varying vec4 vLeaf;
  varying vec3 vTint;
  float sq(float x){return x*x;}
  ${Ft}
  void main(){
    float x=root.x,d=root.y*1480./(664.+352.*full+464.*royal),h=position.y;
    float now=t*(.94+.27*form.z);
    float air=swath(x,d);
    float rustle=sin(6.52*x+2.82*d-2.84*now)+.32*sin(21.*x+3.86*now+form.w*5.);
    float bend=1.14*(form.x-.47)+.48*air+.23*rustle;
    float turn=(form.y-.5)*3.69+.58*rustle*h+air*.42;
    float width=(.0051+.016*d*d)*(.64+.73*form.w);
    float tip=1.-smoothstep(.32,1.03,h);
    float side=position.x*width*(.13+.87*abs(cos(turn)))*(.1+.9*tip);
    float ht=root.z;
    vec2 p=vec2(x,-.456-.67*d+.043*sin(x*3.42+7.*d)+.044*(root.w-.5));
    float arc=h*h*(bend+.13*(form.z-.5)*h);
    p.x+=(ht*arc+side)/max(asp,.35);
    p.y+=ht*h*(1.-.41*abs(arc))-side*bend;
    float glint=sin(turn+1.61*bend*h+.7*x);
    vLeaf=vec4(position.x,h,glint,form.z);
    vTint=vec3(p.y,d,air);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,.012+.01*d,1.);
  }
`,oa=`
  precision highp float;
  uniform float t,full,royal,uStrength,uOpen;
  varying vec4 vLeaf;
  varying vec3 vTint;
  ${Q}
  void main(){
    float h=vLeaf.y,x=vLeaf.x;
    float d=vTint.y;
    float seed=vLeaf.w;
    float blade=.12+.88*smoothstep(.02,.97,h);
    float vein=exp(-abs(x)*11.);
    float edging=smoothstep(.7,1.,abs(x));
    float roll=vLeaf.z;
    float sheen=exp(-sq(4.1*(roll-.19*x)));
    float rim=edging*(.24+.73*sheen);
    float wave=abs(vTint.z);
    vec3 leaf=mix(vec3(.019,.24,.058),vec3(.306,.65,.035),seed);
    leaf*=.61+.47*roll*x+.41*vein+.47*seed+.52*wave;
    vec3 c=leaf*blade*(1.03+.58*wave)+vec3(.031,.102,.061)*(1.-d);
    c+=vec3(.52,.87,.21)*blade*(rim+sheen*(.22+.34*wave));
    float dew=exp(-sq((h-.715)*16.)-sq((x+.071)*1.86));
    c+=full*step(.771,seed)*vec3(.72,1.,.88)*dew*(1.05+4.61*sheen);
    c+=royal*vec3(.64,.96,.59)*sq(sheen)*pow(max(h,.0001),4.)*(.09+.83*wave);
    c*=1.-.81*smoothstep(.746,1.,-vTint.x);
    gl_FragColor=vec4(softShoulder(c*uStrength,.57),pow(max(.001,uOpen),mix(3.5,1.,full))*(.87+.126*d));
  }
`;function aa(a,t=!1,e){return t?lt(a,{},e,ea,oa):lt(a,{},e)}const la=new Map([[7,"coal:0"],[15,"coal:1"],[8,"lamps:0"],[14,"lamps:1"],[12,"sun:0"],[11,"sun:1"],[13,"green:0"],[10,"green:1"]]);class sa{constructor(){h(this,"pages",new Map);h(this,"sheets",new Map);h(this,"active",0);h(this,"disposed",!1)}sheet(t){let e=this.sheets.get(t);if(!e){const l=new Image;l.decoding="async",l.src="./assets/venue/"+t+"-42.webp",e=l.decode().then(()=>l).finally(()=>this.sheets.delete(t)),this.sheets.set(t,e)}return e}release(t){const e=this.pages.get(t);this.pages.delete(t),e?.image?.dispose();const l=e?.image?.image;l&&(l.width=l.height=0)}trim(t){for(const e of this.pages.keys()){if(this.pages.size<=t)break;e!==this.active&&this.release(e)}}warm(t,e){const l=la.get(t);if(!l||this.disposed||typeof Image>"u")return;const i=this.pages.get(t);if(i)return this.pages.delete(t),this.pages.set(t,i),i.ready;const[f,p]=l.split(":"),s={ready:Promise.resolve()};return this.pages.set(t,s),this.trim(this.pages.has(this.active)?6:5),s.ready=this.sheet(f).then(v=>{if(this.pages.get(t)!==s)return;const r=v.naturalWidth/2,c=v.naturalHeight,n=document.createElement("canvas");n.width=r,n.height=c;const g=n.getContext("2d",{alpha:!1});if(!g)throw Error("surface unavailable");g.drawImage(v,Number(p)*r,0,r,c,0,0,r,c);const u=new he(n);u.flipY=!1,u.generateMipmaps=!1,u.minFilter=ve,s.image=u,e?.initTexture?.(u)}).catch(()=>{this.pages.get(t)===s&&this.release(t)}),s.ready}select(t){this.active=t,this.warm(t),this.trim(5)}current(){return this.pages.get(this.active)?.image??null}dispose(){this.disposed=!0;for(const t of this.pages.keys())this.release(t);this.sheets.clear()}}const{sunrise:ia,downburst:ra,furnace:ca,portraits:na,horizons:fa,grounds:pa}=Nt,ha=ht(vt+re,"summitSky(p)"),va=ht(vt+ta,"pitch(p)"),ua=new Map([[o.Court,x(ce)],[o.Crystal,x(ne)]]),da=x(Zo),_=new Map([[o.Squall,x(Mo)],[o.Strike,x(Wo)],[o.Catwalk,x(Bo)]]),ma=x(co),ga=x(bo),ft=new Map([[o.Steps,x(ho)],[o.Draw,x(fe)],[o.Leaf,x(ko)]]),ya=new Map([[o.Steps,vo],[o.Draw,ie],[o.Leaf,Lo]]),xa=new Map([[o.Ascent,Ye],[o.Prizes,Ne],[o.Exchange,Ke]]),pt=new Map([[o.Ascent,x(Ge)],[o.Prizes,x(je)],[o.Exchange,x(Ue)]]),ba={shader:x(pe),particles:Vt},wa={shader:x($o),particles:Go},ka=new Map([[o.Mimic,{shader:x(Vo),particles:Uo}],[o.Toss,{shader:x(Xo),particles:Jo}]]),qa=new Map([[o.Retrieval,y.returnFlow],[o.Separate,y.splitBeam],[o.Ward,y.deflection],[o.Mimic,y.echoFold],[o.Toss,y.parabolicToss],[o.Reprisal,y.suctionRecoil],[o.Prizes,y.smokePocket],[o.Ascent,y.suspension],[o.Exchange,y.handoff],[o.Steps,y.contactWaves],[o.Draw,y.entrainment],[o.Leaf,y.assay],[o.Crosswind,y.sideGust],[o.Slipstream,y.slipstream],[o.Vesper,y.dusk],[o.Squall,y.sandFront],[o.Strike,y.waterStrike],[o.Catwalk,y.trackingLight],[o.Perfume,y.bloom],[o.Arbour,y.canopy],[o.Window,y.window],[o.Split,y.split],[o.Eco,y.crystalShell]]),N=new Map([[o.Grid,y.discharge],[o.Court,y.filteredShade],[o.Dojo,y.airImpact],[o.Ruins,y.breakThrough],[o.Canopy,y.membrane],[o.Crystal,y.quartz]]);class $a{constructor(){h(this,"contact",new jt);h(this,"duet",new _t);h(this,"art",new sa);h(this,"u",{...this.contact.uniforms,...this.duet.uniforms,paper:{value:null},ready:{value:0},uStory:{value:o.Gallery},t:{value:0},asp:{value:.46},pulseBar:{value:new W},footL:{value:new W},footR:{value:new W},uIntake:{value:new W(-1,0,0,0)},uEchoDelay:{value:.31},uPair:{value:0},uRespond:{value:0},full:{value:0},royal:{value:0},uOpen:{value:0},uStrength:{value:0}});h(this,"mesh",new ue);h(this,"plane",new de(1,1));h(this,"rooms",[na,fa,pa].map(t=>new C(this.plane,new P({uniforms:this.u,vertexShader:it,fragmentShader:t,transparent:!0,depthWrite:!1}))));h(this,"range");h(this,"pocket");h(this,"bake");h(this,"warming");h(this,"released",!1);h(this,"motion",new Map);h(this,"playing");h(this,"airs",[]);h(this,"overhang");h(this,"sparks");h(this,"dance",new lo);h(this,"activeEdition","current");h(this,"wave");h(this,"spray");h(this,"flecks");h(this,"racemes");h(this,"bouquet");h(this,"shade");h(this,"field");h(this,"additions",new Map);this.mesh.add(...this.rooms),this.mesh.position.z=-.85,this.mesh.visible=!1}advancePocket(t){const e=performance.now();this.bake??(this.bake=Gt());do{const l=this.bake.next();if(l.done){this.pocket=l.value,this.bake=void 0;return}}while(performance.now()-e<t)}async warmPocket(){for(;!this.released&&!this.pocket;)this.advancePocket(2.5),this.pocket||await new Promise(t=>setTimeout(t,0))}prepare(t,e){if(e==="v42")return;const l=t===o.Toss&&(e==="v67"||e==="v66")?ba:e==="v66"&&t===o.Mimic?wa:e==="draft"?ka.get(t):t===o.Exchange?e==="v62"?Re:He(e):e==="v60"||e==="v61"||e==="v62"?t===o.Prizes?Le:t===o.Ascent?Me:void 0:void 0,i=e==="v59"&&pt.has(t);(e==="v70"||e==="v69"||e==="v68"||e==="v67"||e==="v66"||O(e))&&(e="current");const f=e==="v57"&&t===o.Steps,p=e==="v56"&&t===o.Steps;(e==="v58"||e==="v57"||e==="v56")&&(e="current");const s=e==="v55"&&ft.has(t);(e==="v55"||e==="v54"||e==="v53")&&(e="current");const v=e==="v51"&&_.has(t);(e==="v52"||e==="v51"||e==="v50"||e==="v49"||e==="v48"&&t!==o.Eco)&&(e="current");const r=e==="v43",c=qa.get(t)??N.get(t),n=l?l.shader:i?pt.get(t):f?ma:p?ga:s?ft.get(t):v?_.get(t):t===o.Turf?r?va:ra:t===o.Hearth?ca:t===o.Summit?r?ha:ia:e==="v46"?ua.get(t)??N.get(t)?.shader:e==="v47"&&t===o.Crystal?da:e==="current"?c?.shader:e==="v47"?N.get(t)?.shader:void 0;if(!n)return;const g=this.additions.get(n);if(g)return g;const u=new C(this.plane,new P({uniforms:t===o.Retrieval?{...this.u,uSilver:this.contact.silver}:this.u,vertexShader:it,fragmentShader:n,transparent:!0,depthWrite:!1}));u.visible=!1,this.additions.set(n,u),this.mesh.add(u);const{t:k,asp:w,full:m,royal:q,uStrength:T,uOpen:z}=this.u,b={...this.contact.uniforms,...this.duet.uniforms,t:k,asp:w,full:m,royal:q,uStrength:T,uOpen:z,uIntake:this.u.uIntake,uEchoDelay:this.u.uEchoDelay,uPair:this.u.uPair,uRespond:this.u.uRespond},L=l?l.particles:f?ro:p?wo:i?xa.get(t):s?ya.get(t):c?.particles;if(L){const d=L(t===o.Retrieval?{...b,uSilver:this.contact.silver}:t===o.Steps&&!s?{...b,footL:this.u.footL,footR:this.u.footR,pulseBar:this.u.pulseBar}:b);this.airs.push(...d.map(A=>A.geometry)),t===o.Slipstream&&(this.overhang=d[0]),t===o.Vesper&&(this.sparks=d[1]),u.add(...d)}if(t===o.Squall||t===o.Strike){const d=t===o.Squall,A=d?(v?Co:Yt)(b):(v?Io:Ut)(b),M=!d&&!v?Xt(b):void 0;M&&u.add(M),this.motion.set(u,{batch:A.geometry,prior:v,sheet:M?.geometry}),u.add(A)}if(t===o.Catwalk&&!v){const d=Kt(b);this.motion.set(u,{batch:d.geometry,prior:v}),u.add(d)}if(t===o.Perfume){const d=Jt(b);this.bouquet=d.map(A=>A.geometry),u.add(...d)}if(t===o.Arbour){const d=Qt(b);this.racemes=d.geometry,u.add(d)}if(t===o.Crystal&&e==="current"){this.pocket||this.advancePocket(1/0);const d=Zt(b,this.pocket);u.add(d)}if(t===o.Court&&(e==="current"||e==="v47")){const d=te(b);this.shade=d.geometry,u.add(d)}if(t===o.Summit){const d=ee(b,r,this.range);this.range=d.geometry,u.add(d)}if(t===o.Turf){const d=aa(b,r,this.field);this.field=d.geometry,u.add(d)}return u}async warm(t,e,l="current"){const i=this.additions.size,f=l;f==="v222"&&(l="current");const p=e.map(async s=>{const v=oe(s,f);if(!(v===o.Crystal&&(l==="current"||O(l)||l==="v58"||l==="v57"||l==="v56"||l==="v55"||l==="v54"||l==="v53"||l==="v52"||l==="v51"||l==="v50")&&!this.pocket&&(await(this.warming??(this.warming=this.warmPocket())),this.released))&&!this.prepare(v,l))return this.art.warm(v,t)});return await Promise.all(p),!this.released&&this.additions.size>i}select(t,e="current"){const l=this.prepare(t,e);for(const f of this.additions.values())f.visible=f===l;this.u.uRespond.value=Number((e==="current"||O(e)||e==="v58"||e==="v57"||e==="v56"||e==="v55"||e==="v54"||e==="v53")&&_.has(t)),this.activeEdition=e,this.u.uIntake.value.set(-1,0,0,0),this.u.uPair.value=+(t===o.Mimic&&e==="current"),e==="v57"&&this.dance.reset(),this.flecks=l&&t>=o.Prizes?l.children[0]:void 0,this.wave=void 0,this.spray=void 0,l&&t===o.Steps&&(this.wave=l.children[0],this.spray=l.children[1]),this.playing=l?this.motion.get(l):void 0,this.art.select(l?o.Gallery:t),this.u.paper.value=this.art.current(),this.u.ready.value=this.u.paper.value?1:0,this.u.uStory.value=t;const i=t<=o.Crystal?0:t<=o.Shrine||t===o.Radio?1:2;this.rooms.forEach((f,p)=>f.visible=!l&&p===i)}update(t){const e=this.u;if(this.mesh.visible=e.uStory.value!==o.Gallery,!this.mesh.visible)return!1;this.mesh.scale.set(t.visHalfW*2.16,t.visHalfH*2.16,1),e.asp.value=t.visHalfW/t.visHalfH,e.ready.value<1&&(e.paper.value=this.art.current(),e.paper.value&&(e.ready.value=Math.min(1,e.ready.value+Math.min(.05,t.dt)*5))),this.field&&e.uStory.value===o.Turf&&(this.field.instanceCount=t.level===4?1480:t.level===3?1016:664);const l=this.playing,i=e.uRespond.value===1&&t.level===4&&e.uStory.value===o.Strike,f=e.uStory.value===o.Reprisal,p=f&&(this.activeEdition==="current"||this.activeEdition==="v69");e.uEchoDelay.value=f&&t.level===4&&this.activeEdition==="current"?0:.31;const s=p?ae(t.age,t.level,e.uIntake.value):i?t.age-.3*D.smoothstep(t.age,0,.81):t.age;if(l&&e.uStory.value===o.Squall){const r=t.age>(l.prior?2.46:2.56)?.26:t.level===4?1:t.level===3?.66:.34;l.batch.setDrawRange(0,6*Math.round(r*l.batch.index.count/6))}if(l&&e.uStory.value===o.Strike){const c=(l.prior?t.age>=.68&&t.age<=1.88:s>=.29&&s<=1.76)?t.level===4?1:t.level===3?.56:.155:0,n=l.sheet;n&&n.setDrawRange(0,s>.54&&s<1.46?n.index.count:0),l.batch.setDrawRange(0,6*Math.round(c*l.batch.index.count/6))}if(l&&e.uStory.value===o.Catwalk){const r=t.level===4&&t.age>.976&&t.age<5.29;l.batch.setDrawRange(0,r?l.batch.index.count:0)}if(this.overhang&&e.uStory.value===o.Slipstream&&(this.overhang.visible=t.level>=3),this.sparks&&e.uStory.value===o.Vesper&&(this.sparks.visible=t.level===4&&s>.96),this.wave&&this.spray&&e.uStory.value===o.Steps&&(this.activeEdition==="v55"?(this.wave.visible=s>.16&&s<1.67,this.spray.geometry.setDrawRange(0,6*(s>2.84?6:t.level===4?52:t.level===3?32:14))):this.activeEdition==="v56"?yo(s,t.level,e.footL.value,e.footR.value,this.wave,this.spray):this.activeEdition==="v57"?this.dance.advance(t,e.pulseBar.value,e.footL.value,e.footR.value,this.wave,this.spray):le(s,t.level,this.wave,this.spray)),this.flecks){const r=e.uStory.value,c=t.level===4,n=t.level===3;if(r===o.Retrieval){const g=s<2.84?c?72:n?42:18:c?24:14;this.flecks.geometry.setDrawRange(0,6*g)}else if(r===o.Separate||r===o.Ward){const g=s<2.96?c?56:n?32:13:c?21:12;this.flecks.geometry.setDrawRange(0,6*g)}else if(r>=o.Mimic){const g=this.flecks.geometry.index.count/6,u=r===o.Mimic?2.55:2.96;if(r===o.Mimic){const w=this.flecks.parent?.children[1],m=c||n||e.uPair.value===1;w&&w.geometry.setDrawRange(m?0:w.geometry.userData.soloStart??0,w.geometry.index.count*(m?1:.5))}const k=s<u?c?g:n?Math.round(g*.59):Math.ceil(g*.26):r===o.Reprisal?p?c?20:10:c?16:8:r===o.Toss?c?12:6:c?9:6;this.flecks.geometry.setDrawRange(0,6*k)}else{const g=r===o.Ascent?c?94:n?60:26:r===o.Prizes?c?29:n?16:7:c?38:n?24:12,u=this.flecks.parent?.children[1],k=r===o.Exchange&&(this.activeEdition==="current"||this.activeEdition==="v62"||this.activeEdition==="v63"||this.activeEdition==="v64"||this.activeEdition==="v65"),w=u?this.activeEdition==="v60"?2.12:c?2.72:n?2.46:1.85:1.55;u&&(u.visible=s<w),this.flecks.visible=k||r!==o.Exchange||s<w,this.flecks.geometry.setDrawRange(0,6*(k&&s>3.15?c?10:6:g))}}e.uStory.value===o.Mimic&&this.duet.update(s,t.level===4);const v=p&&t.level>=3?t.level===4?D.smoothstep(s,1.69,2.97):D.smoothstep(s,1.3525,2.4325):t.breathBlend;return se(e,t,s,v),p&&t.level===2&&(e.uOpen.value=.81*t.easeRise*Math.pow(1-D.clamp((t.age-1.18)/1.22,0,1),2.25)),!0}dispose(){for(const{batch:t,sheet:e}of this.motion.values())t.dispose(),e?.dispose();this.motion.clear(),this.playing=void 0,this.range?.dispose(),this.field?.dispose(),this.released=!0,this.bake=void 0,this.pocket?.dispose(),this.shade?.dispose(),this.airs.forEach(t=>t.dispose()),this.airs.length=0,this.flecks=void 0,this.wave=this.spray=void 0,this.overhang=this.sparks=void 0,this.racemes?.dispose(),this.bouquet?.forEach(t=>t.dispose());for(const t of this.additions.values()){t.material.dispose();for(const e of t.children)e instanceof C&&e.material.dispose()}this.additions.clear(),this.art.dispose(),this.plane.dispose();for(const t of this.rooms)t.material.dispose()}}export{o as Story,$a as TrainerStories,oe as trainerStory};
