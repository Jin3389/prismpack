import{l as a,a as i,i as n,b as s}from"./accretion-DHkLlRTN.js";import{w as l}from"./optics-CUrS9JAq.js";import{t as o}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const c=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    Tide b=infall(s);
    vec2 p=uv;
    if(uSeed>.5)p.x=1.-p.x;
    vec2 d=vec2((p.x-.50-b.side)*uAspect,p.y-.886);
    float dist=max(.001,length(d));
    float pull=b.size*b.size/max(.0001,dot(d,d));
    float twist=.136+.12*b.side+.038*sin(.36*b.t+b.key);
    if(uB==7.)twist=.032;
    if(uB==5.)twist=-.18;
    vec2 lens=d*(1.-min(.94,pull));
    vec2 plane=lens+vec2(.31,.56);
    vec4 dust=dTap(plane*4.83+b.key);
    vec4 cloud=dTap(plane*10.62+dust.xy*2.+b.key);
    float nebula=cloud.r*dust.b;
    float dark=uB==8.?1.-.84*b.pull:1.;
`,r=`    vec3 c=(vec3(.005,.007,.024)+vec3(.073,.159,.364)*nebula*nebula)*dark;
    c+=vec3(.62,.849,1.)*(dDust(plane,49.,b.t,.064)+.46*dDust(plane,91.,b.t,.053))*(.26+.5*b.full+.34*b.high);
    if(uB==4.)c*=1.-.57*b.flash*pulse3(b.age+.42,.39,.42);
    c+=stream(p,b,.0);
    if(b.high>.0)c+=stream(vec2(1.-p.x,p.y),b,1.)*.44;
`,d=`    if(dist<.51){
      vec2 q=rotateGas(d,-twist);
      vec3 field=horizon(c,q,b);
      c=mix(c,field,dFall(.396,.508,dist));
    }
    return c*(.66+.197*b.full+.133*b.high);
  }
`,b={waterOptics:l,triadMotion:o,infallState:s,incomingStream:n,orbitGas:i,lensedHorizon:a,contactPlane:c,innerGlow:r,gravitationalLensing:d};function p(t={}){const e={...b,...t};return`
  ${e.waterOptics}
  ${e.triadMotion}
${e.infallState}
${e.incomingStream}
${e.orbitGas}
${e.lensedHorizon}
${e.contactPlane}${e.innerGlow}${e.gravitationalLensing}`}const g=p();export{g as starTide};
