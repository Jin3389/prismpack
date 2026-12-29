import{a as e}from"./air-DCgKqfgS.js";import{t}from"./water-CQFUn7d7.js";import{b as a}from"./surface-BrmYJKpR.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./ink-CA2BgJmN.js";import"./clock-Gm1iEBQJ.js";const h=e+t+a+`
  const vec3 foam=vec3(.75,1.04,1.12);
  const vec3 cyan=vec3(.025,.721,.874);
  const vec3 depthBlue=vec3(.018,.161,.591);
  vec3 skylight(vec2 p,Cast c,float crest,float strength){
    float t=c.t;
    float x=p.x;
    float under=p.y-.026+1.21*x*x;
    float radius=length(vec2(x,under*2.1));
    float dist=radius-crest;
    vec2 lens=vec2(x,under);
    // A shallow, radiating compression of the water surface refracts
    // the caustic field without reversing its phase.
    lens-=.119*lens*dLobe(26.*dist);
    vec4 v=tmCloud(lens*vec2(6.,20.)+vec2(c.s,-.26*t),t);
    vec2 focus=blueNet(lens*vec2(11.,46.)+v.yw*.86,.76*t);
    float caustic=focus.x*(.45+.61*focus.y);
    float r=under+.037*(v.b-.47)+.011*(focus.y-.63);
    float w=1./(.142+abs(p.y-.078));
    vec4 shade=dTap(vec2((x-.034)*w*6.1+.19*t,c.s+.15*t));
    vec4 silk=dTap(vec2((x-.034)*w*16.+.23*t,26.+.04*t));
    float fan=.18+.54*shade.g*shade.g+.32*silk.r*shade.w;
    float well=dSpot(vec2((x-.037)*6.7,r*11.));
    float flash=dLobe((dist+.017*(v.g-.52))*53.)*strength;
    vec3 top=depthBlue*(.21+.44*v.x)+cyan*(.15+.54*v.w+.36*flash);
    top+=foam*(caustic*(.17+.81*well+.22*flash)+.25*well);
    top+=vec3(.39,.8,1.)*well*(.33+fan+.16*strength);
    vec3 rays=cyan*fan*(.44+.56*well+.32*strength)+depthBlue*.27;
    rays+=foam*fan*well*(.47+.66*strength);
    return mix(rays,top,smoothstep(-.072,.002,r))*smoothstep(-.53,-.072,r);
  }

  // Looking through a breaking swell from below. Advect the water in
  // centimetre-scale coordinates. The travelling front selects what is lit,
  // never stretches the texture or changes the direction of its flow.
  vec3 breakwater(vec2 p,Cast c,float side,float flank,float impact,float outflow){
    float t=c.t;
    float x=p.x,y=p.y;
    float a=abs(x);
    float path=sqrt(x*x+.00064)-.0253;
    float at=c.lapse+.097-1.13*path;
    float first=envelope(at,.115,.309);
    float after=envelope(at-.23,.231,.58);
    float mouth=dLobe(12.*x);
    float phase=12.2*x+.93*t+c.s;
    vec2 chop=tmWave(x+.014*c.s,t,.34+.18*first);
    float rimY=.008+.013*sin(phase)+chop.x;
    // One displaced packet runs away from the centre. The following trough
    // refills before a much smaller reflected ripple returns.
    rimY+=.054*first-.032*impact*mouth-.012*after;
    rimY+=.015*envelope(c.lapse-.84+.74*path,.16,.45)*c.full;
    rimY+=flank*(.028+.029*c.full+.021*sin(2.2*t+side+.63*c.s)+.063*after+.041*c.next);
    float u=y-rimY;
    float drift=.044*t+.084*outflow;
    vec2 st=vec2(x-.022*t-.037*sin(.66*t+c.s),y-.38*drift);
    vec4 v=tmCloud(st*vec2(12.,24.)+c.s,t);
    vec4 f=dTap(st*vec2(42.,81.)+1.56*v.wz);
    vec4 g=dTap(st*vec2(123.,209.)+2.03*f.gb);
    float local=.55*v.g+.32*f.y+.13*g.x;
    float d=u+(.039+.042*flank)*(v.w-.51)+.023*(f.r-.53)+.008*(g.g-.49);
    float skin=dLobe(d*31.);
    float lip=dSoft(d*179.);
    float spray=smoothstep(.41,.71,local+.119*skin);
    float aerated=smoothstep(.26,.69,.62*f.z+.38*g.z);
    vec2 net=blueNet(vec2(st.x*14.,st.y*35.)+.83*v.xy,t*.84);
    vec3 tint=mix(depthBlue,cyan,.17+.59*v.z);
    float crest=.27+.21*c.full+.17*c.high+.64*first+.27*after+.12*c.next;
    vec3 water=tint*skin*(.16+.39*net.y+.46*spray)*crest;
    water+=cyan*lip*(.19+.65*aerated)*crest;
    water+=foam*(.43*lip+.31*skin*spray)*aerated*crest;
    water+=foam*dSoft((d+.014-.016*(f.w-.5))*232.)*(.13+.75*net.x)*crest;
    water+=cyan*net.x*dLobe((d+.039)*26.)*(.09+.24*first+.21*c.full);
    // Through the displaced water the floor recedes in perspective. The
    // rings are refracted light, broken up by the same slopes as the foot.
    float depth=max(.0,-y+.034);
    vec2 tile=vec2(x,depth*1.64)/(1.+4.8*depth);
    vec2 foot=blueNet(tile*vec2(18.,38.)+.66*v.br+.48*f.xw,.61*t);
    float radial=length(vec2(x,.94*y))+.032*(v.g-.55)+.013*(f.g-.48);
    float travel=c.lapse+.12-1.38*radial;
    float scatter=envelope(travel,.054,.173)+.46*c.full*envelope(travel-.172,.058,.208);
    float ground=dFall(-.047,.036,y);
    water+=ground*(depthBlue*(.16+.42*foot.y)+cyan*foot.x*(.12+.38*scatter+.18*c.full));
    water+=dLobe((y+.037)*9.2)*scatter*mix(cyan,foam,.58*foot.x)*(.29+.72*v.g);
    return water;
  }
  // The pressure wave turns upwards around the physical edges of the card.
  // The head rolls back into the plume; the smaller pockets behind it escape
  // by buoyancy. Both flanks start together and break at different heights.
  vec3 breaker(vec2 p,Cast c,float edge,float side,float lift,float phase){
    float t=c.t;
    float age=c.lapse+.017;
    float y=p.y;
    float variation=sin(phase+side*1.66);
    float reach=(.143+.108*c.full+.154*c.high)*(.95+.116*variation);
    float head=.046+reach*lift;
    float behind=head-y;
    float trail=envelope(age-.43,.56,1.13);
    float front=dLobe(behind*11.);
    float onset=smoothstep(-.109,.073,age);
    float strength=trail*onset;
    // A slow second swell in the sustained tier only moves the foot.
    float beat=c.next;
    float idleHead=.072+.05*c.full+.036*sin(1.79*t+phase+side)+.11*beat;
    float dist=y-idleHead;
    float idle=dLobe(dist*10.)*(.18+.36*beat)*c.full*c.rest;
    // A deeper cross-current continues to feed the flanks between
    // strikes. It draws in air without pushing the whole pool back up.
    float reflux=envelope(c.cycle-.45*y,.83,1.22)*c.rest;
    idle+=c.high*c.rest*(.18+.27*reflux)*dLobe((y-.149-.051*sin(1.49*t+side))*6.);
    float weight=strength*(.82*front+.63*dFall(.09,.36,behind))*smoothstep(-.137,-.007,behind)+idle;
    if(weight<.001||y<-.125)return vec3(0.);
    float x=abs(p.x)-edge;
    // As the pressure reaches a flank, spray first sweeps outward then rolls
    // back along the inside of the crest. Its detail moves with the front.
    float turn=.028*sin(14.8*y+phase+side-1.46*t);
    float axis=.006+turn-.033*front*strength+.026*dLobe((behind-.103)*17.);
    float adv=.097*t+reach*lift*.79;
    vec2 st=vec2(x+.032*side,y-adv);
    st+=vec2(-st.y-.046,x)*.8*dSpot(vec2((x-axis)*14.,behind*12.))*strength;
    vec4 n=inkCloud(st*vec2(16.,10.)+phase);
    vec4 w=dTap(st*vec2(42.,31.)+n.yw*1.73);
    vec4 g=dTap(st*vec2(94.,107.)+w.xz*1.44);
    float curl=x-axis+.096*(n.x-.52)+.041*(w.g-.47)+.015*(g.x-.52);
    float opacity=dLobe(curl*13.)*weight*smoothstep(-.106,.014,y);
    float fold=curl+.025*(w.z-.6);
    float glint=dSoft(151.*fold);
    float light=smoothstep(.22,.72,.41*w.g+.41*n.z+.18*g.y);
    float foaminess=smoothstep(.33,.79,.32*n.w+.38*w.b+.3*g.z);
    vec3 body=depthBlue*(.69+.53*n.x)+cyan*dLobe(33.*curl)*(.46+.57*light);
    body+=cyan*dSoft(109.*(curl-.022))*light;
    body+=foam*(.47*glint+.71*foaminess)*(.33+.65*front)*light;
    body+=foam*tmFilm(st+phase,.027,t,51.,.42,.0)*(.28+.76*foaminess);
    // A broken shell of entrained air curls around the head. The two
    // highlights are the entrance and exit of one folded sheet.
    float arch=behind+.014+.067*(n.w-.5)+.032*(w.b-.44)+.013*(g.r-.5);
    float radius=length(vec2(curl*.91,min(.0,arch-.038)));
    float ridge=radius-.041-.014*light;
    float inside=dFall(.025,.045,ridge);
    float foldLight=dSoft(170.*ridge)*(.33+.67*light);
    float glancing=dLobe(131.*(ridge+.014+.011*(g.b-.57)));
    float shatter=dLobe(31.*ridge)*smoothstep(.29,.73,g.b-.26*w.w+.13);
    float ribs=(.69*foldLight+.31*glancing+.69*shatter);
    vec3 broken=cyan*inside*(.09+.21*w.x)+foam*ribs*(.43+.67*light);
    broken+=foam*tmFilm(st+phase,.045,t,31.,.22,.0)*(.23+.71*front);
    if(c.high>.5){
      float churn=dLobe((curl+.011)*27.)*(.31+.85*foaminess);
      broken+=foam*churn*(.31+.73*front+.36*reflux);
      broken+=vec3(.039,.57,.48)*inside*(.43+.83*front)*foaminess;
      broken+=cyan*glint*(.21+.46*front+.33*reflux);
    }
    return opacity*(body*.78+broken*(.31+.67*front+.18*c.high));
  }
  // T4. The returning pressure folds the surface over a pocket of air.
  // Refract a moving roof through the dark underside of the roller. The
  // aerated edge keeps travelling after the main wall has dispersed.
  vec3 roller(vec3 bg,vec2 p,Cast c,float impact){
    float t=c.t;
    float sweep=.137*t+.136*smoothstep(.46,1.38,t);
    float turn=envelope(c.lapse-.27,.39,.97);
    float phase=12.3*p.x+.36*c.s-1.46*t;
    float height=p.y+.97*p.x*p.x+.024*sin(phase)+.016*sin(.59*phase+.74*t);
    vec2 q=vec2(p.x-sweep,height+.042*turn+.017*c.next);
    vec4 a=dTap(q*vec2(7.,23.)+c.s);
    vec4 b=dTap(q*vec2(16.,49.)+.94*a.zy);
    vec4 f=dTap(q*vec2(57.,139.)+1.3*b.rg);
    float lip=q.y-.002+.042*(a.w-.51)+.022*(b.y-.51)+.009*(f.z-.5);
    float pocket=smoothstep(-.006,.023,lip)*dFall(.023,.116,lip);
    float bubble=smoothstep(.39,.72,.52*b.r+.48*f.g);
    float curl=lip+.02+.016*(b.x-.43);
    float fine=dSoft(298.*curl)+.41*dSoft(186.*(curl+.012));
    float cavitation=dLobe(lip*46.)*(.24+.81*bubble);
    vec2 caustic=blueNet(vec2(q.x*10.,lip*55.)+b.yx,.83*t);
    float activeRoll=smoothstep(.34,.82,t)*(.77+.19*turn+.119*c.next);
    float shade=.53*pocket+.17*dLobe((lip-.026)*14.);
    vec3 water=mix(bg,vec3(.002,.07,.205)+cyan*.124*caustic.y,min(1.,shade));
    water+=cyan*caustic.x*(.11+.34*pocket+.16*b.y);
    water+=foam*(.66*cavitation+.48*fine*(.26+.74*bubble));
    float crest=dLobe((lip-.024)*21.)*bubble;
    water+=vec3(.1,.78,.69)*crest*(.34+.43*turn);
    water+=foam*tmFilm(q,.034,t,68.,.15,.0)*dLobe(lip*19.)*(.53+.57*bubble);
    water+=cyan*(.17+.36*turn)*dLobe(curl*37.)*(.26+.83*f.r);
    float ray=(p.x-.028)/(.079+max(.0,-p.y));
    float shaft=dTap(vec2(ray*4.6-.46*t,c.s+.26*t)).b;
    water+=vec3(.36,.84,1.)*dLobe(1.54*ray)*shaft*shaft*dFall(.021,.267,abs(p.y))*smoothstep(.0,.041,-lip)*(.54+.2*impact+turn);
    return mix(bg,water,activeRoll*smoothstep(-.325,-.149,p.y));
  }
  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-contact()+.018);
    float a=abs(p.x);
    float side=p.x<.0?-1.:1.;
    float flank=smoothstep(.14,.485,abs(uv.x-.5));
    float edge=uAspect*.412;
    float dt=c.lapse;
    float impact=envelope(dt+.095,.173,.36);
    float outflow=smoothstep(.40,.97,t);
    // Continuous impulse, fastest on release and slowing as entrained
    // bubbles reach the upper part of the card. No downward rewind.
    float travel=max(.0,dt+.122);
    float rate=6.6+1.88*c.high;
    float lift=1.-(1.+rate*travel)*exp(-rate*travel);
    float swell=.33+.21*c.full+.142*c.high+.24*envelope(dt-.17,.34,.57);
    float glow=envelope(dt-.256,.33,.76);
    vec3 col=vec3(.003,.026,.073)+depthBlue*(.09+.24*uv.y);
    if(uv.y>.393){
      float ring=.016+.262*smoothstep(.27,1.09,t);
      col+=skylight(vec2(p.x,uv.y-summit()),c,ring,impact+.74*glow+.4*c.next)
         *swell*smoothstep(.393,.562,uv.y);
    }
    if(c.high>.5&&uv.y>summit()-.325)
      col=roller(col,vec2(p.x,uv.y-summit()),c,impact);
    float front=dLobe(10.*(p.y-.705+.77*smoothstep(.16,.7,t)));
    col+=cyan*front*envelope(dt+.219,.27,.31)*(.13+.41*flank)*swell;
    if(p.y<.342)
      col+=breakwater(p,c,side,flank,impact,outflow)*dFall(.21,.339,p.y);
    if(flank>.0)
      col+=breaker(p,c,edge,side,lift,c.s)*smoothstep(.0,.39,flank);
    // A pocket torn off the lip travels continuously, including after
    // the front loses its shape. It can't sink with a dying envelope.
    float filaments=envelope(dt-.39,.41,.68)*flank;
    if(filaments>.002){
      vec2 tuft=vec2(p.x+.022*sin(15.*p.y-3.*t),p.y-.32*lift-.106*travel);
      float arc=dLobe((tuft.y+.056)*8.);
      col+=tmSpray(tuft, .18,.0,arc*filaments*(.46+.82*c.high),edge*side);
      col+=foam*tmFilm(tuft,.012,t,61.,.43,.0)*filaments*arc*.67;
    }
    float mask=(.16+.84*flank)*smoothstep(.025,.166,uv.y)*dFall(.79,.96,uv.y);
    // The brightest spray overtakes the suspended air, then disperses.
    vec2 current=vec2(p.x+.013*sin(12.*p.y-t)-.013*sin(7.*p.x+c.s),p.y-.091*lift);
    col+=tmFilm(current,.062,t,24.,.59,.0)*mask*(.33+.35*glow+.35*c.full);
    if(c.full>.5){
      vec2 wake=vec2(p.x+.014*sin(.94*t-21.*p.y),p.y-.135*lift);
      col+=tmFilm(wake,.101,t,14.,.65,.0)*mask*(.42+.21*c.high+.18*c.next);
      if(c.high>.5){
        vec2 lead=vec2(p.x+.018*sin(9.*p.y-1.27*t),p.y-.19*lift);
        col+=tmFilm(lead+vec2(1.7,.47),.118,t,10.7,.73,.0)*mask*.74;
        col+=tmFilm(lead,.16,t,43.,.56,.0)*flank*glow*dLobe((p.y-.248*lift)*5.2);
      }
    }
    return col*(.33+.67*smoothstep(.018,.20,uv.y))*(.75+.25*c.full);
  }
`;export{h as surge};
