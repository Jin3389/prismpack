import{s as a}from"./specimen-Cs8BscyI.js";import{w as o}from"./optics-Do5rthWM.js";import{t as s}from"./water-CQFUn7d7.js";import{i as l}from"./ink-CA2BgJmN.js";import{t as i}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const n=`  const vec3 lagoon=vec3(.029,.478,.61);
  const vec3 moon=vec3(.41,.954,.92);
  const vec3 plum=vec3(.41,.049,.62);
  const vec3 orchid=vec3(.944,.416,1.12);
  const vec3 spring=vec3(.68,1.06,.193);
  const vec3 fern=vec3(.084,.57,.249);`,r=`  // All distances run from the wet root tip, through the exposed side of
  // the card, to the leaf joint. The packet moves on this clock even when
  // the card covers part of the stem.
  float sapTime(Passage s){
    return s.event*mix(max(1.43,1.69/s.pace),1.,s.full);
  }
  float sapDelay(Passage s,float side){
    return s.shift*.28+step(.0,side)*(.092+.036*sin(s.seed));
  }
  float uptake(Passage s,float travel,float delay){
    float d=sapTime(s)-travel-delay;
    float head=pulse3(d,.107,.191);
    float after=pulse3(d-.158,.133,.297);
    float second=pulse3(d-.309,.078,.185)*s.high;
    // A low, independent trickle follows the same route in the quiet interval.
    float drift=.5+.5*cos(2.69*(s.t-travel-delay)-s.seed);
    return s.weight*(head+.31*after+.34*second)+.19*s.full*drift*drift*drift;
  }
  // Unlike a sap pulse, the first opening happens just once. The discharge
  // clock wraps at 3.85. Keep the plant alive after the first transformation.
  float unfurl(Passage s,float arrival,float lag){
    float d=sapTime(s)-arrival-lag;
    return s.t>=3.85?1.:smoothstep(-.12,.195,d);
  }`,f=`  float jointY(float side){
    // The narrower the side gutter, the higher the visible branch needs to be.
    return (side<.0?.789:.778)+.014*dFall(.084,.177,uCard.x);
  }
  float runAt(float y,float side){return sat((y-.253)/(jointY(side)-.253));}
  // Inset is measured inside the actual free gutter in screen-height units.
  float gutter(){
    return max(.014,uAspect*(.5-(.5-uCard.x)/.94));
  }
  float stemSize(){return min(.00625,.184*gutter());}
  // The upper stem leans with the current. Side shoots and the leader
  // sample this same curve at their own insertion heights.
  float shootLean(Passage s,float side){
    return .19+.076*sin(s.seed+side*1.72+.69*s.t);
  }
  float stemX(Passage s,float side,float y){
    float f=(y-.254)/(jointY(side)-.254);
    float phase=s.seed+side*2.4;
    float sway=.16*sin(7.3*f+phase+.19*sin(s.t*.64+phase))
              +.084*sin(15.*f-1.61*phase-.24*s.t)+.043*sin(26.*f+.41*s.t+phase);
    float rim=gutter()*(.51+.79*sway)+.0038*sin(25.*f+phase+.37*sin(.93*s.t));
    float top=jointY(side);
    float flex=.491+.094*sin(phase+.63*s.t);
    float crown=gutter()*flex+shootLean(s,side)*(y-top+.049);
    rim=mix(rim,crown,smoothstep(top-.126,top,y));
    return side<.0?rim:uAspect-rim;
  }`,d=`  // Flatten the pool along the viewing axis. Rotate the ink in the tangent
  // direction and contract its sampling domain towards the common intake.
  vec3 inkWell(vec2 p,Passage s,vec2 hub){
    float t=s.t;
    vec2 v=(p-hub)*vec2(1.,2.51);
    float r=length(v);
    float intake=s.weight*pulse3(s.event+.091,.51,.59);
    float drive=t+.46*smoothstep(.07,.97,t);
    float a=.186/(.071+r)+drive*.54;
    vec2 u=mat2(cos(a),-sin(a),sin(a),cos(a))*v;
    u*=1.+.28*intake*dLobe((r-.115)*9.);
    vec4 f=inkCloud(u*vec2(9.,11.)+s.seed+.27*t);
    vec4 z=inkCloud(u*vec2(16.,25.)+1.7*f.wz+vec2(.16*t,s.seed));
    float dist=r+.038*(z.w-.5)+.017*(f.y-.5);
    float front=dLobe((dist-.077+.138*s.event)*16.)*pulse3(s.event,.6,.51);
    float ripple=.49+.51*sin(64.*dist+3.1*drive+f.x*3.);
    float plume=smoothstep(.24,.7,.57*f.x+.43*z.g+.071*ripple);
    float basin=dLobe(dist*4.15);
    float ridge=dLobe((dist-.088)*12.3);
    float strand=dSoft((z.y+.24*f.w-.61)*18.);
    float edge=(.16+.84*plume)*(.13+.77*ripple+.37*strand);
    vec3 bed=vec3(.012,.009,.043)+vec3(.041,.093,.23)*(.26+.71*f.y);
    bed+=lagoon*(.063+.21*edge)*(.41+f.w);
    vec3 ink=vec3(.014,.004,.032)+plum*(.064+.43*edge)*(.54+.52*z.x);
    ink+=orchid*edge*(.041+.47*front*s.weight+.203*ridge+.49*intake*strand);
    float dark=dFall(.006,.068+.022*intake,dist);
    vec3 col=mix(bed,ink,sat(basin+ridge*.18));
    col=mix(col,vec3(.016,.003,.028),.91*dark);
    float vortex=dLobe((dist-.038-.026*intake)*58.);
    col+=orchid*.62*vortex*(.21+.83*edge)*(.43+intake);
    col+=plum*front*.19*plume;
    // At intake the cold pigment pools into the roots. A little wake of
    // bare water lingers inside the spiral before the next eddy rolls in.
    float drained=pulse3(s.event-.49,.55,1.55)*s.weight;
    col*=1.-.55*drained*basin;
    return col;
  }`,c=`  // A tapering root with a dark interior and refractive sheath. Its tip
  // stays wetted at the moving pool. Smaller roots share the parent curve.
  void filament(inout vec3 col,float d,float f,float width,float sap,float k,float z,float flow){
    if(abs(d)>.048||f<0.||f>1.)return;
    float soft=smoothstep(.04,.27,f)*dFall(.42,.83,f);
    width=max(width,.00092+.00168*soft);
    float r=d/width;
    float h=abs(r);
    float cut=smoothstep(.0,.19,f);
    float shape=dFall(.52,1.45,h)*cut*(.72+.28*f);
    float strand=dLobe((r+.43)*2.16);
    float lit=dLobe((r-.69)*2.28)+strand*.61;
    float ridge=.52+.48*sin(5.7*r+1.7*z+k);
    vec3 vein=mix(plum,lagoon,flow);
    vec3 glow=mix(orchid,moon,flow);
    vec3 fibre=vec3(.009,.021,.039)+vein*(.08+.11*ridge+.25*z);
    fibre+=moon*(.082+.152*z)*lit;
    fibre+=glow*sap*(.104+.325*lit+.164*ridge);
    col=mix(col,fibre,shape);
    col+=glow*cut*sap*dLobe(d*86.)*.135;
  }`,p=`  // Lower stem and uptake. The vascular core narrows into the leader.
  vec3 siphon(vec2 p,Passage s,vec2 hub,vec3 col){
    float side=p.x<hub.x?-1.:1.;
    if(side>.0&&s.full<.5)return col;
    float y=p.y;
    if(y<hub.y||y>jointY(side)+.019)return col;
    float key=s.seed+side*2.4;
    float delay=sapDelay(s,side);
    float node=jointY(side);
    float run=runAt(y,side);
    float path=stemX(s,side,y);
    float f=sat((y-hub.y)/(.263-hub.y));
    float taper=smoothstep(.2,.276,y);
    float bend=.042*sin(5.79*f+key)+.013*sin(11.31*f+key-.12*s.t);
    float curl=4.*f*(1.-f)*dFall(.58,1.,f);
    float origin=hub.x+side*(.027+.007*cos(key));
    float take=smoothstep(-.03,1.,pow(f,.844));
    float base=mix(origin,path,take)+bend*curl;
    base+=.007*curl*(dTap(vec2(key,11.*f)).g-.5);
    float d=(p.x-base)*side;
    if(abs(d)>.043&&f>=1.)return col;
    float travel=.232*f+.569*run;
    float sap=uptake(s,travel,delay);
    float phase=sapTime(s)-travel-delay;
    float hot=s.weight*pulse3(phase,.073,.104);
    float flow=smoothstep(.06,.26,travel);
    float live=smoothstep(.27,.83,travel);
    vec3 sapHue=mix(mix(orchid,vec3(.207,.938,1.01),flow),spring,live);
    float tip=dFall(node-.006,node+.007,y);
    float fade=smoothstep(.0,.117,f)*tip;
    float conduit=stemSize();
    float twist=sin(run*12.4+key+.42*sin(s.t)+3.*f);
    float slope=6.*f*(1.-f)*abs(path-origin)/(.263-hub.y);
    float swell=mix(.78+.17*twist+.18*dLobe((run-.86)*11.),.768,smoothstep(.84,1.,run));
    float w=mix((.0024+.0067*sqrt(f))*sqrt(1.+.38*slope*slope),conduit*swell,taper);
    vec4 fibre=dTap(vec2(59.*d+key,y*27.));
    float joint=smoothstep(.268,.33,y)*dFall(.73,.79,y);
    w*=(.84+.23*fibre.z+.16*hot+.12*sin(run*26.+key)*joint);
    w*=1.+.18*dLobe((f-.73)*11.)+.11*dLobe((f-.39)*14.);
    if(s.full>.0&&f<1.){
      float b=f+.016;
      float offset=(.055+.035*sin(key+5.1*b+.46*s.t))*dFall(.0,.72,b);
      float split=sin(b*5.7+key)*.008*curl;
      float hair=w*(.41-.17*f);
      filament(col,d-offset-split,f,hair,uptake(s,travel,delay+.064),key+.5,fibre.x,flow);
      if(s.high>.0){
        float curl2=.027*sin(f*6.4+key+.22*s.t)*curl;
        float root=d-.119*dFall(.0,.89,f)-curl2;
        filament(col,root,f,hair*.77,uptake(s,travel,delay+.102),key,fibre.y,flow);
      }
    }
    // Two fine colourless fibres twist into the stem and tuck behind
    // its ridges. They pick up the passage only where it actually is.
    float wind=run*16.1+key+.34*sin(run*5.8+.74*s.t);
    float weave=sin(wind);
    float wrap=smoothstep(.215,.32,y)*dFall(node-.078,node,y);
    if(s.full>.0&&wrap>.0){
      float thread=d-(1.23+.58*s.high)*weave*w*wrap;
      float tendril=dLobe(thread/(w*.43))*wrap*(.49+.34*cos(wind));
      col=mix(col,fern*(.24+.22*fibre.x)+sapHue*(.049+.77*sap),tendril);
    }
    // The lit bolus is inside the sheath. Two softer highlights twist
    // around it and a diffused reflection reaches the surrounding water.
    float r=d/max(.0001,w);
    float edge=dLobe((r-.59)*3.8)+.19*dLobe((r+.74)*5.6);
    float vein=dLobe((r-.51*twist*dFall(.76,.994,run))*3.51);
    float ribs=.52+.48*sin(7.2*r+1.75*fibre.x+key-1.8*twist);
    float skin=dFall(.77,1.16,abs(r))*fade;
    float spread=dLobe(d/(w*2.77));
    vec3 tissue=mix(plum,fern,flow)*(.13+.16*fibre.g+.12*ribs);
    tissue+=vec3(.003,.021,.034)+moon*(.077+.098*fibre.w)*edge;
    float strand=dTap(vec2(5.*r+.76*twist+key,y*32.)).r;
    tissue*=.67+.51*strand;
    tissue+=vec3(.09,.185,.021)*(.13+.64*joint)*live*(.16+.73*fibre.x)*dLobe(r);
    tissue+=sapHue*sap*(.18+.71*vein+.21*ribs+.21*edge);
    tissue+=vec3(.84,1.,.83)*hot*(.042+.61*vein);
    float wrapLight=wrap*dLobe((r-1.56*weave)*3.23)*smoothstep(.0,.76,cos(wind));
    tissue=mix(tissue,fern*.33+moon*(.18+.74*sap),wrapLight*.82);
    float prime=unfurl(s,travel-.059,delay);
    tissue=mix(vec3(.017,.025,.049)+plum*(.082*edge+.073*ribs)+moon*.048*vein,tissue,.06+.94*prime);
    tissue+=spring*vein*prime*.174*smoothstep(.79,.97,run);
    col=mix(col,tissue,skin);
    col+=sapHue*(.143*sap+.179*hot)*spread*fade;
    col+=sapHue*hot*fade*dLobe(d*44.)*.144;
    col+=moon*spread*wrap*.084*prime*(.23+fibre.y);
    // A brief caustic catch in the water travels with the illuminated knot.
    if(s.high>.0)col+=moon*dDust(p+vec2(key,-s.t*.032),76.,s.t,.137)
        *dLobe(d*39.)*(.13+.69*hot)*fade;
    return col;
  }`,h=`  // A few pearl-like oxygen bubbles release at the bright tip itself.
  vec3 oxygen(vec2 p,vec2 tip,float phase,float size){
    float travel=max(.0,phase);
    vec2 centre=tip+vec2((.012+.011*sin(6.*travel))*travel,.122*travel+.139*travel*travel);
    vec2 d=(p-centre)/size;
    float rr=dot(d,d);
    float edge=dLobe((rr-.76)*4.1);
    float star=dSpot(4.*(d-vec2(-.27,.47)));
    float light=smoothstep(-.10,.08,phase)*dFall(.45,.73,phase);
    return (moon*(.36*edge+.16*dLobe(rr*.43))+vec3(1.31,1.17,.88)*star)*light;
  }`,u=`
${a}
  // One continuous curve from stem node through petiole to midrib. Project
  // onto the chord and bend in the normal direction. The first derivative
  // is inherited from the parent, even when the leaf folds under water.
  void frond(inout vec3 col,vec2 p,Passage s,float hand,float y,vec2 end,
             float width,float arch,float k,float stalk){
    if(p.y<y-.018)return;
    vec2 base=vec2(stemX(s,-hand,y),y);
    float mainShoot=step(jointY(-hand)-.001,y);
    float flow0=.232+.569*runAt(y,-hand);
    float delay=sapDelay(s,-hand);
    float t=s.t;
    float feed=uptake(s,flow0+.14,delay);
    float roll=sin(.84*t+k);
    float opening=unfurl(s,flow0+.059,delay);
    float bloom=unfurl(s,flow0+.245,delay);
    float bud=1.-bloom;
    float swing=shootLean(s,-hand);
    float parent=stemX(s,-hand,y-.009);
    float heading=(base.x-parent)/.009;
    end.x+=hand*(swing-.19)*.085;
    end.x+=hand*bud*(.009+.017*sin(k));
    end.y-=bud*(.012+.018*cos(k));
    end.x=mix(mix(base.x,end.x,.79),end.x,opening);
    end.y+=.009*roll+.017*feed-.024*(1.-bloom);
    end.x+=.008*cos(t*.67+k);
    if(s.high>.0){
      float phase=sapTime(s)-flow0-.405-delay;
      col+=oxygen(p,end,phase,.0054+.0014*cos(k));
      col+=oxygen(p,end+vec2(.007,.001),phase-.135,.0032);
    }
    vec2 axis=end-base;
    float len=length(axis);
    vec2 tangent=axis/len;
    vec2 d=p-base;
    float u=dot(d,tangent)/len;
    if(u<-.035||u>1.)return;
    float g=sat(u);
    float rest=1.-g;
    float startSlope=heading+hand*.173*(1.-mainShoot);
    float rate=(tangent.x-startSlope*tangent.y)/max(.45,tangent.y+startSlope*tangent.x);
    float join=len*clamp(rate,-1.63,1.63)*g*rest*rest*rest*rest;
    float f=sat((g-stalk)/(1.-stalk));
    float folded=1.-unfurl(s,flow0+.39*g,delay);
    float bow=4.*g*rest;
    float flex=arch*(.82+.18*g)+.0036*sin(g*7.23+k+.58*t)+hand*.004*feed;
    flex+=hand*(.012+.009*sin(k))*folded;
    float bend=join+flex*bow*smoothstep(.01,.37,g);
    float across=dot(d,vec2(-tangent.y,tangent.x))-bend;
    if(abs(across)>width*1.58)return;
    float clock=flow0+.365*g;
    float live=unfurl(s,clock-.028,delay);
    float core=uptake(s,clock,delay);
    float attach=smoothstep(-.025,.071,u);
    float neck=dFall(.04,.40,f);
    if(neck>.0){
      // Slightly flared leaf axil; the dark side of the rib disappears
      // beneath the blade, while its lit fibre runs through the midrib.
      float sw=stemSize()*mix(.78,.865,mainShoot);
      float thick=mix(sw,.00161,smoothstep(.0,stalk+.32,g));
      float h=across/thick;
      float line=dLobe(h*3.1);
      float rim=dLobe((h-.57*hand)*4.);
      float skin=dFall(.72,1.24,abs(h))*attach*neck;
      vec3 pale=vec3(.027,.044,.085)+vec3(.08,.095,.12)*(rim+.47*line);
      vec3 rind=fern*(.247+.118*hand*h)+spring*(.192+.13*g)*line+moon*.156*rim;
      vec3 pipe=mix(pale,rind,live)+mix(moon,spring,live)*core*(.14+.76*line+.25*rim);
      col=mix(col,pipe,skin);
      col+=spring*.117*core*neck*attach*dLobe(h*.39);
    }
    if(f<=.0)return;
    float tilt=.86+.182*sin(4.5*f+.64*t+k);
    float shoulder=.5+.5*sin(k*2.79);
    float habit=mix(.73+.54*(1.-f),.63+.61*f,shoulder);
    float shape=sqrt(4.*f*(1.-f))*smoothstep(-.034,.295,f);
    vec2 specimen=bladeSample(f,.0,k);
    shape=mix(shape,specimen.y*smoothstep(.0,.16,f)*dFall(.966,1.,f),.53);
    float span=width*shape*habit*(1.-.57*folded)*tilt+.0026*neck;
    float v=across/max(.0003,span);
    float r=abs(v);
    if(r>1.34)return;
    float side=smoothstep(-.08,.08,v);
    float fan=f-.165*r-.071*r*r+.022*sin(r*4.8+f*9.3+k)+.027*side;
    vec4 ribs=dTap(vec2(fan*16.+k,3.7*v));
    vec4 tissue=dTap(vec2(fan*43.+.59*ribs.z,21.*v+k));
    float pitch=fan*37.+.63*ribs.x;
    float lip=.019*sin(pitch*2.)+.038*(ribs.z-.5)+.022*(tissue.x-.5);
    float margin=r+lip;
    float mask=dFall(.92,1.044,margin)*smoothstep(.0,.032,f)*dFall(.96,1.,f);
    float vein=dLobe(sin(pitch)*5.1)*dFall(.5,1.,r);
    float shaft=dLobe(across*(541.+198.*f));
    float trim=dLobe((margin-.876)*12.);
    float tissueLight=bladeSample(f,v,k).x;
    float cell=.17*ribs.g+.13*tissue.y+.70*tissueLight;
    float sheen=dLobe((v-.49*roll-.38*sin(6.*f+k))*3.);
    float age=uptake(s,clock+.112*r,delay);
    float caustic=dLobe((.61*ribs.y+.39*tissue.x-.57)*9.);
    float tone=.5+.5*cos(.69*k);
    float trans=smoothstep(.24,.76,cell)*(.26+.74*f);
    float light=.15+.47*f+.37*side+.61*cell+.26*sheen;
    vec3 blade=mix(vec3(.005,.049,.073),mix(vec3(.021,.337,.249),vec3(.216,.502,.09),tone),sat(light-.32));
    blade*=.41+.51*cell+.42*f;
    blade+=mix(lagoon,fern,f)*(.06+.22*tissueLight)*side;
    blade+=vec3(.21,.33,.043)*smoothstep(.45,.95,tissueLight)*(.48+.48*f);
    blade+=moon*(.101*trim+.116*sheen+.049*caustic)*cell;
    blade+=spring*(vein*.099+shaft*.293+trim*.079)*(.33+.67*light);
    blade+=mix(fern,spring,.44+.48*f)*age*(.161+.32*trans+.764*vein+1.13*shaft+.43*trim);
    blade+=mix(moon,spring,tone)*.21*age*sheen;
    blade+=spring*age*(.17+.43*shaft)*dFall(.0,.23,f);
    // Each side of the rib gains colour in turn. Remain living and
    // translucent while the later breaths traverse the same veins.
    float start=clock+.112*r+(.5-cell)*.076;
    float life=unfurl(s,start,delay);
    float crossing=(s.t<3.85?pulse3(sapTime(s)-start-delay,.077,.099):0.);
    vec3 old=vec3(.009,.024,.043)+vec3(.073,.084,.116)*(.61*light+.34*sheen+.43*trim);
    old+=vec3(.163,.201,.235)*(.26*vein+.45*shaft+.33*trim+.37*sheen)*(.38+.76*cell);
    old+=plum*.07*ribs.z;
    blade=mix(old,blade,life);
    // The same pulse tugs on the water near the leaf. Never close a leaf
    // back into its bud while inspecting.
    blade*=1.-.19*s.weight*pulse3(s.event-.39,.71,.68);

    blade+=mix(moon,spring,life)*crossing*(.072+.49*shaft+.29*vein+.14*sheen);
    col=mix(col,blade,mask)+spring*.062*age*mask*life;
  }
  // The dormant axils ride the same parent curve as the crown. Each bud
  // receives sap in order and opens once. Later pulses only light the ribs.
  vec3 sideShoots(vec3 col,vec2 p,Passage s){
    float hand=p.x<uAspect*.5?-1.:1.;
    if(hand>.0&&s.full<.5)return col;
    float bank=min(p.x,uAspect-p.x);
    if(bank>gutter()+.032||p.y<.275||p.y>.739)return col;
    float seed=s.seed+hand*3.71;
    float slot=hand<.0?.0:.039;
    float baseY=.285+slot;
    float idx=floor((p.y-baseY+.008)/.135);
    if(idx<.0||idx>2.||idx>s.full+s.high)return col;
    float key=seed+idx*7.12;
    float y=baseY+.135*idx+.012+.015*sin(key);
    vec2 base=vec2(stemX(s,hand,y),y);
    float delay=sapDelay(s,hand);
    float arrival=.232+.569*runAt(y,hand);
    float opened=unfurl(s,arrival+.106,delay);
    float push=uptake(s,arrival+.14,delay);
    float side=idx==1.?-hand:hand;

    float distanceToEdge=side==hand?min(base.x,uAspect-base.x):gutter()-min(base.x,uAspect-base.x);
    float extent=clamp(distanceToEdge-.003,.009,.045);
    float reach=(.53+.44*opened)*extent;
    float tip=.052+.014*cos(key)+.005*s.high;
    vec2 axis=vec2(side*reach*(.56+.59*opened+.16*sin(.96*s.t+key)),tip*(.32+.66*opened));
    float len=length(axis);
    vec2 t=axis/len,n=vec2(-t.y,t.x);
    float u=dot(p-base,t)/len;
    if(u<.0||u>1.02)return col;
    float leaf=clamp((u-.133)/.867,.0,1.);
    float arc=4.*leaf*(1.-leaf);
    float curl=side*(.0029+.08*reach)*arc*(.72+.31*sin(key+.58*s.t));
    float across=dot(p-base,n)-curl;
    float joint=dLobe(across/(.00137+.00071*(1.-u)))*dFall(.12,.39,leaf);
    vec2 shape=bladeSample(leaf,.0,key);
    float width=clamp(gutter()*.31,.006,.019)*(.23+.76*opened)*(.89+.21*cos(3.79*key));
    width*=mix(.94,1.12,.5+.5*sin(.79*s.t+key));
    float v=across/max(.00044,width*mix(sqrt(max(.0,arc)),shape.g,.69));
    if(abs(v)>1.05&&joint<.002)return col;
    float skin=dFall(.79,1.05,abs(v))*smoothstep(.0,.11,leaf)*dFall(.91,1.,leaf);
    float pulp=bladeSample(leaf,v,key).r;
    float live=unfurl(s,arrival+.19*leaf,delay);
    float fan=sin((leaf-.213*abs(v)-.048*v)*18.95);
    float rib=dLobe(v*14.)*(1.-.73*leaf)+.33*dLobe(fan*3.5)*(1.-abs(v));
    float ridge=dLobe((v-.58*hand)*4.1);
    float light=.54+.46*cos(1.31*key+.68*s.t);

    float face=.47+.28*hand*v+.19*sin(key)+.69*pulp;
    vec3 green=mix(vec3(.012,.156,.104),vec3(.21,.599,.064),sat(face*.86+.31*leaf-.36));
    green+=spring*(.27*rib+.164*leaf+.41*push)*(.56+.44*face);
    green*=.57+.43*light+.34*(pulp-.5);
    green+=moon*(.12*ridge*light+.098*smoothstep(.68,1.,abs(v)));
    float lobe=dLobe((abs(v)-.8)*11.);
    green+=spring*.19*lobe*light;
    vec3 bud=mix(vec3(.029,.048,.083)+plum*.104*pulp,green,live);
    col=mix(col,mix(vec3(.031,.071,.094),mix(fern,spring,.44),live)*(.51+.52*push),joint*smoothstep(.0,.105,u));
    return mix(col,bud,skin);
  }`,v=`  vec3 canopyLight(vec2 p,Passage s){
    float t=s.t;
    float k=s.seed;
    float h=1.-p.y;
    vec2 u=vec2(p.x,h);
    vec4 a=dTap(u*vec2(11.,41.)+vec2(k+.22*t,t*.21));
    vec4 b=inkCloud(u*vec2(21.,59.)+.79*a.xw+vec2(-t*.35,k));
    float x=p.x-uAspect*(.53+.19*sin(k));
    float theta=(x+.17*h)/(.092+h);
    vec4 beams=dTap(vec2(5.2*theta+.057*t,.18*t+k));
    float rays=dLobe(theta*.97)*(.19+.81*beams.x*beams.z);
    float top=dFall(.0,.135,h);
    float net=dSoft((b.x+.23*a.y-.64)*24.)*top;
    float light=uptake(s,1.175,s.shift*.28);
    vec3 pool=vec3(.004,.042,.116)+vec3(.007,.132,.244)*a.z;
    pool+=lagoon*(.089+.34*top+.29*net+.21*b.x)*(.45+.44*s.full);
    pool+=moon*(.11+.76*net)*top*dLobe(x*3.8);
    pool+=moon*rays*(.45+.79*light)*dFall(.05,.49,h);
    return pool;
  }`,m=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    float t=s.t,k=s.seed;
    vec2 p=vec2((uSeed>.5?1.-uv.x:uv.x)*uAspect,uv.y);
    float drift=.012*sin(t*.64+k)+.075*(s.spread-1.)*sin(t+k)+.016*(s.lean-.38);
    vec2 hub=vec2(uAspect*(.38+.26*s.reach)+drift,.126+.004*sin(.8*t+k));
    vec3 col=vec3(.012,.045,.094);
`,g=`    if(p.y<.42){
      vec3 lake=inkWell(p,s,hub);
      col=mix(lake,col,smoothstep(.302,.414,p.y));
    }

`,b=`    if(p.y>.48){
      vec3 sea=canopyLight(p,s);
      float w=uAspect;
      float beam=(p.x-.56*w+.31*(1.-p.y))/(1.25-p.y);
      vec4 wash=dTap(vec2(7.*beam+.24*t,k+t*.07));
      sea+=moon*(.04+.21*s.high)*dLobe(beam*2.5)*wash.g;
      sea+=lagoon*dLobe((p.y-.766)*7.)*.12;
      // The upper water catches the transmitted colour at the tip. No
      // reset of the opening silhouette on subsequent breaths.
      float x=p.x/w;
      float edge=2.*x*(1.-x);
      float lag=mix(sapDelay(s,-1.),sapDelay(s,1.),smoothstep(.28,.71,x));
      float arrive=.746+.296*sat((p.y-.725)*4.)+.163*edge+.056*wash.y;
      float transmission=unfurl(s,arrive,lag);
      vec3 cold=vec3(.042,.040,.102)+sea*vec3(.29,.156,.21);
      float breath=uptake(s,arrive,lag);
      float tension=s.weight*pulse3(s.event-.34,.61,.77);
      sea=mix(cold,sea*(1.-.38*tension)+moon*.125*breath*wash.x,.074+.926*transmission);
      col=mix(col,sea,smoothstep(.48,.719,p.y));
    }
`,y=`    if(p.y<.811){
      col=siphon(p,s,hub,col);
      col=sideShoots(col,p,s);
    }
    if(p.y>.647){
      float w=uAspect;
      // Alternate nodes rather than a fan pinned to one point. Every tier
      // retains a terminal blade. T4 adds a lower pair of outward shoots.
      frond(col,p,s,1.,jointY(-1.),vec2(mix(.326,.162,s.full)*w,.964),.052,-.006,k+1.3,.117);
      if(s.full>.0){
        frond(col,p,s,-1.,jointY(1.),vec2(.797*w,.944),.053,.008,k+.82,.135);
        frond(col,p,s,1.,jointY(-1.)-.045,vec2(.403*w,.913),.043,-.010,k+2.6,.209);
      }
      if(s.high>.0){
        frond(col,p,s,1.,jointY(-1.)-.111,vec2(.417*w,.852),.050,-.008,k,.246);
        frond(col,p,s,-1.,jointY(1.)-.061,vec2(.566*w,.882),.054,.011,k+2.41,.219);
      }
    }
    col+=tmFilm(p,.044,t,23.,.83,.0)*(.38+.36*s.full+.29*s.high);
`,k=`    if(s.high>.0&&p.y>.70){
      float plume=uptake(s,1.21,s.shift*.28+.06);
      float x=p.x/uAspect;
      float h=1.-p.y;
      float beam=(x-.51)/(.34+2.2*h);
      vec4 light=dTap(vec2(beam*6.+t*.21,k+.12*t));
      float streak=light.w*light.x*light.x*(.18+.82*unfurl(s,1.14,s.shift*.28));
      col+=moon*dLobe(beam*2.41)*streak*(.39+.65*plume)*smoothstep(.70,.88,p.y);
    }
    col+=moon*dDust(p+vec2(.006*sin(t+p.y*7.),-.039*t),39.,t,.089)*(.27+.47*s.full);
    return col*(.59+.21*s.full+.2*s.high)*(.48+.52*smoothstep(.0,.119,p.y));
  }
`,x={waterOptics:o,tidalMedium:s,inkVapour:l,triadMotion:i,rootTints:n,sapTransport:r,stemCurve:f,poolIntake:d,wetRoot:c,rootUptake:p,tipOxygen:h,bendingFrond:u,underwaterLight:v,rootClock:m,intake:g,canopyTransmission:b,siphonResponse:y,oxygenWake:k};function w(t={}){const e={...x,...t};return`
  ${e.waterOptics}
  ${e.tidalMedium}
  ${e.inkVapour}
  ${e.triadMotion}
${e.rootTints}

${e.sapTransport}
${e.stemCurve}
${e.poolIntake}
${e.wetRoot}
${e.rootUptake}
${e.tipOxygen}
${e.bendingFrond}
${e.underwaterLight}
${e.rootClock}${e.intake}${e.canopyTransmission}${e.siphonResponse}${e.oxygenWake}`}const z=w();export{z as blackwater};
