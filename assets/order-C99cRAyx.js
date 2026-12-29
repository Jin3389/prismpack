import{f as e}from"./field-Ckg-GR_Q.js";import{l as t,t as o}from"./particles-DPyuo4lO.js";import{f as l}from"./crystal-D3xROT7Y.js";import"./optics-CUrS9JAq.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const f=e+t+o+l+`
  const vec3 midnight=vec3(.009,.024,.067);
  const vec3 enamel=vec3(.023,.102,.18);
  const vec3 sky=vec3(.168,.424,.664);
  const vec3 gilt=vec3(1.03,.624,.172);
  const vec3 gold=vec3(1.03,.842,.521);
  const vec3 ivory=vec3(1.16,1.06,.875);

  // Two internal reflections. The stone occupies a small, bounded region.
  vec3 keystone(vec3 bg,vec2 p,float size,Cast c,float ignition){
    vec2 q=p/(size*vec2(.78,1.05));
    if(max(abs(q.x),abs(q.y))>1.45)return bg;
    vec2 side;
    float d=silhouette(q,side);
    float rim=(d-1.)*size;
    float t=c.t;
    vec3 col=bg+gold*.29*dLobe(rim*106.);
    if(rim>pixel*2.)return col;
    float table=smoothstep(.408,.439,d);
    vec2 axis=normalize(side+vec2(.0001));
    float split=dot(q,vec2(-axis.y,axis.x))+.063*sign(q.x);
    vec2 lift=.67*side*table+.23*axis*smoothstep(.67,.70,d+abs(split)*.29);
    lift+=vec2(-axis.y,axis.x)*sign(split)*.15*table;
    vec3 n=normalize(vec3(lift,1.));
    vec3 eye=normalize(vec3(.071*sin(.98*t+c.s),.094*cos(t*.89),-1.));
    vec3 ray=refract(eye,n,.595);
    float depth,len;
    vec3 pos=facets(vec3(q,.64*min(.57,1.-d)),ray,len);
    vec3 entry=ray;
    pos=facets(pos,ray,depth);
    float beam=dot(ray,vec3(.63,-.74,.22))+.31*entry.y;
    float flash=dLobe((beam-.54*sin(.93*t+.73))*10.);
    float gate=.13+.87*smoothstep(-.57,.6,cos(beam*7.3+t*.94));
    float facet=.32+.68*abs(dot(ray,vec3(.61,.68,-.41)));
    vec3 tint=exp(-vec3(.27,.79,2.41)*(.81*len+.43*depth));
    vec3 gem=mix(enamel,gold,.12+.68*gate)*tint*(.4+1.23*facet);
    gem+=gilt*(.086+.31*facet)*dLobe((d-.641)*6.);
    gem+=sky*dLobe((entry.x-.61*cos(t*.72))*9.)*(.25+.28*table);
    gem+=ivory*(flash*(.46+.68*gate)+.43*dLobe(split*28.)*table);
    gem+=ivory*edgeLight(rim,.00094)*(.62+.38*facet);
    gem+=gold*dLobe((d-.426)*54.)*.63;
    float fire=q.y-.48*q.x-.95*sin(1.54*t+c.s);
    gem+=ivory*.72*dLobe(fire*15.)+gold*ignition*(.4+1.23*dSpot(q*1.86));
    return mix(col,gem,dFall(-1.4*pixel,1.4*pixel,rim));
  }

  // A tapered leaf of mirror gold, seen in perspective. The folded
  // section has a lit bevel, a dark return and a long travelling glint.
  vec3 vane(vec3 bg,vec2 p,float lengthX,float angle,float width,float k,Cast c,float align){
    vec2 q=spin2(-angle)*p;
    float u=q.x/lengthX;
    if(u<.0||u>1.)return bg;
    float arch=4.*u*(1.-u);
    float bend=width*(1.12-.56*k)*arch;
    float w=width*min(1.6*u,2.44*(1.-u))*(1.48-.24*k);
    float d=q.y+bend;
    float edge=abs(d)-w;
    float slide=.46+.43*sin(1.31*c.t-.91*k+.27*c.s);
    float sweep=dLobe((u-slide)*13.);
    float reach=envelope(c.lapse-.24*u-.077*k,.079,.29)+.45*c.rest*envelope(c.cycle-.59*u-.17*k,.29,.52);
    float mask=smoothstep(.0,.056,u)*dFall(.957,1.,u);
    float v=d/max(pixel,w);
    float rib=edgeLight(d+.27*w,.00084);
    float strip=edgeLight(edge,.00079);
    float span=dLobe((v-.37-.24*cos(4.*u+c.t)) * 3.7);
    float shadow=smoothstep(-.33,-.19,v);
    float plane=.21+.63*shadow+.16*u;
    float patina=.5+.5*cos(9.*u+3.1*k+.51*c.t+.6*v);
    float mirror=dLobe((v+.49-.74*patina)*6.);
    float etched=edgeLight(abs(d+.09*w)-.76*w,.00048);
    vec3 metal=mix(midnight,gilt,.051+.55*shadow*patina);
    metal+=sky*(1.-shadow)*(.17+.97*patina);
    metal+=gold*(.12*span+.48*sweep*plane+.036*etched);
    metal+=ivory*(strip*(.13+.47*patina)+rib*(.31+.52*sweep)+mirror*.53);
    metal+=gold*reach*(.26+.51*plane);
    vec3 col=mix(bg,metal,align*mask*dFall(-pixel,pixel,edge));
    col+=gold*(.033+.27*reach+.13*sweep)*dLobe(edge*128.)*mask*align;
    return col;
  }

  vec3 coronet(vec3 bg,vec2 p,Cast c,float align){
    float u=min(.5*uAspect,.243);
    float tilt=1.-align;
    vec2 q=vec2(abs(p.x),p.y+.003);
    // The three pairs seat around the stone once. Their edges stay
    // aligned while the reflection moves between facets.
    vec3 col=vane(bg,q,u*.455,.763-.69*tilt,.0093,2.,c,align);
    col=vane(col,q,u*.725,.36-.34*tilt,.0145,1.,c,align);
    col=vane(col,q,u*.84,.072+.051*tilt,.0105,0.,c,align);
    vec2 tip=spin2(.36-.34*tilt)*vec2(u*.725,.0);
    col+=align*gold*glint(q-tip,.005)*(.72+.51*sin(2.2*c.t));
    return col;
  }

  // Reflect the same ray down both sides of the print. This is a curved
  // section of glass, with thickness, extinction and two refractive ridges.
  vec3 vault(vec3 bg,vec2 p,Cast c,float lock,float base){
    float x=abs(p.x);
    float y=-p.y;
    float h=base;
    float u=clamp(y/h,.0,1.);
    float rise=sqrt(max(.0001,u*(1.-u)));
    float bow=1.-exp(-13.*u);
    float vaultWidth=.5*uAspect;
    float tail=smoothstep(.6,1.,u);
    float arc=vaultWidth*(.756+.32*rise)*sqrt(max(.0001,bow));
    arc+=.02*sin(7.1*u+.17);
    arc*=1.-.97*tail*lock;
    float d=x-arc;
    float t=c.t;
    float depth=.019+.074*rise;
    float end=dFall(.073+.48*c.full+.426*c.high,.186+.77*c.full+.111*c.high,u);
    float progress=smoothstep(.19,.94,t);
    float sweep=envelope(c.lapse+.21-.42*u,.148,.29);
    float returnRay=c.rest*envelope(c.cycle-.86*u,.32,.72);
    float flow=smoothstep(-.019,.018,y)*dFall(-.034,.024,y-h);
    float wave=flow*end*dFall(progress-.09,progress+.16,u);
    if(wave<.001)return bg;
    // A curved prism opens into a set of fluted facets. Reflect and
    // refract one strip light at different widths along each cut.
    float angle=9.1*u+1.01*t+.09*c.s;
    float mid=.5+.5*cos(angle);
    float flash=sweep+.76*returnRay;
    float v=d/depth;
    float bevel=d+.016*sin(8.3*u+.73)-.011;
    float lip=bevel+.014+.029*rise;
    float transmission=dLobe(1.57*v);
    float sheet=dLobe((v+.26+.31*cos(13.*u))*3.9);
    float soft=dLobe((v-.34+.29*sin(7.*u-1.4))*2.32);
    float fold=lip+.028*rise*sin(7.5*u);
    float bar=dLobe((d-.014+.008*cos(15.*u))*147.);
    float echo=dLobe((v-.45*mid+.7)*9.7);
    float rim=edgeLight(bevel,.00104);
    float ridge=edgeLight(fold,.00087);
    float facet=dLobe((.48*mid+v-.58)*5.8);
    float visible=.24+.76*mid;
    float travelling=sweep+.68*returnRay;
    vec3 pane=midnight+sky*(.081+.63*soft*visible+.39*facet+.47*echo);
    pane+=gold*(.22*sheet+.13*bar+.46*echo)*visible;
    pane+=ivory*(.71*rim+.52*ridge)*(.14+.83*mid+travelling);
    pane+=gilt*(.32*bar+.27*sheet+.46*flash);
    vec3 col=mix(bg,pane,wave*transmission*.83);
    col+=wave*gold*(.061+.37*travelling)*transmission;
    col+=wave*sky*.27*soft*mid;
    col+=wave*ivory*ridge*.38*travelling;
    return col;
  }
  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    // With browser chrome open the print can occupy most of the height.
    // Re-seat the jewel above the print and close the vault before the label.
    float compact=smoothstep(.473,.56,uAspect);
    float summit=mix(headroom()-.018,.936,compact);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-summit);
    float h=summit-ground()+.045-.018*compact;
    float x=abs(p.x);
    float ignition=envelope(t-.488,.23,.42);
    float closeUp=envelope(t-1.08,.22,.51);
    float beat=c.rest*envelope(c.cycle,.36,.82);
    float rise=smoothstep(.07,.497,t);
    float align=c.high*smoothstep(.324,.861,t);
    float lock=c.high*smoothstep(.673,1.07,t);
    float lit=.51+.49*c.full;
    float side=p.x<.0?-1.:1.;
    vec3 col=mix(midnight,enamel,.24+.22*cos(6.*p.y));
    float distanceY=max(.0,-p.y);
    float angle=p.x/(.092+distanceY);
    float stalk=dLobe(angle*1.06);
    float skyReach=dFall(.06,.74,distanceY);
    vec4 cloud=billow(p*vec2(6.,3.)+vec2(c.s,.026*t),t*.53);
    vec4 shafts=dTap(vec2(angle*6.2+.17*t,c.s+.046*t));
    vec4 silk=dTap(vec2(angle*17.-.24*t,c.s+.1*t));
    float beam=(.063+.58*shafts.g*shafts.g+.33*silk.b*shafts.y)*stalk;
    vec3 sun=ivory*(.44+.63*ignition+.31*beat)+gold*.51;
    col+=enamel*(.38+.62*cloud.b)*cloud.g;
    col+=sky*lit*(.07+.26*cloud.y)*dLobe((x-.207)*13.);
    col+=sun*beam*skyReach*rise*smoothstep(-.037,.032,-p.y)*(.34+.44*cloud.x);
    col+=gold*dSpot(p*vec2(8.,17.))*(.18+.4*ignition+.19*beat);
    col+=sky*dLobe(p.y*9.)*.13;
    col=vault(col,p,c,lock,h);
    if(c.high>.5){
      float local=dLobe((x+.71*p.y-.18)*18.);
      col+=gold*local*align*dLobe(p.y*12.)*(.16+.39*ignition+.15*beat);
      if(p.y>-.136)col=coronet(col,p*vec2(1.,1.+.39*compact),c,align);
      vec2 q=vec2(p.x,p.y+h);
      float pulse=closeUp+.68*c.rest*envelope(c.cycle-.97,.21,.86);
      float focus=dSpot(q*vec2(12.,42.));
      col+=gold*lock*focus*(.28+.39*pulse);
      col+=ivory*lock*lance(q,.004+.004*pulse)*(.45+.55*pulse)*dFall(.12,.235,x);
      // Two reflected fans sweep to the very same point as the upper vault.
      float joined=smoothstep(.859,1.086,t);
      vec2 mirror=vec2(x,-q.y);
      col=vane(col,mirror,.33*uAspect,-.31,.0074,1.,c,joined);
      col=vane(col,mirror,.201*uAspect,.01,.0047,.0,c,joined);
      col+=gold*lock*glint(q,.014)*(.29+.52*pulse);
    }
    float settle=smoothstep(.04,.49,t);
    float size=(.023+.012*c.full+.006*c.high)*(.4+.6*settle)*(1.-.24*compact);
    vec2 jewel=p-vec2(.0,(.058-.039*compact)*(1.-settle));
    col+=gold*rise*dSpot(jewel*vec2(16.,18.))*(.12+.32*ignition+.11*beat);
    if(p.y>-.117){
      col=mix(col,keystone(col,jewel,size,c,ignition+.46*beat),rise);
    }
    col+=ivory*lance(jewel-vec2(.0,.69*size),.006+.005*ignition)*(.15+.87*ignition+.34*beat);
    float margin=smoothstep(.087,.204,x)+dLobe(p.y*12.)*.45;
    vec2 pollen=vec2(p.x+.007*sin(15.*p.y-.76*t),p.y+.041*t);
    col+=ivory*sunPollen(pollen*25.+c.s,t)*(.18+.68*margin)*lit;
    if(c.full>.5){
      vec2 g=vec2(x+.007*sin(t+side*1.7-6.*p.y),p.y+.067*t);
      col+=sunLeaf(g*14.+side*7.3,t,gold,ivory)*smoothstep(.11,.22,x)*(.64+.43*c.high);
    }
    return col*(.24+.76*smoothstep(.017,.173,uv.y))*(.78+.22*c.full);
  }
`;export{f as order};
