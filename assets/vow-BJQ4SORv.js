import{fracturedGround as e}from"./body-pH3Hx406.js";import{stations as t}from"./order-BYFZqsgW.js";import{t as o}from"./tide-CYgNxkNN.js";import"./response-Bv-IGOh-.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-BuBe2aAW.js";import"./index-C6zrtPyH.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DQNd71qJ.js";import"./three-BEmFrNu2.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DVzQ_-o5.js";import"./ProofRedraw-DtKgzPQi.js";const k=e+t+o+`
  float signalAt(float route,Cast c){
    float dt=c.t-.65-route;
    float lit=smoothstep(-.064,.094,dt);
    float first=envelope(dt-.046,.12,.39);
    float later=relay(route*.57,c)*(.22+.57*c.high);
    return (.32+.16*c.full+.13*c.high)*lit+.71*first+later;
  }

  // Distinct fluted and rough-hewn faces meet at a battered chamfer.
  // Vertices near the middle are farther from the eye. Neither caps
  // nor highlights move independently of their supporting stone.
  vec3 rampart(vec3 col,vec2 p,Cast c,float nearLayer){
    float x=abs(p.x)/uAspect;
    float count=mix(7.,4.,nearLayer);
    float d=x*count*2.;
    float index=min(count-1.,floor(d));
    float local=d-index;
    float breadth=uAspect/(count*2.);
    float focus=(index+.5)/(count*2.);
    float centre=(1.-step(.5,index))*c.high;
    float route=.79+.56*(.5-focus)+.12*nearLayer+.17*centre;
    float age=c.lapse-route;
    float response=signalAt(route,c);
    float lift=smoothstep(-.22,.015,age)-.053*envelope(age-.071,.06,.112);
    float height=.205*focus-.045-.067*nearLayer+(.094-.026*nearLayer)*centre;
    height+=.013*sin(3.54*index+1.43*nearLayer);
    height-=.133*(1.-lift);
    float h=p.y-height;
    float wall=local-.67;
    float crown=h+breadth*(.36*abs(wall)+.32*max(.0,-wall));
    vec2 uv=vec2(p.x,h);
    vec4 bed=dTap(uv*vec2(112.,21.)+c.s);
    vec4 grit=dTap(uv*vec2(283.,154.)+.46*bed.yw+c.s);
    float flake=.56*bed.b+.44*grit.x;
    float cut=crown+.0053*(flake-.5);
    float edge=breadth*(wall+.037*(bed.x-.5));
    float seat=smoothstep(-.03,.0,h)*dFall(-.001,.02,h);
    float awning=dSoft(cut*64.);
    float sky=response*(.64+.56*bed.g);
    col+=honey*sky*awning*.29;
    float m=1.-smoothstep(-pixel,pixel,cut);
    if(m>.0){
      float bevel=smoothstep(-.001,.001,edge);
      float rim=edgeLight(edge,.00135)+.46*edgeLight(edge+.004,.00048);
      float depth=dSoft(13.*h);
      float glaze=.21+.74*flake+.22*grit.a;
      float groove=dSoft(breadth*min(local,1.-local)*280.);
      float veins=dLobe(19.*(bed.w+.16*grit.z-.71));
      float base=.74-.43*nearLayer;
      vec3 shale=mix(indigo,dusk,glaze*depth)*base;
      shale+=azure*(.035+.41*bevel*depth)*glaze*base;
      shale+=iron*(.32+.44*bevel)*glaze*depth*response;
      shale*=1.-.72*groove-.14*veins;
      float lip=edgeLight(cut+.001,.00152)+.38*edgeLight(cut+.007,.00087);
      float seam=edgeLight(edge-.0005,.00048);
      vec3 gilt=mix(copper,amber,.42+.5*seat);
      shale+=gilt*sky*glaze*(rim*depth*.56+.91*lip+seam*.47);
      shale+=honey*sky*depth*veins*glaze*.119;
      // At the last impact the mark at the foot is struck into the
      // seated keystone. The relief travels with the face until it locks.
      if(centre>.5&&nearLayer<.5){
        vec2 die=vec2(p.x/(breadth*.87),(h+.041)*36.);
        vec3 sigil=splitCut(die,pixel*32.,1.);
        float incised=.73*sigil.x+.48*sigil.y;
        shale+=amber*incised*(.65+.55*glaze)*signalAt(1.25,c);
        shale+=honey*dSoft(840.*p.x)*response*depth*.48;
      }
      col=mix(col,shale,m);
    }
    if(nearLayer>.5){
      vec2 torch=vec2((local-.64)*breadth,h-.004);
      col+=wick(torch,.0038+.0039*focus+.0028*centre,index+c.s,response*.82,c.t);
    }
    return col;
  }

  vec3 crest(vec3 col,vec2 p,Cast c,vec4 air){
    float lock=envelope(c.t-1.97,.24,.81);
    float answer=signalAt(1.22,c)*c.high;
    float ready=smoothstep(.89,1.88,c.t);
    float w=.013+.017*lock;
    vec2 v=vec2(p.x,p.y-.047);
    float cone=v.x/(.25+max(.0,-v.y));
    vec4 haze=dTap(vec2(21.*cone+.065*c.t,1.4*v.y+c.s));
    float shaft=.54*haze.y+.46*haze.z;
    col+=azure*(.24+.61*air.g)*dLobe(v.y*9.)*ready;
    float lit=answer*(.39+.59*shaft)+.44*lock*c.high;
    col+=honey*lit*dSpot(v*vec2(8.,14.))*(.48+.57*air.w);
    col+=amber*lit*dSoft(v.x/w)*(.26+.86*shaft)*dLobe(v.y*6.);
    col+=heart*lit*glint(v,.019+.027*lock);
    col=rampart(col,p,c,.0);
    col=rampart(col,p,c,1.);
    // Contact scattering above the seated cap.
    col+=copper*answer*dSpot(v*vec2(12.,18.))*air.z*.41;
    col+=amber*answer*glint(v,.013)*.87;
    return col;
  }

  // The ground wave reaches the first pair at .8 s. Both banks answer
  // together, along a vanishing arc which tightens at the summit.
  vec3 banks(vec3 col,vec2 p,Cast c,float at){
    float bias=at*at;
    float y=ground()+.011+.67*(at-.21*bias);
    float x=shoulder()+uAspect*(.042-.108*at);
    float delay=.14+.71*at;
    float respond=signalAt(delay,c);
    vec2 v=vec2(abs(p.x)-x,p.y-y);
    float stepSize=.014-.008*at;
    float heat=respond*(1.-.19*at);
    col+=wick(v,stepSize,c.s+3.18*at,heat,c.t);
    col+=honey*heat*.15*dSpot(vec2(v.x*148.,v.y*18.));
    return col;
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 foot=p-vec2(.0,ground());
    vec2 top=vec2(p.x,(p.y-horizon())/roomScale());
    float phase=signalAt(.16+.77*sat(foot.y*1.68),c);
    vec4 air=billow(p*vec2(13.,6.)+c.s,.13*t);
    vec3 col=indigo+dusk*(.34+.75*air.y);
    float border=dSoft(23.*(abs(p.x)-shoulder()));
    col+=copper*border*phase*(.085+.21*air.x);
    if(c.full>.5&&top.y>-.23){
      col=mix(col,crest(col,top,c,air),smoothstep(-.23,-.09,top.y));
    }
    if(foot.y<.053)col=rockBed(col,foot,c);
    float reach=abs(foot.x)/uAspect;
    float arrival=flightTime(foot);
    float path=foot.y+.083-.19*abs(p.x);
    float bite=path+.013*(air.x-.5);
    float pulse=signalAt(arrival,c);
    float rebound=relay(1.08-reach*.47,c)*c.high;
    float flux=pulse+.62*rebound;
    col+=copper*flux*dSoft(37.*bite)*(.19+.71*air.b);
    col+=amber*flux*edgeLight(bite,.0014)*(.21+.75*air.r);
    col=impression(col,foot,c,honey,.29+.63*air.g,.33*flux,1.);
    if(foot.y>-.151&&foot.y<.159)
      col=stoneFlight(col,foot,c,.034,3.73,-.061,.181,.0);
    if(abs(p.x)>shoulder()-.19){
      col=banks(col,p,c,.0);
      if(c.full>.5){
        col=banks(col,p,c,.29);
        col=banks(col,p,c,.55);
        col=banks(col,p,c,.77);
        col=banks(col,p,c,.97);
      }
    }
    col=strike(col,p,c,honey,.31,air.r,.46*phase);
    return col*(.21+.79*smoothstep(.046,.167,p.y));
  }
`;export{k as vow};
