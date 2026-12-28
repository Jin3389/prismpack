import{M as l}from"./CardMesh-BtRlmjLy.js";import"./index-57jEkPNf.js";import"./BgmPlayer-B3KQUpjw.js";import"./three-CmCihHPk.js";const i=`
  float process=uPress.x;
  float layoutId=uPress.y;
  vec2 p=vec2(artUv.x,1.-artUv.y);
  vec2 q=p*vec2(1.,invAspect);
  float aa=clamp(fwidth(p.x)*.76,.0008,.009);
  vec2 inset=min(p-uWindow.xy,uWindow.zw-p)*vec2(1.,invAspect);
  float aperture=min(inset.x,inset.y);
  float windowInk=smoothstep(.0,.013+aa,aperture);
  float outer=smoothstep(.012,.038,physEdge)*(1.-smoothstep(.048,.079,physEdge));
  float lip=1.-smoothstep(.003,.013+aa,abs(aperture+.006));
  float frameTop=smoothstep(.031,.046,p.y)*(1.-smoothstep(.09,.123,p.y));
  float middle=1.-smoothstep(.017,.041,abs(p.y-uWindow.w-.031));
  if(layoutId==3.)middle=1.-smoothstep(.013,.035,abs(p.y-.875));
  if(layoutId==8.){
    // Vertical title strip on the Japanese archive plates.
    windowInk*=smoothstep(.105,.22,p.x)+.05;
    frameTop=1.-smoothstep(.06,.096,abs(p.x-.157));
    frameTop*=1.-smoothstep(.274,.335,p.y);
  }
  if(layoutId==10.){
    // Full-art lands. The name plate and type line sit on top of the
    // landscape. Reserve the left mana seal where it protrudes into the art.
    float medallion=length((p-vec2(.098,.872))*vec2(1.,invAspect));
    windowInk*=smoothstep(.054,.069+aa,medallion);
  }else if(layoutId==11.||layoutId==12.){
    // NEO's name is set vertically. No horizontal frame or foil seam.
    float endY=layoutId==12.?.558:.416;
    float x=(p.x-.205)/.13;
    float stamp=(1.-smoothstep(.90,1.08,abs(x)))
      *smoothstep(.052,.078,p.y)*(1.-smoothstep(endY-.022,endY+.008,p.y+.019*x*x));
    windowInk*=1.-.86*stamp;
    frameTop=0.;middle=0.;
  }
  float ink=smoothstep(.042,.215,artLuma)*(1.-smoothstep(.727,.99,artLuma)*.79);
  float goldInk=smoothstep(.015,.193,art.r-art.b)*smoothstep(.24,.58,art.g);
  // Floating type over continuous ink. Only the fine print itself should
  // go quiet, never a rectangular half of the scene.
  float letter=0.;
  if(layoutId==9.||layoutId>=13.){
    letter=smoothstep(.065,.37,fwidth(artLuma));
    float low=smoothstep(.505,.735,p.y);
    if(layoutId==9.){
      // LTR posters interweave lettering and imagery, including the title.
      windowInk*=.97-(.22+.23*low)*letter;
      frameTop=0.;middle=0.;
    }else if(layoutId==13.){
      // MH3 borderless prints have translucent rule boxes. Diffuse the
      // sheen behind text, keeping art through the sides and lower corners.
      float panel=low*smoothstep(.033,.161,min(p.x,1.-p.x));
      windowInk*=1.-panel*(.41+.39*letter);
      middle=1.-smoothstep(.011,.04,abs(p.y-.578));
    }else if(layoutId==14.){
      // Eldrazi concepts use a solid panel and unprinted stock above it.
      windowInk*=smoothstep(.037,.19,artSat)+.10*(1.-smoothstep(.3,.77,artLuma));
    }else{
      // The one gold chocobo is printed over its entire sheet.
      windowInk*=1.-.38*letter;
      frameTop=0.;middle=0.;
    }
  }
  float rail=max(middle,frameTop);
  float mtgBevel=max(outer*(1.-uPress.z),lip*(1.-uPress.z*.88));
  float frame=max(mtgBevel,rail*(1.-windowInk)*.67)*smoothstep(.013,.042,physEdge);
  if(layoutId==9.)frame=goldInk*.34*(1.-.56*letter);
  if(layoutId==15.)frame=goldInk*.5*windowInk;
  float mtgMask=clamp(max(windowInk,frame)*ink+.046,0.,1.);
  vec3 antiqueGold=vec3(1.,.816,.48);
  vec3 pewter=vec3(.834,.918,1.);
  float skew=liveTilt.x*2.9-liveTilt.y*1.71;
  float ray=dot(q,vec2(.831,.55))-.702-skew*.66;
  float bloom=exp(-foilSq(ray*4.08));
  float core=exp(-foilSq((ray-.094)*15.));
  float grain=flakeHash22(floor(q*492.)).x-.5;
  // The original paper has a soft varnish only, including the Power Nine.
  color=art*(.998+.012*grain)+ink*(.014*bloom+.011*coatGlint+.018*rimGlint);
  if(process>.5){
    float thread=artLuma*.16+art.g*.09-.13;
    float beam=ray+thread*.53;
    float area=smoothstep(.01,.045,physEdge)*(1.-smoothstep(.90,.947,p.y));
    float film=ink*area*max(.018,max(windowInk*.92,frame*.56));
    // Preserve porcelain, faces and highlights during the middle of a pass.
    float midtones=1.-.56*smoothstep(.45,.89,artLuma);
    film*=midtones;
    float focus=exp(-foilSq(beam*5.));
    float pin=exp(-foilSq((beam-.119)*18.));
    float phase=beam*1.52+.56*liveTilt.y+.19*p.y;
    vec3 hue=diffractionSpectrum(phase);
    vec3 reflected=mix(hue,pewter,.43);
    if(process==2.||process==6.||process==8.){
      // Etched metal, raised ink and textured stock. Derive the bevel from
      // opposite samples of the same mip, with a bounded on-screen footprint.
      vec2 offset=vec2(max(.0026,aa),max(.0018,aa/invAspect));
      vec3 d=texture2D(uArtMap,artUv+offset).rgb-texture2D(uArtMap,artUv-offset).rgb;
      float slope=dot(d,vec3(.23,.59,.18));
      float relief=beam+clamp(slope,-.31,.31)*.69;
      float light=exp(-foilSq(relief*9.2));
      float shade=exp(-foilSq((relief-.114)*10.));
      bool outline=layoutId==5.||layoutId==8.;
      bool raised=process==6.;
      bool textureStock=process==8.;
      float accent=raised?max(goldInk*.89,artSat*.20):.0;
      float inkEdge=clamp(abs(slope)*1.78,0.,1.);
      float coat=max(frame*.76,windowInk*(textureStock?.87:raised?.26:.34));
      if(outline){
        // Mystical Archive etching is primarily on the frame ornaments.
        float trim=1.-smoothstep(.005,.014+aa,abs(p.y-.619));
        float side=1.-smoothstep(.004,.015+aa,abs(abs(p.x-.5)-.433));
        float rules=smoothstep(.617,.64,p.y)*(1.-smoothstep(.861,.912,p.y));
        float typeSafe=1.-rules*smoothstep(.066,.109,p.x)*(1.-smoothstep(.892,.934,p.x));
        float accentInk=layoutId==8.?max(trim,side*smoothstep(.59,.622,p.y)):goldInk*typeSafe;
        coat=max(accentInk*(1.-windowInk*.98),.56*lip*(1.-uPress.z));
      }
      coat=max(coat,accent)*ink*area*(outline?1.:midtones);
      vec3 metal=mix(pewter,antiqueGold,raised?.94:outline?.8:.29+.54*goldInk);
      if(textureStock)metal=mix(reflected,pewter,.32);
      float polish=light*(.26+.28*inkEdge)+.074*bloom+.085;
      float rough=(grain*.122)*(1.-smoothstep(.002,.004,aa));
      color*=1.-coat*(.115+.20*shade+.071*inkEdge);
      color+=coat*(metal*(polish+rough)+pewter*pin*.122);
    }else if(process==9.){
      // Saturated existing fluorescent inks pick up a narrow grazing light.
      float pigment=smoothstep(.18,.54,artSat)*ink*area*max(windowInk,.33*frame);
      color+=pigment*(art*(.136+.38*focus)+vec3(.119*pin));
      color+=frame*ink*pewter*.083*bloom;
    }else if(process==7.){
      // Specular flakes are anchored in the pigment. Their projected width
      // fades before it can alias on the small prints in a binder.
      vec2 tile=mat2(.8,.6,-.6,.8)*q*31.;
      vec2 seed=flakeHash22(floor(tile));
      vec2 st=fract(tile)-.5+(seed-.5)*.40;
      float angle=seed.x*6.28318;
      vec2 axis=vec2(cos(angle),sin(angle));
      vec2 dist=abs(vec2(dot(st,axis),dot(st,vec2(-axis.y,axis.x))));
      float cut=max(dist.x-.175,dist.y-.098);
      float flake=(1.-smoothstep(-.03,.056+aa*17.,cut))*(1.-smoothstep(.003,.008,aa));
      float moment=exp(-foilSq((beam+(seed.y-.5)*.8)*8.6));
      vec3 facet=mix(prismSpectrum(seed.x+skew*.57),pewter,.31);
      color+=film*(reflected*(.047+.196*focus)+facet*flake*(.13+.62*moment));
    }else{
      float strength=.94;
      float glint=0.;
      if(layoutId==15.){
        reflected=mix(vec3(1.,.64,.22),vec3(1.,.96,.73),focus);
        glint=.18*exp(-foilSq((beam+.236+goldInk*.04)*10.))*goldInk;
      }else if(layoutId==9.){
        // Printing ink comes forward on the turn opposite to the paper.
        float counter=exp(-foilSq((q.y*.74-q.x*.38+liveTilt.y*2.1+liveTilt.x*1.44-.35)*6.1));
        strength=.86;
        reflected=mix(pewter,prismSpectrum(phase*(process==10.?2.13:1.)),process==10.?.84:.51);
        glint=(process==10.?.235:.142)*counter*(1.-letter*.55);
      }else if(process==3.){
        // Silver scrolls reflect without a prismatic cast.
        reflected=mix(pewter,vec3(1.,.92,.79),.42+.27*sin(phase*6.));
        strength=.76;
        film=max(film,.75*frame*ink);
      }else if(process==4.||process==5.){
        float wave=process==4.?q.x*.66+q.y+.118*sin(q.x*6.78+q.y*1.54):
          length((q-vec2(.44,.469))*vec2(.88,1.24))+.015*sin(q.x*16.-q.y*10.);
        float phaseB=wave*(process==4.?38.:65.)-skew*3.6;
        float ridge=sin(phaseB+.52*sin(phaseB*.42));
        float filterGain=1.-smoothstep(.48,1.73,fwidth(phaseB));
        glint=(.18+.82*focus)*pow(.5+.5*ridge,4.)*filterGain*.25;
        reflected=mix(pewter,prismSpectrum(phase+.079*ridge),.54);
      }else if(process==10.){
        glint=.22*exp(-foilSq((beam+.254)*10.));
        reflected=mix(pewter,prismSpectrum(phase*2.13),.84);
      }else if(process==11.){
        // Staggered steps, only in the glancing sheen.
        vec2 track=mat2(.80,.60,-.60,.80)*q*5.9;
        float odd=mod(floor(track.y),2.);
        vec2 a=fract(track)-vec2(.38+.24*odd,.52);
        a.y+=.075;
        vec2 b=vec2(abs(a.x),a.y);
        float mark=min(length(a*vec2(1.38,.62))-.092,length(vec2(b.x*.79+b.y*.61-.052,b.y*.79-b.x*.61)*vec2(1.28,.62))-.079);
        glint=(1.-smoothstep(-.008,.017+aa*5.,mark))*focus*.39;
        reflected=mix(reflected,antiqueGold,.43);
      }
      color*=1.-film*(.103+.071*exp(-foilSq((beam+.156)*11.)));
      color+=film*strength*(reflected*(.064+.268*focus+glint)+pewter*(.099*pin+.32*glint));
      color+=frame*ink*midtones*(.037+.093*core)*pewter;
    }
  }
`;function m(e){const o="flashTint = antiqueGold;",t=e.fragmentShader.indexOf(l),a=e.fragmentShader.indexOf(o,t);if(t<0||a<0)throw new Error("Missing MTG proof");const s=e.fragmentShader.slice(t,a+o.length);e.fragmentShader=e.fragmentShader.slice(0,t)+`
    if(uCompare==5){
      ${i}
      flashFrame=mtgBevel;flashMask=mtgMask;flashTint=antiqueGold;
    }else{
      ${s}
    }
  `+e.fragmentShader.slice(a+o.length)}export{m as compare34};
