var p=Object.defineProperty;var m=(l,e,t)=>e in l?p(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var a=(l,e,t)=>m(l,typeof e!="symbol"?e+"":e,t);import{aM as w}from"./three-CmCihHPk.js";import{m as u,a as v}from"./stage-DIzfYL39.js";import{w as b}from"./optics-CUrS9JAq.js";import{l as x,w as y,g as L}from"./particles-DPyuo4lO.js";import{f as z,i as G,r as k}from"./crystal-D3xROT7Y.js";const q=`
${b}
${x}
${y}
${L}
uniform vec4 uSwing;
uniform vec3 uSpark;
const vec3 deep=vec3(.012,.035,.125);
const vec3 blue=vec3(.035,.36,1.16);
const vec3 ice=vec3(.34,.82,1.22);
const vec3 milk=vec3(.94,1.12,1.03);
const vec3 gold=vec3(1.24,.71,.22);
const vec3 whiteGold=vec3(1.21,1.05,.68);
const vec3 jade=vec3(.032,1.18,.67);
const vec3 pine=vec3(.007,.32,.287);
const vec3 flame=vec3(1.25,.102,.052);
${z}
${G}
${k}

vec3 folds(vec2 q){
  vec3 n=dTap(q).rgb-.5;
  vec3 m=dTap(q*2.31+.94*n.zx).rgb-.5;
  return n+.48*m+.22*(dTap(4.77*q+.87*m.xy).rgb-.5);
}
float lineGlow(float d,float width){
  float w=width*fwidth(d);
  float k=inversesqrt(1.+.21*w*w);
  return k*dLobe(k*width*d);
}

// Rotate the suspension, metal setting, stone and highlights as one
// about the fixed pivot. Only run the internal ray trace inside the gem.
vec3 weight(vec3 c,vec2 p,float angle,float radius,float swing,float surge,float full,float high){
  vec2 g=spin2(-angle)*p+vec2(0.,radius);
  float t=uAge;
  float size=.046+.011*full+.009*high;
  vec2 q=g/vec2(.82*size,1.25*size);
  float a=smoothstep(.50,.73,q.y);
  float streak=dLobe(g.x*131.);
  float path=.002+.0012*sin(135.*g.y);
  float blade=dLobe((g.x-path)*558.)+.54*dLobe((g.x+path)*452.);
  float braid=.6+.4*sin(313.*g.y);
  c+=a*(gold*(.51*dLobe(g.x*283.)+.18*streak)+whiteGold*blade*(.38+.53*braid));
  c+=jade*dSpot(g*vec2(10.,9.))*.21+gold*.12*dSpot(g*vec2(13.,11.));
  if(abs(q.x)>1.66||abs(q.y) > 1.9)return c;
  vec2 side;
  float d=silhouette(q,side);
  float rim=dFall(1.124,1.174,d);
  float field=.25+.57*surge+.15*sin(t*2.11+swing);
  float glimmer=.58+.4*cos(4.*swing+t);
  if(rim>.0){
    vec3 bezel=seat((d-1.036)/.115,side,q,t+swing,field);
    bezel+=whiteGold*dLobe((d-1.126)*57.)*(.59+.49*glimmer);
    bezel+=gold*dLobe((d-.991)*47.)*(.39+.47*side.y);
    bezel=max(vec3(.09,.045,.016),bezel);
    if(d<1.02){
      vec3 v=jewel(q,d,side,t+.7,.61+.23*glimmer,.28+field,swing*.22);
      // Recombine the refracted wavelengths into a transparent tourmaline.
      vec3 gem=vec3(v.x*.68+.061*v.y,v.b*.94+.35*v.g,.52*v.b+.63*v.g);
      gem+=pine*(.38+.38*glimmer)+jade*(.15+field*.16)*dLobe((q.x+.22*q.y)*9.);
      gem+=whiteGold*dLobe((d-.947)*77.)*.34;
      vec2 unit=normalize(side+vec2(.0001));
      float split=dot(q,vec2(-unit.y,unit.x))+.037*sign(q.x);
      float face=.5+.5*sin(4.61*side.y+1.73*side.x+3.51*swing+.7*t);
      float wall=smoothstep(-.021,.021,split);
      float lit=smoothstep(.428,.475,d)*mix(1.-face,face,wall);
      float slope=q.x*.93+.47*q.y+.81*swing+.12*sin(1.83*t);
      float sun=dLobe((slope+.3)*28.)+.52*dLobe((slope+.52)*8.);
      float cleft=dLobe(split*32.)*smoothstep(.14,.67,d);
      float frost=dLobe((d-.91)*46.);
      float pane=dLobe((d-.43)*38.);
      gem*=.17+.099*lit;
      gem+=vec3(.018,.086,.062)*(.4+.7*face);
      gem=mix(gem,vec3(.04,.38,.23)+jade*.26*lit,.09*abs(swing));
      gem+=ice*.34*lit*lit+milk*(.56*lit*sun+.29*pane*face+.25*cleft*lit);
      gem+=whiteGold*(.27*frost*face+.094*cleft);
      gem+=mix(jade,milk,.63)*.22*sun*smoothstep(.13,.75,d);
      bezel=mix(gem,bezel*(.66+.25*face),smoothstep(.953,.997,d));
    }
    c=mix(c,bezel,rim);
  }
  // Valance at the top of the cut, a rounded bail at the suspension.
  vec2 h=vec2(q.x,(q.y-.765)*1.42);
  float collar=abs(h.x)+1.06*abs(h.y+.11*abs(h.x));
  float cap=.94*dLobe(18.*(h.x+.104))+.32*dLobe(13.*(h.x-.18));
  float lip=dLobe((collar-.33)*38.);
  vec3 alloy=gold*(.15+.48*lip+.22*cos(h.x*36.))+whiteGold*(cap+lip*.43);
  c=mix(c,alloy,dFall(.33,.39,collar));
  c+=whiteGold*glint(g-vec2(-size*.25,size*.86),.009)*(.71+1.19*glimmer);
  c+=milk*glint(g+vec2(0.,size*1.50),.012)*(.52+1.61*surge);
  return c;
}

// Luminous wake of the previous part of the arc. The extremities keep
// their stored colour after the bob has left them.
vec3 trail(vec2 rel,vec2 bob,float radius,float speed,float t,float full,float high,float hit){
  float d=length(rel)-radius;
  float x=rel.x;
  float dx=x-bob.x;
  float wake=dLobe(dx*4.75)*smoothstep(-.07,.08,-dx*speed);
  float live=.23+.36*full+.21*high;
  float side=smoothstep(-.21,.21,x);
  vec3 dye=mix(blue,flame,side);
  vec3 m=folds(vec2(9.5*x-.8*t,43.*d-2.1*x));
  float spread=.019+.047*abs(dx);
  float f=d+(.015+.67*spread)*m.z;
  float slit=lineGlow(f-.006*m.y,269.);
  float strand=lineGlow(d-.002*m.x,562.);
  float edge=lineGlow(f+.021+.016*m.z,347.);
  float light=.28+.38*m.x+.22*sin(31.*x-3.5*t+m.y*3.);
  float drive=wake*(.4+.66*abs(speed))+.24*hit;
  float cap=dFall(.295,.448,abs(x));
  vec3 c=(whiteGold*.37*strand+gold*.32*dLobe(84.*d))*(.6+drive);
  c+=mix(jade,dye,.47)*(.18*dLobe(20.*f)+.16*slit)*(live+drive);
  c+=(gold*.44*edge+whiteGold*slit*.48+dye*.52*dLobe(f/spread))*drive;
  c+=mix(dye,whiteGold,.42)*light*live*(slit*.42+.26*dLobe(29.*f));
  c+=whiteGold*dLobe((d-.021-.013*m.z)*186.)*light*high*drive;
  return c*cap;
}

// Each bank takes the impulse from its own extremum and leads it down
// to the foot of the gate. The travelling focus is carried by the fold.
vec3 bank(vec2 p,float y,float age,float a,float flow,float hit,float full,float high,float open){
  float r=abs(p.x);
  float right=step(0.,p.x);
  float signX=2.*right-1.;
  float dy=(.92-y);
  float x=r-.336-.093*sin(3.98*dy+.19);
  float ripple=.037*sin(dy*9.1-.73*flow+signX);
  x+=.023*sin(7.9*dy+2.4)+ripple*smoothstep(.0,.33,dy);
  float pressure=age+1.14-.76*right;
  float travel=pressure-dy*(1.215-.95*right);
  float on=smoothstep(-.22,.082,travel);
  float follow=smoothstep(.16,1.05,age);
  float wave=.5+.5*signX*cos(a-3.7*dy);
  float pulse=wave*wave*wave;
  float fire=dLobe(7.52*travel)+follow*.72*pulse;
  float shift=.034*sin(6.3*dy-.61*flow+.92*signX);
  x-=open*(.023-.014*dy)+shift*full;
  vec2 f=vec2(16.*x+shift*6.,5.41*dy-1.16*flow+signX);
  vec3 n=folds(f);
  vec3 m=folds(f*vec2(2.17,1.12)+1.57*n.xy);
  float h=x+.037*n.y+.012*m.z;
  float a0=h-.009-.006*m.x;
  float b=h+.048+.029*m.y;
  float lens=dLobe(h*24.);
  float haze=dLobe(h*9.1);
  float crest=lineGlow(a0,169.)+.53*lineGlow(a0+.009*m.z+.007,361.);
  float strand=lineGlow(b,139.)+.7*lineGlow(b+.008+.005*n.z,223.);
  float flick=.47+.39*sin(35.*x+21.*n.x+2.2*flow)+.24*m.y;
  float w=.56+.29*n.y+.45*m.x;
  float rim=dLobe(h*48.);
  float shear=x-.071*n.x+.021*sin(28.*m.x+x);
  float gate=smoothstep(.095,.328,r)*smoothstep(.02,.21,y);
  vec3 tint=mix(vec3(.065,.32,.83),vec3(.86,.111,.075),right);
  vec3 light=mix(ice,vec3(1.32,.52,.16),right);
  float swirl=h-.07*sin(dy*14.-flow*.77+signX)-.021*m.x;
  float filament=lineGlow(swirl,245.)+.39*lineGlow(swirl-.007+.009*n.z,413.);
  float streak=lineGlow(h+.019+.008*n.x,372.);
  float frost=pow(sat(.52+.57*m.y+.34*n.y),3.);
  vec3 c=tint*(.19*haze+.49*lens+.34*rim)*(.42+.53*n.x+.48*m.z);
  c+=mix(light,whiteGold,.39)*(.29*filament+.31*streak)*frost*full;
  c+=tint*dLobe(23.*swirl)*(.09+.26*frost)*full;
  c+=light*(.31*crest+.12*lens+.48*rim*flick)*w;
  c+=mix(light,milk,.53)*crest*.43*flick;
  c+=light*strand*(.14+.29*flick)*full;
  c+=mix(jade,light,.42)*dLobe(b*19.)*(.08+.31*m.z+.29*w)*open;
  c+=tint*dLobe(19.*shear)*(.14+.11*high)*w;
  c+=light*dLobe((x+.043)*35.)*fire*high*.42;
  c+=milk*crest*fire*.29;
  c+=light*motes(vec2(26.*x,19.*dy-3.4*flow),2.57,.6,uAge)*haze*.68;
  float facet=.64+.36*sin(10.6*dy+signX-1.5*flow+2.4*n.x);
  c*=.63+.37*facet;
  return c*gate*(.08+on*(.24+.18*full+.13*high+1.05*fire+.43*hit));
}

// Below the card, a bowed caustic splits into two lips. Long rays in
// between follow the focus refracted by the weight at the opposite end.
vec3 passage(vec2 p,float y,float age,float flow,float focus,float beat,float hit,float full,float high,float open){
  float x=p.x;
  float h=(y-.153)/uAspect;
  float strip=h-.34*x*x;
  float move=focus*.86;
  float u=x-move;
  float local=dLobe(6.*u);
  float approach=.363-abs(x);
  float launch=dLobe(9.*(age+.185-.52*approach));
  float wake=smoothstep(-.68,-.04,age);
  float heat=hit+.66*launch+.42*beat;
  float difference=(.011+.024*full+.036*high+.037*hit)*open;
  float tilt=x+.14*h*sin(flow*.83);
  vec3 low=folds(vec2(tilt*7.6+flow*.82,strip*21.+.97*flow));
  vec3 g=folds(vec2(18.*tilt+low.y,47.*strip+low.z+flow*1.4));
  float d=strip-.011*low.z-.006*g.y;
  float cut=abs(d)-difference*(1.-4.92*x*x);
  float fil=lineGlow(cut+.006*g.z,296.);
  float ray=lineGlow(cut+.013*g.z-.009,168.);
  float edge=dLobe(cut*48.);
  float field=dLobe(d*11.);
  float gust=.51+.34*g.y+.42*low.x;
  float ink=.52+.45*sin(13.*low.y-.7*flow);
  float caustic=lineGlow(d-.035*low.y+.017,168.)*ink;
  vec3 dye=mix(blue,flame,smoothstep(-.35,.41,x));
  vec3 hue=mix(dye,jade,open*dFall(.15,.46,abs(x))*.95);
  vec3 c=hue*(.26*field+.26*edge+.24*fil+.13*ray)*gust;
  c+=mix(whiteGold,milk,open)*(.32*edge+.58*fil+.18*ray)*(.31+.47*ink);
  c+=mix(ice,gold,smoothstep(-.27,.27,x))*caustic*(.32+.55*heat);
  c*=.12+wake*(.59+.39*full+.45*high)+1.23*launch+hit*.91;
  if(full>.5){
    float base=.026*low.z+.014*g.x+.021*focus;
    float v=x/(1.+.67*max(.0,h));
    float warp=.017*sin(7.51*v+flow)+.013*low.x;
    vec3 n=folds(vec2((v+warp)*32.+flow*.29,h*2.3-1.86*flow));
    vec3 m=folds(vec2((v+.004*n.y)*99.-flow*.51,h*4.27-2.9*flow));
    float ribs=pow(sat(.54+.61*n.y+.24*m.x),4.);
    float highRay=dLobe((n.z-.22)*9.);
    float window=dFall(.18,.43,abs(x))*smoothstep(-.11,.02,d);
    float beam=dLobe(4.*(v-.62*move-.022*g.z));
    float depth=dLobe(3.2*(d-base));
    float veil=depth*(.39+.91*beam+.75*heat)*window;
    float opening=smoothstep(-.075,.012,difference-d*.19);
    c+=jade*veil*(.11+.44*ribs+.094*highRay+high*.09)*open;
    c+=milk*ribs*beam*depth*.29*window*open*(.4+.73*hit);
    c+=uSpark*veil*.23*(.28+ribs)*high*open;
    c+=pine*field*local*opening*(.35+.43*m.x)*open;
    float fine=dLobe((cut+.043+.01*low.z)*129.);
    c+=mix(jade,whiteGold,.39)*fine*(.09+.47*local)*high*open;
    c+=mix(whiteGold,milk,.59)*motes(vec2(v*32.,h*16.-3.1*flow),2.8,.55,uAge)*veil*.72;
  }
  c+=milk*dSpot(vec2((x-move*.8)*21.,d*62.))*(.21+.72*hit+.31*beat)*open;
  c+=gold*local*dLobe(33.*cut)*open*(.32+.17*beat);
  if(high>.5){
    float q=-d-difference*(1.-4.92*x*x);
    float spread=smoothstep(.004,.13,q);
    vec3 chisel=folds(vec2(22.*x+q*4.4+flow*.43, q*5.7+flow*.77));
    float ripple=q-.011*chisel.x-.006*g.z;
    float slash=lineGlow(ripple-.017-.023*low.x,246.);
    float shell=dLobe(33.*ripple)*(.43+.42*chisel.z);
    c+=mix(ice,jade,.64)*(shell+.36*slash)*open*(.36+.55*local);
    float emboss=dFall(.0,.169,q);
    float iris=dLobe((u+chisel.x*.024)*24.);
    float gleam=dLobe((u+chisel.y*.032)*91.);
    c+=whiteGold*(.32*iris+.62*gleam)*emboss*spread*open;
    // A second, dispersive front peels out of the bottom edge. Its
    // trailing caustic follows the actual x coordinate of the stone.
    float pass=max(.0,age);
    float slide=1.-exp(-3.4*pass);
    float outburst=smoothstep(-.04,.11,age)*dFall(.30,1.01,age);
    float bow=strip+.214*slide+.009*low.y+.044*x*x;
    float split=.004+.026*slide;
    float v1=lineGlow(bow,201.)+.38*lineGlow(bow-.006*chisel.z,357.);
    float v2=lineGlow(bow+split+.004*g.y,173.);
    float fire=pow(sat(.59+.42*chisel.x+.31*low.z),3.);
    float rayFan=dLobe(bow*13.)*fire;
    c+=outburst*((whiteGold*v1+ice*v2)*(.19+.83*fire)+jade*rayFan*1.43);
    float center=dLobe((u+.023*chisel.z)*30.);
    float nearEdge=dLobe(q*23.);
    float star=dSpot(vec2(u*8.1,ripple*266.))+.63*dSpot(vec2(u*214.,q*12.));
    float scale=.56+.38*beat;
    c+=open*(whiteGold*(star*.58+center*nearEdge)+gold*local*nearEdge*.83)*scale;
    c+=gold*local*lineGlow(ripple+.006*g.x,294.)*1.11*open;
    c+=mix(blue,jade,.55)*iris*dLobe(d*9.)*open*.51;
  }
  return c*dFall(.33,.53,abs(x))*dFall(.41,.56,y)*smoothstep(.028,.114,y);
}

vec3 renderScene(vec2 uv){
  float a=uSwing.x;
  float swing=-cos(a)*uSwing.y;
  float speed=sin(a);
  float age=uSwing.z;
  float flow=uSwing.w;
  float full=step(2.5,uTier);
  float high=step(3.5,uTier);
  float hit=smoothstep(-.117,.0,age)*dFall(.046,.58,age);
  float breathe=smoothstep(.33,1.27,age)*full;
  float beat=breathe*dLobe(4.2*swing);
  float open=smoothstep(-.095,.27,age)*(.53+.14*full+.13*high+.21*beat+.217*hit);
  float y=uv.y;
  float x=uv.x-.5;
  vec2 p=vec2(x,(y-.5)/uAspect);
  float shortCam=step(.56,uAspect);
  float h=.876+.029*shortCam;
  float radius=.683+.17*shortCam;
  float arc=mix(.515,.405,shortCam);
  float angle=swing*arc;
  vec2 rel=vec2(x,(y-h)/uAspect-radius);
  vec2 bob=radius*vec2(sin(angle),-cos(angle));
  float gap=length(rel-bob);
  float tip=dLobe((abs(cos(a))-1.)*10.);
  float sky=.5+.5*cos(a-3.76*(.86-y));
  vec3 haze=folds(p*vec2(4.24,2.63)+vec2(.29*flow,-.37*flow));
  float bright=.60+.59*haze.x+.34*haze.y;
  vec3 tint=mix(blue,flame,smoothstep(-.35,.35,x));
  vec3 c=vec3(.003,.008,.019)+deep*.068;
  c+=mix(pine,tint,.245)*(.115+.17*sky)*bright;
  c+=uSpark*.074*bright*(.29+sky);
  c+=whiteGold*sunPollen(p*19.+vec2(-.16*flow,.33*flow),uAge)*(.26+.17*full);
  if(abs(x)>.089)c+=bank(p,y,age,a,flow,hit,full,high,open);
  if(y<.56)c+=passage(p,y,age,flow,bob.x,beat,hit,full,high,open);
  if(high>.5){
    float tau=max(.0,age);
    float rise=1.-exp(-tau*4.6);
    float d=(.923+.043*haze.x+.086*x*x-y)/uAspect;
    vec2 u=vec2(x/(1.+.29*max(.0,d)),d);
    vec3 n=folds(vec2(24.*u.x+1.1*haze.x,u.y*2.-flow));
    float ray=pow(sat(.49+.66*n.z+.29*haze.y),5.);
    float fall=dLobe(1.34*d)*(.47+.59*bright);
    float lift=y-.144-.51*rise-.17*x*x+.035*n.x;
    float slope=dLobe(lift*13.);
    float swell=smoothstep(-.043,.03,age)*dFall(.095,.72,age);
    c+=mix(jade,milk,.33)*ray*(hit+.23*beat)*fall*1.6;
    c+=mix(jade,ice,.26)*swell*slope*(.43+1.65*ray)*bright;
    c+=milk*lineGlow(lift+.023*n.z,119.)*swell*.35*bright;
    c+=mix(whiteGold,jade,.34)*motes(vec2(u.x*27.,p.y*13.-4.2*flow),2.05,.61,uAge)*(.11+.39*hit);
  }
  if(y>h-.42*uAspect){
    float fade=smoothstep(-.421,-.22,(y-h)/uAspect);
    vec3 wake=trail(rel,bob,radius,speed,flow,full,high,hit);
    float charge=.38+.55*tip+.21*beat;
    float spark=dLobe(10.*gap);
    float glow=dLobe(4.4*gap);
    float color=smoothstep(-.225,.225,bob.x);
    vec3 shade=mix(blue,flame,color);
    c+=(wake+shade*(.37*spark+.29*glow)*charge)*fade;
    c+=(jade*.28+whiteGold*.31)*hit*glow*fade*(.57+.22*full+.21*high);
    if(high>.5){
      float after=max(.0,age);
      float offset=1.-exp(-3.7*after);
      float v=length(rel)-radius;
      float fan=v+.187*offset+.017*haze.x;
      float front=lineGlow(fan,153.)+.31*lineGlow(fan+.023*haze.z,294.);
      float echo=smoothstep(-.058,.015,age)*dFall(.16,.81,age);
      float veins=pow(sat(.5+.54*haze.z+.23*sin(47.*x)),3.);
      c+=(jade*dLobe(fan*17.)*.43+whiteGold*front*.63)*echo*(.34+veins)*fade;
      float plume=x-.41*v*clamp(x*5.,-1.,1.);
      float halo=dLobe(v*7.8);
      vec3 n=folds(vec2(plume*35.-flow,v*3.4+flow*.51));
      float r=pow(sat(.5+.68*n.x+.24*n.y),3.);
      float wide=dLobe(v*6.1);
      float gust=.15+.88*hit+.23*beat;
      c+=mix(shade,jade,.57)*halo*r*gust*wide*fade;
      float edge=lineGlow(v+.029+.014*n.x,342.);
      float moving=dLobe((x-bob.x)*7.);
      c+=mix(whiteGold,jade,.56)*edge*(.68+.61*moving)*r*fade;
    }
    c=weight(c,rel,angle,radius,swing,hit+.58*tip+.21*beat,full,high);
  }
  return c;
}
`,h={LIGHT:[1,.84,.43],DARK:[.54,.22,1],FIRE:[1,.3,.092],EARTH:[1,.6,.16],WATER:[.064,.53,.99],WIND:[.073,.93,.7]},A=l=>l===2?1.01:1.37,n=l=>{const e=Math.max(0,Math.min(1,l));return e*e*(3-2*e)};function j(l,e,t,s){const o=1.37/A(t),i=e*o-1.37,f=Math.max(0,i),c=Math.PI/.76,d=1.63+.068*s,r=1.5*Math.PI+c*Math.min(0,i)+d*f+(c-d)*.48*-Math.expm1(-f/.48),g=1-(t===4?.19:.32)*n(f/2.15);return l.set(r,g,i,e+.67*n((i+.15)/.94))}class M{constructor(){a(this,"u",{...u(),uSwing:{value:new w}});a(this,"root",v(q,this.u,"Pendulum / twin scales"));a(this,"tier",1);a(this,"scale",4)}setPrint(e){const t=/\[scale:(\d|1[0-3]),(LIGHT|DARK|WIND|EARTH|FIRE|WATER)\]$/.exec(e);this.scale=t?Number(t[1]):4,this.u.uSpark.value.fromArray(t?h[t[2]]:h.LIGHT)}trigger(e){this.clear(),this.tier=e,this.u.uTier.value=e}update({age:e,visHalfW:t,visHalfH:s}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const o=this.u;o.uAge.value=o.uReveal.value=e,o.uAspect.value=t/Math.max(1e-4,s),j(o.uSwing.value,e,this.tier,this.scale),this.root.visible=!0}clear(){this.tier=1,this.u.uSwing.value.set(0,0,0,0),this.root.visible=!1}dispose(){this.clear(),this.root.geometry.dispose(),this.root.material.dispose(),this.u.uNoise.value.dispose()}}export{M as PendulumCurrent,A as crossingTime,j as swingState};
