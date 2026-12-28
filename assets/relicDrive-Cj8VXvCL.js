import{r as a}from"./relicAlloy-B7zrrxH2.js";import"./optics-3n-PN87n.js";import"./particles-DPyuo4lO.js";import"./clock-BY5WkguH.js";import"./optics-CUrS9JAq.js";import"./ink-CA2BgJmN.js";const f=`
 ${a}
 vec3 renderScene(vec2 uv){
   Spell s=readSpell(5.91);
   float t=s.t;
   float air=response()==1.?1.:0.,heavy=response()==2.?1.:0.;
   vec3 tint=alloyTint(vec3(.172,.724,1.11));
   vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
   float at=.657+.36*s.full+.09*heavy;
   float fuel=smoothstep(.09,at,t);
   float accelerate=1.-exp2(-max(.0,t-at)*3.1);
   float tFlow=.196*t+.63*accelerate;
   float heat=beat(s,at,.11,.65);
   float y=p.y;
   float height=.785+.086*air+.042*heavy;
   float pivot=.073*(uSeed-.5)+.008*sin(.97*t)+.024*air;
   vec2 origin=vec2(pivot,height);
   vec2 ray=p-origin;
   float d=length(ray*vec2(1.27,1.));
   float front=sat(d*1.37);
   float arrive=at+(.48+.16*heavy)*front;
   float bow=beat(s,arrive,.096,.41)*(.45+.55*s.full);
   float wake=beat(s,arrive+.26,.157,.47)*s.high;
   float cycle=.56+.44*sin(t*2.63-10.3*front+.6*sign(ray.x));
   float alive=fuel*(.123+.11*s.high+.17*cycle);
   float drive=(alive+.77*bow+.47*wake)*(.61+.39*s.full);
   float z=.073+d;
   vec2 road=vec2(ray.x/z,log2(z)*.29-tFlow);
   road.x+=.022*sin(front*6.43-.68*t+uSeed);
   vec4 air0=inkCloud(road*vec2(8.3,4.2));
   vec4 air1=dTap(road*vec2(73.,8.14)+.48*(air0.zw-.5));
   float tunnel=.249+.34*front-.059*air;
   float wakeX=abs(road.x)-tunnel;
   float side=ridge(wakeX,.19+.16*air0.z);
   float leeward=smoothstep(-.03,.11,-ray.y);
   float light=smoothstep(.32,.967,air0.g+.16*air1.b);
   vec3 c=vec3(.007,.011,.025)+tint*air0.x*air0.x*.16;
   c+=tint*side*leeward*(light+.29)*drive;
   c+=mix(tint,pearl,.39)*side*leeward*drive*light*smoothstep(.57,.97,air1.x);
   float flare=ridge(d,.187);
   c+=tint*flare*(.09+.16*fuel+heat*.39);
   if(y>height-.124){
     float roof=ray.y-.089+.9*ray.x*ray.x+.027*accelerate;
     float glow=ridge(roof,.016);
     float pilot=beat(s,at+.82*abs(ray.x),.18,.49)*(.58+.42*s.full);
     float flange=ridge(roof-.008,.0031);
     vec3 cowl=alloy(vec2(ray.x,roof),sin(ray.x*18.2+.16*t)+flange,.6,tint,heat,t);
     float plate=smoothstep(.001,.003,roof)*dFall(.053,.094,roof);
     c=mix(c,cowl,plate*.71*smoothstep(-.12,-.041,ray.y));
     c+=tint*(.24+pilot)*glow*(.36+.56*air1.b);
     c+=pearl*glint(vec2(ray.x,roof)*vec2(.39,1.81),.052)*(.35*fuel+pilot);
   }
   float vapour=ridge(wakeX-.047*(air0.b-.5),.041+.082*air);
   c+=mix(tint,pearl,.27)*vapour*leeward*(.06+.69*air1.g)*drive;
   float near0=smoothstep(.24,.42,d);
   float skim=ray.y+.564-.8*ray.x*ray.x+.094*accelerate;
   float foam=ridge(skim+.043*(air0.z-.51),.041+.034*heavy);
   c+=foam*near0*(tint*(.24+.45*air1.b)+silver*.21)*(alive+bow+.49*wake)*s.full;
   float ribs=ridge(abs(road.x)-.556,.021);
   float flow=dTap(vec2(road.x*22.,road.y*6.6)).g;
   c+=silver*leeward*ribs*flow*(.24*alive+.91*wake);
   c+=brass*glint(vec2(abs(road.x)-.56,front-.763),.074)*wake;
   c+=motes(road*vec2(23.,12.),3.7,.44,t*2.6)*silver*leeward*drive*(.31+1.14*side);
   return c;
 }
`;export{f as relicDrive};
