import"./part-K4CUX6EG.js";var o=`
  float budBell(float x){return exp2(-x*x);}
  float sp2(vec2 p){return exp2(-dot(p,p));}
  float band(float d,float w){return exp2(-abs(d)/w);}
  vec4 sapTap(vec2 p){
    vec2 f=fract(p);
    return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.)-.5;
  }
  // Large displacements set the shape. Smaller scales modulate transmission.
  vec4 vapour(vec2 p,float t){
    mat2 m=mat2(1.84,1.07,-1.07,1.84);
    vec4 a=sapTap(p+vec2(.048*t,.0));
    p=m*p+1.45*a.zw;
    vec4 b=sapTap(p+vec2(.0,.081*t));
    p=m*p+.98*b.yw;
    vec4 c=sapTap(p-vec2(.09*t,.0));
    p=m*p+.67*c.xw;
    vec4 d=sapTap(p);
    return .51*a+.28*b+.147*c+.063*d;
  }
  // Unfurl changes once. The first exposure is short, the local current survives.
  // x = opening, y = pressure light, z = late circulation
  vec3 living(float t,float at,float span,float phase){
    float a=(t-at)/span;
    float open=smoothstep(-.50,.76,a);
    float flash=smoothstep(-.32,.34,a)*(1.-smoothstep(.35,1.32,a));
    float breath=sin(.91*t+phase+.43*sin(1.21*t-.63*phase));
    float slow=sin(.51*t-.75*phase);
    float linger=(.56+.29*breath+.15*slow)*smoothstep(.56,1.74,a);
    return vec3(open*(.96+.04*sin(1.37*t+phase)),flash,linger);
  }
  // Organic front with a shadow on one side. Broad curls bend the front.
  // Sub-pixel striations only alter translucency, never move its silhouette.
  vec3 unfurlLayer(vec3 behind,vec2 q,vec3 life,float scale,float heat,float t,vec3 tint){
    float s=q.x, v=q.y*scale;
    float flex=life.x+.22*life.z;
    vec4 a=sapTap(vec2(s*3.47+scale*31.,v*.98-.32*flex)+.016*t);
    vec2 u=vec2(s*9.1+a.y*.85,v*2.4+a.x*1.39-.81*flex);
    vec4 b=sapTap(u+vec2(-.036*t,.024*t));
    vec2 k=u*2.25+1.14*b.xz;
    vec4 c=sapTap(k+vec2(t*.036,.01*t));
    vec4 f=sapTap(2.45*k+1.15*c.yz);
    float n=(.38+.5*life.x)*(.59*a.x+.32*b.x+.165*c.y+.062*f.z);
    float d=v+n;
    float rib=d+.085*b.w+.052*c.g;
    vec2 span=vec2(u.x+a.w*1.1,11.*rib+.34*c.x);
    vec4 strands=sapTap(span*vec2(.79,2.45));
    vec4 grain=sapTap(span*vec2(4.1,6.8)+.74*f.gb);
    float fibres=.5+strands.z;
    float aa=max(fwidth(d)*.5,.001);
    float screen=1.-smoothstep(.007,.028,aa);
    float hot=life.y;
    float lit=smoothstep(-.48,.33,a.z+.68*b.g+.31*c.x);
    float gilt=smoothstep(.04,.40,b.z-.44*a.g+.37*c.w);
    float w=.069+.235*life.x;
    float crest=band(d,.016+aa)*(.016/(.016+aa));
    float fold=band(rib+w*.32,.027+aa*.3);
    float core2=band(d+.47*w+.084*c.x,.012+aa);
    float roll=band(rib-.39*w+.23*b.a-.13*c.y,.04+aa);
    float fringe=band(d+.74*w+.12*a.y+.36*b.z+.109*c.w+.075*f.r,.018+aa);
    float stepBack=band(rib+.32+.3*b.y,.15+aa);
    float mass=band(d+.054,w*1.15);
    float trans=band(d-.095,.49);
    float wash=(.08+.44*life.x+.37*life.z+hot*.88)*(.13+1.03*lit);
    float sun=sat(heat+.36*hot+.36*a.z+.24*b.y);
    vec3 core=mix(vec3(.43,1.,.68),vec3(1.46,1.04,.57),sun);
    vec3 light=mix(vec3(.007,.241,.256),vec3(.213,.339,.043),sun);
    vec3 inner=tint*(.62+.68*b.g+.26*c.a+.23*strands.y);
    float shadow=(1.-smoothstep(-.17,.05,d))*.85;
    float pearl=life.x*(.46+.51*a.z+.33*b.x);
    float comb=.52+.61*strands.x*(.31+.69*screen)+(.36*grain.b+.29*grain.w)*screen;
    float facets=sat(.16+c.x*.85+.31*f.g+comb*.68);
    float ripple=band(rib+.068*strands.z-.2*a.g,.052+aa);
    vec3 skin=inner+light*mass*facets*wash;
    vec3 col=mix(behind,skin,shadow);
    col+=trans*light*wash*(.21+.29*a.w+.19*c.x);
    col+=light*band(d,.12)*(.43+.5*fibres)*wash;
    col+=core*(crest*2.1+.49*fold+.24*core2+.26*ripple)*pearl*wash;
    col+=mix(vec3(.02,.35,.255),light,.54)*stepBack*(.11+gilt)*life.x;
    col+=vec3(1.,.78,.28)*(.71*roll+1.18*fringe)*pearl*(.13+.99*gilt)*wash;
    col+=vec3(.16,.84,.418)*.48*fringe*life.x*lit;
    col+=core*(.045+.19*comb+.86*pow(max(.0,comb),5.))*mass*pearl*wash;
    return col;
  }
  vec3 renderScene(vec2 uv){
    float t=uReveal;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float x=uv.x-.5,y=uv.y;
    float upper=uCard.w, lower=uCard.y;
    float mid=(upper+lower)*.5;
    vec2 p=vec2(x*uAspect,y-mid);
    float path=sat(.82*y+.35*x+.072*sin(5.*x+4.*y));
    float speed=.73+.27*full;
    float phase=6.3*y+3.*x;
    vec4 cloud=vapour(p*vec2(8.3,8.1)+vec2(51.8,12.4),t*.8);
    vec4 airMass=vapour(p*vec2(21.,12.)+2.31*cloud.xz,t);
    vec3 localBud=living(t,.31+.43*(x+.18)+.12*cloud.b,.43,4.2*x);
    vec3 edge=living(t,(.46+.91*path+.092*cloud.r)*speed,.51*speed,phase);
    vec3 outerBud=living(t,1.335-.55*x+.17*cloud.g,.72,3.+phase);
    float returnGlow=high*budBell((t-2.17-.54*(1.-y))*2.68);
    float crown=high*(.49*outerBud.x+1.04*outerBud.y+.31*outerBud.z);
    float deep=.16+.18*full+.21*edge.x+.18*edge.z;
    float air=pow(max(0.,.41+cloud.x+.63*airMass.w),2.);
    vec3 color=vec3(.009,.014,.039)+vec3(.032,.089,.172)*deep*(.49+cloud.z);
    color+=vec3(.021,.184,.157)*deep*(.11+air*1.55);
    float flare=sp2(vec2((x-.105)*4.5,(y-.864)*10.1));
    float finger=(x+.27-.53*(y-.31))/(.58+y);
    vec4 vein=sapTap(vec2(10.*finger+.8*cloud.g+.22*airMass.r,1.2*y-.27*edge.x-.044*t));
    float silk=pow(sat(.51+vein.x+.37*cloud.x-.34*airMass.w),3.);
    float center=sp2(vec2((finger+.09)*1.84,(y-.58)*3.2));
    color+=vec3(.047,.401,.099)*center*(.05+silk)*(.33+edge.y+.71*edge.z)*full;
    color+=vec3(.009,.086,.056)*center*edge.x*full;
    float sky=sp2(vec2((x-.225)*1.83,(y-.775)*5.));
    color+=vec3(.024,.29,.166)*sky*(.08+.47*full+.26*crown)*(.39+.93*cloud.w+.77*airMass.r);
    // One dim mid-distance response remains visible above the T3 card.
    if(full>.5&&high<.5){
      float scatter=sat(.34+cloud.g+.61*airMass.g+.64*vein.z);
      color+=vec3(.076,.33,.13)*scatter*sky*(.48*edge.x+.53*edge.y+.55*edge.z);
    }
    // Restrict the expensive folds to the part of the screen they light.
    // Fade away the last scattered light before leaving each region.
    if(high>.5&&y>.37){
      vec3 skyBase=color;
      float cut=upper-.006+.077*outerBud.x+.106*x+.072*x*x+.026*sin(x*6.2+1.5)+.068*cloud.y;
      vec2 at=vec2(x-.21*sin(y*5.),cut-y);
      color=unfurlLayer(color,at,outerBud,6.5,.58,t,vec3(.004,.018,.079));
      float beam=(x-.126)/(1.17-y);
      vec4 gaps=sapTap(vec2(4.7*beam,3.29+.065*t));
      float rays=.29+.61*gaps.x+.28*sapTap(vec2(19.*beam,.08*t)).g;
      float seam=(y-cut+.011+.10*airMass.x+.043*airMass.b);
      float aperture=budBell(seam*41.);
      float pieces=sat(.39+gaps.g+.35*cloud.z+.46*airMass.y);
      float fan=sp2(vec2((x-.113)*5.,(y-.84)*10.));
      float shafts=pow(sat(.6+gaps.g+sapTap(vec2(40.*beam,.036*t)).z*.29),3.);
      color+=vec3(.86,.84,.42)*fan*shafts*crown*(.79+pieces);
      color*=1.-.47*fan*(1.-pieces);
      float point=sp2(vec2((x-.12)*9.,(y-.88)*16.));
      float haze=sp2(vec2((x-.10)*4.4,(y-.873)*10.3));
      float translucency=sat(.54+.9*airMass.y-.47*cloud.w+.43*gaps.r);
      color*=1.-haze*(.57-.23*translucency);
      color+=vec3(1.59,1.18,.58)*point*crown*(.73*aperture+.12*translucency);
      color+=vec3(.04,.39,.26)*(.35+cloud.y)*crown*sky*aperture;
      color+=vec3(.82,.71,.34)*rays*crown*flare*(.52+airMass.x+.51*translucency);
      // Thin slits transmit the hottest part of the crown. Keep definition
      // in the sunlit fold when its own light and backscatter coincide.
      float lace=.50+.29*gaps.z+.39*airMass.g+.35*cloud.y;
      color*=1.-haze*(.81-.62*sat(lace+.32*aperture));
      color=mix(skyBase,color,smoothstep(.37,.51,y));
    }
    // With the card at rest only a thin strip survives on tall phones.
    // Push the near curl outwards without changing the card or moving with drag.
    if(y<.87){
      vec3 nearBase=color;
      float shoulder=(.025+min(.11,max(.0,.15-uCard.x)*.96))*smoothstep(.22,.45,y);
      float lean=x+shoulder-.051*sin(y*10.-2.9)+.089*cloud.y+.025*airMass.y;
      float d=y-lower-.054+.169*edge.x+.38*lean-1.09*lean*lean;
      float flank=(.41+full*.46+high*.13)*(1.-smoothstep(.36,.8,y+.12*x));
      vec3 el=edge;
      el.y+=.32*returnGlow;
      color=mix(color,unfurlLayer(color,vec2(.26*x+1.08*y,d+.11*cloud.z+.04*airMass.x),el,4.3,.10,t,vec3(.006,.049,.054)),flank);
      color=mix(nearBase,color,1.-smoothstep(.82,.87,y));
    }
    if(full>.5&&x>-.18){
      float shoot=y-.50-.32*x+.12*sin(6.*x-1.)+.07*edge.x+.08*airMass.g;
      float nudge=smoothstep(-.18,.38,x);
      vec3 flankLight=unfurlLayer(color,vec2(x-.84*y,shoot),edge,5.6,.31,t,vec3(.004,.035,.053));
      color=mix(color,flankLight,nudge*(.48+.35*edge.y+.27*edge.z)*budBell(4.6*shoot));
    }
    if(y<.72){
      vec3 floorBase=color;
      float contact=sp2(vec2((x+.22)*4.2,(y-lower+.07)*10.));
      color+=vec3(.29,.53,.072)*contact*(.07+.22*localBud.x+.59*localBud.y+.42*returnGlow);
      float lip=lower-.026-.068*localBud.x+.259*x*x+.021*x+.037*sin(5.9*x+.15);
      vec3 nl=localBud;
      nl.y+=.52*returnGlow;
      color=unfurlLayer(color,vec2(x+.68*y,y-lip),nl,7.7,.73,t,vec3(.011,.028,.031));
      color=mix(floorBase,color,1.-smoothstep(.58,.72,y));
    }
    float luma=dot(color,vec3(.26,.59,.15));
    color=mix(color,vec3(luma)*vec3(1.06,1.01,.89),smoothstep(.59,1.81,luma)*.58);
    return color*(.26+.74*smoothstep(.01,.18,y))*(.65+.21*full+.14*high);
  }
`;export{o as awakening};
