import{Y as o}from"./CardMesh-D6Rap6bt.js";import"./index-hdOX_iJS.js";import"./BgmPlayer-B3KQUpjw.js";import"./three-BGhJ2h_g.js";const t=`
  float process=uPress.x;
  float isPendulum=uPress.z;
  vec2 page=vec2(artUv.x,1.-artUv.y);
  vec2 q=page*vec2(1.,invAspect);
  vec2 turn=clamp(liveTilt*vec2(2.8,2.4),-1.25,1.25);
  float angle=turn.x-.38*turn.y;
  float aa=clamp(.65*max(fwidth(page.x),fwidth(page.y)),.001,.009);
  vec2 gap=min(page-oldWindow.xy,oldWindow.zw-page);
  float inset=min(gap.x,gap.y*invAspect);
  float ygoArtBox=smoothstep(0.,aa*1.8,inset);
  float ygoTextBox=smoothstep(mix(.730,.621,isPendulum),mix(.744,.63,isPendulum),page.y);
  float ygoTitleStrip=smoothstep(.051,.058,page.y)*(1.-smoothstep(.104,.111,page.y))
    *smoothstep(.063,.073,page.x)*(1.-smoothstep(.818,.829,page.x));
  // The title foil stays on the glyphs, even when a name fills only half a bar.
  float letter=mix(1.-smoothstep(.142,.377,artLuma),smoothstep(.743,.945,artLuma),uPress.y);
  float typeInk=letter*ygoTitleStrip;
  vec3 silver=vec3(.89,.943,1.);
  vec3 ocgGold=vec3(1.,.765,.303);
  float diagonal=page.x*.76+page.y*.64-.658;
  float sweep=diagonal-.56*angle;
  float band=exp(-foilSq(sweep*4.7));
  float crown=exp(-foilSq((sweep-.104)*13.));
  float grain=flakeHash22(floor(q*450.)).x-.5;
  color=art*(.994+.013*grain)+(.017*band+.016*coatGlint)*inkProtect;
  if(process>0.&&process!=2.){
    float line=page.x-.419-.57*angle+2.25*(page.y-.081);
    float highlight=exp(-foilSq(line*7.8));
    float shoulder=exp(-foilSq((line-.12)*3.2));
    float depth=.39+.32*shoulder+.58*highlight;
    float gold=float(process==3.||process==5.||process==9.);
    vec3 alloy=mix(silver,ocgGold,gold);
    if(process==4.||process>=6.)alloy=mix(alloy,pastelPrismSpectrum(line*1.6+turn.y*.56),.43-.27*gold);
    vec3 metallic=alloy*depth+vec3(.13*highlight);
    // Pale borders need a dark body beneath the glint for legibility.
    color=mix(color,metallic*(.86+.14*uPress.y),typeInk*.94);
  }
  if(process>=2.){
    vec2 die=vec2(.5,.73);
    if(uPaper.y>.5)die=texture2D(uBookPlate,page).rg;
    float depth=die.x-.5;
    float ink=inkProtect*(1.-smoothstep(.80,.997,artLuma)*.75);
    float stroke=.71+.29*smoothstep(.10,.42,artLuma);
    float saturationGuard=1.-.69*smoothstep(.55,.97,artLuma);
    float artCoat=die.y*ink*stroke*saturationGuard*ygoArtBox;
    float incidence=sweep+.39*depth;
    float tight=exp(-foilSq((incidence-.066)*16.));
    float broad=exp(-foilSq(incidence*4.7));
    float rimLight=exp(-foilSq((incidence+.158)*12.));
    float lip=(1.-smoothstep(.008,.015+aa,abs(inset+.008)))*(1.-ygoArtBox);
    float body=smoothstep(.029,.038,physEdge)*(1.-ygoArtBox)*(1.-ygoTitleStrip)*(1.-ygoTextBox);
    float rail=smoothstep(.018,.027,physEdge)*(1.-smoothstep(.036,.051,physEdge));
    float frame=max(rail,max(lip,body*.39));
    // Reflect link arrows only where the original scarlet pigment is present.
    float link=uPress.w*smoothstep(.17,.47,art.r-art.g)*(1.-smoothstep(.023,.051,abs(inset)));
    vec3 spectral=diffractionSpectrum(incidence*1.45+.35*turn.y+.16*depth);
    vec3 pearl=mix(spectral,silver,.41);
    if(process==2.||process==3.){
      // Clean mirror over the printed picture. Older foils leave the paper dry.
      color*=1.-artCoat*(.094+.068*rimLight);
      color+=artCoat*(pearl*(.095+.39*broad)+silver*.26*tight);
    }else if(process==6.){
      // Ghost: a moving silver negative. Keep the plate fixed, allowing
      // pigment to reappear within the relief as the card is rocked back.
      float phase=.69*turn.x+.37*turn.y+depth*.68+(page.x-.47)*.67;
      float reveal=exp(-foilSq(phase*3.65));
      float edge=exp(-foilSq((phase+.128)*15.6));
      float reverse=smoothstep(-.36,.27,phase);
      float value=mix(.19+.72*artLuma,.95-.71*artLuma,reverse);
      vec3 cold=mix(vec3(.74,.87,1.),vec3(1.,.935,.815),reverse);
      vec3 plate=value*cold+.11*depth+.115*edge;
      vec3 restored=mix(vec3(artLuma)*silver,art,.77);
      color=mix(color,mix(plate,restored,.10+.74*reveal),ygoArtBox*.95);
      color+=ygoArtBox*die.y*(.089*broad+.12*edge)*pearl;
    }else if(process==5.||process==7.){
      // Brushed relief follows local gradients, never a uniform noise layer.
      // Finite differences across the plate avoid exposing texel boundaries
      // or the 2x2 pixel quads used by hardware screen derivatives.
      vec2 stepUv=vec2(.020,.014);
      float slope=uPaper.y>.5?(texture2D(uBookPlate,page+stepUv).r
                            - texture2D(uBookPlate,page-stepUv).r)*.62:0.;
      float cut=incidence+slope+.19*(artLuma-.48);
      float metal=exp(-foilSq(7.4*cut));
      float edge=exp(-foilSq(16.*(cut-.089)));
      float shade=exp(-foilSq(12.*(cut+.073)));
      bool collector=process==7.;
      vec3 inked=collector?mix(pearl,silver,.52):mix(ocgGold,silver,.64);
      float scratch=q.y*94.+q.x*31.+die.x*6.;
      float fine=sin(6.28318*scratch)*(1.-smoothstep(.20,.46,fwidth(scratch)));
      float border=collector?frame:lip*.64;
      float coat=max(artCoat,border*stroke*.8);
      color*=1.-coat*(.109+.19*shade-.031*fine);
      color+=coat*(inked*(.096+.38*metal+.12*edge)+silver*(.31*edge+.08*metal*fine));
      if(collector){
        float ridge=sin(6.28318*(7.*q.x+8.*q.y+1.3*sin(18.*q.y-7.*q.x)));
        color+=frame*pearl*(.044+.105*band)*ridge;
      }
    }else{
      // Secret, Platinum, Quarter Century, Starlight and Prismatic use
      // different ruled sheets. Roll off both directions below pixel pitch.
      bool quarter=process==9.;
      bool star=process==10.;
      bool platinum=process==8.;
      bool crossSheet=quarter||star||process==11.;
      vec2 axis=vec2(q.x+q.y,q.x-q.y)*.707107;
      if(process==11.||star)axis=q;
      float pitch=quarter?36.:star?39.:platinum?48.:42.;
      vec2 cell=axis*pitch;
      vec2 footprint=fwidth(cell);
      vec2 keep=1.-smoothstep(vec2(.19),vec2(.47),footprint);
      vec2 thread=abs(fract(cell)-.5);
      vec2 cuts=(1.-smoothstep(vec2(.032),vec2(.106)+.6*footprint,thread))*keep;
      float inc=incidence+.065*sin(6.28318*axis.y*5.);
      float fire=exp(-foilSq(inc*6.4));
      float second=exp(-foilSq((axis.y+.26+.5*turn.y+.35*turn.x)*5.3));
      float groove=cuts.x*(.11+.54*fire);
      if(crossSheet)groove+=cuts.y*(.04+.30*second)+cuts.x*cuts.y*.46*band;
      vec3 hue=mix(prismSpectrum(axis.x*1.44+turn.x*.7+depth*.18),silver,.23);
      vec3 glint=quarter?mix(hue,ocgGold,.47):platinum?mix(hue,silver,.68):hue;
      float plating=(quarter||star)?frame:platinum?lip*.94:0.;
      float coat=max(artCoat,plating*stroke*(.59+.41*band));
      color*=1.-coat*(.091+.13*rimLight);
      color+=coat*(glint*(.065+.23*broad+groove)+silver*(.16*tight+.25*groove*fire));
      color+=plating*mix(silver,ocgGold,quarter?.8:0.)*(.063+.175*band+.11*crown);
    }
    color+=link*vec3(1.,.42,.13)*(.045+.21*tight);
  }
`;function s(e){e.fragmentShader=e.fragmentShader.replace(o,`
    if(uCompare==5){
      vec4 oldWindow=uPress.z>.5?vec4(.066,.18,.934,.62):vec4(.119,.182,.881,.705);
      ${t}
    }else{
      ${o}
    }
    // The proof room never plays a reveal burst.
    float ygoTitleStrip=0.,ygoTextBox=0.;
    vec3 ocgGold=vec3(1.);
  `)}export{s as compare21};
