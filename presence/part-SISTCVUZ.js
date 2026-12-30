import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var o=e+`
const vec3 coal=vec3(.009,.005,.023);
const vec3 ink=vec3(.056,.033,.112);
const vec3 dusk=vec3(.157,.131,.303);
const vec3 orchid=vec3(.382,.263,.766);
const vec3 opal=vec3(.846,.822,1.098);
const vec3 garnet=vec3(.866,.088,.184);
const vec3 pearl=vec3(1.133,.949,.995);

float quiet(float t){
  return .68*sin(.94*t+.32*sin(.56*t))+.32*sin(1.31*t-.2);
}

// The mass accelerates until the last part of the fall, then comes
// smoothly to rest. Do not replay the landing during the idle.
float descentAt(float t){
  float q=sat((t-.114)/.986);
  return q*q*q*(4.-3.*q);
}

vec3 renderScene(vec2 uv){
  float t=uReveal,top=uCard.w,base=uCard.y;
  float x=(uv.x-.5)*.5,y=uv.y;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float seed=uSeed*11.43;
  float breath=quiet(t);
  float arrival=descentAt(t);
  float load=stroke(t,.474,1.047,2.13);
  float impact=stroke(t,.923,1.159,1.843);
  float height=base-.043;
  float axis=(uSeed-.5)*.047;
  float side=x-axis;
  float z=y-height;
  float skyDepth=y-top;
  vec2 airSpace=vec2(7.2*x+seed,8.43*y+.039*t);
  vec4 air=turbulence(airSpace,.322*t);
  float scatter=sat(.48+.94*air.g+.65*air.b);
  float ahead=stroke(t,.021,.399,1.02);
  vec3 c=coal+ink*(.16+.47*scatter);
  float throat=bell((y-top+.087)*4.35);
  c+=dusk*throat*(.253+.32*scatter)*(.48+.73*ahead);

  // A distant vault, its light raking down obliquely. Off-axis on
  // purpose: the darkness crosses the light, rather than framing a hole.
  float h=skyDepth-.092;
  float b=side+.038+.147*h;
  float source=bell(7.*b)*bell(8.4*h);
  float lobe=bell(19.5*b)*bell(14.*h);
  float incidence=.64+.135*breath+.148*mid+.146*high+.32*ahead+.219*load;
  float radial=(side+.057-.183*h)/(1.17-y);
  vec4 beams=sampleField(vec2(radial*21.7+.129*breath+seed,2.3*y-.034*t));
  float ray=sat(.447+.62*beams.z+.287*beams.x+.512*air.a);
  float broad=bell(radial*1.48)*bell((h+.17)*2.91);
  float fixture=bell((side+.068)*14.)*bell((h-.038)*20.);
  c+=incidence*orchid*source*(.16+.273*scatter);
  c+=incidence*opal*(.174*lobe+fixture*(.31+.49*ray));
  c+=mix(dusk,opal,.42)*incidence*(.038+.38*ray)*broad;
  float beamX=(side-.057*air.r)/(1.125-.35*y);
  vec4 slit=sampleField(vec2(beamX*54.4+seed,1.6*y+.017*t));
  float beamsDim=sat(.44+.47*beams.b+.57*slit.g+.68*air.b);
  c+=mix(dusk,orchid,.31)*incidence*bell((h+.122)*3.04)*beamsDim*.43;
  float fall=smoothstep(.115,.989,t);
  float settle=stroke(t,.719,1.061,1.692);
  float crown=.136-.042*mid-.05*high-.014*settle-.004*breath;
  float arch=side+.025*(1.-fall);
  float rim=skyDepth-crown-(.193-.043*high)*(1.-fall)
            -arch*arch*(3.48-.79*fall-1.013*high)-.086*arch;

  // An eclipse too large to see in full. Its ragged lower edge sinks
  // with the shadow, gradually presenting more of the underside.
  if(skyDepth>-.32){
    vec2 strata=vec2(13.*arch+seed-.093*t,27.*rim);
    vec4 bank=turbulence(strata+.68*air.xz,.292*t);
    vec4 grain=sampleField(strata*vec2(5.87,3.3)+2.22*bank.bg+.623*air.ar);
    float seam=rim+.031*bank.b+.015*bank.g+.0046*grain.x+.009*air.g;
    vec4 corona=sampleField(vec2(186.*arch+.263*t+seed,79.*seam)+1.51*bank.rg);
    seam+=.0037*corona.a;
    float cut=smoothstep(-.0019,.0024,seam);
    float tip=falloff(seam,.00136);
    float veil=falloff(seam,.012);
    float spill=falloff(seam,.039);
    float stratum=sat(.407+1.54*bank.x+.44*grain.w+.49*bank.a+.27*corona.y);
    float blood=high*bell((arch-.101+.029*breath)*11.7);
    float flash=bell((arch+.14-.32*fall)*20.)*stroke(t,.29,.82,1.70);
    float embers=bell((arch+.094+.036*breath)*16.)*stratum;
    float glow=incidence*(.32+.39*stratum+.43*source+.227*impact+.34*flash);
    vec3 hue=mix(orchid,garnet,blood);
    vec3 crest=mix(opal,vec3(1.19,.477,.376),blood);
    vec3 body=coal+ink*(.057+.214*stratum);
    body+=hue*spill*(.054+.143*stratum)*(.47+.22*load);
    float shade=sat(.31+.63*bank.g+.69*bank.a+.23*grain.x);
    body+=hue*shade*falloff(seam-.022,.013)*(.056+.254*stratum);
    vec3 abyss=mix(c,body,cut);
    abyss+=glow*(crest*tip*(.63+.976*stratum)+hue*veil*(.164+.32*stratum));
    abyss+=mix(dusk,hue,.58)*spill*stratum*.47;
    // Light grazes the uneven underside. The recesses remain black.
    float haze=falloff(seam+.005,.016)*sat(.29+.95*grain.b+.61*bank.r+.47*corona.r);
    abyss+=mix(crest,pearl,.62)*haze*(.121+.424*embers+.19*flash);
    c=mix(c,abyss,smoothstep(-.29,-.153,skyDepth));
  }

  // The leading edge travels behind the actual print and is still
  // visible on the exposed sides and when the print is dragged away.
  float front=mix(1.13,height,arrival);
  float radius=.144+.093*arrival+.055*high;
  float dist=side/radius;
  float frontY=front+.083*dist*dist+.019*air.z;
  float lower=y-frontY;
  float pass=smoothstep(-.037,.041,lower);
  float shape=bell(dist*1.07);
  float depth=1.-smoothstep(-.08,.072,rim);
  float incidenceAtEdge=bell((lower+.023)*18.)*(.23+.58*shape);
  vec3 backLight=mix(dusk,opal,.37)*incidenceAtEdge*(.27+.66*scatter);
  // A broad shadow widens towards the ground. Light survives only
  // along the outer folds and where the remote source is still visible.
  float mask=sat(.92-.153*air.a-.14*slit.x);
  float penumbra=bell(beamX*(8.7-2.*high))*mask;
  float throwDist=1.-smoothstep(-.056,.007,rim);
  float sheet=pass*throwDist*(.73*shape+.41*penumbra)*(.67+.19*mid+.08*high);
  c=mix(c,coal+ink*(.086+.193*scatter),sat(sheet));
  c+=backLight*depth*(1.-smoothstep(.87,1.,arrival));
  float glint=sat((.13+.76*beamsDim)*smoothstep(-.039,.033,-rim))*bell((h+.182)*3.07);
  c+=mix(dusk,orchid,.43)*glint*(1.-.81*shape)*(.26+.45*load+.241*mid);

  // The penumbra reads down the two visible margins even when the
  // card is centred. The dark body and its cast share one leading edge.
  float surround=smoothstep(.044,.228,abs(side))*bell((y-.576)*2.37);
  if(surround>.0){
    vec4 smoke=turbulence(vec2(x*18.+seed,11.*y+.043*t+.66*arrival)+air.bg*1.03,.224*t);
    float curl=lower+.116*smoke.g+.034*smoke.b;
    float flank=bell((abs(side)-.214-.057*air.b)*17.4);
    float grain=sat(.412+.39*air.y+.83*smoke.r+.66*smoke.a);
    float sideLit=bell((curl+.061)*9.54)*(.117+.92*grain);
    float trail=falloff(curl,.019)*grain*load;
    float glow=sat(.4+.49*smoke.x+.57*slit.b);
    float narrow=(1.-smoothstep(.915,1.,arrival))*(.43+.384*mid);
    vec3 edge=orchid*sideLit+opal*trail*.67;
    float raycast=glow*(.18+.51*grain)*(.63+.34*mid+.12*breath);
    c+=surround*depth*(edge*narrow+dusk*flank*raycast);
    c*=1.-.453*sat(surround*pass*grain);
  }

  // Near surface. A dark contact patch advances onto it. On T4 the
  // pressure pulse rolls outwards, leaving two broken banks of glints.
  if(z<.202){
    float reach=t-1.057;
    float push=advance((reach+.027)/1.244);
    float impactAge=t-1.076;
    float near=z+.071+.061*side;
    float viewX=side+.027;
    float at=length(vec2(viewX,near*3.14));
    float contact=smoothstep(.954,1.,arrival);
    float pulse=high*stroke(reach,-.016,.226,1.276);
    float moving=at-.387*push;
    float swell=bell(moving*27.)*pulse;
    vec2 rock=vec2(15.7*x+seed,89.*near);
    vec4 grains=turbulence(rock+.69*air.zw,.144*t);
    vec4 fine=sampleField(rock*vec2(4.13,3.76)+1.73*grains.gb);
    vec4 fine2=sampleField(rock*vec2(10.21,6.7)+1.47*fine.bg);
    float diff=at+.082*grains.y+.026*fine.w+.013*fine2.x;
    float ridge=diff-.076-(.056+.042*mid)*contact-.052*high-.026*impact-.008*breath;
    float bed=bell((near+.006)*14.7);
    float lit=sat(.356+1.66*grains.r+.41*fine.y+.21*fine2.y);
    float line=bell(15.*(side+.054+.087*grains.g+.023*fine.x));
    float open=mix(1.,smoothstep(-.067,.014,ridge),contact*.95);
    float shock=stroke(impactAge-.483*at,-.117,.076,.726);
    float gleam=lit*lit*lit;
    vec3 low=dusk*bed*(.147+.298*lit)*(.73+.47*scatter);
    low+=mix(orchid,opal,.67)*line*bed*(.213+.94*gleam)*(.42+.21*ahead+.16*breath);
    low*=open;
    float arc=falloff(ridge,.038)*contact*bed*(.43+.51*mid);
    // Only the illuminated sectors lift. Avoid a complete ellipse.
    arc*=.43+.75*sat(.48+.86*air.g+.46*grains.b);
    float occ=bell((near-.019)*19.3);
    vec3 edge=mix(orchid,opal,.16+.46*gleam);
    low+=edge*arc*(.216+.863*gleam)*(.43+.49*mid+.82*shock);
    low+=mix(opal,pearl,.42)*falloff(diff-.387*push,.023)*pulse*(.073+gleam)*occ;
    low+=garnet*high*arc*bell((side-.13)*11.)*(.408+.304*breath+.58*shock)*(.31+.61*lit);
    low+=orchid*bed*swell*(.134+.22*lit);
    float footLight=stroke(t,.612,.986,1.34)*bell((near-.034)*23.8);
    low+=opal*footLight*line*open*(.094+.431*gleam);
    c+=low*(1.-smoothstep(.106,.197,z));
  }
  return c*smoothstep(.003,.124,y)*(1.-.45*smoothstep(.953,1.,y));
}
`;export{o as descent};
