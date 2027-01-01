import{aQ as n,F as s,A as l,d as v,D as c,ay as d,M as f}from"./three-BEmFrNu2.js";const m=`
  float huntAge(){
    return uAge*(.984+.031*uSeed)*(uTier<2.5?1.63:1.);
  }
  float interval(){return 7.36+.73*uSeed;}
  float alarm(float y){return 1.441+.298*clamp(.872-y,.0,1.)-.243*smoothstep(.71,.804,y);}
`,a=[[-.265,.826,.016,.18,.87,.08,2,.3],[.418,.598,.011,-.24,.26,.37,2,.87],[-.186,.167,.021,-.07,.11,.53,2,.66],[.208,.893,.012,-.11,.67,.21,2,.53],[-.414,.449,.011,.15,.55,.31,2,.11],[.295,.176,.014,.18,.72,.13,3,.19],[-.417,.655,.009,-.14,.28,.67,3,.48],[.014,.833,.008,.23,.17,.56,3,.99],[.063,.423,.017,-.12,.44,.24,3,.42],[.426,.33,.009,.27,.14,.58,3,.36],[-.127,.897,.009,.09,.41,.4,4,.78],[.375,.831,.012,-.24,.96,.48,4,.32],[.052,.136,.01,-.2,.4,.43,4,.94],[-.434,.291,.008,.06,.79,.16,4,.22],[-.109,.567,.009,.06,.79,.42,4,.54],[.154,.638,.013,-.11,.12,.62,4,.76]],p=`
  uniform float uAge,uTier,uSeed,uAspect;
  attribute vec4 den;
  attribute vec4 beat;
  varying vec4 vMood;
  varying vec4 vLook;
  varying vec2 vP;
  ${m}
  void main(){
    float t=huntAge(),e=mod(t,interval());
    float first=1.-step(interval(),t);
    float id=beat.w;
    float n=fract(3.97*id+uSeed);
    float side=uSeed>.5?-1.:1.;
    float arrive=beat.y+.14*n;
    float inTime=e-arrive;
    float reveal=smoothstep(-.02,.24,inTime);
    float start=alarm(den.y)+.068*id;
    float outTime=e-start;
    float close=smoothstep(.088,.285+.043*n,outTime);
    if(beat.z>uTier||inTime<-.03||outTime>.55|| (first<.5&&id>.69)){
      gl_Position=vec4(3.,3.,0.,1.);
      return;
    }
    float threat=smoothstep(1.05+.065*n,1.158+.065*n,e);
    float recoil=smoothstep(-.03,.108,outTime);
    float withdraw=smoothstep(.0,.411,outTime);
    float alarmed=recoil*(1.-close);
    // Keep both eyes of a distant pair visible beside the resting card.
    float extent=step(.4,abs(den.x));
    float where=mix(den.x,sign(den.x)*(.458+.004*(id-.5)),extent);
    vec2 point=vec2(where*side,den.y);
    point+=vec2((.012-.009*extent)*(n-.5),.014*(id-.5));
    vec2 toCard=vec2(-point.x,.48-point.y);
    vec2 aim=normalize(vec2(-point.x,.878-point.y)*vec2(.45,1.)+vec2(.001));
    vec2 look=mix(normalize(toCard),aim,threat);
    vec2 flight=vec2(-aim.x,-aim.y*.52);
    point+=.023*(reveal-1.)*toCard+vec2(.005-.0035*extent,.003)*sin(3.*e+id*18.+vec2(1.,4.));
    point+=flight*(.035*recoil+.156*withdraw);
    float roll=den.w*side+.031*sin(3.31*e+id*11.)+recoil*.13*(.5-id);
    vec2 p=position.xy*vec2(4.47,1.73);
    float scale=mix(den.z,.00581+.0006*(id-.5),extent)*(.89+.11*reveal)*(1.-.61*withdraw);
    vP=p;
    float flick=smoothstep(.38,.54,inTime);
    vLook=vec4(look*vec2(.313,.251)+vec2((n-.5)*.26*(1.-flick),.0),n,alarmed);
    float flash=smoothstep(.0,.083,inTime);
    float on=(1.+.27*extent)*(.59+.41*first)*(.64+.36*smoothstep(.007,.020,den.z))*flash*(1.-close);
    float aperture=(.53+.4*reveal+.43*alarmed-.156*threat)*flash*(1.-close);
    vMood=vec4(beat.x,aperture,on,id);
    vec2 d=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p;
    vec2 xy=point+vec2(.5,.0)+d*scale*vec2(1./.46,min(1.13,uAspect/.46));
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(xy*2.-1.,centre.z/max(.001,centre.w),1.);
  }
`,u=`
  uniform float uReveal,uHandoff,uTier;
  varying vec4 vMood;
  varying vec4 vLook;
  varying vec2 vP;
  float bell(float x){return exp2(-x*x);}
  void main(){
    float side=vP.x<.0?-1.:1.;
    vec2 q=vec2(vP.x-side*(1.6+.312*vMood.w),vP.y);
    q.y-=side*q.x*(.134+.174*vMood.w)+.106*q.x*q.x;
    float curve=max(.0,1.-q.x*q.x);
    float lid=(q.y<.0?.46:.306)*curve*vMood.y-abs(q.y);
    float aa=clamp(fwidth(lid)*.59,.018,.164);
    float visible=smoothstep(-aa,aa,lid)*smoothstep(.0,.13,curve);
    vec2 ray=q-vLook.xy+vec2(.047*side,.0);
    float pupil=abs(ray.x)*5.33+1.74*ray.y*ray.y;
    vec3 green=vec3(.366,.98,.336),red=vec3(1.16,.144,.031);
    vec3 color=mix(red,vec3(1.25,.68,.134),smoothstep(.0,.64,vMood.x));
    color=mix(color,green,smoothstep(.55,.91,vMood.x));
    float glint=bell((q.x+.235)*9.)*bell((q.y-.08)*16.);
    float glow=exp2(-dot(q,q)*1.23-q.y*q.y);
    float pupilLight=smoothstep(.54,1.45,pupil);
    float rim=smoothstep(.0,.204,lid);
    float streak=.5+.5*sin(33.*q.x+12.*ray.y*ray.y+3.*vMood.w);
    vec3 iris=color*(.24+.817*glow)*pupilLight*(.62+.41*rim+.16*streak);
    iris+=vec3(1.,.86,.61)*(.89*glint+.24*bell((pupil-1.68)*1.43));
    float beam=bell(q.y*2.4)*bell(q.x*.84);
    float feather=bell(vP.x*.279)*bell(vP.y*1.19);
    vec3 rgb=iris*visible+color*(.124*glow+.135*beam+.052*feather)*vMood.y;
    float alpha=vMood.z*uHandoff*smoothstep(.0,.21,uReveal);
    if(uTier<2.5)alpha*=1.-smoothstep(1.75,2.30,uReveal);
    gl_FragColor=vec4(rgb*(.85+.57*vLook.w),alpha);
  }
`;function x(r){const e=new n;e.setAttribute("position",new s([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("den",new l(new Float32Array(a.flatMap(o=>o.slice(0,4))),4)),e.setAttribute("beat",new l(new Float32Array(a.flatMap(o=>o.slice(4))),4)),e.instanceCount=a.length;const i=new v({uniforms:r,vertexShader:p,fragmentShader:u,transparent:!0,blending:d,depthWrite:!1,depthTest:!0,toneMapped:!1,side:c});i.forceSinglePass=!0;const t=new f(e,i);return t.renderOrder=-1.98,t.frustumCulled=!1,t}export{m as huntTime,x as makePack};
