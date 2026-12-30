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
  }`,d=`  float jointY(float side){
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
  // Local coordinates for a near and far bank. Share the insertion point
  // with the stem and use the same three intervals when finding leaf axils.
  // Attach the atlas (.09 / .91) to the two banks.
  float collarX(float side){return side<.0?.172:.054;}
  float bedRise(float side){return side<.0?-.012:.023;}
  float station(float hand,float index){
    if(hand<.0)return index<.5?.281:index<1.5?.387:index<2.5?.485:.605;
    return index<.5?.305:index<1.5?.431:index<2.5?.549:.642;
  }
  float nodeAt(float hand,float y){
    if(hand<.0)return y<.387?0.:y<.485?1.:y<.605?2.:3.;
    return y<.431?0.:y<.549?1.:y<.642?2.:3.;
  }
  float nodeKey(Passage s,float hand,float i){return s.seed+hand*3.71+i*7.12;}
  float nodeY(Passage s,float hand,float i){
    return station(hand,i)+.014+.008*sin(nodeKey(s,hand,i)*1.35);
  }
  float bankSpace(){return min(.068,max(gutter(),uAspect*.09));}
  float stemX(Passage s,float side,float y){
    float phase=s.seed+side*2.4;
    float top=jointY(side);
    float f=(y-.254)/(top-.254);
    float gap=bankSpace();
    float flow=.56*s.t+phase;
    // The long shoot ducks behind the print once. Its neighbour grows out
    // of deeper water, inclines across it and bears a smaller terminal fork.
    float arch=side<.0?
      .31+.52*smoothstep(.299,.428,y)-.68*smoothstep(.452,.583,y):
      .86-.62*smoothstep(.296,.414,y)+.63*smoothstep(.414,.562,y);
    arch+=.107*sin(10.*f+phase+.38*sin(flow))+.094*sin(19.7*f+phase);
    arch+=side<.0?.63*dLobe((y-.475)*18.):.58*dLobe((y-.573)*19.);
    float rim=gap*arch;
    rim+=.0032*sin(24.*f+phase+.32*sin(flow))+.0011*sin(64.*f+.81*phase);
    float h=y-bedRise(side);
    float foot=collarX(side)*uAspect;
    float base=side<.0?foot-.63*(h-.231):foot+.29*(h-.231);
    rim=mix(base,rim,smoothstep(.228,side<.0?.33:.309,h));
    float flex=.491+.094*sin(phase+.63*s.t);
    float crown=gutter()*flex+shootLean(s,side)*(y-top+.049);
    rim=mix(rim,crown,smoothstep(top-.126,top,y));
    return side<.0?rim:uAspect-rim;
  }`,f=`  // Flatten the pool along the viewing axis. Rotate the ink in the tangent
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
  }`,c=`  // A submerged relief. The broken tips disappear beneath water at different
  // depths. The intake travels through vessels, leaving old wood dark.
  uniform sampler2D uRootstock;
  vec3 buriedWood(vec3 col,vec2 p,vec2 hub,float t,float pulse,float wake,float tier,float full,vec2 nearBank,vec2 farBank){
    float abscissa=p.x/uAspect;
    float back=smoothstep(.20,.80,abscissa);
    vec2 shore=mix(nearBank,farBank,back);
    float u=abscissa-shore.x;
    float y=p.y-shore.y;
    float incline=.011*sin(5.94*u)*dFall(.166,.224,y);
    vec2 uv=vec2(u,(y-.074+incline)/.18666667);
    if(uv.y<=0.||uv.y>=1.||uv.x<=.0||uv.x>=1.)return col;
    vec4 wood=texture2D(uRootstock,uv);
    float bank=min(uv.x,1.-uv.x);
    float mask=wood.a*mix(dFall(.38,.59,uv.x),1.,full);
    float depth=wood.b*(1.-back*.32);
    float bark=wood.r;
    float pores=dTap(p*vec2(413.,733.)).r;
    bark=sat(bark*(.74+.39*pores));
    float current=dTap(p*vec2(12.,39.)+vec2(t*.072,-t*.12)).x;
    float waterline=p.y+.047*(depth-.55)+.028*(current-.5)-back*.027;
    float immersion=smoothstep(.103,.173,waterline);
    float waterContact=dLobe((waterline-.148)*55.);
    float bed=texture2D(uRootstock,uv+vec2(.004,.034+.014*current)).a;
    col*=1.-bed*.4*smoothstep(.071,.129,p.y);
    col+=col*bed*waterContact*(.08+.58*current);
    float exposed=immersion*(.42+.58*depth);
    float trunk=smoothstep(.146,.226,p.y);
    // The rear crown remains below the dark water. Light catches cambium
    // ridges above the eddy, and a cooler reflected caustic catches the feet.
    float sap=wood.g*pulse*(.68+.34*tier);
    float junction=trunk*dFall(.036,.165,abs(bank-.09))*wake;
    vec3 heart=mix(vec3(.029,.014,.044),vec3(.024,.063,.072),junction);
    vec3 rim=mix(vec3(.358,.232,.21),vec3(.17,.296,.17),junction);
    vec3 grain=heart+rim*bark*(.38+.86*bark)*(.26+1.02*exposed);
    grain+=vec3(.22,.215,.157)*smoothstep(.58,.94,bark)*exposed;
    float wash=max(.0,1.-abs(p.y-hub.y)*11.);
    float furrow=smoothstep(.13,.6,bark);
    float caustic=.27+.73*current;
    grain+=vec3(.063,.126,.161)*furrow*caustic*exposed;
    vec3 tint=mix(orchid,moon,smoothstep(.131,.22,p.y));
    grain+=tint*(.39*wash*bark*caustic+.052*wood.g*wake);
    grain+=tint*sap*(.42+.84*bark);
    float wet=mask*(.05+.95*immersion)*(.48+.68*depth);
    float shadeEdge=smoothstep(.23,.56,depth);
    grain*=.65+.35*shadeEdge;
    vec3 shade=mix(col,grain,sat(wet));
    shade+=tint*tier*smoothstep(.58,1.32,pulse)*mask*(.074+.32*bark)*depth;
    shade+=col*mask*wash*furrow*.42*caustic;
    shade+=orchid*mask*waterContact*caustic*(.044+.206*furrow+.32*pulse);
    shade+=moon*mask*.27*wood.g*max(.0,pulse-.34);
    shade+=tint*(.32*sap+.125*bark*wake)*mask*(1.-immersion);
    return shade;
  }`,h=`  vec3 siphon(vec2 p,Passage s,vec2 hub,vec3 col){
    float side=p.x<.5*uAspect?-1.:1.;
    float y=p.y;
    float delay=sapDelay(s,side);
    if(y<.285){
      float radius=length((p-hub)*vec2(.72,1.19));
      float arrival=.011+.209*sat(radius/(uAspect*.317+.032));
      col=buriedWood(col,p,hub,s.t,uptake(s,arrival,delay),unfurl(s,arrival,delay),s.high,s.full,
                     vec2(collarX(-1.)-.09,bedRise(-1.)),vec2(.09-collarX(1.),bedRise(1.)));
    }
    float ground=y-bedRise(side);
    if(ground<.214||y>jointY(side)+.019||min(p.x,uAspect-p.x)>bankSpace()*1.87+.043)return col;
    if(side>0.&&s.full<.5)return col;
    float key=s.seed+side*2.4;
    float node=jointY(side);
    float run=runAt(y,side);
    float path=stemX(s,side,y);
    float d=(p.x-path)*side;
    if(abs(d)>.027)return col;
    float travel=.232+.569*run;
    float sap=uptake(s,travel,delay);
    float phase=sapTime(s)-travel-delay;
    float hot=s.weight*pulse3(phase,.073,.104);
    float live=unfurl(s,travel-.059,delay);
    float i=nodeAt(side,y+.024);
    float joint=y-nodeY(s,side,i);
    float knuckle=dLobe(92.*(joint+.003));
    float collar=dFall(.222,.294,ground);
    float taper=mix(1.07,.54,smoothstep(.26,.659,y));
    float twist=sin(run*17.+key+.42*sin(s.t));
    float w=stemSize()*(taper+.104*twist+.08*sin(36.*run+key)+.36*knuckle);
    w=mix(w,.74*stemSize(),smoothstep(.62,node,y));
    w=mix(w,side<.0?.0129:.009,collar);
    w*=1.+.16*knuckle+.094*(dTap(vec2(key,y*81.)).x-.5);
    float r=d/max(.001,w);
    vec4 fibre=dTap(vec2(2.6*r+.86*twist+key,32.*y));
    float q=r+.12*(fibre.y-.5);
    float skin=dFall(.78,1.15,abs(q))*smoothstep(.218,.244,ground)*dFall(node-.006,node+.006,y);
    float ring=dLobe((joint-.0013*q)*515.);
    float ridge=dLobe((q+.51-.18*twist)*3.4);
    float vein=dLobe((q-.37*twist)*4.5);
    float grain=.54+.46*sin(10.2*q+1.5*fibre.x+key-2.1*twist);
    vec3 dead=vec3(.02,.016,.047)+vec3(.108,.073,.127)*(.57*grain+.65*ridge);
    vec3 green=mix(vec3(.05,.063,.048),vec3(.018,.142,.062),smoothstep(.22,.46,y));
    green+=vec3(.27,.29,.084)*(.45*ridge+.28*grain+.15*knuckle+.41*ring);
    green+=moon*.112*dLobe((q-.69)*4.5);
    green*=.52+.74*fibre.x+.13*twist;
    vec3 tissue=mix(dead,green,live);
    tissue*=.68+.35*fibre.z+.29*grain;
    float wetShade=smoothstep(.23,.32,y)*dFall(.56,.68,y)*step(.0,side);
    tissue=mix(tissue,tissue*vec3(.31,.67,.78)+vec3(.013,.039,.073),wetShade*.61);
    tissue=mix(tissue,vec3(.065,.062,.044)+vec3(.22,.19,.153)*ridge*fibre.g,collar*.61);
    float scale=dLobe((q-.32*twist+1.4*sin(joint*95.))*2.76)*knuckle;
    tissue+=vec3(.24,.36,.084)*scale*live;
    vec3 sapHue=mix(moon,spring,smoothstep(.24,.72,y));
    tissue+=moon*.079*live*ridge;
    tissue+=sapHue*sap*(.147+.69*vein+.21*grain+.31*ring);
    tissue+=vec3(.84,1.,.83)*hot*(.042+.36*vein);
    col=mix(col,tissue,skin);
    col+=sapHue*(.074*sap+.119*hot)*dLobe(r*.33)*smoothstep(.213,.253,ground)
         *dFall(.011,.026,abs(d))*dFall(node-.009,node+.008,y);
    return col;
  }`,p=`  // A few pearl-like oxygen bubbles release at the bright tip itself.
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
  // Short, bowed petiole then a separate leaf. The stalk comes free
  // before the blade turns towards the light. Later pulses excite only veins.
  void leaflet(inout vec3 col,vec2 p,Passage s,vec2 base,float dir,float k,float clock,
               float delay,float span,float height,float width,float size){
    float start=unfurl(s,clock+.037,delay);
    float open=unfurl(s,clock+.188,delay);
    float feed=uptake(s,clock+.151,delay);
    float water=sin(k+.84*s.t+base.y*3.);
    float lift=cos(1.47*k+s.t*.64);
    vec2 elbow=base+vec2(dir*span*(.082+.312*start),(.008+.011*start+.005*lift*start)*size);
    vec2 path=elbow-base;
    float g=clamp(dot(p-base,path)/dot(path,path),0.,1.);
    vec2 arch=vec2(.0024*dir,-.0021)*size*start*(.69+.48*lift);
    vec2 joint=base+g*path+arch*4.*g*(1.-g);
    float stem=length(p-joint);
    float rim=dFall(.00065,.0021,stem/(size*(1.39-.57*g)));
    float turn=water*.049*open;
    float vigour=unfurl(s,clock+.06*g,delay);
    vec3 shoot=mix(vec3(.056,.044,.08),mix(fern,spring,.23+.31*feed),vigour);
    col=mix(col,shoot*(.42+.32*g+.42*dLobe(stem*1420.)),rim*(.21+.79*start));

    vec2 axis=vec2(dir*span*(.061+.425*open+turn),height*(.47+.51*open+.075*lift*open));
    float len=length(axis);
    vec2 t=axis/len,n=vec2(-t.y,t.x);
    float leaf=dot(p-elbow,t)/len;
    if(leaf<.0||leaf>1.)return;
    float arc=4.*leaf*(1.-leaf);
    float curl=dir*arc*(.0013+.0029*lift+.0051*open*sin(k-.71*leaf))*size;
    float across=dot(p-elbow,n)-curl;
    float roll=.9+.16*cos(2.34*k+.61*s.t);
    float wide=width*roll*(.135+.87*open);
    if(abs(across)>1.29*wide)return;
    vec2 shape=bladeSample(leaf,.0,k);
    float edge=wide*mix(sqrt(arc)*(1.18-.38*leaf),shape.g,.7);
    float v=across/max(.00046,edge);
    if(abs(v)>1.11)return;
    float mask=dFall(.83,1.08,abs(v))*smoothstep(.0,.056,leaf)*dFall(.931,1.,leaf);
    float pulp=bladeSample(leaf,v,k).r;
    float live=unfurl(s,clock+.068+.186*leaf,delay);
    float fan=sin((leaf-.219*abs(v)-.055*v)*20.4+1.1*k);
    float rib=dLobe(v*10.)*(1.-.73*leaf)+.29*dLobe(fan*3.5)*(1.-abs(v));
    float glint=dLobe((v-.58*dir)*3.8);
    float face=.314+.24*dir*v+.098*lift+.91*pulp;
    vec3 green=mix(vec3(.012,.114,.083),vec3(.29,.699,.134),sat(face*.86+.26*leaf-.297));
    green+=spring*(.39*rib+.086*leaf+.56*feed)*(.47+.47*face);
    green*=.815+.23*roll+.75*(pulp-.5)+.16*water;
    green+=moon*(.138*glint*roll+.094*smoothstep(.71,1.,abs(v)));
    green+=spring*.22*dLobe((abs(v)-.83)*11.)*roll;
    float depth=step(uAspect*.5,base.x);
    green=mix(green,green*vec3(.54,.76,.81)+vec3(.014,.058,.081),depth);
    vec3 bud=mix(vec3(.029,.048,.083)+plum*.104*pulp,green,live);
    col=mix(col,bud,mask*(.25+.75*start));
  }

  vec3 sideShoots(vec3 col,vec2 p,Passage s){
    float hand=p.x<uAspect*.5?-1.:1.;
    if(hand>.0&&s.full<.5)return col;
    float bank=min(p.x,uAspect-p.x);
    if(bank>bankSpace()*1.96+.051||p.y<station(hand,0.)||p.y>.747)return col;
    float idx=nodeAt(hand,p.y);
    if(idx<.0||idx>1.+s.full+s.high)return col;
    float key=nodeKey(s,hand,idx);
    float y=nodeY(s,hand,idx);
    vec2 base=vec2(stemX(s,hand,y),y);
    float delay=sapDelay(s,hand);
    float arrival=.232+.569*runAt(y,hand);
    float inward=hand<.0?1.-step(.5,idx)+step(2.5,idx):step(.5,idx)-step(1.5,idx);
    float side=mix(hand,-hand,inward);
    float gap=bankSpace();
    float scale=.947+.196*sin(key*1.92)+.048*idx;
    float room=mix(min(base.x,uAspect-base.x),gap-min(base.x,uAspect-base.x),inward);
    float span=clamp((room+.009*inward)*(.971+.15*sin(key*2.11)),.026,.069);
    float high=min(idx==2.?.042:.052,(.036+.015*cos(key+.6*hand))*scale);
    // Keep the folded tip, including its full upward tilt, in this axil's span.
    float ceiling=idx<3.?station(hand,idx+1.):.747;
    high=min(high,.91*(ceiling-y-.035));
    if(idx==3.&&hand>.0)high=.025;
    float width=(.0122+.0035*cos(key))*(1.05+.21*inward)*scale;
    if(hand>.0)width*=.875;
    if(idx==2.&&hand<.0)width*=1.34;
    leaflet(col,p,s,base,side,key,arrival,delay,span,high,width,1.);
    if(s.high>.5&&((idx==.0&&hand<.0)||(idx==1.&&hand>.0)||(idx==3.&&hand<.0))){
      leaflet(col,p,s,base,-side,key+2.45,arrival+.054,delay,gap*.59,.023,.0087,.69);
    }
    return col;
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
`,k=`    if(p.y<.811){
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
`,x=`    if(s.high>.0&&p.y>.70){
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
`,y={waterOptics:o,tidalMedium:s,inkVapour:l,triadMotion:i,rootTints:n,sapTransport:r,stemCurve:d,poolIntake:f,wetRoot:c,rootUptake:h,tipOxygen:p,bendingFrond:u,underwaterLight:v,rootClock:m,intake:g,canopyTransmission:b,siphonResponse:k,oxygenWake:x};function w(t={}){const e={...y,...t};return`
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
