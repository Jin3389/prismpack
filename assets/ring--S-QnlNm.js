import{r as t}from"./optics-BZDQlkEO.js";import"./clock-BJSDI1FX.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";const e=`
vec3 loftedCinders(vec2 flow,float t,vec3 ember,vec3 incandescent){
 vec4 r=texture2D(uNoise,(floor(flow)+.5)/256.);
 vec2 d=fract(flow)-.5-(r.xy-.5)*.56;
 float fire=.5+.5*sin(6.283*r.x+t*(.51+.82*r.y));
 float reach=r.w*r.w;
 float width=.037+.026*r.w;
 float pixel=max(fwidth(flow.y),.001);
 float spread=width*width+.135*pixel*pixel;
 vec2 q=vec2(d.x-.19*d.y,d.y);
 float tail=max(0.,-q.y);
 q.y+=tail*(.19+.38*reach);
 float k=dot(q,q)/spread;
 float core=exp2(-k)*width*width/spread;
 float halo=.102*exp2(-.21*k);
 float burn=smoothstep(.62,.98,r.z)*(.31+.64*fire+.16*reach);
 float feather=1.-smoothstep(.024,.047,dot(d,d));
 return (mix(ember,incandescent,.56+.44*fire)*core+ember*halo)*burn*feather;
}`,o=`${e}
vec3 molten(vec2 p,float t,float heat,float high){
 float x=p.x;
 float base=.079+.043*sin(9.7*x+t*.56)+.023*sin(16.4*x-.49*t);
 float z=p.y-base;
 vec2 a=vec2(x+.015*sin(6.4*p.y-.48*t),z-.086*t);
 vec4 n=dTap(spin2(.48)*(a*vec2(12.,5.)));
 vec4 b=dTap(spin2(-.68)*(a*vec2(29.,11.))+1.33*n.yz);
 vec4 f=dTap(spin2(.53)*(a*vec2(89.,42.))+1.45*b.wx+1.1*n.yx);
 float vapour=.55*n.x+.34*b.y+.11*f.z;
 float edge=z-.062*(n.y-.5)-.013*(b.z-.5);
 float thickness=.068+.041*heat;
 float fire=dLobe(edge/thickness);
 float feather=dLobe((edge-.03)*7.);
 float tongue=dLobe((vapour-.64)*8.);
 float plume=smoothstep(.39,.89,vapour);
 float crest=dLobe((edge+.003*(b.y-.5))*166.);
 vec3 c=mix(vec3(.012,.005,.012),vec3(.064,.014,.008),n.y*n.z);
 c+=flame*(.095*feather+.39*fire)*(.12+.74*heat)*(.26+b.r);
 c+=mix(flame,gold,b.g)*plume*(.31+1.32*heat)*(fire+.36*feather);
 c+=mix(gold,hot,n.b)*heat*(crest*(.28+f.b*.45)+.63*tongue*fire*f.r)*(.27+f.x);
 c+=gold*motes(a*vec2(26.,19.),1.5,.55,t*1.1)*(.31+feather+high*.37);
 // The tall streaks carry the motion. Small cooling sparks pick up
 // the same heat front, leaving the gap between the banks dark.
 vec2 fine=p+vec2(.007*sin(6.4*p.y-.48*t)-.009*t,-.061*t);
 float convection=smoothstep(.21,.52,abs(x)/uAspect);
 float radiance=.15+.11*convection+.08*feather+.49*heat;
 c+=loftedCinders(fine*57.,t,gold,hot)*radiance;
 return c;
}`,a=`// Two long studio reflections and a warm environment below. The interior
// receives only reflected light from the opposite wall and a thin skylight.
vec3 alloy(vec3 n,float v,float t,float pitch,float c,float inside){
 vec3 N=vec3(n.x,c*n.y-pitch*n.z,pitch*n.y+c*n.z);
 vec3 r=reflect(vec3(0.,0.,-1.),N);
 float skew=.21*sin(t*.92)+.11*sin(t*.46);
 float sky=smoothstep(.04,.71,r.y+.31*r.x);
 float light=dot(r,vec3(-.59,.34,.73))+.23*skew;
 float sun=dLobe((light-.957)*12.);
 float key=r.x+.22*r.y-.31*r.z+skew;
 float slit=dLobe((key+.44)*6.)+.41*dLobe((key-.72)*12.);
 float floor0=dLobe((r.y+.26+.28*r.x)*4.);
 float rim=dLobe((r.y-.76-r.x*.15)*13.);
 float grazing=pow(max(.0,1.-sat(N.z)),3.);
 float studio=dLobe((r.x+.22*r.y-.035+skew)*4.3);
 float slit2=dLobe((r.x-.37*r.z+skew+.53)*15.);
 float dark=dLobe((r.x-.21*r.y+skew-.31)*8.);
 float env=.028+.59*sky+.109*r.z*r.z+.16*floor0+.24*studio;
 vec3 col=gold*env+flame*floor0*.26;
 col+=hot*(slit2*.97+.69*studio+.17*dLobe((r.y+.74)*14.));
 col*=1.-.68*dark;
 col+=hot*(.11+1.02*slit+.95*sun)*(.31+.69*sky);
 col+=white*(.66*rim+1.34*sun*slit+.46*grazing);
 col+=gold*(.21+.47*sky)*dLobe((v-.87)*18.);
 col=mix(col,col*vec3(.67,.56,.34)+gold*.29*dLobe((v-.67)*4.),inside);
 return col;
}`,l=` float tilt=.15+.231*roll+.028*sin(.92*t);
 float co=sqrt(1.-tilt*tilt);
 float angle=.54-.83*roll+.061*sin(1.24*t);
 vec2 q=spin2(angle)*(p-vec2(.0,center+.019*(1.-roll)));
 float size0=min(.139,uAspect*.338)*(.67+.33*roll);
 float h=size0*.17;
 float inner=.84*size0;
 float top=h*co;
 float ax=abs(q.x);
 float outerZ=sqrt(max(.0,size0*size0-q.x*q.x));
 float innerZ=sqrt(max(.0,inner*inner-q.x*q.x));
 float outerD=max(ax-size0,abs(q.y)-tilt*outerZ-top);
 float innerD=max(ax-inner,abs(q.y)-tilt*innerZ+top);
 float contour=max(outerD,-innerD);
 float mask=dFall(-.00076,.00076,contour);
 float edge=dLobe(contour*38.);`,s=`   float front=dFall(-.00062,.00062,q.y-top+tilt*outerZ);
   float back=(1.-front)*dFall(-.00062,.00062,q.y-top-tilt*innerZ)*dFall(-.00036,.00036,ax-inner);
   float cap=1.-front-back;
   float z=front*outerZ-back*innerZ+cap*(top-q.y)/tilt;
   float y=(q.y+z*tilt)/co;
   float r=max(.0001,length(vec2(q.x,z)));
   vec2 dir=vec2(q.x,z)/r;
   float v=clamp(y/h,-1.,1.);
   float v0=abs(v);
   float dist0=(r-inner)/(size0-inner);
   float arc=smoothstep(.76,1.,v0);
   float lip=smoothstep(.22,.5,abs(dist0-.5));
   float up=sign(v)*(.57*v0+.72*arc);
   float side=(front-back)+cap*(dist0-.5)*(1.26+.94*lip);
   float normalY=mix(up,1.,cap);
   vec3 n=normalize(vec3(side*dir.x,normalY,side*dir.y)+vec3(.00001));
   vec3 col=alloy(n,v,t,tilt,co,back);
   float brush=dTap(vec2(dir.x*3.7+t*.16,v*69.)).w;
   col*=.965+.07*brush;`,f=`
${t}
const vec3 gold=vec3(1.13,.649,.172);
const vec3 flame=vec3(1.09,.197,.021);
const vec3 hot=vec3(1.1,.917,.547);
const vec3 white=vec3(1.16,1.067,.892);
const vec3 shade=vec3(.013,.006,.015);
${o}

${a}

vec3 renderScene(vec2 uv){
 Spell s=readSpell(6.95);
 float t=s.t;
 vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
 float roll=smoothstep(.0,.89,t);
 float peak=beat(s,.99,.43,.73);
 float rush=beat(s,1.36,.32,.89);
 float hidden=smoothstep(1.42,2.51,t);
 float pulse=.5+.5*sin(t*1.16-.63);
 float strength=.39+.31*s.full+.30*s.high;
 float center=clamp(uCard.w+.074,.856,.892)+.004*sin(t*1.07);
${l}
 float beat0=.5+.5*sin(.91*t+q.x*17.);
 float ignition=strength*(peak+.29*rush);
 float heat=beat(s,.88+.71*(1.-p.y),.41,.92)*strength;
 float wave=heat*(.16+.84*s.high)+.17*s.full+.16*s.high*pulse;
 float flank=dLobe((abs(p.x/uAspect)-.47+.083*sin(8.*p.y+1.11*t))*9.);
 vec2 warped=p;
 float shadow=hidden*edge;
 warped+=vec2(.008,.016)*shadow*sin(39.*q.x+2.36*t+14.*q.y);
 vec3 bg=molten(warped,t,wave,s.high);
 float crown=dSpot(q*vec2(4.9,9.));
 bg*=1.-.58*crown*hidden;
 bg+=flame*(crown*.21+edge*.37)*(.094+.55*ignition+.09*pulse);
 bg+=gold*(.14*edge+.022*crown)*ignition;
 if(s.full>.0){
   vec2 stream=vec2(p.x+.019*sin(8.*p.y-.81*t),p.y+.24*smoothstep(.9,2.18,t)+.051*t);
   vec4 vapour=inkCloud(spin2(.65)*(stream*vec2(19.,6.)));
   bg+=flame*flank*wave*(.11+.65*vapour.r*vapour.r);
   bg+=hot*flank*wave*motes(stream*vec2(47.,21.),2.45,.37,t);
 }
 float fade=dFall(.113,.154,abs(q.y))*dFall(.146,.192,ax);
 if(fade<=.0)return bg;
 vec3 backlight=bg;
 vec2 coord=vec2(q.x/size0,q.y/size0);
 vec4 film=dTap(spin2(.42)*(coord*vec2(5.,8.))+vec2(.13*t,.31*t));
 vec4 charred=dTap(spin2(-.58)*(coord*vec2(17.,21.))+1.38*film.xz+vec2(-.27*t,.61*t));
 float glow=dLobe((contour+.006*(film.r-.5))*103.);
 float ghost=hidden*s.full*(.26+.62*beat0+.23*peak)*(.34+.60*s.high);
 float ash=smoothstep(.23,.84,charred.x*.42+film.z*.58);
 bg+=mix(gold,hot,film.x)*glow*((.041+.15*ignition)+.51*ghost*ash);
 bg+=flame*edge*ash*ghost*.32;
 if(mask>.0){
${s}
   // Heat travels along material coordinates. Light runs along a set
   // of irregular incisions rather than a screen-space overlay.
   vec2 tang=spin2(.64*roll+.17*t)*dir;
   float wavefront=dot(dir,vec2(.882,-.471));
   float pass=beat(s,1.19+.32*wavefront,.245,.81);
   float unmake=smoothstep(1.41,2.31,t-.23*wavefront+.24*(film.r-.5));
   float a=16.*tang.x+7.*tang.y;
   float b=12.*tang.y-7.*tang.x;
   float tilt0=v+.095*sin(a)+.14*sin(b);
   float script=.24*sin(1.48*a+.53*sin(b+2.*v)+v*2.);
   float pen=smoothstep(.03,.78,.5+.5*sin(1.5*b+.55*a));
   float stem=dLobe((tilt0+script)*18.)*pen;
   float flick=dLobe((tilt0-.26*cos(b+2.1*v+.21*sin(a)))*17.)*(1.-pen*.86);
   float barb=dLobe((sin(1.21*a-v+.65*sin(b))+v*.67)*7.)*dLobe((v-.23)*3.6);
   float incise=sat(stem+flick+.83*barb)*(.42+.58*roll)*(1.-cap)*dFall(.58,.76,abs(v));
   float heat0=pass*(.55+.45*s.high)+hidden*.26*beat0;
   float reveal=.18+.82*roll;
   float sheen=(1.-unmake)*reveal;
   float trace=ghost*(.29+.71*ash)*(.33+.54*beat0)*(.61+.39*charred.b);
   float present=sat(sheen+trace);
   col*=1.-incise*.41;
   col+=flame*heat0*(.085+1.8*incise+.14*arc);
   col+=hot*heat0*(incise*1.84+.09*arc);
   bg=mix(bg,col,present*mask);
   bg+=gold*mask*ghost*incise*ash;
 }
 if(s.high>.0){
   vec2 left=q-vec2(-.77*size0,top+.638*size0*tilt);
   bg+=white*glint(left,.031)*(.19*roll*(1.-hidden)+1.27*peak);
   bg+=gold*glint(q-vec2(.82*size0,-.57*size0*tilt),.029)*rush;
   bg+=hot*edge*ash*motes((q+vec2(.003*t,-.045*t))*53.,1.3,.58,t)*(.54*rush+.46*ghost);
 }
 return mix(backlight,bg,fade);
}
`;export{f as ring};
