var a=`
  float dSoft(float x){return 1./(1.+x*x);}
  float dLobe(float x){return exp2(-x*x);}
  float dSpot(vec2 q){return exp2(-dot(q,q));}
  float dFall(float low,float high,float x){return 1.-smoothstep(low,high,x);}
  vec4 dTap(vec2 q){
    vec2 k=fract(q);
    return texture2D(uNoise,(floor(q)+.5+k*k*(3.-2.*k))/256.);
  }
  // Patches of far luminous sediment. Each cell carries one seed; analytic
  // soft profile, no floor edges. Advection is separate from the caustics.
  float dDust(vec2 q,float scale,float t,float radius){
    vec2 f=q*scale;
    vec4 r=texture2D(uNoise,(floor(f)+.5)/256.);
    // Leave room for the core before the cell boundary. Ease out the
    // outer halo to zero on *both* sides before changing seeds.
    vec2 cell=fract(f)-.5;
    vec2 delta=cell-(r.xy-.5)*clamp(1.-4.4*radius,.4,.68);
    float fade=1.-smoothstep(.42,.5,max(abs(cell.x),abs(cell.y)));
    float e=dot(delta,delta)/(radius*radius*(.20+r.w));
    return fade*smoothstep(.62,.98,r.z)*(.43+.36*sin(6.28*r.x+t*(.5+r.y))+.1*r.w)
      *(.87*exp2(-e)+.13*exp2(-.18*e));
  }
`;var l=`  float tmSq(float x){return x*x;}
  float tmG(float x){return exp2(-x*x);}
  float tmCut(float a,float b,float x){return 1.-smoothstep(a,b,x);}
`,r=`  vec4 tmCloud(vec2 p,float t){
    vec4 v=dTap(p);
    mat2 r=mat2(1.65,1.28,-1.28,1.65);
    p=r*p+vec2(5.3,t*.063);
    v+=.52*dTap(p);
    p=r*p+vec2(t*.12,-.19*t);
    v+=.27*dTap(p);
    return .516*(v+.147*dTap(r*p));
  }
  // Height and derivative of the same three crests. Fine ripples are
  // optically significant even when their displacement is sub-pixel.
  vec2 tmWave(float x,float t,float push){
    vec3 w=vec3(20.2,43.,79.);
    vec3 a=vec3(.006,.0034,.0019)*(.56+push);
    vec3 phi=x*w+vec3(1.21,-1.73,2.08)*t+vec3(.0,1.57,.88);
    return vec2(dot(sin(phi),a),dot(cos(phi),w*a));
  }
`,f=`  // Distinct sizes and flight times. Points travel on a rising or a
  // falling branch of a ballistic arc; sparkles are restricted to its wake.
  vec3 tmSpray(vec2 p,float k,float hot,float drive,float side){
    float scale=48.+k*27.;
    vec2 v=p*scale;
    vec4 r=texture2D(uNoise,(floor(v)+.5)/256.);
    vec2 q=fract(v)-.5-.61*(r.xy-.5);
    float size=.034+.094*r.w*r.w;
    float e=dot(q,q)/tmSq(size);
    float a=tmCut(.26,1.18,e);
    float front=tmG((p.x-side)*11.);
    vec3 col=mix(vec3(.36,.86,1.),vec3(1.,.67,.32),hot);
    float glint=exp2(-dot(q+size*vec2(.37,.43),q+size*vec2(.37,.43))*8./tmSq(size));
    return (col*(a*(.24+.92*tmG((e-.52)*5.))+.083*exp2(-e*.21))
       +vec3(1.,.92,.79)*1.64*glint)*smoothstep(.53,.92,r.z)*drive*(.4+.61*front);
  }

`,s=`  // Light scattered by curved liquid films, with two off-axis glints.
  // Cell motion is vertical, never tied to the amplitude of a pulse.
  vec3 tmFilm(vec2 p,float speed,float phase,float size,float threshold,float heat){
    vec2 coord=(p+vec2(.007*sin(8.*p.y+phase),-speed*phase))*size;
    vec2 cell=floor(coord);
    vec4 r=texture2D(uNoise,(cell+.5)/256.);
    vec2 q=(fract(coord)-.5-.48*(r.xy-.5))/(.061+.143*r.z*r.z);
    float rad=dot(q,q);
    float nz=sqrt(max(0.,1.-rad));
    float light=tmG((rad-.78)*5.)*(.47+.43*q.y-.23*q.x);
    float catchSun=tmG(length(q-vec2(-.34,.46))*4.6);
    float bounce=tmG(length(q+vec2(-.24,.67))*3.8);
    vec3 film=mix(vec3(.31,.79,1.),vec3(1.,.45,.065),heat);
    float scatter=smoothstep(threshold,.99,r.w)*tmCut(.88,1.12,rad);
    return scatter*(film*(light*.72+.16*nz+1.3*bounce)+vec3(1.,.94,.83)*catchSun);
  }

`,c=l+r+f+s,i=`  // Use the derivative of the *visible* surface, including the long swell.
  vec2 tmSurface(float x,float t,float swell,float seed){
    float a=10.*x+.71*t+seed;
    return tmWave(x,t,swell)+vec2(.015*sin(a),.15*cos(a));
  }
`;var n=`  // Turbulent convection, not synchronous opacity changes.
  vec4 forgeFlow(vec2 flow){
    vec4 a=dTap(flow);
    vec4 b=dTap(flow*2.27+1.68*(a.gb-.5));
    vec4 f=dTap(flow*5.91+1.52*(b.xy-.5));
    return .51*a+.32*b+.17*f;
  }
  vec3 forgeMetal(float k,float rim){
    vec3 col=vec3(.58,.034,.008)*k+vec3(.97,.327,.022)*k*k;
    vec3 hot=mix(vec3(1.,.41,.033),vec3(1.,.96,.67),smoothstep(.79,1.38,k));
    return mix(col,hot*(1.+.57*rim),smoothstep(.47,1.06,k));
  }
`,d=`  vec3 brFlame(float density){
    float warm=clamp(density,.0,1.06);
    float hot=warm*warm;
    return vec3(.91,.044,.008)*warm+vec3(.92,.389,.017)*hot
      +vec3(.59,1.13,.69)*hot*hot*1.24;
  }
`;var p=`  vec4 inkCloud(vec2 p){
    vec4 a=dTap(p);
    vec4 b=dTap(p*2.41+1.37*(a.yz-.5));
    vec4 c=dTap(p*5.8+1.61*(b.wx-.5));
    return .54*a+.31*b+.15*c;
  }
`;var o=`    vec4 flake=dTap(grain);
    vec4 thin=dTap(2.32*grain+1.31*flake.xy);
    vec4 dust=dTap(5.16*grain+thin.wx*1.56);
    vec4 leaf=dTap(12.6*grain+dust.xz*1.26);
    float rag=.53*(flake.y-.5)+.287*(thin.z-.5)+.13*(dust.y-.5)+.053*(leaf.x-.5);
`,C=`  float wbTime(){return uAge*(uB==1.?1.13:uB==4.?.95:1.);}
  float wbHand(){return uSeed>.5?-1.:1.;}
  float wbPeak(float x){return exp2(-x*x);}
  float wbBeat(float x){
    float side=uB==7.?-.19:uB==2.?.33:.148;
    float late=uB==11.?.24*smoothstep(.48,.74,x):.0;
    return 1.14+side*(x-.5)+late+.056*sin(6.283*uSeed+5.4*x);
  }
  float wbContour(float x,float t,float bank){
    float seed=6.28*uSeed+bank*2.14;
    float arch=.025*sin(5.72*x+seed+.29*sin(t*.873))
               +.008*sin(12.4*x+seed+.64*t);
    return .886+.061*(x-.5)+arch+.003*sin(18.*x-.39*t);
  }`,A=`  float wbAmount(float x,float t){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float dt=t-wbBeat(x);
    float count=smoothstep(-.58,.48,dt);
    float snap=smoothstep(-.182,.229,dt);
    float payment=mix(count,.27*count+.73*snap,high);
    float hold=smoothstep(.81,2.18,dt);
    float phase=1.031*t+5.2*uSeed;
    float pocket=wbPeak((x-.46-.36*sin(phase))*(4.1+.47*cos(.91*t)));
    float small=wbPeak((x-.54-.4*cos(.713*t+6.17*uSeed))*9.4);
    float exchange=.88-.36*pocket-.14*small+.036*sin(7.5*x-1.33*t);
    return mix(payment,exchange,hold*full);
  }
  float wbCut(float x,float t,float bank){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float center=.46+.093*sin(7.6*uSeed);
    float extent=wbPeak((x-center)*(4.98-2.11*full-1.06*high));
    float cost=(.027+.031*full+.033*high)*extent;
    float given=wbAmount(x,t);
    float debit=mix(1.-given,given,bank);
    return .0007+cost*debit;
  }`,B=`  // The in-plane gilding remains fixed to its folds. Only a thin zone
  // actually curls out of the plane, reversing the facing of the foil.
  vec3 wbLeaf(vec3 dark,float x,float y,float bank,float t,float full,float high){
    float s=uAspect;
    float seed=6.28*uSeed+bank*2.14;
    float dt=t-wbBeat(x);
    float paid=wbAmount(x,t);
    float progress=mix(1.-paid,paid,bank);
    float axis=wbContour(x,t,bank);
    float gap=wbCut(x,t,bank);
    float moment=dLobe(dt*5.);
    float after=dLobe((dt-.32)*3.8);
    float charge=.45+.28*full+.27*high;
    vec2 paper=vec2(x*s,y-axis);
    vec2 grain=paper*vec2(18.,28.)+vec2(seed,17.*bank);
${o}    float z=paper.y+.026*rag;
    float flank=sign(z);
    float tear=.014*(.18+.82*progress)*(thin.y-.48)+.0052*(dust.x-.5);
    float dist=abs(z)-gap+tear;
    float shadow=dFall(-.006,.0,dist);
    float covered=smoothstep(-.0016,.0018,dist);
    float lip=.008+.005*flake.x+.013*moment+.008*high*progress;
    float curl=dist/lip;
    float edge=dLobe(curl*.81);
    float facing=dLobe((curl-.46-.17*flank-.21*rag)*3.74);
    float back=dLobe((curl-.96-.34*rag)*4.6);
    float burnish=dLobe((dist+.0008)*443.);
    // A broad ivory satin undertone and much tighter, moving reflections.
    float fold=x+.67*z+.036*sin(10.*x+seed-.37*t)+.042*flake.w;
    float sheen=.5+.5*sin(11.24*fold+.87*sin(.79*t+seed)-1.84*paid+seed);
    float reflect=dLobe((sheen-.815)*12.);
    float crest=dLobe((fold-.44-.26*sin(.89*t+seed))*10.3);
    float deposit=1.-progress;
    float filigree=.43*flake.x+.28*thin.z+.18*dust.w+.11*leaf.x;
    float flecks=dLobe((filigree-.534)*34.);
    float worn=smoothstep(.24,.53,filigree+.068*sheen);
    float depth=dLobe((abs(z)-gap)*13.);
    float face=.14+.39*sheen+.087*reflect+.22*crest+.14*filigree;
    vec3 honey=vec3(.953,.54,.128),metal=vec3(1.,.796,.363);
    vec3 ivory=vec3(1.,.956,.86),cold=vec3(.571,.545,.703);
    vec3 light=mix(cold,ivory,.23+.65*sheen+.12*flake.w);
    vec3 silk=light*face*(.26+.74*deposit)*(.51+.49*depth);
    silk+=ivory*(.35*deposit+.297*moment+.19*after)*depth*(.36+.64*sheen);
    float foil=smoothstep(.42,.73,filigree+.23*sheen+.21*edge);
    vec3 leafFace=honey*(.2+.52*flake.x+.29*thin.z)*(.29+.79*sheen);
    leafFace+=metal*(.16*dust.z+.42*reflect+.41*crest+.246*flecks)*worn;
    leafFace+=ivory*pow(max(.001,leaf.z),6.)*(.068+.56*reflect+.62*crest);
    silk=mix(silk,leafFace,(.16+.67*edge+.13*bank)*foil);
    silk*=1.-.71*back;
    float recess=dLobe((curl+1.41)*.82);
    vec3 voidColor=dark*(.69+.31*shadow)+vec3(.125,.071,.144)*recess*(.37+.39*light.g);
    vec3 c=mix(voidColor,silk,covered);
    // A dark underside is visible just before the gold turns over.
    c+=vec3(.344,.152,.047)*dLobe((curl+.22)*6.)*(.39+.41*flake.y);
    float gold=.45+.32*flake.x+.28*leaf.y+.28*moment;
    c+=metal*edge*(.076+.28*worn)*gold;
    c+=ivory*(.33+.57*sheen+.22*moment)*facing*gold*(.34+.76*worn);
    c+=metal*burnish*(.71+.67*flecks+.66*moment);
    c+=honey*(.23+.38*moment)*dLobe(dist*24.);
    float fire=dLobe((dist-.004)*135.)*dLobe((x-.32-.29*sin(.986*t+seed))*8.);
    c+=ivory*fire*(.2+.97*moment+.32*after)*charge;
    // As the last section seats, light spills down from that exact seam.
    float join=(1.-bank)*dLobe((dt-.18)*5.06)*dLobe((x-.57)*3.5);
    c+=ivory*join*dLobe(z*22.)*(.16+.47*high)*(.52+.51*deposit);
    float size=mix(dLobe((x-.46)*5.1),1.,full);
    float projection=dFall(.088,.187,abs(paper.y))*(.14+.86*dLobe((x-.5)*1.72));
    return mix(dark,c,charge*projection*size);
  }`,D=`  vec3 titheScene(vec2 uv){
    float x=.5+(uv.x-.5)*wbHand(),y=uv.y;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=wbTime();
    vec2 p=vec2(x*uAspect,y);
    vec4 veil=dTap(vec2(p.x*6.+uSeed*47.,p.y*4.+t*.128));
    vec4 waves=dTap(p*vec2(15.,8.)+1.24*veil.xz-vec2(.09,.14)*t);
    float time=t-wbBeat(x);
    float wink=dLobe((time-.19)*4.7);
    float depth=dLobe((y-.55)*2.82);
    vec3 c=vec3(.014,.008,.029)+vec3(.112,.065,.166)*(.21+.64*waves.z)*veil.y;
    c+=vec3(.138,.084,.112)*depth*(.23+veil.z*.57);
    vec3 dark=c;
    if(y>.592)c=mix(c,wbLeaf(dark,x,y,.0,t,full,high),smoothstep(.592,.775,y));
    if(y<.43)c=mix(c,wbLeaf(dark,x,1.048-y,1.,t,full,high),dFall(.294,.43,y));
    float ray=(p.x-.54*uAspect)/max(.129,1.07-y);
    vec4 spread=dTap(vec2(ray*7.13+.11*t,uSeed+.077*t));
    float lance=dTap(vec2(ray*16.96-.051*t,spread.z+.109*t)).y;
    float beam=(.12+.61*spread.r*spread.r+.32*lance*lance)*(.29+.67*veil.y);
    float open=dFall(.73,.894,y)*smoothstep(.139,.818,y);
    c+=vec3(.789,.613,.39)*open*beam*(.12+full*.25+high*.59*wink);
    float drift=.026*t+.091*smoothstep(.81,1.53,t);
    float mote=dDust(p-vec2(.013*sin(1.46*t+4.*y),drift),35.,t,.111);
    float ash=dDust(p+vec2(.008,-.016)*t,64.,t,.074);
    c+=vec3(1.,.813,.48)*(.72*mote+.31*ash)*(.26+.36*full+.27*high+.61*wink);
    return c*(.35+.65*smoothstep(.0,.118,y));
  }`;export{C as a,A as b,B as c,D as d,a as e,c as f,i as g,n as h,d as i,p as j};
