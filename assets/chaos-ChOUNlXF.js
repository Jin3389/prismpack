import{d as e}from"./response-Bv-IGOh-.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";import"./Museum-BuBe2aAW.js";import"./index-C6zrtPyH.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DQNd71qJ.js";import"./three-BEmFrNu2.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DVzQ_-o5.js";import"./ProofRedraw-DtKgzPQi.js";const v=e+`
  const vec3 midnight=vec3(.015,.008,.047);
  const vec3 royal=vec3(.284,.081,.735);
  const vec3 wine=vec3(.487,.067,.337);
  const vec3 iris=vec3(.687,.327,1.156);
  const vec3 cobalt=vec3(.144,.359,.912);
  const vec3 silk=vec3(.892,.717,1.163);
  const vec3 orchid=vec3(1.069,.253,.634);
  const vec3 heart=vec3(1.037,.918,.815);

  // The moving core and the longer, cooler wake sample the same local
  // path. Fine highlights stay on that path as it bends around the card.
  vec3 comet(vec2 v,vec2 delta,float t,float k,float scale,float full){
    vec2 z=v/scale;
    float back=-z.x;
    float loose=smoothstep(.006,.157,back);
    float tail=dFall(.18,.325,back);
    float fan=smoothstep(-.034,.022,back);
    float width=.004+.009*loose+.004*dLobe(back*16.);
    vec2 loc=vec2(back*16.,z.y*52.);
    vec4 a=dTap(spin2(.32)*loc+vec2(k,2.3*t));
    vec4 b=dTap(spin2(-.44)*loc*3.62+.96*a.xy+k);
    vec4 c=dTap(spin2(.58)*loc*8.8+1.38*b.zy+k);
    float grain=.61*a.x+.26*b.z+.13*c.y;
    float roll=sin(38.*back-.46*t+k);
    float warp=.031*(grain-.5)+.006*(b.y-.5)+.0018*(c.x-.5);
    float h=z.y+warp*(.38+.84*loose)+.022*loose*roll;
    vec2 r=delta/scale;
    float core=dSpot(r*135.);
    float near=dSpot(vec2(z.x*23.,z.y*37.));
    float tissue=dLobe(h/width);
    float firm=dLobe(63.*z.y)*(.4+.6*grain);
    float fade=fan*tail;
    float strand=dLobe((h+.013*roll+.006*a.y)*256.);
    float fold=dLobe((h-.021*sin(27.*back+.24*t+k)-.005*b.w)*177.);
    float drag=dLobe(30.*h)*(.23+.86*grain);
    vec3 col=royal*(near*.39+drag*fade*.54);
    col+=iris*tissue*fade*(.16+.59*grain);
    col+=silk*strand*fade*(.24+.63*c.w)*dFall(.06,.209,back);
    col+=orchid*fold*fade*(.33+.92*grain);
    col+=silk*(near*.16+firm*.096*fade)+heart*core*7.9;
    float shaft=z.y-.002*sin(61.*back+.35*k);
    col+=heart*(.79+.56*grain)*dLobe(shaft*338.)*fade*dFall(.014,.184,back);
    float looseEnd=smoothstep(.003,.146,back);
    float scallop=looseEnd*(.007+.022*sin(37.*back+.7*t+k));
    float pressure=dLobe((z.y+scallop+.0021*(c.y-.5))*314.);
    col+=mix(iris,silk,grain)*pressure*fade*(.166+.712*a.z);
    col+=silk*glint(r,.0108)*4.96;
    col+=heart*dSpot(vec2(r.x*49.,r.y*509.))*.57;
    col+=heart*glint(r+vec2(.034,.002),.0042)*1.36;
    // Narrow filament at the leading edge and one darker trailing curl.
    float bow=r.x-.012+18.*r.y*r.y;
    float cap=dSpot(vec2(bow*414.,r.y*86.));
    col+=mix(orchid,heart,.72)*cap*.81;
    float plume=dLobe((h+.038*loose+.67*warp)*71.);
    col+=cobalt*plume*fade*full*(.08+.49*b.x);
    col+=silk*full*fade*dLobe(19.*z.y)*motes(z.yx*32.+k,2.4,.53,t);
    return col;
  }

  // Separate stellar material on either side of the fold. A star's
  // position depends on the bend of the sky, never on its brightness.
  vec3 depth(vec2 q,float t,float k,float full){
    vec2 gas=spin2(.61)*q*vec2(4.7,9.2);
    vec4 a=dTap(gas+k+.016*t);
    vec4 b=dTap(spin2(.52)*gas*3.42+1.15*a.zy+k);
    vec4 f=dTap(spin2(-.37)*gas*11.2+1.31*b.zw+k);
    float d=.52*a.x+.29*b.w+.19*f.z;
    float haze=smoothstep(.139,.93,d);
    float glow=.12+.88*haze*haze;
    vec3 col=midnight+mix(royal,wine,.73*a.y)*glow*.33;
    vec2 drift=spin2(-.17)*q+vec2(k-.0013*t,.0024*t);
    col+=silk*motes(drift*36.,1.24,.78,t*.57)*(.12+.48*full);
    col+=iris*dDust(q,77.,.43*t,.059)*(.17+.29*full);
    return col;
  }

  // Near bank of the fold. Moving strands cross it at grazing incidence.
  // Retain the dark lip: the stream needs a real occluder to go behind.
  vec3 glassBank(vec3 col,vec2 q,float edge,float open,
                 float flash,float echo,Cast c){
    float k=c.s;
    float t=c.t;
    float along=q.y;
    float len=abs(along);
    float w=.042+.034*c.full+.041*c.high;
    float window=dFall(.35*w,w*1.37,len);
    float rim=window*min(1.04,open)*(.74+.28*dLobe(14.*along));
    if(rim<.0005||abs(edge)>.16)return col;
    vec2 domain=vec2(along*17.+k+.027*t,edge*39.);
    vec4 a=dTap(domain);
    vec4 b=dTap(spin2(.48)*domain*3.7+a.yz);
    vec4 f=dTap(spin2(-.39)*domain*9.3+b.zy);
    float detail=.59*a.w+.29*b.y+.12*f.z;
    float ledge=.0048+.007*a.y+.006*c.high;
    float inner=dLobe((edge+.007)/ledge);
    float outer=dLobe((edge-.006)/(.022+.014*c.high));
    float shadow=dLobe((edge+.008)*85.);
    float hot=dLobe(16.*along)*flash;
    float face=smoothstep(.31,.76,detail+.12*cos(38.*along-.83*t+k));
    float fine=.0033*(f.x-.5)+.008*(b.z-.5);
    float cut=edgeLight(edge,.00105);
    float secondary=edgeLight(edge-.011*a.x+fine,.00084);
    float fringe=edgeLight(edge+.011+.009*b.w+.72*fine,.0015);
    // A glancing view through the compressed lip. Its width expands
    // as the wave passes. Far stars have a displaced, fainter image.
    float gape=.013+.011*flash+.007*sin(4.*q.y+.67*t+k);
    // Thickness follows the fold along its length. Its back face must
    // stay single-valued even when high frequency sparkles cross it.
    vec4 section=dTap(vec2(27.*along+k,.14*t));
    float thickness=.005+.005*c.full+c.high*gape*(.35+.75*section.y)*window;
    float chroma=smoothstep(-.144,.182,along);
    vec2 vein=vec2(19.*along,107.*edge)+vec2(-.78*t,k);
    vec4 stray=dTap(spin2(.58)*vein+a.zy);
    float frost=dLobe((edge-.033*stray.x+.009)*137.);
    float chrome=(.41*face+.36*stray.z)*frost;
    float insideEdge=edge+thickness;
    float aa=1.37*pixel;
    float hollow=dFall(-aa,aa,edge)*smoothstep(-aa,aa,insideEdge);
    float inset=dLobe(insideEdge*113.);
    vec2 other=vec2(along-.015-.1*edge,edge-.59*along);
    vec4 mist=dTap(spin2(.41)*other*21.+vec2(k,.14*t));
    float stars=motes(spin2(.63)*other*55.+k,1.25,.66,t);
    vec3 hidden=midnight+royal*.18*mist.x+silk*stars*.71;
    hidden+=mix(cobalt,orchid,.31+.23*mist.b)*inset*.32;
    hidden+=mix(orchid,cobalt,chroma)*(.06+.4*chrome+.18*b.y);
    col=mix(col,hidden,hollow*rim);
    col*=1.-.77*rim*shadow;
    vec3 iridescence=mix(orchid,cobalt,smoothstep(-.071,.042,along));
    vec3 tint=mix(iridescence,silk,.13+.71*face);
    col+=rim*(iridescence*(.08+.29*detail)*outer+royal*.19*inner);
    float accent=.42+1.11*face+.67*hot+.56*echo;
    col+=rim*accent*(tint*(cut*(.45+.91*f.g)+.39*secondary)+.36*iris*fringe);
    float rimSlip=edgeLight(insideEdge,.00138);
    vec3 insetTint=mix(cobalt,heart,.17+.53*mist.z*mist.z);
    col+=rim*c.high*(insetTint*(rimSlip*(.28+.79*f.r)+.13*inset)+
                     iris*.52*edgeLight(edge-.0031,.00157));
    col+=rim*iris*(.071+.29*hot)*edgeLight(edge,.0086);
    col+=rim*chrome*mix(iris,silk,detail)*.77;
    float etch=abs(along)-(.022+.095*flash);
    col+=rim*silk*edgeLight(insideEdge,.0022)*dLobe(112.*etch)*.96;
    col+=rim*(.93*hot+.36*echo)*silk*dSpot(vec2(31.*along,139.*edge));
    col+=rim*face*heart*glint(vec2(edge,along-.027),.0047);
    return col;
  }

  float corner(float z,float width){
    float r=z/max(.01,width);
    float p=r*r; p*=p;
    return z*inversesqrt(sqrt(sqrt(1.+p*p)));
  }

  vec3 renderScene(vec2 uv){
    Cast c=readCast();
    pixel=max(.0001,fwidth(uv.y));
    float t=c.t;
    float k=c.s;
    float mirror=mix(-1.,1.,step(.5,uSeed));
    float x=(uv.x-.5)*uAspect*mirror;
    float gate=uAspect*(-.029+.033*sin(k));
    float room=clamp(5.*(1.-uCard.w),.622,1.);
    float mark=1.-min(.105*room,.52*(1.-uCard.w));
    vec2 q=vec2(x-gate,(uv.y-mark)/mix(1.,room,smoothstep(.55,.847,uv.y)));
    float y=q.y;

    // One head only. At contact it stays pinned to the near wall. The
    // trailing material closes in and bows that wall before anything escapes.
    float hit=t-.744;
    float hold=.222+.049*c.full+.035*c.high;
    float release=hit-hold;
    float dent=envelope(release+.018,hold-.018,.316);
    float load=smoothstep(.0,.13,hit)*dFall(.0,.245,release);
    float shock=envelope(release,.081,.398);
    float echo=c.rest*envelope(c.cycle,.67,1.06);
    float full=.38+.32*c.full+.30*c.high;
    float offset=full*(.042*dent+.0045*echo);
    float wedge=smoothstep(-.01,.174,release);
    float seamDist=abs(y);
    float waveTime=release-1.69*seamDist;
    float tear=envelope(waveTime,.066,.284);
    float aperture=smoothstep(-.01,.139,waveTime)*(1.-.47*smoothstep(.13,.73,waveTime));
    float open=full*aperture*(.96+.19*echo);
    float reachAlong=(.046+.044*c.full+.025*c.high);
    float taper=dFall(.07,1.2,seamDist/reachAlong);
    vec4 seam=dTap(vec2(y*34.+k,.113*t));
    float rough=.016*(seam.x-.5)+.007*(dTap(vec2(y*95.+k,.091*t)).w-.5);
    float flex=offset*dLobe(19.*y);
    float throatX=.36*y+.011*sin(24.*y)+rough*smoothstep(.005,.073,seamDist);
    float edge=q.x-throatX-flex;
    float gape=open*taper*(.039+.018*seam.w+.016*c.high);
    float mouth=edge-.46*gape;
    float flareAlong=envelope(hit-1.94*seamDist,.046,.31);
    float strength=(.45+.21*c.full+.12*c.high)*smoothstep(.009,.443,t)+.39*load+.42*tear+.18*echo;
    float lens=dLobe(edge*13.)*dLobe(8.4*y)*(.041*strength+.042*load+.061*tear);
    vec2 sky=vec2(x,uv.y)+lens*vec2(-.61,smoothstep(-.018,.018,edge)-.5);
    // A pressure front, not another comet. It starts at the impact site,
    // spreads out in an asymmetric fan and bends into the exposed margin.
    float width=(.5-clamp(.46*uCard.x,.028,.071))*uAspect-gate;
    float tx=.042*full;
    float ex=q.x-tx;
    float ey=y;
    float span=width-tx;
    float heel=mark-ground()+.058;
    float side=smoothstep(.34,.57,uv.y);
    float path=mix(2.*span-ex,ex,side)-ey;
    float bottom=path-(span+heel);
    float rolled=.5*(bottom+sqrt(.012+bottom*bottom));
    float d=ex-mix(span-rolled,corner(.926*path,span),side);
    float after=max(.0,release);
    float pos=.477*after+.549*after*after/(1.+1.23*after);
    float dist=path-pos;
    float head=smoothstep(-.016,.092,release);
    float under=dFall(.07,.44,abs(uv.y-ground()));
    float range=mix(.139+.463*c.full,heel+.354+span*1.66,c.high);
    float track=dFall(.63*range,range,path)*smoothstep(-.069,.012,path);
    float arrivalPath=pos-path-.042*sin(26.*d-7.*path+k)*under;
    float pass=smoothstep(-.034-.125*under,.045+.086*under,arrivalPath);
    float front=pass*dFall(.016,.163+.142*under,arrivalPath);
    float pulse=(.11+.217*c.full+.19*c.high)*pass+(.48+.22*c.full+.35*c.high)*front;
    float echoTravel=c.rest*envelope(c.cycle-.57*clamp(path,-.66,1.61),.58,.91);
    float modulation=.72+.28*sin(1.64*t+k+path*1.38);
    float modulate=1.+.33*under-.11*(1.-under)*c.rest;
    float wake=(pulse+.265*echoTravel*modulation)*modulate*head*track;
    // At the lip the beam is narrow. The sides of the fan cannot appear
    // in front of the tip. Let it widen after clearing the fracture.
    float fanWidth=.007+.067*smoothstep(.0,.32,path);
    float cone=dLobe(d/fanWidth);
    wake*=mix(cone,.96,smoothstep(.021,.339,path));
    sky+=vec2(d*.23,-.012*front)*dLobe(13.*d)*pass*head*track;
    vec3 col=depth(sky,t,k,c.full);
    // The folded face catches the returning stellar current first on
    // its entry side. Its two halves slip under that impulse and reseat.
    if(uv.y<ground()+.087){
      float shift=(.008*front+.002*echoTravel)*track*c.high;
      vec2 mark=vec2(x,uv.y-ground()+shift*smoothstep(-.035,.035,x));
      float returnAge=pos-(2.*span+heel-ex);
      float passLow=envelope(returnAge,.10,.264)*c.high*head;
      float tension=envelope(release,.096,.265)*c.full;
      float answer=.68*passLow+.24*echoTravel*c.high+.31*tension;
      float facets=dTap(vec2(x*51.+k,mark.y*126.)).y;
      // The reflected facet breaks on the same side as the rebound.
      float chip=smoothstep(-.031,.14,x)*dent;
      mark.y+=.017*chip-.004*(facets-.5);
      float facetsLit=.59+.41*dLobe(27.*(abs(x)-.197*load));
      col=impression(col,mark,c,orchid,.24+.79*facets,answer,facetsLit*(1.-.74*front));
    }
    float lid=mix(1.,smoothstep(-.009,.004,mouth),dFall(.073,.185,seamDist));
    if(abs(d)<.176 && wake>.0001 && lid>.0001){
      float flow=path-.061*t;
      vec2 coords=vec2(flow*7.3,d*26.);
      vec4 swathe=billow(coords+k,.41*t);
      vec4 fine=dTap(spin2(.65)*coords*9.7+swathe.xw*1.3);
      float grain=.55*swathe.z+.28*swathe.g+.17*fine.r;
      float flare=.017*shock+.053*under;
      float rise=.013*sin(27.*flow+k);
      float flank=smoothstep(.055,.19,-ey)*smoothstep(.012,.145,uv.y-ground());
      float constrain=mix(1.,.33,flank);
      float sheet=d+constrain*(.092*(swathe.x-.5)+.016*(fine.y-.5)+rise);
      float lilt=.010*sin(19.*flow-5.*d+k);
      float pulseCore=sheet+.013*swathe.x-.007;
      float run=d+constrain*(.029+flare+.078*(swathe.y-.5)-rise);
      float ridge=dLobe(sheet*67.);
      float tide=dLobe(run*81.);
      float light=wake*(.27+.86*grain)*dFall(.114,.176,abs(d));
      light*=1.-.32*dLobe(28.*d)*dFall(.12,.21,abs(dist));
      float sheen=.17+.84*smoothstep(.31,.77,grain);
      float extra=dLobe((sheet-.009*(fine.g-.36))*241.);
      vec3 tint=mix(royal,orchid,swathe.w*.59);
      vec3 lift=tint*ridge*(.19+.43*sheen)+silk*.27*sheen*extra;
      lift+=cobalt*(.83*tide+.39*dLobe(run*31.))*c.high;
      lift+=mix(royal,wine,swathe.w)*dLobe(sheet*18.)*(.43+grain);
      lift+=iris*.21*dLobe(11.*d)*sheen;
      lift+=mix(orchid,cobalt,swathe.y)*c.high*front*dLobe((d+rise)*25.)*1.21;
      lift+=mix(silk,orchid,swathe.x)*(.26+.92*front)*dLobe(pulseCore*287.);
      lift+=c.high*silk*(.56+front+.56*echoTravel)*dLobe((d+lilt)*22.)
              *motes(vec2(flow*47.,(d+lilt)*85.)+k,1.37,.57,t);
      float runout=c.high*front*dLobe(9.*d);
      vec2 grainPath=vec2(71.*(path-.37*t),34.*d);
      lift+=silk*runout*.89*motes(grainPath,1.29,.41,t);
      float starlight=front*.68+.43*echoTravel;
      float needle=smoothstep(.49,.83,grain)*dLobe(118.*run);
      lift+=silk*needle*starlight*c.full;
      // A single focus carried by the bent sheet connects the two
      // visible corners. No detached satellite and no moving the print.
      float turn=smoothstep(.044,.146,-ey)*dFall(.01,.16,ground()-uv.y);
      float slipFront=dLobe((arrivalPath-.042)*17.);
      float crest=edgeLight(pulseCore,.0035)+.29*dLobe(49.*sheet);
      lift+=mix(cobalt,silk,.63)*crest*turn*(1.18*slipFront+.66*echoTravel)*c.full;
      col+=lift*light*lid;
    }
    // The seam compresses first. Its two banks then peel back from this
    // same point, exposing a moving, dark gap with lit edges.
    if(seamDist<.20 && abs(edge)<.21){
      float left=edge+.54*gape;
      float right=mouth;
      float rimScale=dFall(.081,.18,seamDist)*full;
      float across=smoothstep(-pixel,pixel,left)*dFall(-pixel,pixel,right);
      float depthMask=across*smoothstep(.0,.006,gape);
      vec2 wall=vec2(edge-.008*sin(63.*y+k),y);
      vec4 sw=dTap(spin2(-.37)*wall*vec2(51.,28.)+vec2(k,.17*t));
      float dust=motes(wall*69.+sw.xy*.53,1.31,.47,.82*t);
      float incandescence=full*(.29+.71*sw.w);
      float reflected=edgeLight(left+.004*sw.r,.0016);
      float reverse=edgeLight(right-.007*sw.x,.00086);
      vec3 shadow=midnight*.51+iris*.19*dLobe(87.*right)+silk*dust*.61;
      shadow+=cobalt*(.21+.53*tear)*dLobe(76.*(left-.01*sw.z));
      col=mix(col,shadow,depthMask);
      col=glassBank(col,q,left,strength,shock,echo,c);
      col+=open*taper*(orchid*(.62*reflected+.19*dLobe(63.*left))+
        (silk*reverse+cobalt*dLobe(87.*right))*(.53+.54*sw.z))*1.23;
      float deform=edgeLight(edge,.0027)+.28*dLobe(edge*52.);
      col+=rimScale*flareAlong*deform*(silk+.46*orchid)*1.47;
      col+=rimScale*tear*incandescence*(heart*edgeLight(right,.0036)+silk*reflected)*2.65;
      // A refracted shock rolls out from the tear into both clouds.
      float radius=length(vec2(edge*.84,y));
      float shockAge=release-radius*1.92;
      float jet=shockAge+.046*(sw.r-.5);
      float ribs=dLobe(jet*22.)+.37*dLobe((jet-.058)*37.);
      col+=mix(orchid,cobalt,sw.b)*ribs*full*dFall(.031,.18,radius)*(.12+.59*sw.a)*wedge;
    }

    // Incoming plume is shortened by compression. There is no source
    // switch, height jump or detached bright object beyond the impact.
    float travel=min(.0,hit)*(.529*uAspect)+offset;
    float slope=-.153+.071*sin(k);
    float trail=q.x-travel;
    float height=y-slope*min(q.x,.0);
    vec2 delta=vec2(trail,y-slope*min(.0,travel));
    float spark=smoothstep(.0,.195,t)*dFall(-.041,.087,release);
    if(spark>.0001&&abs(height)<.136&&trail>-.45&&trail<.09){
      float size=.55+.151*c.full+.128*c.high;
      float compressed=1.+.86*load;
      vec2 squeeze=vec2(1.+.31*load,1.-.24*load);
      vec3 bead=comet(vec2(trail*compressed,height*(1.23+.51*load)),delta*squeeze,t,k,size,c.full);
      float blocker=dFall(.002,.018,edge);
      col+=bead*spark*blocker*dFall(.029,.079,trail);
    }
    // Carry the hot core straight through the opening along the sheet's
    // centreline, stretching into a streak as the stream takes over.
    vec2 centre=vec2(q.x-offset,y);
    if(release>.0 && release<.581 && path>-.043 && path<.46 && abs(d)<.14){
      float tip=path-pos;
      float spread=smoothstep(.0,.27,pos);
      float stem=dFall(.026+.019*c.full,.129+.225*c.full,pos)*smoothstep(.0,.064,release);
      float tail=dFall(.013,.119,-tip)*smoothstep(-.022,.026,path);
      float core=dSpot(vec2(tip*mix(109.,46.,spread),d*mix(163.,84.,spread)));
      float trailHot=dLobe(d*mix(368.,122.,spread))*dFall(-.002,.006,tip)*tail;
      float halo=dSpot(vec2(tip*23.,d*mix(53.,26.,spread)));
      col+=stem*(heart*(core*(2.51+3.24*c.full)+trailHot*2.)+silk*halo*.72);
    }
    float bind=load*(.4+.6*dent);
    float burst=(.54+.46*full)*shock*dFall(.015,.213,release);
    col+=mix(orchid,heart,.63)*bind*dSpot(centre*vec2(74.,61.))*1.36;
    col+=iris*full*(.41*bind+.28*echo)*dSpot(centre*vec2(19.,15.));
    col+=heart*burst*(glint(centre,.011)*1.23+.92*dSpot(centre*vec2(29.,41.)));
    col+=orchid*(burst+.12*echo)*dSpot(centre*vec2(9.7,28.))*.33;
    float shear=dTap(vec2(x*41.+k,y*13.-x*26.)).x;
    float linked=.76*front+.43*echoTravel+.45*shock;
    return strike(col,vec2(x,uv.y),c,orchid,.263,shear,linked);
  }
`;export{v as chaos};
