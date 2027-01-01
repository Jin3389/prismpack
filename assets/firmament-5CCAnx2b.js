import{d as e}from"./response-CJBImqjX.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const r=e+`
  const vec3 brass=vec3(1.15,.55,.166);
  const vec3 amberLight=vec3(1.18,.80,.419);
  const vec3 innerLight=vec3(1.18,1.022,.832);

  // A single rising pressure front. The lip yields first and the bulk
  // lags behind it. Accumulated shear never reverses when the pressure falls.
  // x: retained opening, y: integrated roll, z: local compression
  vec3 shoulder(Cast c,float arrival,float span){
    float age=c.t*(1.52-.52*c.full)-arrival;
    float rank=.62+.16*c.full+.22*c.high;
    float crest=envelope(age-.31*span,.49*span,.73*span);
    float travel=smoothstep(.0,span,age);
    float turn=smoothstep(-.12*span,1.43*span,age);
    float hold=envelope(age-.86*span,.52*span,1.05*span);
    return rank*vec3(travel+.043*hold,turn,crest);
  }

  // Broad coherent lobes and two scales of condensation on the surface.
  // Flow displaces a whole air mass. Fine detail uses this same coordinate.
  vec4 mass(vec2 p,float age){
    vec4 a=dTap(spin2(.34)*p+vec2(.039,.019)*age);
    vec2 q=p+.31*(a.zw-.5);
    vec4 b=dTap(spin2(-.69)*q*2.16-vec2(.057,.028)*age);
    q+=.094*(b.yw-.5);
    vec4 m=dTap(spin2(.72)*q*4.71+.109*age);
    vec4 n=dTap(spin2(-.45)*q*10.47+.29*m.xw);
    vec4 e=dTap(spin2(1.21)*q*22.51+.33*n.zy);
    return .422*a+.283*b+.164*m+.088*n+.043*e;
  }
  float vapour(vec4 d){
    return d.r*.68+d.g*.22+d.b*.10-.5;
  }

  // Local frame follows the wind. h increases into this bank. Lighting
  // traces a short step toward the opening then a longer one to test
  // occlusion by the neighbouring lobe. No white stroke on the silhouette.
  vec3 bank(vec3 back,vec2 uv,float h,vec2 toSky,float proximity,
            vec3 impulse,Cast c,float seed,float exposure){
    if(h<-.202)return back;
    vec2 dim=mix(vec2(14.,20.),vec2(5.98,7.02),proximity);
    // The texture and the edge share a material frame. Counter-rotating
    // eddies peel vapour off the lip. They fade out inside the dense bank.
    float curl=dLobe(10.5*(h+.006));
    float age=c.t*(.164+.144*proximity);
    vec2 loc=uv*dim+seed;
    vec2 axial=vec2(-toSky.y,toSky.x);
    float u=dot(uv,axial);
    float eddy=20.5*u+seed-.39*c.t-1.08*impulse.y;
    float w=sin(eddy)+.39*sin(1.65*eddy+.51*c.t);
    float slope=cos(eddy)+.64*cos(1.65*eddy+.51*c.t);
    vec4 whorl=dTap(loc*.83+axial*(.31*impulse.y+.133*age));
    float twist=(.046+.033*impulse.y+.039*impulse.z)*proximity;
    vec2 roll=toSky*(slope*.65)+axial*(w*clamp(8.25*h,-1.,1.));
    loc+=curl*(twist*roll+.26*(whorl.xy-.5)+axial*.071*impulse.y);
    vec4 air=mass(loc,age);
    vec4 dew=dTap(spin2(.52)*loc*37.+air.zw*1.08);
    float v=vapour(air);
    float scale=.18+.134*proximity;
    float d=h+scale*v+.007*(dew.g-.5);
    // Thin vapour disperses more readily than an opaque column. A
    // compressed roll remains just inside the moving boundary.
    d+=curl*proximity*(.007*slope*(.35+.65*impulse.y)
       +impulse.z*(.047*(whorl.b-.5)+.014-.033*dFall(-.1,.05,v)));

    float mist=.011+.016*(1.-proximity);
    float fill=smoothstep(-mist*1.82,mist*.83,d);
    if(fill<.0003)return back;
    vec2 beam=toSky*vec2(.915,1.09);
    float mid=vapour(mass(loc+.112*beam,age));
    vec4 shade=dTap(spin2(.34)*(loc+.405*beam)+vec2(.039,.019)*age);
    float shield=smoothstep(-.082,.072,d+.146*(shade.r-.5));
    float shaping=smoothstep(-.091,.128,v-mid+.017*(dew.x-.5));
    float soft=exp2(-max(.0,d)*18.);
    float scatter=exp2(-max(.0,d+.015)*(36.+16.*shield));
    float sun=exposure*(.88+.31*whorl.y)*(.52+.17*c.full+.18*c.high+.37*impulse.z);
    float sideLight=smoothstep(.29,.71,whorl.a+.51*(air.b-.5));
    float sheen=shaping*(.37+.63*shaping);
    float volume=(.3+.70*shaping)*(.25+.44*air.g+.67*sideLight);
    vec3 floorColour=mix(vec3(.164,.21,.306),vec3(.029,.034,.069),proximity);
    vec3 haze=mix(vec3(.219,.239,.299),vec3(.34,.225,.22),soft);
    vec3 col=floorColour+haze*volume*(.54+.74*soft);
    col+=vec3(.484,.191,.088)*(.13+.56*soft)*volume*sun;
    col+=brass*sun*(.32+.66*sheen)*soft*(1.-.53*shield);
    col+=amberLight*sun*scatter*(.37+.94*sheen+.49*impulse.z);
    col+=innerLight*scatter*sheen*sun*.48;
    return mix(back,col,fill);
  }
  vec3 renderScene(vec2 uv){
    pixel=fwidth(uv.y);
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 q=p-vec2(.0,.54);
    q.y-=.068*step(.56,uAspect)*smoothstep(.0,.358,q.y);
    float k=c.s;
    vec3 centre=shoulder(c,1.012,.804);
    // The light is fixed in the sky. Clouds occlude it as they close in.
    vec2 sun=vec2(-.058+.025*cos(k),.326);
    vec2 ray=q-sun;
    float lengthRay=length(ray);
    vec2 toward=-ray/max(.0001,lengthRay);
    vec4 air=mass(q*vec2(5.8,11.3)+vec2(-.021*t,k),.071*t);
    float line=dLobe(7.36*(ray.y+.112*ray.x+.08*(air.b-.5)));
    float radiance=dSoft(7.4*lengthRay);
    float openness=.28+.70*centre.x+.103*centre.z+.018*c.rest*sin(1.29*t+k);
    vec3 sky=mix(vec3(.037,.092,.197),vec3(.248,.357,.525),air.r);
    sky+=vec3(.75,.358,.155)*line*openness*(.32+.33*air.g);
    vec4 shafts=dTap(toward*6.1+k-.013*t);
    float beam=.35+.53*shafts.w+.12*dTap(toward*21.15+.61*shafts.zw).y;
    float pass=.48+.52*smoothstep(.2,.72,air.r);
    float light=radiance*openness*(.42+1.54*beam*beam*pass+.24*centre.z);
    sky+=mix(amberLight,innerLight,.81*radiance)*light;
    sky+=innerLight*dSpot(ray*vec2(10.,19.))*openness*(.46+.52*c.high);

    // A distant shelf barely stirs. Its delayed response allows the scale of
    // the foreground to read even after the viewer has dragged the card away.
    vec3 deep=shoulder(c,1.52+.35*abs(q.x),1.21);
    vec2 far=q+vec2(.0042*t+.008*deep.y,.028*deep.x);
    float shelf=-far.y+.026-.18*far.x+.036*cos(15.6*far.x+.76);
    sky=bank(sky,far,shelf,vec2(-.22,.98),.06,deep,c,k+16.,.52);

    // The thinnest part of the ceiling opens first. Heavy overhangs stay
    // behind and catch the light as the gap spreads along the cloud base.
    float dx=q.x-sun.x;
    float slit=dLobe(5.45*dx);
    vec3 roof=shoulder(c,1.01+1.14*abs(dx),.86+.52*abs(dx));
    float load=envelope(t-.895,.62,.47);
    float push=(.087+.074*slit)*roof.x-.023*load*(.53+.47*slit);
    vec2 high=q+vec2(.006*t-.025*roof.y*clamp(dx*5.,-1.,1.),-push*.39);
    float ceiling=high.y-.243+.106*high.x+.037*sin(13.5*high.x+1.67)-.61*push;
    sky=bank(sky,high,ceiling,vec2(.09,-.99),.65,roof,c,k+7.6,
             .48+.94*dLobe(dx*4.8));

    if(c.full>.5){
      // The front climbs each side and bends around the shoulders. Dense
      // flanks compress locally while the lighter inner edges spiral upward.
      float flank=q.x<.0?-1.:1.;
      float along=flank*q.x;
      float level=smoothstep(-.38,.46,q.y);
      float delay=.47+.79*level+.074*flank;
      vec3 side=shoulder(c,delay,.71+.16*level);
      float swell=dLobe(3.67*(q.y-.062*flank));
      float slip=(.021+.058*swell+.013*level)*side.x;
      float lift=(.012+.038*dLobe(7.*(along-.17)))*side.y+.0065*t;
      vec2 wall=vec2(along-.41*slip,q.y-lift);
      float slope=.033*cos(14.3*wall.y+1.88*flank)+.029*sin(8.9*wall.y-.91*flank);
      float face=wall.x-.159-.055*wall.y+slope+.12*max(.0,-wall.y);
      face-=.59*slip+.23*dFall(.0,.096,along);
      sky=bank(sky,wall,face,vec2(-.966,.258),1.,side,c,k+17.*flank,.76);
    }

    // Deflect the lower crest sideways from a shifting contact point.
    // Only the exposed edge folds down. Deep cloud rolls over the lip
    // with a tangential drift that continues through the quiet phase.
    float foot=q.x+.021*cos(k);
    float radius=abs(foot);
    float centerLoad=dLobe(7.76*foot);
    float outflow=foot*inversesqrt(foot*foot+.010);
    vec3 core=shoulder(c,.37+1.58*radius,.78+.52*radius);
    float lip=dLobe(6.63*(q.y+.289));
    float dent=(.041+.051*centerLoad)*core.x;
    float fold=.022*core.z*(1.-centerLoad);
    vec2 low=q+vec2(-.032*outflow*core.y*lip-.004*t,lip*(.38*dent-.52*fold));
    float mound=-low.y-.258-.074*low.x+.035*sin(13.*low.x+.783)-.034*cos(14.1*low.x-.23);
    mound-=.62*dent-.48*fold;
    sky=bank(sky,low,mound,vec2(-.19,.98),.91,core,c,k-2.2,.87);
    if(q.y<-.164 && c.full>.5){
      // Anchored foreground. The wake arrives across it after the main
      // impact, breaking at different times on the two sides of the card.
      vec3 wake=shoulder(c,1.08+1.35*radius+.35*foot,1.02);
      vec2 near=q+vec2(.005*t-.022*outflow*wake.y,.012*wake.x-.016*wake.z);
      float rim=-near.y-.416+.041*sin(13.*near.x-1.52)+.097*near.x;
      vec3 floorCloud=bank(sky,near,rim,vec2(-.23,.971),.98,wake,c,k+8.8,.56);
      sky=mix(sky,floorCloud,dFall(-.247,-.164,q.y));
    }
    return strike(sky,p,c,brass,.326,air.g,.088*centre.z);
  }
`;export{r as firmament};
