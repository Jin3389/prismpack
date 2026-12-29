import{R as o}from"./CardMesh-BkIzX9zS.js";import"./index-i5gpKgSJ.js";import"./BgmPlayer-B3KQUpjw.js";import"./three-CmCihHPk.js";const r=`
  if(coating==5.&&(uCompare==9)){
    // Gold, pale platinum or violet foil. The nib lights from the long
    // side of the stroke and clears before the illustration's bevel.
    float pen=q.x*.57-q.y*.48+.59*hand.x-.81*hand.y-.044;
    float glint=1.-smoothstep(.003,.148,abs(pen));
    float edge=1.-smoothstep(.006,.068,abs(q.y+.12+.32*hand.x+.52*hand.y));
    vec3 leaf=uPress.w==2.?vec3(.79,.36,.715):uPress.w==1.?vec3(.745,.714,.894):vec3(.945,.713,.31);
    vec3 ink=mix(art*.32+leaf*.62,vec3(1.,.991,.932),min(1.,glint+.51*edge));
    color=mix(color,ink,die.r*(.67+.32*angle));
  }
`;function n(e){return e.fragmentShader=e.fragmentShader.replace("bool duplex=uCompare==8","bool duplex=uCompare==9||uCompare==8").replace(o,"if(uCompare!=9){"+o+"}"+r),9}export{n as compare33};
