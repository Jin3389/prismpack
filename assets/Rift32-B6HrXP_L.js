import{i as r}from"./CardMesh-CSKZXfEg.js";import"./index-BJeV-Blh.js";import"./BgmPlayer-B3KQUpjw.js";import"./three-CmCihHPk.js";const s=`
  float coating=uPress.x;
  bool legend=uPress.y==1.;
  bool rune=uPress.y==2.;
  bool field=uPress.y==3.;
  bool opened=uFrameKind==2.;
  bool signedPrint=coating==5.;
  vec2 p=vec2(artUv.x,1.-artUv.y);
  // A rotated field has a binding strip on each side of the scanned portrait.
  vec2 sheet=field?vec2(p.y,1.-p.x):p;
  vec2 q=(sheet-.5)*(field?vec2(invAspect,1.):vec2(1.,invAspect));
  // The image often runs under the name bar, through the rules and out to
  // the bottom corners. Keep a continuous coating in print coordinates.
  // Use a coarser mip of this same scan to identify fine contrasting ink.
  // This avoids a per-title crop or a second downloaded registration map.
  float margin=smoothstep(.009,.034,physEdge);
  float spread=field?abs(p.x-.54)*2.:p.y;
  float copyZone=smoothstep(legend?.52:.37,field?.80:.91,spread);
  float pigmentLevel=smoothstep(.03,.34,artSat);
  float lightPaper=smoothstep(.69,.945,artLuma)*(1.-pigmentLevel);
  float darkInk=1.-smoothstep(.036,.172,artLuma);
  float stroke=0.;
  if(coating>.5){
    vec3 neighbourhood=texture2D(uArtMap,artUv,2.0).rgb;
    float base=sqrt(max(0.,dot(neighbourhood,vec3(.299,.587,.114))));
    float detail=smoothstep(.048,.247,abs(artLuma-base));
    stroke=detail*(1.-.80*pigmentLevel);
  }
  // The material changes with the ink, not with an assumed rectangular
  // illustration window. A pale rules box stays quiet on the framed cards.
  float inkGuard=1.-stroke*mix(.32,.96,copyZone);
  float underprint=1.-copyZone*mix(.31,.145,float(opened||field||rune));
  float paperGuard=1.-lightPaper*mix(.16,.87,copyZone);
  float picture=margin*inkGuard*underprint*paperGuard*(1.-darkInk*(.43+.47*copyZone));
  float readable=smoothstep(.048,.26,artLuma)*(1.-smoothstep(.72,.98,artLuma)*.91);
  float tone=readable*(.29+.71*smoothstep(.03,.45,artSat));
  // Corner filigree follows the coloured metal already on the card.
  vec2 toCorner=vec2(min(p.x,1.-p.x),p.y*invAspect);
  float corners=(field||rune)?0.:1.-smoothstep(.102,.312,length(toCorner));
  float trim=max(1.-smoothstep(.043,.105,physEdge),corners)*margin;
  float gold=smoothstep(.04,.29,art.r-art.b)*smoothstep(.27,.73,art.g);
  float stockEdge=smoothstep(.18,.45,artLuma)*(1.-smoothstep(.76,.98,artLuma));
  float rbBevel=(gold*.91+stockEdge*.34)*trim*inkGuard;
  float rbMask=clamp(picture*readable+rbBevel*.62,0.,1.);
  float angle=clamp(length(liveTilt)*3.25,0.,1.);
  float split=smoothstep(.09,.91,p.x*.78+p.y*.22);
  vec3 pigment=mix(uFoilTint,uSecondaryTint,split*uPress.z);
  vec3 domainTint=mix(vec3(.90,.83,.72),sqrt(max(pigment,vec3(.0))),.72);
  float lean=liveTilt.x*1.68-liveTilt.y*.94;
  // The domain stripe catches light from a shifted rake on its second side.
  float arc=dot(q,vec2(.88,.43))+.048*q.y*q.y-lean+.106;
  arc+=uPress.z*(split-.5)*(.085+.45*liveTilt.y);
  float wide=1.-smoothstep(.04,.415,abs(arc));
  float gleam=1.-smoothstep(.006,.069,abs(arc-.025));
  float crossing=1.-smoothstep(.012,.29,abs(dot(q,vec2(-.52,.73))+lean*.79+.115));
  float rim=(.3+.7*angle)*(wide*.34+gleam*.96+crossing*.37);
  vec3 brass=mix(domainTint,vec3(1.,.822,.45),.61);
  color=art;
  if(oldPass==1||oldPass==8){
    // The colour ink follows the field, not the signature or lettering.
    vec3 satin=mix(domainTint,vec3(.93,.968,1.),coating==0.?.23:.54);
    float returnBand=wide*.14+gleam*.068+crossing*.085;
    color+=satin*picture*tone*(.2+.8*angle)*returnBand*(1.-.63*art);
    if(oldPass==8){
      float leanEdge=dot(vec2(dFdx(artLuma),dFdy(artLuma)),vec2(.54,-.9)+liveTilt*1.6);
      color+=brass*(rbBevel*rim*.39+clamp(leanEdge,-.16,.16)*crossing*.61*picture);
    }
  }else if(coating==0.){
    // Matte sheets retain a low sheen in saturated printing ink.
    color+=domainTint*picture*tone*(.013+.019*pigmentLevel)*wide*(.18+.82*angle);
    color+=brass*rbBevel*rim*.16;
  }else{
    float over=step(3.5,coating);
    float etched=coating==2.||coating==3.||coating==7.?1.:0.;
    float show=(.22+.78*angle);
    // Plate-specific direction of brushed metal and low-frequency relief.
    // Both domains keep continuous light across the title, without a bright seam.
    vec2 direction=vec2(.79,-.61);
    if(uCraftVariant==1.)direction=vec2(.28,.96);
    else if(uCraftVariant==2.)direction=vec2(.92,.39);
    else if(uCraftVariant==3.)direction=vec2(.10,-.99);
    else if(uCraftVariant==4.)direction=vec2(-.69,.72);
    else if(uCraftVariant==5.)direction=vec2(.93,-.36);
    else if(uCraftVariant>5.)direction=vec2(.61,.79);
    float axis=dot(q,direction);
    float bend=dot(q,vec2(-direction.y,direction.x));
    float fold=axis+.053*sin(7.3*bend+2.2*axis+uCardSeed*2.);
    if(coating==7.)fold=axis+.052*sin(bend*16.)+.051*sin(q.x*12.-q.y*5.);
    if(rune)fold=length(q+vec2(0.,.156))+.013*sin(14.*q.x);
    float groove=fold*83.;
    float line=.5+.5*cos(groove*6.283185)*(1.-smoothstep(.22,.61,fwidth(groove)));
    float relief=.55+.45*sin(fold*43.+.7*sin(31.*bend)+lean*5.);
    float comb=mix(1.,.63+.33*line+.32*relief,etched+.38*over*(1.-etched));
    float slope=arc+.03*(relief-.5);
    vec3 spectrum=diffractionSpectrum(.76+slope*1.35+.22*bend+.09*relief);
    vec3 pearl=mix(brass,vec3(.99,.965,1.),.64);
    vec3 film=mix(domainTint,pearl,.28+.22*over);
    float enamel=coating==6.?1.:0.;
    // Fine engraving recedes between the strokes of small print.
    float glaze=wide*(.153+.127*over)+gleam*(.078+.059*etched)+crossing*.071;
    float brightness=picture*show*mix(comb,1.,copyZone*.56)*(tone*.7+readable*.30);
    vec3 spectral=mix(film,spectrum,.35+.31*over+.10*enamel);
    color*=1.-picture*show*(.034+.028*over)*(1.-wide);
    color+=spectral*brightness*glaze*(1.-.54*art);
    color+=film*brightness*crossing*(.038+.047*enamel);
    // Directional foil catches dark ink in engraved areas, with no extra art map.
    float strata=smoothstep(.47,.96,relief)*(.41+.59*line)*(1.-.45*copyZone);
    float returnLight=glaze*(.33+.67*gleam)+crossing*.066;
    float printLight=picture*angle*(1.-smoothstep(.48,.78,artLuma));
    color+=mix(domainTint,spectrum,.58)*printLight*returnLight*
           (.32*over+strata*(.64*etched+.27*over));
    if(coating==3.){
      float warpLine=fold-.61*lean+.023;
      float satin=1.-smoothstep(.012,.17,abs(warpLine));
      color+=pearl*brightness*satin*(.073+.093*relief);
    }
    color+=brass*rim*rbBevel*(.29+.19*etched+.18*over);
    if(rune){
      float raised=(1.-smoothstep(.28,.36,length(q+vec2(0.,.12))))*smoothstep(.68,.96,artLuma);
      color=mix(color,art*mix(vec3(1.),mix(pearl,domainTint,.36),.47),raised*show*(1.-wide));
    }
    if(coating==6.||field){
      // Two faces of a clear lacquer catch different angles over the concert artwork.
      float cut=dot(q,vec2(.49,-.82))+lean*.91+.04;
      float edgeLight=1.-smoothstep(.009,.164,abs(cut));
      color+=mix(spectrum,vec3(.91,.97,1.),.5)*brightness*edgeLight*.17;
    }
    if(signedPrint&&uPaper.y>.5){
      float deposit=texture2D(uBookPlate,p).r;
      float glint=1.-smoothstep(.01,.149,abs(arc-.14));
      float secondary=1.-smoothstep(.012,.095,abs(bend-.13+liveTilt.y*1.57));
      float reflection=clamp(glint+.56*secondary,0.,1.);
      vec3 metal=uPress.w==2.?vec3(.76,.26,.629):uPress.w==1.?vec3(.665,.595,.799):vec3(.85,.681,.357);
      vec3 gleaming=mix(.28*art+.69*metal,vec3(1.,.985,.915),reflection*.98);
      color=mix(color,gleaming,deposit*(.62+.36*angle));
    }
  }
`;function f(e){const o="flashTint = domainTint;",t=e.fragmentShader.indexOf(r);if(t<0)return 5;const a=e.fragmentShader.indexOf(o,t)+o.length,i=e.fragmentShader.slice(t,a);return e.fragmentShader=e.fragmentShader.slice(0,t)+`
    if(uCompare==5){
      int oldPass = uPress.x==0. ? 8 : 4;
      ${s}
      flashFrame=rbBevel;flashMask=rbMask;flashTint=domainTint;
    }else{
      ${i}
    }
  `+e.fragmentShader.slice(a),5}export{f as compare32};
