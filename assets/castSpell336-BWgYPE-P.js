import{w as e}from"./optics-Do5rthWM.js";import{i as t}from"./ink-CA2BgJmN.js";import{w as a,t as o,g as l}from"./particles-DPyuo4lO.js";import{p as s}from"./gildedFolio-DcJypLeL.js";import{l as i}from"./impulse-D0co8lya.js";const p=`
${e}
${t}
${a}
${o}
${l}
${i}
uniform vec4 uSpell;
uniform sampler2D uSigil;
const vec3 jade=vec3(.01,.394,.319);
const vec3 aqua=vec3(.044,.94,.68);
const vec3 honey=vec3(1.16,.717,.233);
const vec3 whiteMint=vec3(.89,1.07,.91);
const vec3 azur=vec3(.038,.215,.47);
${s}

// A stream leaves each edge of the spread. Travel is measured in fractions
// of the projected distance between the book and the receiving seal.
vec3 threadOfInk(vec2 p,float h,float wing,float a,float span,float t,float full,float high,float tight){
  float up=uA==5.?1.:.0;
  float s=sign(p.x);
  float x=abs(p.x);
  float v=sat(1.-p.y/h);
  float progress=mix(v,1.-v,up);
  float elapsed=a-progress*span;
  float equip=uA==3.?1.:.0;
  float field=uA==2.?1.:.0;
  float fast=uA==1.?1.:.0;
  float continuous=uA==4.?1.:.0;
  float charge=pulse3(elapsed,.159-.071*fast,.39-.17*fast);
  float smoke=pulse3(elapsed-.23,.26,.63);
  float renew=pulse3(elapsed-.59,.26,.48)*continuous;
  float entrance=smoothstep(-.26,-.02,elapsed);
  float tip=smoothstep(.0,.24,v);
  float foot=smoothstep(.74,1.,v);
  float spread=mix(wing,.411+.057*tight-.024*equip,tip);
  float flex=sin(3.14159*v);
  float pulse=.5+.27*sin(10.8*progress-2.61*t+s)+.23*sin(17.*progress-3.48*t-s);
  float stir=sin(6.4*v+2.28*t+s)*.021+sin(12.4*v-1.51*t)*.019;
  float arc=mix(spread,.283+.072*field,foot)+flex*(stir*(1.-.78*equip)+.021*charge);
  float hold=full*(.13+.14*high+.25*continuous)*(.29+1.21*pulse);
  float d=x-arc;
  float bound=smoothstep(-.073,.032,p.y)*dFall(h-.021,h+.07,p.y);
  if(abs(d)>.237||bound<.001)return vec3(.0);
  float f=progress*9.-t*2.79;
  vec4 cloud=inkCloud(vec2(f+s*.62,12.4*d));
  vec4 cell=dTap(vec2(f*3.09+s,52.*d)+cloud.xy*1.63);
  float flow=(cloud.r-.5)*.137+.022*(cell.b-.5);
  float wisp=d+.61*flow;
  float strength=(.34+.41*full+.25*high)*(charge+hold+.75*renew);
  float wildness=(.017+.019*high)*sin(f*1.67+s)+.51*flow;
  float curl=d-wildness;
  float gold=equip*.77+.17;
  vec3 centre=mix(aqua,honey,gold);
  vec3 haze=mix(azur,jade,cloud.r);
  vec3 c=haze*dLobe(wisp*8.4)*(.15+.91*cloud.g)*(.34+.89*strength+.78*smoke);
  c+=aqua*dLobe(wisp*29.)*(.12+.73*cell.x)*(.79*strength+.24*smoke);
  c+=whiteMint*dLobe((wisp+.031)*161.)*dLobe(elapsed*9.)*(.12+.62*cell.r)*high;
  c+=centre*dLobe(wisp*54.)*(.18+.69*cell.y)*(.24+strength*.69);
  float stroke=dLobe((d+.32*flow)*156.);
  c+=mix(centre,whiteMint,.39)*stroke*(.29+cell.a)*(.67*charge+.68*hold+.45*renew);
  c+=honey*dLobe(curl*195.)*(.12+.91*cell.g)*(.56*charge+hold+.41*renew);
  float glitter=motes(vec2(f*2.,d*23.+s),1.24,.62,2.1*t);
  c+=honey*glitter*(.31+strength)*dLobe(d*8.);
  if(high>.5){
    float will=d+.058*sin(1.28*f+s)+.51*flow;
    float silk=dLobe(will*48.)*(.28+.57*cell.b)+.66*dLobe(will*137.)*cell.x;
    c+=mix(azur,aqua,.57)*silk*(.67*smoke+hold+charge*.57);
    c+=sunLeaf(vec2(18.*d+s,f*1.7),t,honey,whiteMint)*(.32+strength)*dLobe(d*6.);
  }
  if(equip>.5){
    float seam=abs(d+.19*flow)-.018;
    c+=honey*dLobe(seam*251.)*(.28+strength*.73);
  }
  if(fast>.5)c+=whiteMint*glint(vec2(d,elapsed*1.9),.071)*charge;
  return c*bound*entrance*dFall(.157,.235,abs(d));
}

// The returning light is projected in the same ground plane as the seal.
// Its relief rotates slowly. The brighter pressure front only moves out.
vec3 impression(vec2 p,float a,float t,float high,float full,float px){
  float field=uA==2.?1.:.0;
  float equip=uA==3.?1.:.0;
  float continuous=uA==4.?1.:.0;
  float fast=uA==1.?1.:.0;
  float radius=.313+.061*full+.05*high+.065*field;
  float slope=mix(2.89,3.54,step(.56,uAspect));
  vec2 q=vec2(p.x,p.y*slope)/(radius*max(.79,1.-.54*p.y));
  float r=length(q);
  vec2 normal=q/max(.001,r);
  float u=sin(t*.83+.23);
  vec2 ray=spin2(.18*t+.084*u)*normal;
  float fire=pulse3(a-.057,.189,.56-.21*fast);
  float wave=sat((a+.09)/(.77+.22*field));
  float wake=wave*(2.-wave)*1.58;
  float crest=dLobe((r-wake)*15.)*smoothstep(-.12,.04,a)*dFall(.27,.82,a);
  float bloom=pulse3(a-.593,.21,.49)*continuous;
  float rest=full*(.37+.22*high+.18*continuous)*(.79+.21*sin(2.8*t+ray.x*3.));
  float charge=(.23+.41*full+.36*high)*fire+.49*bloom+rest;
  float fade=smoothstep(-.24,-.038,a);
  float drawn=smoothstep(-.319,-.046,a-.158*r);
  // Reuse the original 1024px engraving in its native channels. Project
  // once for the whole astrolabe so glyphs stay on their actual orbits.
  vec2 st=spin2(.18*t+.084*u)*q*.465+.5;
  vec3 plate=texture2D(uSigil,st).rgb;
  float shaft=dot(ray,vec2(cos(t*1.84),sin(t*1.84)));
  float inlay=.39+.61*dLobe((shaft-.64)*2.71);
  vec4 n=dTap(8.5*q+normal*.43*sin(.92*t));
  vec3 c=jade*dLobe(r*1.14)*(.47+.27*fire+.25*rest);
  c+=mix(aqua,honey,.62*equip)*plate.g*(.45+.71*charge);
  c+=mix(aqua,whiteMint,.39)*plate.r*(.98+.44*inlay+.32*charge)*drawn;
  c+=mix(honey,whiteMint,.21*fire)*plate.b*(.95+1.11*inlay+.48*high)*drawn;
  c+=jade*dLobe((r-.87)*6.)*(.13+.33*charge);
  c+=whiteMint*crest*(.33+.53*high+.44*field)*(.31+n.r);
  c+=honey*glint(p,.051+.025*high)*(.31+.91*fire+.62*rest+.46*bloom);
  float raise=p.y+.022;
  if(raise>.0){
    float height=.044+.105*full+.122*high+.193*field;
    float edge=smoothstep(.0,.055,raise);
    vec2 pos=vec2(p.x/(1.+raise*.73),raise);
    vec4 fog=inkCloud(pos*vec2(17.,4.6)-vec2(.0,1.49*t));
    float stream=pos.x+.048*(fog.z-.5);
    float beam=dLobe(stream*9.)+.53*dLobe((stream+.074)*27.)+.37*dLobe((stream-.042)*74.);
    c+=mix(aqua,whiteMint,.26)*beam*edge*dLobe(raise/height)*(.067+.68*fog.g)*(.21+charge);
    float veil=abs(stream)-radius*.79;
    c+=mix(aqua,azur,.39)*dLobe(veil*21.)*dLobe(raise/height)*(.41+fog.b)*(.37+field)*charge*edge;
  }
  return c*fade;
}

vec3 renderScene(vec2 uv){
  float px=fwidth(uv.x);
  float high=step(3.5,uTier),full=step(2.5,uTier);
  float aspect=max(.24,uAspect),tight=step(.56,aspect);
  float a=uSpell.x,span=uSpell.y,opening=uSpell.z,t=uSpell.w;
  float start=uA==5.?a-span:a;
  float end=uA==5.?a:a-span;
  float light=pulse3(start,.24,.57);
  float base=mix(.192,.153,tight);
  float crown=crownAt(tight);
  float h=(crown-base)/aspect;
  vec2 p=vec2(uv.x-.5,(uv.y-base)/aspect);
  vec2 q=vec2(p.x,(p.y-h)/(1.-.36*tight));
  float wing=coverWidth(full,high,tight,aspect);
  vec4 air=inkCloud(p*vec2(3.61,2.7)+vec2(.27*t,-.42*t));
  vec3 c=vec3(.006,.012,.041)+azur*(.08+.43*air.g)*air.b;
  float gap=abs(p.x)-.423-.048*sin(t+p.y*3.93);
  c+=jade*dLobe(gap*7.)*(.09+.38*air.r)*(.53+full*.33+.54*light);
  c+=aqua*dSpot(q*vec2(2.6,5.3))*(.21+.27*light)*(.59+air.a);
  c+=mix(aqua,honey,.73)*motes(vec2(21.*p.x,18.*p.y-1.26*t),1.53,.56,t*2.1)*(.12+.39*full+.27*high);
  if(abs(p.x)>.024)c+=threadOfInk(p,h,wing*(.094+.906*sin(opening*1.570796)),a,span,t,full,high,tight)*smoothstep(.025,.081,abs(p.x));
  if(p.y<.59)c+=impression(p,end,t,high,full,px)*dFall(.402,.585,p.y);
  if(q.y>-.32){
    vec2 book=q-vec2(.0,coverLift(t,light));
    vec4 smoke=inkCloud(vec2(q.x*8.,q.y*11.-t*1.52));
    vec2 fan=vec2(q.x/(.35+max(.0,q.y)*5.6),q.y);
    float ray=dLobe(fan.x*3.91)*dLobe(fan.y*3.26);
    float streak=dTap(vec2(31.*fan.x+smoke.b,4.7*fan.y-t)).g;
    float plume=smoothstep(-.107,.0,book.y)*ray*(.29+.69*streak+.18*smoke.r);
    c+=mix(aqua,honey,.22)*plume*(.43+.89*light+.31*high)*(.19+.81*opening);
    float writing=dLobe((abs(book.x)-wing*opening)*17.);
    c+=mix(honey,aqua,.44)*writing*dLobe(book.y*19.)*(.23+.7*streak)*light;
    vec2 seam=book+vec2(.0,.018);
    c+=mix(honey,whiteMint,.52)*glint(seam,.048+.024*high)*(.18+.93*light);
    c+=honey*dLobe(seam.x*85.)*dLobe(seam.y*13.)*(.07+.44*light);
  }
  return c;
}
`;export{p as castSpell};
