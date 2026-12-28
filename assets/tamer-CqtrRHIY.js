function s(e){const a=["近处落定","两端相互监听","静止的支路","由后层预先","落势将尽","远端先提出","从近侧主动","中段截住"],l=["薄层透光","前锋陡起","低处折转","近沿聚焦","顺势分枝","先潜入深处","短行程分段"],o=Math.max(0,a.findIndex(t=>e.includes(t))),i=Math.max(0,l.findIndex(t=>e.includes(t)));return[o+(e.includes("主从同步")?8:e.includes("多路合答")?16:0),i+(e.includes("副色")?8:0)]}const r=`
float txBell(float x){return exp2(-1.4427*x*x);}
float txVeil(float x){return 1./(1.+x*x);}

// Invert a rounded, banked corner via projection onto a monotone time axis.
// The analytic tangent keeps the bundle's thickness constant through the turn.
vec2 txChart(vec2 p, vec2 a, vec2 b, float bank, float reach, float bend) {
  vec2 size=max(vec2(.1),b-a);
  vec2 d=(p-a)/size;
  float k=.345, j=1.-k;
  float u=dot(d,vec2(k,j));
  float t=clamp(u,-.06,1.06);
  float left=t/k;
  float up=(t-k)/j;
  float g=bank*reach;
  // Extend the unused halves along their end tangents. Extrapolating
  // the quadratics folds wide bank angles back over the arrival point.
  float r=left+g*min(1.,left)*(1.-left);
  float w=1.+4.*bend*up*(1.-max(0.,up));
  float dr=(1.+g*(1.-2.*min(1.,left)))/k;
  float dw=4.*bend*(1.-2.*max(0.,up))/j;
  float h=sat(.5+.5*(w-r)/.27);
  float x=mix(w,r,h)-.27*h*(1.-h);
  float dx=mix(dw,dr,h);
  vec2 normal=vec2((1.-k*dx)*size.y/j,-dx*size.x);
  vec2 off=(d-vec2(x,(t-k*x)/j))*size;
  return vec2(u,dot(off,normal)/max(.001,length(normal)));
}

// A graded glass focus with two internal reflections. Each caustic blooms
// across the receiving surface only after the front reaches the focus.
vec3 txFocus(vec2 q, float t, vec3 iris, float level, float drive, float phase){
  float r=length(q);
  float h=q.y+q.x*(.182+.083*sin(phase+t*.83));
  float tilt=q.x-.26*q.y;
  float u=h-.43*tilt*tilt;
  float near=txBell(r*13.);
  float surface=txVeil((u+.0045)*108.)*txBell((tilt-.018)*16.);
  float slash=txVeil((h+.002)*390.)*txBell(tilt*11.);
  float glass=txVeil((h-1.87*tilt*tilt+.016)*232.)*txBell((tilt-.009)*33.);
  float aperture=.79+.21*sin(1.67*t+phase+tilt*56.);
  vec3 c=iris*(.19*near+.12*txVeil(r*5.4));
  c+=mix(iris,vec3(.76,.94,1.),.42)*(.51*surface+.44*glass)*aperture;
  c+=mix(iris,vec3(1.),.72)*(.55*slash+.68*txVeil(r*102.));
  return c*level+iris*drive*txBell(r*7.)*.16;
}

// Short coded glints with different optical depth. The streak, its trail,
// and the dimmer fibre that carries it use the same advancing coordinate.
float txMotes(vec2 q, float spin, float lens){
  vec2 lattice=q*vec2(19.,134.*lens);
  vec2 cell=floor(lattice);
  vec4 taps=texture2D(uNoise,(cell+vec2(6.5,33.5))/256.);
  vec2 off=fract(lattice)-(.23+.54*taps.rg);
  float fibre=txVeil(off.y*(9.+13.*taps.z)/lens);
  float focus=txBell(off.x*(4.1+7.*taps.y));
  float pulse=.52+.48*sin(7.*taps.a+spin);
  return smoothstep(.5,.92,taps.b)*focus*fibre*(.37+pulse);
}

vec3 txPacket(vec2 uv, vec3 pigment, vec3 depth, float front, float strength,
              float sweep, float drift, float fresh, float split, float ink){
  float s=uv.x, z=uv.y;
  float gate=smoothstep(-.052,.033,s)*(1.-smoothstep(.98,1.06,s));
  if(gate<=0.||abs(z)>.205||strength+fresh<.0001)return vec3(0.);
  float start=sat(s);
  float free=4.*start*(1.-start);
  float phase=uAge*.67+drift+s*7.4;
  float shift=.0034*sin(phase+.32*sin(phase*1.6))*free;
  float gap=s-front;
  float tail=txBell(gap*(gap>0.?14.:4.35));
  float lead=txBell(gap*14.);
  float packet=(.7*tail+.37*lead)*strength;
  float nearCore=1.-.26*start;
  if(ink==3.)nearCore=1.15-.65*start;
  if(ink==5.)nearCore*=.3+.86*smoothstep(.25,.68,start);
  float extra=step(2.5,uTier),royal=step(3.5,uTier);
  float widen=(.78+.25*extra+.17*royal)*(1.+.34*packet);
  float depthShift=.012*free*(1.+.34*sin(s*4.+drift-uAge*1.07));
  float d=(z-shift)/widen;
  float d2=d-depthShift*(1.+.58*split);
  float flow=s-sweep;
  vec4 n=texture2D(uNoise,vec2((flow*17.+27.)/256.,(d*332.+61.)/256.));
  float code=smoothstep(.21,.73,n.r+.31*n.a);
  // Swept strands with clear space between groups, never a persistent solid rail.
  float key=(.16+.84*code);
  float flux=packet*nearCore;
  float rest=extra*gate*(.044+.033*royal+.07*code)*fresh;
  float wire=txVeil((d+.002*sin(phase+1.4))*760.);
  float vein=txVeil((d+.007*free+.001)*492.);
  float strand=txVeil(d2*512.);
  float penumbra=txVeil(d2*63.);
  float halo=txBell(d*18.);
  float caustic=txBell(d*145.)*(.22+key*.55);
  float mixLevel=(.04+.17*extra+.13*royal+.31*split);
  vec3 light=vec3(.84,.97,1.);
  vec3 c=pigment*(.19*halo+.22*penumbra+.31*caustic);
  c+=mix(pigment,light,.67)*wire*(.36+.45*key);
  c+=mix(pigment,depth,.56)*vein*(.28+.36*n.g);
  c+=depth*(.66*strand+.315*penumbra)*mixLevel;
  c*=gate*(flux+rest);
  float scatter=txMotes(vec2(flow*.87,d+.008*sin(phase)),uAge*2.4+drift,1.);
  c+=mix(light,pigment,.42)*scatter*halo*gate*(flux*1.14+rest*2.28);
  return c;
}

// The received signal diffracts into a fan. Keep the ordering of the
// fragments inside the fold, and roll the wave away from its real point of contact.
vec3 txScatter(vec2 q, vec3 tint, vec3 other, float t, float phase,
               float drive, float embers, float loft){
  float x=q.x+.12*q.y, y=q.y;
  if(x<=-.025)return vec3(0.);
  float radius=length(q);
  float far=smoothstep(-.025,.048,x);
  float pitch=y/(.042+max(0.,x))-.19+.35*x;
  float f=pitch-.084*sin(phase+.64*uAge+5.*x)-.29*loft;
  float edge=txBell(f*2.31)*far*txBell(x*3.05);
  vec2 field=vec2(f*21.+.8*sin(phase+uAge*.37),x*4.-uAge*.65);
  vec4 fibre=texture2D(uNoise,(field+vec2(11.4,21.5))/256.);
  float bands=.31+.91*smoothstep(.35,.78,fibre.x)+.58*txBell((fibre.z-.63)*9.);
  float crest=txBell((radius-.615*t)*19.)*smoothstep(-.018,.081,t);
  float flash=txBell((t-.095)*4.7);
  float cold=txBell((f-.078)*23.);
  float warm=txVeil((f+.15+.02*sin(phase+uAge))*32.);
  vec3 beam=mix(tint,other,.36+.23*sin(phase+7.*f))*bands*(.24+.46*crest);
  beam+=mix(tint,vec3(.94,.98,1.),.31)*cold*(.2+.25*fibre.r);
  beam+=other*warm*.49;
  float strength=drive*flash+.68*drive*crest+embers;
  return edge*beam*strength;
}

// A suspended bank of oblique optical fibres. The longitudinal coordinate
// follows a signal through the bank. Each depth has its own torsion and
// packet length. No repeated shapes or topology tied to the card silhouette.
vec3 txBank(vec2 p, vec3 head, vec3 foot, float phase, float gain, float ro, float pulse){
  if(gain<.001)return vec3(0.);
  float t=uAge;
  float xx=p.x+.21*p.y;
  float s=p.y-xx*(.19-.11*p.y);
  float x=xx-.49*xx*xx+.021*sin(9.*s-t*.85+phase);
  float envelope=txBell(x*8.);
  float z=s*.57+x*1.76;
  float v=x+.102*sin(z*3.4-t*.41+phase)+.03*sin(z*9.3+t*.51);
  vec2 space=vec2(3.3*v+phase,1.4*s-.07*t);
  vec4 cloud=texture2D(uNoise,(space*3.1+33.2)/256.);
  float dist=x+.042*cloud.b-.068+.019*sin(4.*s+phase);
  float depth=.17+.74*smoothstep(.09,.74,cloud.y);
  float field=dist+.012*(cloud.a-.5);
  float glint=txBell(6.5*(cloud.x-.47));
  vec4 glass=texture2D(uNoise,(vec2(162.*field,1.4*s-.25*t)+44.1)/256.);
  float facet=smoothstep(.34,.84,glass.x);
  float drift=.48+.36*sin(3.*z+phase-1.1*t);
  float shine=txVeil(35.*field)*(.46+.52*facet)+.25*envelope*glint;
  float wash=txBell(7.3*dist)*(.25+.81*facet*depth);
  // Anamorphic filaments above a much softer out-of-focus layer.
  vec3 mat=mix(head,foot,smoothstep(-.37,.17,x+cloud.y*.24));
  vec3 c=mat*(.21*wash+.127*shine+.056*glint*envelope)*(.37+.63*drift);
  vec2 loc=vec2(76.*field,22.*s-t*1.5);
  vec4 timer=texture2D(uNoise,(floor(loc)+.5)/256.);
  float live=smoothstep(.56,.96,timer.x)*(.55+.45*sin(t*2.7+6.*timer.g));
  vec2 d=fract(loc)-.5-.52*(timer.ba-.5);
  float mote=txBell(d.x*9.)*txBell(d.y*(5.+12.*timer.z));
  c+=mix(mat,vec3(.83,.95,1.),.52)*(.43+.81*ro)*live*mote*envelope;
  return c*gain*(.78+.86*pulse);
}

vec3 renderScene(vec2 uv) {
  float t=uAge;
  float timing=mod(uA,8.);
  float linked=step(8.,uA)*(1.-step(16.,uA));
  float voices=step(16.,uA);
  float ink=mod(uB,8.);
  float extra=step(2.5,uTier),royal=step(3.5,uTier);
  float phase=6.283185*uSeed;
  float c=uAspect;
  // Optical axis follows the projected corners, not the canvas aspect ratio.
  vec2 p=uv*vec2(c,1.);
  float left=clamp(uCard.x,.064,.31),right=clamp(1.-uCard.z,.064,.31);
  float lo=clamp(uCard.y,.122,.37),hi=clamp(1.-uCard.w,.1,.36);
  vec2 a=vec2(c*clamp(left+.023,.105,.263),lo*.77);
  vec2 b=vec2(c*(1.-clamp(right+.031,.117,.269)),1.-hi*.70);
  vec2 cardSize=vec2(c,1.);
  float mid=timing==2.?1.:0.;
  float side=timing==7.?1.:0.;
  float listen=timing==1.?1.:0.;
  float opposed=timing==5.?1.:0.;
  float lift=timing==3.?1.:0.;
  float request=timing==6.?1.:0.;
  float delay=timing==4.?1.:0.;
  // Route shape follows the role. Two parties converge towards an inner
  // station. A lifted signal rises out of the lower bank, an active pull
  // starts well off the corner. The single, immediate relay keeps its axis.
  if(listen+opposed+side>.5 || voices>.5) p.x=c-p.x;
  float inner=voices*.15+linked*.088+.16*listen+.11*side;
  b.x-=c*min(.237,inner);
  a.x+=c*(.19*request+.24*mid+.185*listen+.135*lift);
  b.y+=hi*(.19*lift-.14*request+.134*opposed+.09*listen);
  a.y+=lo*(.107*lift-.062*side+.08*request+.09*listen);
  float run=.56+.07*extra+.035*royal+.12*delay+.066*request;
  if(ink==1.)run-=.054;
  if(ink==2.)run+=.066;
  float begin=.105+.088*listen+.145*lift+.055*opposed;
  float touch=begin+run;
  float answer=touch+.074+.092*listen+.19*delay;
  float stop=answer+.68;
  vec3 send=vec3(.105,.79,.99);
  vec3 receive=vec3(.97,.53,.235);
  if(ink==1.)send=vec3(.96,.27,.19);
  if(ink==2.)send=vec3(.16,.46,1.);
  if(ink==3.)send=vec3(1.,.73,.21);
  if(ink==4.)send=vec3(.09,.94,.69);
  if(ink==5.)send=vec3(.58,.37,1.);
  if(ink==6.)send=vec3(.56,.65,.86);
  if(ink==1.||ink==3.)receive=vec3(.16,.8,1.);
  vec3 deep=vec3(.155,.2,.98);
  vec3 after=mix(deep,receive,.08+.29*step(8.,uB));
  float bendA=min(.48,(1.-.45*right-b.x/c)/max(.27,(b.x-a.x)/c));
  float bendB=min(.48,(a.x/c-.42*left)/max(.27,(b.x-a.x)/c));
  float bank=.23+.132*step(1.5,ink)*(1.-step(2.5,ink))+.06*lift;
  vec2 outgoing=txChart(p,a,b,bank,.98,bendA);
  vec2 incoming=txChart(cardSize-p,cardSize-b,cardSize-a,.26,.88,bendB);
  float journey=(t-begin)/run;
  float returning=(t-answer)/.68;
  float startAt=.38*mid+.3*side;
  float progress=startAt+(1.-startAt)*journey;
  if(ink==6.)progress-=.017*sin(journey*18.85);
  float launch=txBell((t-begin-.009)*8.7);
  float hit=txBell((t-touch)*7.3);
  float second=txBell((t-stop)*6.4)*royal;
  float travel=smoothstep(-.105,.04,t-begin)*(1.-smoothstep(.99,1.43,journey));
  float home=smoothstep(-.079,.045,t-answer)*(1.-smoothstep(.98,1.37,returning));
  float alive=extra*smoothstep(1.28,2.18,t);
  float cycle=4.28+.55*uSeed+.54*delay-.41*request+.35*lift;
  float clock=mod(t-2.22,cycle);
  float call=txBell((clock-.41)*5.2)+.48*txBell((clock-.82)*7.);
  float arrival=1.43+.32*delay-.18*listen-.13*linked;
  float reply=txBell((clock-arrival)*4.5)+.64*txBell((clock-arrival-.4)*4.5);
  float echo=txBell((clock-2.65)*4.2);
  float source=.91*launch*(1.-.62*mid-.45*listen)+.93*second+.42*lift*txBell((t-.13)*6.);
  float sink=hit+.71*opposed*txBell((t-.14)*7.)+.28*listen*launch;
  float here=.18+.14*royal+.062*sin(phase+.94*t);
  float there=.21+.13*royal+.059*sin(1.3*phase+.71*t);
  float first=source+extra*smoothstep(.04,.42,t)*here+alive*(.43*call+.31*royal*echo+.18*linked*reply);
  float last=sink+extra*smoothstep(touch-.2,touch+.19,t)*there+alive*(.53*reply+.2*linked*call);
  vec3 col=vec3(.01,.018,.048);
  vec2 qa=p-a,qb=b-p;
  // An independent, shorter reply from the other side shares the receiver.
  // Its phase lags the main one. It is absent in the single-voice print.
  float crossTalk=max(voices,linked);
  if(crossTalk>.5 && extra>.5){
    float offset=.13+.05*voices;
    float splitAge=t-touch-offset;
    float repeatAge=clock-arrival-offset;
    float wisp=txBell((splitAge-.11)*5.)+.56*alive*txBell((repeatAge-.1)*5.);
    vec2 fork=vec2(-qb.x,qb.y+.26*qb.x);
    col+=txScatter(fork,send,receive,splitAge,phase+.86,.83,.36*wisp+.12*last,-.33);
    col+=txFocus(qb,t,send,wisp*.64,wisp*.45,phase+1.7);
  }
  float air=noise2(vec2(11.*p.x+uv.y*2.,4.*p.y-.13*t));
  float focus=txBell((uv.y-.81)*3.5)+.69*txBell((uv.y-.21)*5.);
  float stream=txBell((t-touch-.055)*3.8);
  col+=deep*(.032+.07*air)*focus*(.34+.58*extra+.41*royal+.88*stream);
  col+=txFocus(qa,t,mix(send,receive,.54*second),first,source,phase);
  col+=txFocus(qb,t,receive,last,sink,phase+2.);
  float split=ink==4.?1.:voices;
  float fresh=.53+.45*sin(phase+outgoing.x*8.-t*1.75);
  col+=txPacket(outgoing,send,after,progress,travel*(.88+.13*royal),t*.54,phase,fresh,split,ink);
  float peak=extra*(.57+.59*royal);
  // The planes are anchored to the apertures, not to fixed corners.
  float horizon=.09+.21*extra+.47*royal;
  float swell=txBell((t-touch+.085)*3.2);
  vec3 violet=vec3(.44,.19,.91);
  if(extra>.5){
    float upper=uv.y-.68;
    float lower=.33-uv.y;
    vec2 nearField=vec2(qa.x-.1*qa.y,qa.y);
    vec2 farField=vec2(qb.x-.38*qb.y,qb.y);
    vec3 farColor=mix(deep,receive,.72);
    float upperGain=(horizon+.31*swell)*smoothstep(-.42,.07,upper);
    float lowerGain=(horizon+.28*source)*smoothstep(-.45,.12,lower);
    col+=txBank(farField,farColor,violet,phase,upperGain,royal,sink);
    col+=txBank(nearField,send,deep,phase+2.2,lowerGain,royal,source);
  }
  // A received packet shears a near layer away from the carrier. Its
  // offset and the delay vanish exactly at the two contacts.
  float bend=4.*sat(incoming.x)*(1.-sat(incoming.x));
  if(royal>.5){
    vec2 wake=incoming;
    wake.y+=bend*(.026+.015*sin(phase+3.2*incoming.x-.8*t));
    float wakeFront=returning-.112*bend;
    col+=txPacket(wake,mix(receive,send,.5),violet,wakeFront,home*.63,t*.38,phase+.47,.3*max(.0,sin(1.8*t+phase+7.*wake.x)),1.,ink);
  }
  if(extra>.5){
    col+=txPacket(incoming,receive,send,returning,home*peak,t*.47,-phase,.98-fresh*.7,linked+.45*royal,ink);
    col+=txScatter(qb,receive,send,t-answer,phase,peak,.34*last,.18);
    if(royal>.5){
      vec2 crown=vec2(qb.x,-qb.y);
      crown.y+=.16*crown.x;
      float glow=.19+.16*max(.0,sin(.9*t+phase));
      col+=txScatter(crown,send,violet,t-touch+.033,phase+.5,1.06,glow+.23*last,.15);
    }
    if(royal>.5){
      col+=txScatter(qa,send,receive,t-stop,phase+.72,1.13,.14+.32*first,-.23);
    }
    if(alive>.001){
      float path=(clock-.41)*.98;
      float back=(clock-arrival-.05)*.86;
      float intensity=alive*(.36+.21*royal);
      if(path>-.37&&path<1.55)
        col+=txPacket(outgoing,send,after,path,intensity,t*.38,phase,0.,split,ink);
      if(back>-.36&&back<1.56)
        col+=txPacket(incoming,receive,send,back,intensity*.82,t*.32,-phase,0.,linked,ink);
    }
  }
  return min(col,vec3(1.3));
}
`;export{r as tamer,s as tamerForm};
