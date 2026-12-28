import{r as e}from"./relicJewel-B_yRAlQn.js";import{r as t}from"./optics-3n-PN87n.js";import"./crystal-D3xROT7Y.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";const h=`
  ${t}
${e}  const vec3 azure=vec3(.089,.417,1.29),teal=vec3(.103,1.17,1.05);
  const vec3 violet=vec3(.625,.214,1.196);
  // A fan is sampled by direction. Its bright filaments stay attached
  // to one optical edge as that edge swings, even near the screen border.
  vec3 spectrumFan(float u,float t,float focus,float fine){
    vec4 n=dTap(vec2(9.*u, .21*t));
    vec4 f=dTap(vec2(31.*u, .32*t+.8));
    vec4 g=dTap(vec2(87.*u, .41*t+1.23));
    float ray=.36*n.g+.64*f.x;
    float lines=smoothstep(.31,.82,ray)*(.33+.89*g.b);
    float fineLight=dLobe((u-.08)*20.);
    float hot=dLobe((u+.231)*37.)+.63*dLobe((u-.347)*51.);
    float glass=dLobe(u*1.86)*(.13+.78*n.r*n.r+.65*lines);
    vec3 c=azure*glass+ice*lines*dLobe(u*2.77)*(.4+.54*fine);
    c+=mix(ice,milk,focus)*(.9*fineLight+.89*hot)*(.39+f.y);
    c+=fine*(violet*.68*dLobe((u-.411)*25.)+teal*.56*dLobe((u+.268)*28.));
    return c;
  }

  // Overlapping refracted patches on a faintly uneven floor. Break
  // each fold before the next one, with colour splitting at its edge.
  vec3 lace(vec2 v,float t,float fine){
    vec4 f=dTap(v*2.95+vec2(.1*t,-.127*t));
    vec2 q=v+.243*(f.xz-.5);
    vec4 g=dTap(q*5.46+vec2(-.083*t,.115*t)+.21*f.zw);
    vec4 h=dTap(q*10.28+.44*g.rg+vec2(.017*t,.13*t));
    float p=(.53*f.x+.34*g.w+.13*h.y-.51);
    float l=(.41*f.y+.43*g.z+.16*h.g-.48);
    float broad=dLobe(p*9.)+.61*dLobe(l*12.);
    float sharp=dLobe(p*38.)+.64*dLobe(l*36.);
    vec3 caustic=azure*broad*.48+ice*sharp*.86;
    caustic+=fine*(violet*.92*dLobe((p-.029)*33.)+teal*.87*dLobe((l+.021)*31.));
    return caustic*(.18+f.w*.32+.82*g.r*g.r);
  }
  vec3 renderScene(vec2 uv){
    Spell s=readSpell(5.8);
    float t=s.t,hit=.846+.314*s.full,a=t-hit;
    float shift=sin(t*1.02+.39);
    float arc=smoothstep(.11,hit,t);
    float lock=smoothstep(.26,hit,t);
    float echo=mod(t+1.6,s.span)-1.6-hit;
    float relight=s.echo*strike(echo,.57,.93);
    float ignition=strike(a,.144,.69)+relight*.87;
    float ready=(.34+.30*s.full+.28*s.high)*lock;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float x=p.x,y=p.y;
    float r=.044+.012*s.full+.007*s.high;
    float seatY=.922-.012*arc;
    float swing=.24*(1.-arc)+.052*sin(1.23*t)+relight*.061;
    vec2 q=spin2(.028*shift-.22*(1.-arc))*(p-vec2(.0,seatY))/r;
    float root=seatY-1.29*r;
    float depth=max(.0,root-y);
    float dist=abs(x);
    vec4 fog=inkCloud(p*vec2(7.,4.)+vec2(.177,.096)*t);
    vec3 c=vec3(.004,.011,.03)+deep*(.17+.51*fog.r*fog.g);
    float height=dLobe((y-.86)*6.);
    c+=blue*height*dLobe(x*9.2)*(.15+.43*lock+ignition);
    if(y>.76){
      float dx=x-.083*(1.-arc)-.008*shift-(y-seatY)*(.47+.16*shift);
      float shaft=dLobe(dx*59.)+.43*dLobe(dx*22.);
      c+=mix(ice,milk,.43)*shaft*(.34+.39*lock+.72*ignition)*smoothstep(.0,.06,y-seatY);
      c+=blue*dSpot(q*.53)*(.32+.87*ignition)*smoothstep(.76,.82,y);
    }
    if(y>.85){
      float dy=y-seatY;
      float u=(x-.083*(1.-arc)-.008*shift)/max(.05,dy+.107);
      float beam=smoothstep(.0,.061,dy);
      c+=beam*ice*(.26*lock+.49*ignition)*dLobe((u-.186-.038*shift)*16.);
    }
    // A travelling packet has to reach the receiver before the floor
    // lights. Only the split beam revisits the outer edge in T4.
    float path=depth*1.19;
    float fire=strike(a-.391*path,.093,.66)+s.echo*strike(echo-.39*path,.279,.94);
    float live=ready*smoothstep(-.07,.21,a-.39*path);

    float scan=.5+.5*sin(1.72*t-2.8*depth);
    float hand=sign(x);
    float trace=.211+.023*shift+.018*sin(1.96*t+2.1*hand)+.011*hand;
    float impactX=(root-.164)*trace;
    if(y<root+.01){
      float pathX=dist/max(.024,depth);
      float g=(pathX-trace)*6.7;
      vec3 fan=abs(g)<1.92?spectrumFan(g,t+2.92*hand,.24,s.high):vec3(0.);
      float attenuation=smoothstep(.11,.182,y)*smoothstep(.0,.056,root-y);
      float air=(.21+fog.x*.37+.31*fog.g)*(.83*fire+live*(.33+.26*scan+.31*s.high));
      c+=fan*air*attenuation*smoothstep(.019,.07,dist);
      c+=azure*(.31*fire+.17*live)*dLobe(pathX*3.1)*attenuation;
      c+=ice*glint(vec2(x,root-y),.021)*(fire+live)*smoothstep(-.009,.0,root-y);
    }
    // Trace the exposed crown on each side of the card. The outer lobe
    // sweeps the side margin while the point feeds the lower receiver.
    vec2 shoulder=spin2(.22*(1.-arc)-.028*shift)*vec2(hand*.722*r,-.233*r);
    vec2 v=vec2(dist-abs(shoulder.x),y-seatY-shoulder.y);
    float len=length(v);
    float spark=strike(a-.39*len,.167,.83)+s.echo*strike(echo-.39*len,.34,1.);
    float held=ready*smoothstep(-.15,.14,a-.39*len);
    float strong=step(.0,x);
    float weight=.18+.68*s.full*strong+s.high*(.8-.66*strong);
    float power=weight*(spark*.85+held*(.49+.17*sin(t*1.79-hand)));
    if(v.x>-.01&&len<.41){
      float along=dot(v,vec2(.891,-.454));
      float grad=dot(v,vec2(.454,.891))/max(.029,along);
      float sweep=.113*sin(t*.884+hand*1.66)+.071*shift;
      float tilt=grad-sweep;
      float taper=smoothstep(.0,.028,along)*smoothstep(-.01,.009,v.x);
      float decay=dFall(.06,.41,len);
      vec3 fan=spectrumFan(tilt*1.19,1.12*t+hand*3.1,.57,s.high);
      float glare=dLobe(tilt*15.)+.29*dLobe(tilt*4.);
      vec3 scatter=ice*glare+fan;
      scatter+=azure*.47*dLobe((tilt+.58)*2.03);
      scatter+=s.high*violet*.46*dLobe((tilt-.51)*10.);
      c+=scatter*power*decay*taper*(.44+.36*fog.y);
      float lobe=dot(v,vec2(.925,.38))-.09*shift*len;
      float b=dot(v,vec2(-.38,.925));
      float top=smoothstep(.0,.044,lobe)*dLobe((b-.13*lobe*shift*hand)*23.)*decay;
      float highGleam=top*(.17+.83*s.high)*(.41*held+.86*spark)*(.54+.57*fog.w);
      c+=highGleam*(azure*.69+ice*.41*dLobe((b-.13*lobe*shift*hand)*96.));
      c+=decay*power*ice*.18*dLobe(tilt*2.)*taper;
    }
    if(v.x>-.01&&v.y<0.&&y>.124){
      // Much steeper facets give the narrow screen a continuous skirt
      // of slant light. The same fronts travel down it before floor impact.
      float angle=v.x/max(.025,-v.y);
      float glass=(angle-.42-.053*sin(t*.88+2.*hand))*3.75;
      float foot=smoothstep(.0,.12,-v.y)*smoothstep(.124,.232,y)*smoothstep(-.01,.002,v.x);
      float drift=.4+.19*sin(1.37*t+hand+len*4.1);
      vec3 rim=spectrumFan(glass,t+hand*4.5,.27,s.high);
      float haze=.79*dLobe(glass*.96)*(.08+drift*fog.y);
      c+=(rim*.56+ice*haze)*power*(.18+.63*s.full)*foot*(.17+drift*fog.z+.41*fog.y);
    }
    c+=(milk+ice)*glint(v,.02)*power*(1.11+.49*shift);
    if(y<.323){
      float arrival=a-.342;
      float hot=strike(arrival,.134,.85)+s.echo*strike(echo-.342,.42,.77);
      float caught=ready*smoothstep(-.085,.136,arrival);
      float field=(.91*hot+caught*(.64+.17*scan))*dFall(.275,.323,y);
      float z=.164-y;
      vec2 bed=vec2(x,z*2.64);
      float u=dist-impactX;
      vec2 focal=vec2(u,z);
      vec4 a0=dTap(bed*14.),a1=dTap(bed*67.+1.86*a0.xy);
      float slab=.18+.4*a0.x+.38*a1.g;
      float focus=dSpot(focal*vec2(20.,39.));
      float crest=dLobe((z+.009*(a0.r-.5))*59.);
      float surge=dLobe((length(bed)-max(0.,arrival)*.47)*28.)*hot*dFall(.265,.323,y);
      float halo=dLobe(z*13.);
      float wash=dLobe(z*15.)*(.41+.52*slab);
      vec2 proj=bed-vec2(.051*shift,.027*sin(t*1.17));
      vec3 bedLight=lace(proj*vec2(3.49,5.06),t,s.high);
      float patchGlow=dSpot(focal*vec2(8.,12.));
      float focalFan=dLobe((u-.78*z+.037*a1.b)*14.)*dLobe(z*11.);
      float sparkle=dLobe((a1.b-.48)*21.)*dLobe((a1.r-.52)*16.);
      float shiver=.3*patchGlow+.52*focalFan+.39*halo;
      bedLight*=.44+.43*shiver;
      // A grazing caustic from the two bevels. Disperse at bright
      // edges only, fading each before it reaches the next face.
      float h1=dot(focal,vec2(.34,.924))+.012*shift+.012*(a0.b-.5);
      float h2=z-.31*u-.019*hand*shift+.017*(a0.x-.5);
      float arc1=dLobe((u+.047)*12.)*(.28+.73*a1.r);
      float arc2=dLobe((u-.048)*16.)*(.21+.83*a0.y);
      float flicker=.58+.43*sin(2.03*t+hand*1.49);
      vec3 slit=ice*(dLobe(h1*184.)*arc1+dLobe(h2*178.)*arc2);
      slit+=violet*dLobe((h1-.008)*192.)*arc1+teal*dLobe((h2+.011)*184.)*arc2;
      c+=slit*(flicker+.62*hot)*field*(.22+.63*s.high);
      c+=(deep+.19*ice)*slab*dLobe(z*13.)*.57;
      c+=field*(bedLight*(.27*halo+.46*wash+.83*shiver)+azure*.19*wash);
      c+=field*shiver*(ice*.14+milk*.34*sparkle);
      c+=hot*ice*(.54*focalFan+.62*patchGlow)*(.43+.54*a0.g);
      c+=field*(teal*.22+blue)*crest*(.093+slab*.37);
      c+=ice*surge*(.37+.54*bedLight.g)*s.high;
      c+=ice*focus*(.47*hot+caught*.39);
      c+=milk*glint(focal*vec2(.77,1.21),.027)*(1.62*hot+1.28*caught);
      vec2 slash=spin2(hand*(.33+.1*shift))*focal;
      c+=ice*glint(slash*vec2(.42,2.83),.019)*(hot+.6*caught);
      c+=ice*field*(.6+.65*hot)*motes(bed*42.,1.0,.34,t*2.)*dLobe(z*11.);
    }
    c+=drift(p,vec2(-.007,.026),t,ice,(.14+fire+.34*ready)*(.58+fog.r));
    if(max(abs(q.x),abs(q.y))<1.61){
      vec2 side;
      float d=silhouette(q,side);
      float aa=.016;
      if(d<1.195){
        vec3 silver=seat((d-1.079)*10.,side,q,t,ignition);
        silver*=.46+.54*smoothstep(.998,1.054,d);
        c=mix(c,silver,dFall(1.156,1.183,d));
        if(d<1.01)c=mix(c,jewel(q,d,side,t,lock,ignition,swing),dFall(1.-aa,1.01,d));
        vec2 tooth=vec2(abs(q.x)-.811,q.y-.226);
        float rim=length(tooth*vec2(1.,.64));
        if(rim<.111)c=mix(c,seat(rim*10.,tooth,q,t,ignition),dFall(.083,.11,rim));
      }
    }
    float sourcePower=power*(.72+.36*sin(t*1.61+hand*1.72));
    c+=ice*glint(v-vec2(.013*r,.018*r),.024)*sourcePower;
    c+=milk*glint(spin2(hand*.71)*v,.016)*sourcePower;
    c+=milk*glint(q-vec2(-.472,.687),.159)*(.57+.43*shift+ignition);
    c+=ice*glint(q-vec2(.0,-1.266),.259)*(.41*ready+ignition);
    c+=milk*glint(spin2(.984)*vec2(x,root-y),.019)*(.6*ready+.97*ignition);
    return c;
  }
`;export{h as sapphire};
