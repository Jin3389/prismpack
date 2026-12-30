import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var o=e+`
vec3 renderScene(vec2 uv){
  float t=uReveal,mid=step(2.5,uTier),high=step(3.5,uTier);
  float wave=sin(t*1.31+.38*sin(t*.68));
  float arm=advance((t-.05)/.423);
  float hit=stroke(t,.388,.488,.912);
  float echo=stroke(t,.53,.746,1.58);
  float calm=smoothstep(1.08,2.87,t);
  float at=t-3.81-5.31*floor(max(0.,t-2.98)/5.31);
  float repeatHit=mid*stroke(at,-.179,.03,.594);
  float sense=hit+.52*repeatHit;
  float carry=.51*stroke(t,.3,.48,1.13)+.19*repeatHit;
  float focusY=uCard.w+.44*(1.-uCard.w)+.009*wave;
  vec2 p=vec2((uv.x-.5)*uAspect-.013-.018*wave+.122*(1.-arm)-.031*sense,uv.y-focusY);
  vec4 fog=turbulence(p*vec2(5.3,6.4)+vec2(.124*t,8.),t*.68);
  vec4 b=turbulence(p*vec2(9.,15.)+fog.xy*1.58+vec2(4.28,-.097*t),t*.59);
  // A shallow diagonal separates the approach from the reflected current.
  float x=p.x;
  float y=p.y-.112*x+.01*fog.y;
  float dist=length(vec2(x,y));
  float local=t-dist*1.09;
  float arc=stroke(local,.376,.60,1.52)+.67*mid*stroke(at-dist*1.09,-.042,.112,.83);
  float go=advance((local-.344)/.477);
  float f=.29+.15*mid+.15*high+.53*arc-.158*calm;
  vec3 navy=vec3(.01,.023,.063),deep=vec3(.058,.121,.238);
  vec3 cobalt=vec3(.076,.287,.486),ice=vec3(.249,.737,.812);
  vec3 white=vec3(.887,1.06,1.08),amber=vec3(.95,.64,.446);
  float edge=.6+fog.x+1.23*b.w;
  vec3 c=navy+deep*(.24+.57*edge)*(.46+.64*bell(y*4.1)+.51*bell((uv.y-.14)*7.));
  // Pressure face. Tight flow lines spill back towards the source.
  float left=max(.0,-x);
  float curve=x+(sqrt(y*y+.004)-.06325)*(.82-.115*wave+.08*arc)+.64*y*y;
  float speed=.204*t+.224*go+.06*arc;
  vec4 curl=turbulence(vec2(curve*44.,(abs(y)-speed)*8.)+1.13*b.rg,1.21*t);
  vec4 thin=sampleField(vec2(curve*128.,(abs(y)-speed)*17.)+1.13*curl.rg+1.87*b.xy);
  float d=curve+(.009+.076*smoothstep(.0,.2,dist))*(.73*b.x+curl.g+.29*thin.w);
  float density=sat(.5+.89*curl.a+.64*b.z+.28*thin.y);
  float rolling=falloff(d,.047)*(.16+.5*density);
  float mask=go*(1.-smoothstep(.17,.405,dist));
  float line=falloff(d,.003+.005*density);
  float grain=falloff(d+.016+.018*curl.x,.0026);
  c+=mask*f*((deep+.65*cobalt)*rolling+ice*(line+.34*grain)
    +white*line*line*(.47+1.05*density));
  // A compact white projectile, clipped just inside the curved interface.
  float axis=y-(.016+.253*left)*(.29*fog.x+.39*b.r);
  float approach=1.-smoothstep(.0,.022,curve);
  float nose=-.44*(1.-arm);
  float jet=(1.-smoothstep(nose,nose+.018,x))*approach;
  float run=t*.345+.273*arm+.093*repeatHit;
  vec4 jetN=turbulence(vec2((x-run)*6.2,axis*86.)+b.zy,1.08*t);
  float beam=falloff(axis+(.006+.064*left)*jetN.g,.0026+.021*left);
  float halo=falloff(axis,.013+.11*left);
  float charge=.246+.208*mid+.17*high+carry+.44*(1.-arm)-.13*calm;
  c+=jet*charge*((ice+deep)*halo*(.34+1.05*jetN.x)+white*beam*(.43+jetN.y)
    +amber*beam*beam*(.41+.6*jetN.z));
  c+=(white+.38*ice)*falloff(length(vec2(x-nose,axis)),.008+.013*sense)*(.37+.43*arm+.99*carry-.29*calm);
  // T4 folds a second, wider face behind the first. Its crest propagates
  // into the near field after the leading shock has already left.
  if(high>.5){
    float gap=.068+.014*sin(.918*t)+.22*abs(y)+.034*echo;
    float back=d-gap+.024*(fog.z+b.x);
    c+=advance((local-.53)/.55)*(.42+.63*arc+.32*echo)*(.4+density)
      *(cobalt*falloff(back,.028)+ice*falloff(back,.0041)+white*falloff(back,.0017)*.48);
  }
  float rim=abs(y)-.435*left-.018*fog.r-.047*left*b.g;
  c+=go*approach*f*(cobalt*falloff(rim,.033)+ice*falloff(rim,.004)*(.51+.65*b.w))
    *(.45+.44*high);
  // Transmission along the margins meets in a lower, foreshortened crest.
  float lower=uv.y-uCard.y*.51+.02*wave;
  float far=abs(x+.012)-.236;
  float push=stroke(t-.59*abs(x),.76,1.06,1.97)+.56*stroke(at-.59*abs(x),.29,.59,1.38);
  float backTime=advance((t-.537)/.803);
  float bed=lower-1.67*x*x+.032+.135*x-.033*push;
  float seam=bed+.043*fog.g+.026*b.x;
  vec4 tide=turbulence(vec2((sqrt(.008+x*x)-.087*t-.12*backTime)*5.,seam*49.)+b.zw,t*.84);
  float wash=seam+.033*tide.x;
  vec4 lace=sampleField(vec2(x*38.-.78*t,wash*153.)+1.12*tide.wy);
  wash+=.011*lace.g;
  float body=sat(.43+1.32*tide.x+.64*b.z+.22*lace.b);
  float pool=.39+.256*mid+.28*high+.79*push-.13*calm;
  float frame=falloff(far+.096*fog.b+.061*b.a,.036)*(.69+.71*b.x+.76*fog.g);
  c+=go*(.10+.11*high+.54*arc)*(cobalt+ice*.24)*frame;
  c+=backTime*pool*(.38+.89*body)*(deep*falloff(seam,.064)*(.98+1.45*tide.g)+
    ice*falloff(wash,.013)*(.51+1.31*tide.b)+white*falloff(wash,.0036)*(.64+.96*tide.x+.38*lace.w));
  float ripple=wash+.041+.038*tide.z+.03*push;
  c+=backTime*high*pool*(.13+sat(.45+tide.g))*(cobalt*falloff(ripple,.014)+ice*falloff(ripple,.003)*.57);
  // A pearl cap travels outwards along the wake rather than lighting the sky.
  float cap=stroke(t-1.93*dist,.438,.51,1.34)+.47*stroke(at-1.93*dist,.032,.14,.831);
  c+=mask*(white+.37*amber)*cap*(falloff(d,.018)+.34*grain)*density;
  c+=go*(.18+.54*high)*mask*amber*falloff(d+.006,.0022)*density;
  return c;
}
`;export{o as intercept};
