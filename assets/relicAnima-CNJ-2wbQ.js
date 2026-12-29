import{r as e}from"./relicAlloy-kK_65ghl.js";import"./optics-CgmjAFoE.js";import"./particles-DPyuo4lO.js";import"./clock-DEk_NfTe.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const r=`
 ${e}
 vec3 lamella(vec2 q,vec3 sky,vec3 arc,float push,float relief,float t,float inner){
   float x=q.x,y=q.y;
   float slope=sin(x*8.4-.225+push*.32);
   float seam=y-.067*slope-.16*x;
   float s0=abs(seam)-.038+.063*x;
   float s1=.018-x-.68*seam+.31*abs(seam);
   float edge=max(s1,s0);
   if(edge>.052)return sky;
   float shell=smoothstep(-.012,-.001,edge);
   float thread=ridge(edge+.011,.0016);
   float ridge0=ridge(seam+.001,.004);
   float channel=ridge(seam+.001,.002);
   float occl=1.-.65*smoothstep(.002,.004,abs(seam))*dFall(.004,.005,abs(seam));
   float polish=sin(14.7*x+.27+seam*12.4+relief*.43)+.39*ridge0+.19*thread-shell*.93;
   vec3 body=alloy(vec2(x,seam),polish,slope,arc,relief,t)*(.48+.29*inner+.27*push)*occl;
   body+=brass*(thread*.43+.23*ridge(edge+.004,.002));
   body*=.36+.64*smoothstep(-.006,-.002,edge)-.19*shell;
   float joint=length(q-vec2(.053,.015));
   float rim=ridge(joint-.009,.0013)*.6;
   body=mix(body,brass*(.14+.67*rim)+arc*relief*ridge(joint,.006),dFall(.013,.015,joint));
   float track=smoothstep(.062,.09,x)*dFall(.21,.26,x);
   body+=arc*track*(.08+.48*relief)*(channel+ridge0*.31);
   float mask=dFall(-.001,.001,edge);
   vec3 c=mix(sky*(1.-.69*ridge(edge,.019)),body,mask);
   return c+arc*(.047+.36*relief)*ridge(edge,.0047);
 }
 vec3 renderScene(vec2 uv){
   Spell s=readSpell(5.27);
   float y=uv.y,t=s.t,d=abs(uv.x-.5)*uAspect,side=sign(uv.x-.5);
   vec2 p=vec2((uv.x-.5)*uAspect,y);
   float wall=response()==1.?1.:0., flight=response()==2.?1.:0.;
   float phase=smoothstep(.18,.86,y);
   float travel=.54+.34*s.full+phase*(.28+.22*s.full);
   float socket=(.55+.45*s.full)*(1.-phase*(1.-s.full));
   float pulse=beat(s,travel,.19,.71)*socket;
   float coupled=smoothstep(travel-.19,travel+.021,t);
   float echo=beat(s,travel+.36,.13,.67)*s.high;
   float live=socket*(.18+.13*s.high+.11*sin(2.12*t-7.*phase+.41*side));
   vec3 arc=alloyTint(vec3(.13,.84,1.05));
   vec4 vap=inkCloud(vec2(p.x*8.,y*5.-t*.147));
   vec3 c=vec3(.011,.016,.026)+silver*vap.r*vap.g*.21;
   float arcX=min(uAspect*.417,.212)*sin(.27+2.63*phase);
   float border=ridge(d-arcX,.031+.071*vap.x);
   float link=ridge(d-arcX+(vap.g-.52)*.034,.006+.009*vap.z);
   c+=arc*(border*(.098+.39*vap.r)+link*(.17+.28*vap.b))*(pulse+echo*.71+live*coupled);
   float head=smoothstep(.47,.59,y),v=abs(y-.5);
   float band=smoothstep(.205,.317,v);
   float start=.49+.31*s.full+head*(.29+.21*s.full);
   float ring=beat(s,start,.17,.72)*socket;
   float settle=smoothstep(start-.16,start+.09,t);
   c+=arc*dSpot(vec2(d*8.5,(v-.38)*9.5))*(.096+.41*ring+.21*settle);
   if(v>.204&&(head<.5||s.full>.5)){
     vec3 casing=c;
     for(int i=0;i<3;i++){
       float k=float(i);
       float avail=i==0?1.:(i==1?s.full:s.high);
       if(avail<.5)continue;
       float at=start+.125*k+.014*side;
       float current=beat(s,at,.175,.59);
       float open=smoothstep(at-.198,at+.046,t);
       float kick=strike(t-at-.055,.093,.24);
       float ease=.06*sin(1.73*t-1.41*k+.45*side+head)*open;
       float lift=open*(.74+.075*side)+.19*kick+ease;
       float delta=.019+.042*lift+.011*wall-.012*k;
       vec2 q=vec2(d-.017*lift,v-.311-.062*k-delta);
       q=spin2(.166-.092*k-(.281+.2*flight)*lift*(1.-wall))*q;
       casing=lamella(q,casing,arc,lift,current+.2*open+echo*.3,t,1.-k*.43);
     }
     c=mix(c,casing,band*(.59+.41*s.full));
     vec2 joint=vec2(p.x,v-.36-.035*settle);
     float h=length(joint*vec2(1.,1.36));
     float shell=ridge(h-.029,.003);
     float glow=(.04+.27*settle+.19*live+.5*ring+.29*echo);
     c=mix(c,vec3(.016,.022,.031)+brass*shell*(.64+joint.x*13.)+arc*ridge(h,.015)*glow,dFall(.034,.038,h));
     vec2 turn=spin2(.34*settle+.51*ring+.017*t)*joint;
     float slat=ridge(turn.y+.34*turn.x,.0031)*ridge(h,.022);
     c+=pearl*slat*glow+mix(silver,arc,.47)*glint(joint,.018)*glow+arc*ridge(h,.046)*ring*.31;
     c+=motes(vec2(p.x*23.,v*24.-t*1.65),1.7,.55,t*2.7)*pearl*s.high*(.23+ring);
   }
   c+=ash(p,t,arc,(.38+.91*border)*(pulse+live));
   return c;
 }
`;export{r as relicAnima};
