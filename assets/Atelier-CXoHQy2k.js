const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Silk30-DqQ6n5Ww.js","./CardMesh-CDSbz3pp.js","./index-DcUPxPqO.js","./BgmPlayer-B3KQUpjw.js","./BgmPlayer-D8pe4zHV.css","./index-BwEi5_Vo.css","./three-BGhJ2h_g.js","./Silk20-B5-UqpT2.js","./SilkPriorGlaze-quTP-WUd.js","./Silk19-D8ptV5GU.js","./Mana34-Dk258wbo.js","./Rift33-Bv9UbFA8.js","./Rift32-cjn_nguy.js","./Duel21-mTgokubD.js"])))=>i.map(i=>d[i]);
import{m as We,c as je,i as Je,d as et,e as Ye,f as tt,g as nt,k as Ce,j as it,l as at,q as ot,s as st,t as rt,p as lt,u as Le,_ as ae,w as He,n as ct,r as dt}from"./index-DcUPxPqO.js";import{C as ft,h as gt,r as ut}from"./CardMesh-CDSbz3pp.js";import{W as mt,O as pt,T as Ee,P as ht,b as vt,V as Xe,R as bt,G as yt,M as xt,S as kt}from"./three-BGhJ2h_g.js";import{p as St}from"./ProofRedraw-DtKgzPQi.js";import"./BgmPlayer-B3KQUpjw.js";const wt=[["原印"],["虹彩底箔","镜面回光"],["磨砂蚀刻","雕线抛光"],["银箔底","冷银高光"],["虹彩底箔","流光波峰"],["柔银底箔","同心波纹"],["金箔底","浮雕金边"],["虹彩底箔","棱彩碎片"],["丝纹底箔","浮雕脊线"],["荧光油墨","漆面亮边"],["第一道虹","第二道虹"],["虹彩底箔","金色足迹"]];function Pt(f,g){if(g.process===2){if(f.lacquerPlate)return["细线蚀刻","日轮鎏金"];if(g.archive)return g.frame===8?["和纸细砂","题签描金"]:["磨砂蚀刻","金框抛光"]}return g.frame===15&&g.process===1?["金箔底","亮金回光"]:wt[g.process]}function Tt(f,g){const{options:t}=We(f),n=t.find(r=>r.source===g)??t.find(r=>r.source===(f.lacquerPlate?"etched":"foil"))??t.find(r=>r.process>0)??t[0];return{...f,manaFinish:n.key}}const Ae=new Map([["mana",[["mtg-stx","mtg:STX:sta-27:en::","恶魔导师 · 秘典","etched"],["mtg-stx","mtg:STX:sta-90:ja::","恶魔导师 · 日文异画","etched"],["mtg-ltr","mtg:LTR:697:en::","至尊魔戒 · 卷轴"],["mtg-ltr","mtg:LTR:791:en::","至尊魔戒 · 涌动"],["mtg-ltr","mtg:LTR:748z:en::","至尊魔戒 · 海报"],["mtg-woe","mtg:WOE:wot-91:en::","Rhystic Study · 彩屑"],["mtg-blb","blb-344","分歧风暴阿兰妮亚"],["mtg-2x2","mtg:2X2:575:en::","万世创伤伊莫库"],["mtg-neo","neo-429","Hidetsugu · 霓虹"],["mtg-fin","fin-564","米德加佣兵克劳德"],["mtg-mh3","mtg:MH3:497:en::","平原 · 波纹"],["mtg-mh3","mh3-305","海岛 · 全图地"],["mtg-neo","neo-294","平原 · 和风地"],["mtg-neo","neo-141","裂镜奇谭 · 传记"],["mtg-isd","isd-105","面纱的莉莲娜"],["mtg-war","mtg:WAR:1%E2%98%85:ja::","万创卡恩 · 日文异画"],["mtg-roe","mtg:ROE:4:en::","万世创伤伊莫库 · 初版"],["mtg-rav","mtg:RAV:81:en::","黑暗亲信"],["mtg-tdm","tdm-399","风暴之眼乌金"],["mtg-usg","mtg:USG:321:en::","盖亚育苗地"],["mtg-alpha","lea-232","黑莲花 · 原印"]]],["rift",[["riftbound-ogn","ogn-299-sig-298","卡莎 · 金箔签名"],["riftbound-ogn","ogn-299-298","卡莎 · 超编号"],["riftbound-ogn","ogn-247-298","卡莎 · 双域银箔"],["riftbound-sfd","sfd-058a-221","奥恩 · 异画"],["riftbound-sfd","sfd-178-221","破败王者之刃"],["riftbound-sfd","sfd-233-sig-221","永恩 · 铂银签名"],["riftbound-unl","unl-232-sig-219","薇古丝 · 紫金签名"],["riftbound-unl","unl-234-sig-219","黛安娜 · 紫金签名"],["riftbound-unl","unl-113a-219","易大师 · 异画"],["riftbound-ven","ven-147-166","慎 · 双域银箔"],["riftbound-ven","ven-160-166","Mystic Vortex"],["riftbound-rad","rad-r01a","怒焰符文 · 异画"],["riftbound-rad","rad-170-167","莫德凯撒 · 超编号"],["riftbound-rad","rad-184-167","Packed Amphitheater"]]],["rift-signed",[["riftbound-ogn","ogn-299-sig-298","卡莎 · 金箔"],["riftbound-ogn","ogn-300-sig-298","沃利贝尔 · 金箔"],["riftbound-ogn","ogn-301-sig-298","金克丝 · 金箔"],["riftbound-ogn","ogn-302-sig-298","德莱厄斯 · 金箔"],["riftbound-ogn","ogn-303-sig-298","阿狸 · 金箔"],["riftbound-ogn","ogn-304-sig-298","盲僧 · 金箔"],["riftbound-ogn","ogn-305-sig-298","亚索 · 金箔"],["riftbound-ogn","ogn-306-sig-298","蕾欧娜 · 金箔"],["riftbound-ogn","ogn-307-sig-298","提莫 · 金箔"],["riftbound-ogn","ogn-308-sig-298","维克托 · 金箔"],["riftbound-ogn","ogn-309-sig-298","厄运小姐 · 金箔"],["riftbound-ogn","ogn-310-sig-298","瑟提 · 金箔"],["riftbound-sfd","sfd-223-sig-221","薇恩 · 铂银"],["riftbound-sfd","sfd-224-sig-221","厄斐琉斯 · 铂银"],["riftbound-sfd","sfd-225-sig-221","艾瑞莉娅 · 铂银"],["riftbound-sfd","sfd-227-sig-221","阿狸 · 铂银"],["riftbound-sfd","sfd-228-sig-221","巴德 · 铂银"],["riftbound-sfd","sfd-230-sig-221","提莫 · 铂银"],["riftbound-sfd","sfd-232-sig-221","瑟提 · 铂银"],["riftbound-sfd","sfd-233-sig-221","永恩 · 铂银"],["riftbound-sfd","sfd-235-sig-221","亚索 · 铂银"],["riftbound-sfd","sfd-236-sig-221","德莱厄斯 · 铂银"],["riftbound-sfd","sfd-237-sig-221","卡尔玛 · 铂银"],["riftbound-sfd","sfd-239-sig-221","索拉卡 · 铂银"],["riftbound-unl","unl-226-sig-219","烬 · 紫金"],["riftbound-unl","unl-227-sig-219","雷恩加尔 · 紫金"],["riftbound-unl","unl-228-sig-219","派克 · 紫金"],["riftbound-unl","unl-229-sig-219","蔚 · 紫金"],["riftbound-unl","unl-230-sig-219","莉莉娅 · 紫金"],["riftbound-unl","unl-231-sig-219","易大师 · 紫金"],["riftbound-unl","unl-232-sig-219","薇古丝 · 紫金"],["riftbound-unl","unl-233-sig-219","艾翁 · 紫金"],["riftbound-unl","unl-234-sig-219","黛安娜 · 紫金"],["riftbound-unl","unl-235-sig-219","乐芙兰 · 紫金"],["riftbound-unl","unl-236-sig-219","卡兹克 · 紫金"],["riftbound-unl","unl-237-sig-219","波比 · 紫金"]]],["duel",[["yugioh-ra01","ygo-ra01-008","灰流丽","QCSR"],["yugioh-tdgs","ygo-tdgs-040","星尘龙","HR"],["yugioh-lob","ygo-lob-002","青眼白龙"],["yugioh-dm25","ygo-dm25-01","青眼白龙"],["yugioh-crv","ygo-crv-015","电子龙","UTR"],["yugioh-mfc","yugioh:MFC:MFC-000:en::","黑魔术少女"],["yugioh-prio","ygo-prio-040","No.62 银河眼光子龙皇"],["yugioh-duea","yugioh:DUEA:DUEA-EN004:en::","异色眼灵摆龙","UTR"],["yugioh-cotd","yugioh:COTD:COTD-EN043:en::","防火龙"],["yugioh-pote","ygo-pote-031","俱利伽罗天童","StR"],["yugioh-dm25","yugioh:DM25:TN19-EN007:en::","欧贝利斯克的巨神兵"],["yugioh-csoc","yugioh:CSOC:CSOC-EN039:en::","黑蔷薇龙","HR"],["yugioh-mrd","yugioh:MRD:MRD-036:en::","圣魔术师"],["yugioh-mrd","yugioh:MRD:MRD-001:en::","小恶魔"]]],["sgs",[["sgs-legends","sgs:SGS:ol-56501c0c14c938:zh::","界左慈"],["sgs-generals","sgs:SGS:ol-14cb5dca49c539:zh::","徐荣"],["sgs-generals","sgs:SGS:ol-1273720a0840c4:zh::","杜预"],["sgs-legends","sgs:SGS:ol-f2a44ebdd67735:zh::","星甘宁"],["sgs-generals","sgs:SGS:ol-51abd6474c0ba4:zh::","留赞"],["sgs-generals","sgs:SGS:ol-80c9c7b78c3053:zh::","祢衡"],["sgs-generals","sgs:SGS:ol-6a37c7cb452e05:zh::","十常侍"],["sgs-generals","sgs:SGS:ol-0daabf21c0ee82:zh::","神周瑜"],["sgs-legends","sgs:SGS:ol-c12d9c4ce969cc:zh::","界徐盛"],["sgs-generals","sgs:SGS:ol-85be80780a2d52:zh::","神关羽"],["sgs-generals","sgs:SGS:ol-00860d90c810bd:zh::","神诸葛亮"],["sgs-generals","sgs:SGS:ol-bed031729e5e66:zh::","张仲景"],["sgs-generals","sgs:SGS:ol-d77d6e3d36c7b7:zh::","黄忠"],["sgs-legends","sgs:SGS:ol-9addccf74b9489:zh::","界黄忠"],["sgs-legends","sgs:SGS:ol-255804d532cfd3:zh::","星黄忠"],["sgs-legends","sgs:SGS:ol-7e952b3e633a69:zh::","谋黄忠"]]],["sgs-glory",[["sgs-legends","sgs:SGS:ol-46d41ebd7a9f39:zh::","神郭嘉"],["sgs-legends","sgs:SGS:ol-27318f1e5b6b16:zh::","神张辽"],["sgs-legends","sgs:SGS:ol-56501c0c14c938:zh::","界左慈"],["sgs-generals","sgs:SGS:ol-14cb5dca49c539:zh::","徐荣"],["sgs-generals","sgs:SGS:ol-1273720a0840c4:zh::","杜预"],["sgs-legends","sgs:SGS:ol-c12d9c4ce969cc:zh::","界徐盛"],["sgs-legends","sgs:SGS:ol-7e952b3e633a69:zh::","谋黄忠"],["sgs-legends","sgs:SGS:ol-abafbbae7a88be:zh::","界沮授"],["sgs-generals","sgs:SGS:ol-85f48a38f72387:zh::","刘焉"],["sgs-generals","sgs:SGS:ol-6a37c7cb452e05:zh::","十常侍"],["sgs-generals","sgs:SGS:ol-f026771d6caca4:zh::","马钧"],["sgs-generals","sgs:SGS:ol-bed031729e5e66:zh::","张仲景"],["sgs-legends","sgs:SGS:ol-2eca8b2bd59085:zh::","神孙策"],["sgs-generals","sgs:SGS:ol-0daabf21c0ee82:zh::","神周瑜"],["sgs-legends","sgs:SGS:ol-fb57498c0fc94b:zh::","神甘宁"],["sgs-generals","sgs:SGS:ol-3dcb837c56a845:zh::","神赵云"],["sgs-legends","sgs:SGS:ol-8d4365d8f836e2:zh::","神陆逊"],["sgs-generals","sgs:SGS:ol-bbcc86abac30f4:zh::","神吕蒙"],["sgs-generals","sgs:SGS:ol-85be80780a2d52:zh::","神关羽"],["sgs-legends","sgs:SGS:ol-9e04df917e18f8:zh::","神刘备"],["sgs-generals","sgs:SGS:ol-091e4431d848c2:zh::","神吕布"],["sgs-generals","sgs:SGS:ol-9b943564ddd24b:zh::","神曹操"],["sgs-generals","sgs:SGS:ol-00860d90c810bd:zh::","神诸葛亮"],["sgs-legends","sgs:SGS:ol-14af1a549eec76:zh::","神太史慈"],["sgs-generals","sgs:SGS:ol-2020dc8fde582a:zh::","神司马懿"],["sgs-legends","sgs:SGS:ol-ffb63eeba34c4c:zh::","神荀彧"]]],["sgs-pairs",[["sgs-legends","sgs:SGS:ol-e754fb176c6a1a:zh::","国战·诸葛亮"],["sgs-legends","sgs:SGS:ol-404f92ec18d90f:zh::","国战·黄月英"],["sgs-legends","sgs:SGS:ol-740f46adc87975:zh::","国战·卧龙诸葛"],["sgs-legends","sgs:SGS:ol-9d587384e752a8:zh::","国战·貂蝉"],["sgs-legends","sgs:SGS:ol-26004c46d5557b:zh::","国战·吕布"],["sgs-legends","sgs:SGS:ol-ea73368608a55b:zh::","国战·界小乔"],["sgs-legends","sgs:SGS:ol-d4d6d8208d74e3:zh::","国战·界周瑜"],["sgs-legends","sgs:SGS:ol-9eda69615a146c:zh::","国战·曹丕"],["sgs-legends","sgs:SGS:ol-afd8131b836019:zh::","国战·甄姬"]]],["ink",[["lorcana-01","lorcana:01:207:en::","艾莎 · 冬之精灵"],["lorcana-02","lorcana:02:205:en::","灰姑娘 · 舞会焦点"],["lorcana-03","lorcana:03:207:en::","荣耀国 · 荣耀石"],["lorcana-04","lorcana:04:208:en::","乌苏拉 · 海巫女王"],["lorcana-05","lorcana:05:217:en::","木法沙 · 荣耀石之王"],["lorcana-06","lorcana:06:218:en::","大白 · 私人健康助手"],["lorcana-07","lorcana:07:205:en::","爱洛 · 苏醒的美人"],["lorcana-08","lorcana:08:213:en::","迈向未知"],["lorcana-09","lorcana:09:241:en::","米妮 · 甜心公主"],["lorcana-10","lorcana:10:242:en::","哈迪斯 · 寻找交易"],["lorcana-11","lorcana:11:242:en::","莫阿娜 · 好奇的探险家"],["lorcana-12","lorcana:12:241:en::","巴斯光年 · 丛林巡护员"],["lorcana-13","lorcana:13:245:en::","贝儿与野兽"],["lorcana-14","lorcana:14:242:en::","灰姑娘 · 意外成名"]]],["ink-icon",[["lorcana-09","lorcana:09:241:en::","米妮"],["lorcana-09","lorcana:09:242:en::","米奇"],["lorcana-10","lorcana:10:241:en::","爱丽儿"],["lorcana-10","lorcana:10:242:en::","哈迪斯"],["lorcana-11","lorcana:11:241:en::","宝嘉康蒂"],["lorcana-11","lorcana:11:242:en::","莫阿娜"],["lorcana-12","lorcana:12:241:en::","巴斯光年"],["lorcana-12","lorcana:12:242:en::","梅莉达"],["lorcana-13","lorcana:13:244:en::","莉萝与史迪奇"],["lorcana-13","lorcana:13:245:en::","贝儿与野兽"],["lorcana-14","lorcana:14:241:en::","米奇"],["lorcana-14","lorcana:14:242:en::","灰姑娘"]]],["ink-wide",[["lorcana-03","lorcana:03:207:en::","荣耀石"],["lorcana-04","lorcana:04:219:en::","爱丽儿的秘密洞穴"],["lorcana-05","lorcana:05:222:en::","反派互助会"],["lorcana-06","lorcana:06:222:en::","宝藏山"],["lorcana-03","lorcana:03:32:en::","梦幻岛"],["lorcana-06","lorcana:06:69:en::","神秘古树"],["lorcana-14","lorcana:14:204:en::","可汗工业"]]],["ink-press",[["lorcana-01","lorcana:01:1:en::","爱丽儿 · 柔光纸"],["lorcana-01","lorcana:01:6:en::","哈迪斯 · 亮墨"],["lorcana-01","lorcana:01:2:en::","爱丽儿 · 丝网压印"],["lorcana-01","lorcana:01:18:en::","乐佩 · 珠光浮印"],["lorcana-14","lorcana:14:205:en::","尼克 · 彩银浮印"],["lorcana-08","lorcana:08:170:en::","阿拉丁 · 双墨色"],["lorcana-08","lorcana:08:213:en::","迈向未知 · 双墨色"],["lorcana-13","lorcana:13:245:en::","贝儿与野兽 · 双墨色"]]],["digital",[["digimon-bt06","digimon:BT06:BT6-111_P2:en::","阿尔法兽"],["digimon-bt17","digimon:BT17:BT17-018_P1:en::","红莲骑士兽 · 真红 P1"],["digimon-bt17","digimon:BT17:BT17-018_P2:en::","红莲骑士兽 · 真红 P2"],["digimon-bt17","digimon:BT17:BT17-018_P3:en::","红莲骑士兽 · 真红 P3"],["digimon-bt17","digimon:BT17:BT17-018_P4:en::","红莲骑士兽 · 真红 P4"],["digimon-bt09","bt9-016-p2","战斗暴龙兽 X 抗体"],["digimon-bt06","digimon:BT06:BT6-081_P2:en::","泰坦兽"],["digimon-ex02","ex2-074-p2","堕天地狱兽 · 疾风"],["digimon-ex01","digimon:EX01:EX1-009_P1:en::","战斗暴龙兽"],["digimon-bt05","bt5-086-p1","奥米加兽 · P1"],["digimon-bt05","bt5-086-p2","奥米加兽 · P2"],["digimon-bt13","bt13-112-p2","奥米加兽 · BT13"],["digimon-bt14","bt14-085-p2","太刀川美美"],["digimon-bt14","bt14-014-p2","机械暴龙兽 ACE"],["digimon-bt17","digimon:BT17:BT17-077_P2:en::","帝皇龙甲兽 · 圣骑士"],["digimon-bt17","digimon:BT17:BT17-102_P3:en::","暴龙兽"],["digimon-ex06","ex6-073-p2","奥古都兽"]]],["contrast",[["pokemon-swsh7","swsh7-215","月亮伊布 VMAX"],["digimon-bt09","bt9-016-p2","战斗暴龙兽 X 抗体"],["sakura-clow","clow-mirror","镜 · 库洛牌"]]]]),me=[["digimon-bt09","bt9-016-p2","armor","战斗暴龙兽 X 抗体",["甲片金属","棱线浮雕","签名烫金"]],["mtg-stx","mtg:STX:sta-27:en::","gold","恶魔导师",["细线蚀刻","日轮鎏金"]],["sakura-clow","clow-shield","shield","盾 · 库洛牌",["盾翼浮雕","圆珠珠光"]],["pokemon-swsh7","swsh7-215","moon","月亮伊布 VMAX",["油彩浮雕","金环抛光"]],["sakura-cards","sakura-windy","wind","风 · 小樱牌",["无箔压印","星月烫金"]]],Rt=`precision highp float;
precision highp sampler2D;
uniform sampler2D art,die;
uniform vec2 tilt;
uniform int mode,card;
in vec2 uv;
out vec4 frag;
float sat(float x){return clamp(x,0.,1.);}
float beam(float x,float width){float a=x/width;return exp2(-a*a);}
float noise2(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
vec3 glaze(vec3 b,vec3 light){return b+(1.-b)*light;}
const vec3 ivory=vec3(1.,.94,.80);
const vec3 ice=vec3(.68,.83,1.);
float pitch(){
 vec2 pixel=fwidth(uv)*vec2(card==2||card==4?.45:.716,1.);
 return max(pixel.x,pixel.y);
}
bool talon(){
 vec2 t=uv*vec2(430.,600.);
 return card==0&&t.y>=335.&&(t.x>=81.||t.y>=353.)&&(t.x<266.||t.y>=388.);
}
// The same process is used on the full die and on selected parts of it.
// Each process receives the unaltered ink, never the previous highlight.
vec3 printInk(vec3 b,vec3 plate,float texel,int processId){
 float a=plate.b;
 if(processId<0)return b;
 float y=dot(b,vec3(.252,.661,.087));
 vec2 n=(plate.rg*255.-128.)/127.;
 bool blade=talon();
 if(blade&&processId==2)a=smoothstep(.035,.52,length(n));
 if(a<.003)return b;
 vec2 uvmm=(uv-.5)*vec2(card==2||card==4?.45:.716,1.);
 // Roll and pitch remain independent. Ink, microfacets and engraving stay
 // anchored in paper space even while the reflected surroundings move.
 vec2 eye=tilt*vec2(.96,1.);
 float turn=length(eye);
 float slope=length(n);
 float body=smoothstep(.04,.46,slope);
 float ink=card==3?.92:smoothstep(.024,.23,y);
 float warmth=smoothstep(.025,.26,b.r-b.b);
 vec3 metal=mix(vec3(.85,.91,1.),vec3(1.,.73,.32),warmth);
 vec3 c=b;
 // Black ink should read as black even under the studio's brightest panel.
 float blackReserve=.16+.84*smoothstep(.022,.35,y);
 if(processId<3)a*=mix(blackReserve,1.,card==3?0.:.42);
 if(processId==0){
  // A polished surface reflects two broad, offset softboxes separated by
  // a dark horizon. Adjacent forged panels have their own inclinations.
  vec2 plane=(textureLod(die,uv,2.1).rg*255.-128.)/127.;
  // Long bright return on the polished flats. Their visibility is never
  // inferred from the relief gradient, even where it falls to zero.
  vec2 normal=blade?vec2(.17,-.24)+n*.32:mix(plane,n,.22);
  vec2 v=eye+uvmm*.66+normal*1.58;
  float sky=v.y-.34*v.x+.12;
  float soft=beam(sky+.33,.34)*smoothstep(-1.58,-.4,v.x);
  float window=beam(v.x+.27*v.y-.36,.21)*smoothstep(-.97,.05,v.y);
  float shade=beam(sky-.115,.21)+.47*beam(v.x+.66,.28);
  float line=beam(sky+.024,.072)+.6*beam(v.x+.27*v.y-.125,.062);
  vec3 env=soft*ice*.73+window*ivory*.98+line*.6;
  vec3 base=b*(.90-.29*shade+.086*soft);
  c=base+(.84-base*.74)*metal*env+.037*metal;
  c=mix(c,b,.12+.11*smoothstep(.64,.94,y));
  a*=.48+.5*ink;
 }else if(processId==1){
  // Intaglio: matte recess, narrow raked lip and stationary sand grains.
  // The curved ruling fades into the substrate below the display Nyquist rate.
  vec2 ray=vec2(.6,-.65)+eye.yx*vec2(1.37,-1.3);
  ray*=inversesqrt(dot(ray,ray)+.065);
  float side=dot(n,ray);
  vec2 paper=uvmm*425.;
  vec2 seed=vec2(dot(paper,vec2(.84,.54)),dot(paper,vec2(-.54,.84)));
  float grain=noise2(floor(seed));
  float groove=dot(uvmm,vec2(.73,-.51))+.048*sin(uvmm.y*7.+uvmm.x*3.);
  float wave=groove*147.;
  float line=.5+.5*cos(6.283185*wave);
  float aa=1.-smoothstep(.24,.58,texel*147.);
  float cuts=card==4?0.:aa*(line*line-.35);
  float pit=beam(grain-.49+.40*eye.x-.26*eye.y+.36*side,.129);
  pit=mix(.24,pit,1.-smoothstep(.55,1.65,texel*425.));
  float edge=smoothstep(.07,.48,-side);
  // Raking light travels along the incised grain rather than over the field.
  float rake=beam(.56*eye.x-.37*eye.y+side-.15+.19*sin(uvmm.x*15.+uvmm.y*7.),.198);
  float powder=.045+(.107+.13*rake)*pit+.21*edge+.12*cuts+.22*rake*(.75-cuts);
  vec3 ore=mix(vec3(.84,.79,.67),vec3(1.,.70,.32),.35+.57*warmth);
  c=b*(.78-.23*side-.18*cuts+.125*rake)+ore*powder*(1.-b*.51);
  c*=1.-.33*smoothstep(.08,.55,side);
  a*=.29+.71*ink;
 }else if(processId==2){
  // Raised enamel: broad diffuse flank, hot polished lip and occluded foot.
  vec2 light=eye*1.85+vec2(-.53,-.43);
  float side=dot(n,light)*inversesqrt(.61+dot(light,light));
  float lit=smoothstep(-.04,.38,side);
  float shade=smoothstep(.025,.47,-side);
  vec2 h=n-(eye*.63+vec2(-.20,-.15));
  float glint=exp2(-dot(h,h)*34.);
  c=glaze(b*(1.-.50*shade),(.57*lit+.54*glint)*mix(ivory,vec3(1.),.54));
  c+=vec3(.16*glint+.084*lit)*body;
  a*=.58+.42*ink;
 }else if(processId==3){
  // Negative die, no foil. Paper diffuse light only, no coloured highlights.
  vec2 dir=vec2(-.39,.47)+eye*1.12;
  float s=dot(n,dir)*inversesqrt(.31+dot(dir,dir));
  float lit=smoothstep(.015,.36,-s),dark=smoothstep(.01,.47,s);
  float fold=(.035+.036*turn)*body;
  c=b*(1.-dark*.42-fold);
  c+=lit*(.135+.17*(1.-y))*(.65+.35*b);
  a*=.75+.25*ink;
 }else{
  // Clear varnish over the original ink. Reflection is split between a
  // neutral surface glint and a much thinner, angle-selective oil interface.
  // No base tint. Between the reflected lights the dark print stays visible.
  vec2 p=eye*.89+uvmm*.26;
  vec2 v=p+n*1.24;
  float ct=inversesqrt(1.+dot(v,v));
  float view=smoothstep(.115,.52,turn);
  float lift=smoothstep(.045,.39,slope);
  float rim=beam(ct-.761,.049);
  float glint=beam(ct-.819,.019);
  float lip=beam(ct-.796,.010);
  float thickness=.05*sin(uvmm.x*15.+uvmm.y*9.)+.14*n.x-.11*n.y;
  float delay=(1.-ct)*2.24+.31*eye.y-.21*eye.x+thickness;
  vec3 sheen=.5+.5*cos(6.283185*(delay+vec3(.32,.0,-.235)));
  sheen=mix(sheen,vec3(.32,.81,.97),.19);
  // A small, colourless reflection sits just inside the iridescent rim.
  // Deep ink takes less light off-axis, preserving the value of the black.
  float dark=1.-smoothstep(.06,.47,y);
  float lobe=view*(.18+.82*lift);
  float fresnel=(.17+.53*rim)*rim;
  float peak=glint*(.115+.12*lift)+.36*lip;
  vec3 spec=(sheen*fresnel+peak*vec3(.78,.93,1.))*lobe;
  spec*=1.-.21*dark;
  // On pale stock a thin reflected dark edge is needed to see the transparent
  // film. Keep it coupled to the interference fringe, never to the entire mask.
  float edge=beam(ct-.715,.041);
  float foot=max(0.,-dot(n,p))*.22*view+lobe*edge*.23;
  vec3 base=b*(1.-foot);
  c=glaze(base,spec);
  c+=.18*spec*y;
  a*=mix(.90,1.,dark);
 }
 // The pastel stock has low pigment contrast. Limit surface contrast to
 // the stroke scale, never the flat material of an entire wing.
 if(card==4){
  if(processId==0)c=mix(b,c,.59)+vec3(.072,.031,.038)*body;
  if(processId==1)c=mix(c,b,.25);
  if(processId==2)c=mix(c,b,.26);
  if(processId==3)c=mix(c,b,.22);
 }
 return mix(b,clamp(c,0.,1.),sat(a));
}
// Printed yellow, never the shape of a new badge. Protect the dark outlines.
float gilt(vec3 b){
 return smoothstep(.10,.32,b.r-b.b)*smoothstep(.045,.19,b.g-b.b)*smoothstep(.25,.59,b.g);
}
// Two soft sources seen in burnished gold. A dark return at a grazing angle
// keeps yellow ink legible when the foil turns away from the key light.
vec3 burnish(vec3 b,vec2 v,float tint){
 float bar=beam(v.x+.32*v.y-.11,.26);
 float edge=beam(v.x+.32*v.y-.01,.057);
 float returnLight=beam(v.y-.47*v.x+.29,.18);
 float dark=beam(v.x+.32*v.y+.31,.29)+.58*beam(v.y-.47*v.x-.34,.26);
 vec3 c=b*(vec3(.93,.89,.82)-dark*vec3(.17,.24,.22));
 vec3 color=mix(vec3(1.,.83,.54),vec3(1.,.96,.78),tint);
 vec3 light=color*(.53*bar+.43*returnLight)+ivory*.73*edge;
 // A soft shoulder preserves the grain of the sun even at grazing incidence.
 vec3 reflectance=1.-exp2(-2.18*light);
 return c+(1.-c)*reflectance*vec3(.98,.95,.83);
}
// Distance to a stroke in the original print.
float stroke(vec2 p,vec2 a,vec2 b,float r){
 vec2 dir=b-a,d=p-a;
 return 1.-smoothstep(r*.65,r,length(d-dir*sat(dot(d,dir)/dot(dir,dir))));
}
float autograph(vec2 p,vec3 b){
 float ink=stroke(p,vec2(111,280),vec2(307,250),16.);
 ink=max(ink,stroke(p,vec2(128,324),vec2(252,290),19.));
 ink=max(ink,stroke(p,vec2(226,327),vec2(324,324),13.));
 ink=max(ink,stroke(p,vec2(77,347),vec2(376,302),6.));
 ink=max(ink,stroke(p,vec2(100,337),vec2(151,294),8.));
 ink=max(ink,stroke(p,vec2(170,334),vec2(212,285),10.));
 ink=max(ink,stroke(p,vec2(264,310),vec2(299,266),8.));
 return ink*gilt(b)*smoothstep(.42,.77,b.r);
}
// A shell under a clear surface, with a small white reflection offset from
// the coloured one. Both track the sphere already drawn on the card.
vec3 nacre(vec3 b,vec2 d){
 float r=length(d);
 vec2 q=d+tilt*.66+vec2(.24,.27);
 float glazeLight=exp2(-dot(q,q)*3.6);
 float point=exp2(-dot(q,q)*83.);
 vec2 q2=d-tilt*.46-vec2(.20,.29);
 float bounce=exp2(-dot(q2,q2)*5.);
 float rim=beam(r-.83,.14);
 float layer=.52+.48*sin(4.1*r+dot(d,tilt)*4.9+tilt.x*3.);
 vec3 cool=mix(vec3(.92,.59,.73),vec3(.39,.81,1.),layer);
 vec3 c=b*(vec3(.82,.83,.91)+.07*layer-.12*rim);
 c+=(1.-.68*c)*(glazeLight*vec3(.49,.42,.35)+cool*(.34*bounce+.24*rim));
 return mix(min(c,vec3(.965,.949,.961)),vec3(1.,.996,.96),point);
}
void main(){
 vec3 b=texture(art,uv).rgb;
 vec3 reg=texture(die,uv).rgb;
 float pitchPx=pitch();
 if(mode<=0){frag=vec4(b,1.);return;}
 bool first=mode==1||mode==4;
 bool second=mode==2||mode==4;
 bool third=mode==3||mode==4;
 vec2 n=(reg.rg*255.-128.)/127.;
 vec2 p=uv-.5;
 float y=dot(b,vec3(.252,.661,.087));
 float a=reg.b;
 vec3 c=b;
 if(card==0){
   // Reserve the shoulder and gauntlet planes for the wider reflection.
   // The bevel takes over progressively at a change of inclination.
   if(talon()){
     if(first)c+=(printInk(b,reg,pitchPx,0)-b)*.66;
     if(second)c+=(printInk(b,reg,pitchPx,2)-b)*.72;
   }else if(a>.003){
     vec3 broad=textureLod(die,uv,2.2).rgb;
     float slope=length(n-(broad.rg*255.-128.)/127.);
     float rim=smoothstep(.054,.28,slope+.40*(1.-broad.b));
     float mainWeight=.86-.61*rim;
     if(first)c+=(printInk(b,reg,pitchPx,0)-b)*mainWeight;
     if(second)c+=(printInk(b,reg,pitchPx,2)-b)*(.14+.61*rim);
   }
   // Loose bounds skip work in clear stock. Coverage reaches zero well
   // before this cull, including at the ends of the signed underline.
   if(third&&uv.y>.37&&uv.y<.61&&uv.x>.12&&uv.x<.93){
     float pen=autograph(uv*vec2(430.,600.),b);
     vec2 v=vec2(.71*tilt.x-.46*tilt.y,.45*tilt.x+.82*tilt.y)+p*vec2(1.73,1.22);
     c=mix(c,burnish(b,v,.88),pen);
   }
 }else if(card==1&&a>.003){
   // The little halo beneath the nameplate and gilded rails are polished,
   // while the ink lines in the robe keep their grain right to the top.
   vec2 sun=(uv*vec2(672.,936.)-vec2(337.,141.))/vec2(114.,112.);
   float roundel=1.-smoothstep(.86,1.02,length(sun));
   float trim=max(1.-smoothstep(.09,.125,uv.y),smoothstep(.50,.56,uv.y));
   trim=max(trim,1.-smoothstep(.045,.091,min(uv.x,1.-uv.x)));
   float polished=max(trim,roundel)*smoothstep(.08,.28,b.r-b.b)*smoothstep(.22,.48,b.g);
   if(first)c+=(printInk(b,reg,pitchPx,1)-b)*(.95-.86*polished);
   if(second){
     vec2 v=tilt+p*vec2(1.03,.86)+.98*n+roundel*sun*.42;
     c+=(burnish(b,v,.53)-b)*(a*polished);
   }
 }else if(card==2&&a>.003){
   vec2 d=(uv*vec2(480.,1058.)-vec2(176.6,458.))/30.5;
   float bead=(1.-smoothstep(.89,1.04,length(d)))*smoothstep(.31,.65,y);
   if(first){
     // Keep the link outlines legible and leave the hottest specular
     // reflection for the round pearl, not the ivory behind it.
     float enamel=.48+.32*smoothstep(.24,.67,y);
     c+=(printInk(b,reg,pitchPx,2)-b)*((1.-bead)*enamel);
   }
   if(second&&bead>0.)c+=(nacre(b,d)-b)*bead;
 }else if(card==3&&a>.003){
   // Only the fur carries thin-film colour. Gold ink on the ears, paws and
   // tail stays specular. The spire, eye and sky stay outside both finishes.
   float ring=gilt(b);
   float fur=smoothstep(.50,.85,a)*(1.-ring);
   if(first)c+=(printInk(b,reg,pitchPx,4)-b)*fur;
   if(second&&ring>.0){
     vec2 v=tilt*vec2(.95,1.)+p*.88+n*1.59;
     vec3 alloy=burnish(b,v,.82);
     c+=(alloy-b)*(a*ring*.94);
   }
 }else if(card==4){
   // Only the existing yellow celestial devices take foil. No tint on skin,
   // hair or lettering. The deboss inherits each individual feather groove.
   if(first)c=printInk(b,reg,pitchPx,3);
   if(second){
     float gold=gilt(b)*smoothstep(.20,.42,b.g-b.b)*(1.-smoothstep(.869,.88,uv.y));
     vec2 d=uv*vec2(480.,1078.);
     float icon=max(1.-smoothstep(212.,225.,d.y),max(smoothstep(836.,851.,d.y),1.-smoothstep(48.,78.,abs(d.y-533.))));
     vec2 v=tilt+vec2(.58*p.x+.24*p.y,1.08*p.y);
     v+=vec2(.19,-.17)*(b.g-.76)*3.;
     v.x+=.29*sin(5.9*p.x+1.3*p.y);
     c+=(burnish(b,v,.61)-b)*(gold*icon*.94);
   }
 }
 frag=vec4(clamp(c,0.,1.),1.);
}`,zt={N:[],R:["银字"],SR:["面闪"],UR:["金字","面闪"],SCR:["虹银字","斜纹碎闪"],UTR:["金字","图纹浮雕","边框蚀刻"],HR:["虹银字","幻影全息"],CR:["虹银字","图纹蚀刻","框纹压印"],PSR:["铂银字","白金碎闪","银箔边框"],QCSR:["金字","纵横金碎","鎏金边框"],StR:["虹银字","星光碎闪","星光边框"],PrSR:["虹银字","棱镜碎闪"]};function $e(f){const{set:g,card:t,index:n}=f,r=me[n];if(r)return{layers:r[4],accent:0,compare14:!1,compare15:!1,compare16:!1};const i=je(g.id,t,g.foilProfile);if(i.mana)return{layers:Pt(t,i.mana),mana:i.mana,accent:0,compare14:!1,compare15:!1,compare16:!1};if(i.duel)return{layers:zt[i.duel.code],accent:0,compare14:!1,compare15:!1,compare16:!1,duel:i.duel};if(i.rift)return{layers:tt(i.rift),rift:i.rift,accent:0,compare14:!1,compare15:!1,compare16:!1};if(i.general)return{layers:i.general.layers,accent:0,compare14:!1,compare15:!1,compare16:!1,compare18:!0};if(i.ink)return{layers:i.ink.layers,accent:0,compare14:!1,compare15:!1,compare16:!1,compare17:!0};if(i.digital?.surface)return{layers:i.digital.surface.layers,accent:i.digital.accent,compare14:!1,compare15:!1,compare16:!0};const k=i.english&&nt(t.id,i.english),h=It(f,i),y=i.english&&Ye(t.id,i.english,i.stock,!!t.lacquerPlate);return{layers:y?.layers??k?.layers??h.layers,accent:y?.accent??h.accent,compare16:!1,compare14:!!k,compare15:!!(y?.layers||y?.badge)}}function It({card:f,set:g},t){const n=Ce(g.id,f.id),r=it(f.id);if(n&&t.english)return{layers:t.english.process===0?[]:at(n,t.english),accent:0};if(r&&t.english)return{layers:ot(r.series,t.english.process),accent:0};const i=t.english&&st(f.id);if(i&&t.english){const y=t.english;return{layers:rt(i,y),accent:0}}const k=t.registration==="book"?{T1:"羊皮原纸",T2:"边框鎏金",T3:"日月釉光",T4:"星辉秘印"}[f.rarity]:t.label==="陆行鸟足迹闪"?"足迹闪":t.label?.replace("交叉蚀刻","交刻")||"原版印刷",h=(y,x)=>({layers:[k,y],accent:x});return t.stock==="paper"?h("清漆柔光",1):t.registration==="book"?h("纤维压印",2):t.stock==="etched"||t.stock==="engraving"||t.stock==="gilt"?h("丝缎柔光",3):t.stock==="satin"||t.stock==="nacre"?h("细线压纹",2):t.stock==="prism"||t.stock==="glass"?h("镜边抛光",4):h("微粒珠光",5)}function Fe(f,g){return me.findIndex(([t,n])=>t===f&&n===g)}function Ne(f){const g=new Map,t=(n,r,i)=>{g.has(n)||g.set(n,{title:r,rows:[]}),g.get(n).rows.push(i)};for(const n of f){const{card:r,set:i}=n,{english:k,digital:h,duel:y,mana:x,stock:z,ink:c,rift:p}=je(i.id,r,i.foilProfile);if(Je(i.id)&&t("book-T4","全弹秘印",{set:i,index:-1,card:et(r,"T4",i.id)}),k){for(const O of k.parallels)O!=="regular"&&t(O,{reverse:"逆闪",poke:"精灵球",master:"大师球"}[O],{...n,index:-1,card:{...r,parallel:O}});const l=Ye(r.id,k,z);l.badge&&t("evolution","进化画窗",n),l.family===1&&t("vmax","VMAX · 虹流",n),l.family===2&&t("vstar","VSTAR · 铂银",n),l.family===3&&t("supporter","全图训练家",n);const N=k.layout;t(String(N),["画窗","全图","破框","训练家","能量"][N],n)}if(r.silk)if(r.sgsGroup==="神"&&t("divine","神将",n),r.sgsMode==="国战")t("war","国战",n);else for(const l of["界","谋","星","SP"])r.name.startsWith(l)&&t(l,l+"将",n);if(p&&(p.sign&&t("signed","签名版",n),p.kind===3&&t("battlefield","横版战场",n),p.kind===2&&t("rune","符文",n),p.kind===1&&t("legend","传奇",n),p.dual&&t("dual","双域",n),p.process===3&&t("parallel","异画",n),p.process===4&&t("over","超编号",n),p.process===6&&t("promo","特典",n)),c&&(c.wide&&t("location","横版地点",n),c.dual&&t("dual","双墨色",n),c.song&&t("song","歌曲",n),c.grade==="Legendary"&&t("legendary","传奇",n),c.epic&&t("epic","史诗",n),c.grade==="Enchanted"&&t("enchanted","Enchanted",n),c.grade==="Iconic"&&t("iconic","Iconic",n)),h){const l=h.surface?.kind;h.alt&&t("parallel","异画",n),(l===13||l===14)&&t("signed","签名烫金",n),(l===1||l===2||l===14)&&t("armor","金属与蚀刻",n),(l===3||l===4)&&t("gold","鎏金与乌金",n),(l===5||l===6||l===12)&&t("ink","版画与彩箔",n),h.role===1&&t("tamer","驯兽师",n),h.role===3&&t("egg","数码蛋",n),h.role===2&&t("option","选项卡",n),h.alt&&n.card.rarity==="T4"&&t("special","T4 异画",n)}if(y?.link&&t("link","连接",n),y?.pendulum&&t("pendulum","灵摆",n),y&&r.subtitle?.includes("超量")&&t("xyz","超量",n),y)for(const l of y.options)t("duel-"+l.code,l.label,{...n,card:{...r,duelFinish:l.key}});if(x&&(x.frame===2&&t("borderless","无框异画",n),x.frame>=10&&x.frame<=12&&t("land","全图地",n),x.frame===3&&t("saga","传记",n),x.frame===4&&t("walker","鹏洛客",n),x.frame===9&&t("poster","海报",n),x.frame===8&&t("jp","日文秘典",n)),x)for(const l of x.options){const N={...n,index:-1,card:{...r,manaFinish:l.key}};t(l.source,l.source==="foil"?"全部闪版":l.label,N),l.source==="foil"&&t("foil-"+l.process,l.label,N)}}return g}function _t(f,g=!1,t=!1,n=!1,r,i,k,h){const y={...St,depth:!1,stencil:!1},x=f.getContext("webgl2",y);if(!x)throw new Error("WebGL 2 unavailable");const z=new mt({canvas:f,context:x,...y});z.autoClear=!1;let c=!0;const p=new pt(-1,1,1,-1,.1,20);p.position.z=8;const l=new Ee,N=new ht(2,2),O=new vt;let U=()=>{},W=()=>{},q,j=NaN,X=0,B=-1,I=!1;z.debug.onShaderError=(v,P,S,ee)=>{I=!0,console.error(v.getProgramInfoLog(P),v.getShaderInfoLog(S),v.getShaderInfoLog(ee))};function Z(v,P,S){const ee=Math.min(devicePixelRatio||1,2.45),D=Math.min(S?3:ee,Math.sqrt((S?125e4:78e4)/Math.max(v*P,1))),H=Math.max(1,Math.round(v*D)),E=Math.max(1,Math.round(P*D));(f.width!==H||f.height!==E)&&(z.setSize(H,E,!1),j=NaN)}function J({card:v,set:P,index:S},{image:ee,die:D}){const H=U,E=new Ee(ee);if(E.needsUpdate=!0,q=void 0,O.clear(),c=!0,D){E.flipY=!1;const _=new Ee(D);_.flipY=!1,_.needsUpdate=!0;const T={art:{value:E},die:{value:_},mode:{value:4},card:{value:S},tilt:{value:new Xe}},s=new bt({glslVersion:yt,uniforms:T,fragmentShader:Rt,vertexShader:`precision highp float;in vec3 position;out vec2 uv;
          void main(){uv=vec2(position.x,-position.y)*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`});O.add(new xt(N,s)),W=(Y,te,w)=>{T.tilt.value.set(Y,te),T.mode.value=w},U=()=>{s.dispose(),_.dispose(),E.dispose()}}else{E.colorSpace=kt;const _=new ft(v,l,E,P.cardSpec,P.foilProfile,P.id,t,n),T=lt(v.subtitle),s=_.mesh.material;!s.defines.ENGLISH_PRINT&&!s.defines.DIGITAL_PRINT&&!s.defines.INK_PRINT&&!s.defines.GENERAL_PRINT&&(s.uniforms.uAccent.value=$e({card:v,set:P,index:S}).accent),s.defines.DUEL_PRINT&&(q=s.uniforms.uPress.value,i?.(s)),s.defines.MANA_PRINT&&(q=s.uniforms.uPress.value,h?.(s));const Y=s.defines.RIFT_PRINT?k?.(s):void 0,te=s.uniforms.uBookPlate.value,w=Y&&v.riftInk&&gt(v.id)?ut(v.id,v.riftInk,!1,!0)?.texture:void 0,oe=s.defines.GENERAL_PRINT?r?.(s,v.id):void 0,$=s.uniforms.uSurface.value,pe=new Xe,he=s.uniforms.uModern.value;_.mesh.scale.set(2/_.dims.width,2/_.dims.height,1),O.add(_.mesh),W=(ve,be,A)=>{_.updateOpticalState(ve/3.12,be/2.85,0,0,T),s.uniforms.uModern.value=A===5&&!g?0:he,s.uniforms.uSurface.value=A===5?pe:$,s.uniforms.uCompare.value=A===5&&!s.defines.DIGITAL_PRINT&&!s.defines.INK_PRINT&&!s.defines.GENERAL_PRINT&&!s.defines.DUEL_PRINT&&!s.defines.MANA_PRINT?4:A,s.defines.RIFT_PRINT&&(s.uniforms.uCompare.value=A===5&&Y?Y:A===4&&s.uniforms.uPress.value.x===0?8:A,w&&(s.uniforms.uBookPlate.value=A===5?w:te)),oe?.use(A===5),s.uniforms.uProof151&&(s.uniforms.uProof151.value=A===5?4:A),s.uniforms.uPaper.value.z=+(A===0)},U=()=>{w&&(s.uniforms.uBookPlate.value=te,w.dispose()),oe?.dispose(),_.dispose(),E.dispose()}}return j=NaN,H}function le(v,P,S){if(!(v===j&&P===X&&S===B)){if(W(v,P,S),c&&(z.clear(!0,!1,!1),c=!1),z.render(O,p),I)throw new Error("finish program");j=v,X=P,B=S}}function C(v){q&&(q.x=v,j=NaN)}return{fit:Z,show:J,draw:le,impression:C,invalidate:()=>{j=NaN}}}const Oe='<svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg>',Gt='<svg viewBox="0 0 30 30"><path d="m15 2 13 24H2L15 2Zm0 0-3 18-10 6m10-6 16 6-13-13"/></svg>',Mt=[["all","全弹"],["T4","T4"],["T3","T3"],["T2","T2"],["T1","T1"]],we=(f,g=-1,t=1)=>Math.min(t,Math.max(g,f)),Lt={198:"妙蛙花 ex",199:"喷火龙 ex",200:"水箭龟 ex",201:"胡地 ex",202:"闪电鸟",203:"莉佳的招待",204:"坂木的威严",205:"梦幻 ex",206:"宝可梦交替",207:"基本超能量"},Et=`
  <header><button id="leave" aria-label="回到开卡台">${Oe}回馆</button><h1>${Gt}工艺鉴赏室</h1>
    <button id="bare" aria-label="按住看原画"><svg viewBox="0 0 26 22"><path d="M1 11Q13 -6 25 11Q13 28 1 11Z"/><circle cx="13" cy="11" r="3.8"/></svg>原画</button></header>
  <div class="a-picker"><label><span id="collection"></span><select id="shelf" aria-label="选择系列"></select></label>
    <label id="filter-box"><span id="range"></span><select id="filter" aria-label="选择版式或等级"></select></label></div>
  <div id="light"><div id="print"><canvas></canvas><img id="paper" alt="" hidden></div>
    <button id="status" hidden></button>
  </div>
  <div class="a-caption">
    <button id="prev" aria-label="上一张">${Oe}</button>
    <label><strong id="title"></strong><small id="folio"></small><select id="list" aria-label="选择卡牌"></select></label>
    <button id="next" aria-label="下一张">${Oe}</button>
  </div>
  <div id="impressions" role="group" aria-label="同卡印次"></div>
  <div id="finishes"></div>
  <footer>
    <button id="play" aria-pressed="false"></button>
    <button id="zoom" aria-pressed="false"></button>
    <button id="reset"><svg viewBox="0 0 24 24"><path d="M4 10a8.4 8.4 0 1 1 1 7M4 4v7h7"/></svg>回正</button>
  </footer>`,re=new Map;function Ue(f,g){const t=re.get(f);if(t)return re.delete(f),re.set(f,t),Promise.resolve(t);const n=new Image;n.crossOrigin="anonymous",n.decoding="async";const r=()=>n.removeAttribute("src");return g.addEventListener("abort",r,{once:!0}),n.src=f,n.decode().then(()=>(g.aborted||(re.set(f,n),re.size>3&&re.delete(re.keys().next().value)),n)).finally(()=>g.removeEventListener("abort",r))}async function Bt(f,g){const t=await g.loadCatalog(),n=new Map(t.franchises.flatMap(e=>e.sets).map(e=>[e.id,e])),r=new URLSearchParams(location.search),i=e=>f.querySelector("#"+e);f.innerHTML='<main class="atelier">'+Et+"</main>",document.title="工艺鉴赏室 · PrismPack";const k=i("light"),h=i("print"),y=f.querySelector("canvas"),x=i("paper"),z=i("status"),c=i("shelf"),p=i("filter"),l=i("list"),N=i("finishes");c.add(new Option("宝可梦 151 · 英文版","151"));const O=i("impressions");c.add(new Option("万智牌 · 工艺选藏","mana")),c.add(new Option("符文战场 · 工艺选藏","rift")),c.add(new Option("符文战场 · 签名全鉴","rift-signed")),c.add(new Option("游戏王 · 工艺选藏","duel")),c.add(new Option("三国杀 · 工艺选藏","sgs")),c.add(new Option("三国杀 · T4 全鉴","sgs-glory")),c.add(new Option("三国杀 · 珠联璧合","sgs-pairs")),c.add(new Option("精修选藏","studio")),c.add(new Option("数码宝贝 · 工艺选藏","digital")),c.add(new Option("三界对照","contrast")),c.add(new Option("洛卡纳 · 十四章","ink")),c.add(new Option("洛卡纳 · Iconic","ink-icon")),c.add(new Option("洛卡纳 · 横版地点","ink-wide")),c.add(new Option("洛卡纳 · 印刷与墨色","ink-press"));for(const e of t.franchises){const o=document.createElement("optgroup");o.label=e.name;for(const m of e.sets)m.id!==Le&&o.append(new Option(m.name,m.id));o.children.length&&c.append(o)}let U=[],W=[],q,j,X=0,B=0,I,Z=0,J=0,le=0,C=4,v=!1,P=!1,S=!1,ee=0,D=0,H=!1,E=.5,_=.5,T,s=0,Y=1,te=1,w,oe=0;const $=r.get("vs"),pe=$==="31"?await ae(()=>import("./Silk31-maZxSazw.js"),[],import.meta.url).then(e=>e.compare31).catch(()=>{}):$==="30"?await ae(()=>import("./Silk30-DqQ6n5Ww.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url).then(e=>e.compare30).catch(()=>{}):$==="20"?await ae(()=>import("./Silk20-B5-UqpT2.js"),__vite__mapDeps([7,0,1,2,3,4,5,6,8]),import.meta.url).then(e=>e.compare20).catch(()=>{}):$==="19"?await ae(()=>import("./Silk19-D8ptV5GU.js"),__vite__mapDeps([9,1,2,3,4,5,6,8]),import.meta.url).then(e=>e.compare19).catch(()=>{}):void 0,he=$==="34"?await ae(()=>import("./Mana34-Dk258wbo.js"),__vite__mapDeps([10,1,2,3,4,5,6]),import.meta.url).then(e=>e.compare34).catch(()=>{}):void 0,ve=$==="33"?await ae(()=>import("./Rift33-Bv9UbFA8.js"),__vite__mapDeps([11,1,2,3,4,5,6]),import.meta.url).then(e=>e.compare33).catch(()=>{}):$==="32"?await ae(()=>import("./Rift32-cjn_nguy.js"),__vite__mapDeps([12,1,2,3,4,5,6]),import.meta.url).then(e=>e.compare32).catch(()=>{}):void 0,be=$==="21"?await ae(()=>import("./Duel21-mTgokubD.js"),__vite__mapDeps([13,1,2,3,4,5,6]),import.meta.url).then(e=>e.compare21).catch(()=>{}):void 0;try{I=_t(y,r.get("vs")==="15",r.get("vs")==="16",["17","18"].includes(r.get("vs")||""),pe,be,ve,he)}catch{I=void 0}function A(){I=void 0,y.hidden=!0,x.hidden=!1,w&&(x.src=w.image.src),O.replaceChildren(),N.textContent="当前设备仅能查看原画"}let Pe=0;function ce(){Pe||H||document.hidden||(Pe=requestAnimationFrame(()=>{Pe=0,!(P&&!v||T)&&(I?.invalidate(),ne())}))}function ye(){const e=ct(q?.card.subtitle),o=w?e?w.image.naturalHeight/w.image.naturalWidth:w.image.naturalWidth/w.image.naturalHeight:.716;x.style.transform=e?"rotate(-90deg) scale("+1/o+","+o+")":"",s=dt(q?.card.subtitle);const m=Math.max(1,Math.floor(s?Math.min(k.clientWidth*.91,k.clientHeight*.89/o,760):Math.min(k.clientHeight*.925,k.clientWidth*.848/o,760))),u=Math.max(1,Math.round(m*o));Y=s?m:u,te=s?u:m,h.style.width=u+"px",h.style.height=m+"px",I?.fit(u,m,S),ne(),ce()}function Te(){if(I&&w&&!H)try{I.draw(Z,J,v?0:C)}catch{A()}const e=S?2.07:1;h.style.transform="perspective("+Math.round(Math.max(Y,te)*3.2)+"px) translate3d("+(.5-E)*e*Y+"px,"+(.5-_)*e*te+"px,0) rotateX("+-J*23+"deg) rotateY("+Z*27+"deg) rotateZ("+s*90+"deg) scale("+e+")"}function Ke(e){if(ee=0,!(document.hidden||H||!w)){if(P&&!v&&!T){le+=Math.min(52,D?e-D:0)*.00108;const o=1-Math.exp(-Math.min(52,D?e-D:16)/88);Z+=o*(.84*Math.sin(le)-Z),J+=o*(.57*Math.sin(2*le+.35)-J),ne()}D=e,Te()}}function ne(){!ee&&!document.hidden&&!H&&(ee=requestAnimationFrame(Ke))}function xe(e){P=e,D=0,i("play").innerHTML=P?'<svg viewBox="0 0 20 20"><path d="M7 4v12m6-12v12"/></svg>暂停':'<svg viewBox="0 0 20 20"><path d="M5 3v14l12-7Z"/></svg>自动转动',i("play").setAttribute("aria-pressed",String(P)),ne(),P||ce()}function ke(e){S=e,E=_=.5,i("zoom").innerHTML='<svg viewBox="0 0 22 22"><circle cx="9" cy="9" r="6.7"/><path d="m14 14 6 6M6 9h6'+(S?"":"M9 6v6")+'"/></svg>'+(S?"还原":"放大"),i("zoom").setAttribute("aria-pressed",String(S)),ye()}function Re(){v=!1,T=void 0,i("bare").classList.remove("held"),D=0,ne(),ce()}k.onpointerdown=e=>{!e.isPrimary||!w||e.target===z||(xe(!1),k.setPointerCapture(e.pointerId),T={id:e.pointerId,x:e.clientX,y:e.clientY,ox:S?E:Z,oy:S?_:J})},k.onpointermove=e=>{if(!T||T.id!==e.pointerId)return;const o=(e.clientX-T.x)/Y,m=(e.clientY-T.y)/te;S?(E=we(T.ox-o/2.07,.225,.775),_=we(T.oy-m/2.07,.22,.78)):(Z=we(T.ox+o*2.55),J=we(T.oy+m*2.45)),ne()},k.onpointerup=k.onpointercancel=k.onlostpointercapture=()=>{T=void 0,ce()},i("bare").onpointerdown=e=>{i("bare").setPointerCapture(e.pointerId),v=!0,i("bare").classList.add("held"),ne(),ce()},i("bare").onpointerup=i("bare").onpointercancel=i("bare").onlostpointercapture=Re,i("bare").oncontextmenu=e=>e.preventDefault(),i("play").onclick=()=>xe(!P),i("zoom").onclick=()=>ke(!S),i("reset").onclick=()=>{xe(!1),Z=J=le=0,ke(!1)},i("leave").onclick=()=>location.replace("./"),document.addEventListener("visibilitychange",Re),window.addEventListener("blur",Re),new ResizeObserver(ye).observe(k),y.addEventListener("webglcontextlost",e=>{e.preventDefault(),H=!0,y.hidden=!0,w&&(x.src=w.image.src,x.hidden=!1)}),y.addEventListener("webglcontextrestored",()=>{H=!1,I&&(I.invalidate(),ye(),Te(),I&&(y.hidden=!1,x.hidden=!0))});function ze(e){C=e;for(const o of N.querySelectorAll("button"))o.setAttribute("aria-pressed",String(Number(o.value)===C));ne(),ce()}function qe(e){const o=$e(e),{layers:m,compare14:u,compare15:G,compare16:M}=o,b=r.get("vs"),a="duel"in o?o.duel:void 0,d="mana"in o?o.mana:void 0,V=!!he&&!!d&&d.process>0||!!ve&&"rift"in o&&(b!=="33"||o.rift?.sign)||!!be&&!!a||b==="14"&&u||b==="15"&&G||b==="16"&&M||(b==="18"||!!pe)&&"compare18"in o&&o.compare18&&(b!=="30"||e.card.rarity==="T3"||e.card.id==="sgs:SGS:ol-c12d9c4ce969cc:zh::")||b==="17"&&"compare17"in o&&o.compare17;!V&&C===5&&(C=4),N.replaceChildren();function F(L,R,Se){const K=document.createElement("button");return K.type="button",K.value=String(R),K.innerHTML='<i class="'+Se+'"></i><span></span>',K.lastElementChild.textContent=L,K.onclick=()=>ze(R),N.append(K),K}if(!m.length){F(a?"平印":"普通版",4,"plain"),fe.get("reverse")?.rows.some(L=>L.card.id===e.card.id)&&(F("看逆闪",-1,"mixed").onclick=()=>{p.value="reverse",_e(e.card.id)}),ze(4);return}F("原画",0,"plain");const se=(!!a||!!d)&&m.length===1;m.forEach((L,R)=>F(L,se?4:R+1,/柔光纸|纸面|纸纹/.test(L)?"paper-stock":/金属|银|钢|镜面/.test(L)?"alloy":/釉|朱漆|亮墨/.test(L)?"gloss":/细格/.test(L)?"grid":/欧泊|偏光|虹箔/.test(L)?"opal":/金|铜/.test(L)?"gold":/纹|刻|压|雕/.test(L)?"relief":/闪|砂/.test(L)?"fleck":"pearl")),se||F(d?"成品":"复合",4,"mixed"),V&&F("旧版",5,"previous"),ze(C>=1&&C<=3&&(se||C>m.length)?4:C)}function Be(e){const o=Ce(e.set.id,e.card.id);return e.set.foilProfile==="yugioh_ocg"||e.set.foilProfile==="mtg_alpha"?e.card.name.split(" · ")[0]||e.card.name:e.set.foilProfile==="riftbound_hex"?(e.card.name.split(" · ")[0]||e.card.name).replace(/ \((Overnumbered|Signature|Alternate Art)\)$/i,""):e.card.inks?.length?e.card.name.split(" · ")[0]||e.card.name:me[e.index]?.[3]??(o?Lt[o]:void 0)??e.card.name}function de(e){return e.serial.split("/")[0]||e.id}function De(e){clearTimeout(oe),h.style.opacity=".16",z.textContent="未能取回卡面 · 重试",z.hidden=!1,z.disabled=!1,z.onclick=e}function Ve(){clearTimeout(oe),z.hidden=!0,oe=window.setTimeout(()=>{z.textContent="取卡中",z.hidden=!1,z.disabled=!0,h.style.opacity=w?".20":"0",N.style.visibility="hidden"},w?160:0)}function Qe(e,o,m){O.replaceChildren();const u=e.set.foilProfile==="mtg_alpha"&&e.index<0;if(!u&&e.set.foilProfile!=="yugioh_ocg"){history.replaceState(null,"","?"+o);return}const G=u?We(e.card):He(e.card),M=a=>"source"in a?a.source:a.code;function b(a){i("folio").textContent=[e.card.rarity,de(e.card),a.label].join(" · "),G.options.length>1&&o.set("finish",M(a));for(const d of O.querySelectorAll("button"))d.setAttribute("aria-pressed",String(d.value===M(a)));history.replaceState(null,"","?"+o)}if(G.options.length>1)for(const a of G.options){const d=document.createElement("button");d.type="button",d.textContent="source"in a?a.label:a.code,d.value=M(a),d.setAttribute("aria-label","source"in a?a.label:a.code+" "+a.label),d.onclick=()=>{m!==X||!I||d.getAttribute("aria-pressed")==="true"||(q={...e,card:"source"in a?{...e.card,manaFinish:a.key}:{...e.card,duelFinish:a.key}},I.impression(a.process),b(a),C>0&&C<4&&(C=4),qe(q))},O.append(d)}b(G)}let Ie=r.get("finish");async function ie(e){const o=Ae.get(c.value),m=o?.length??U.length;if(!m)return;const u=++X;j?.abort();const G=j=new AbortController,M=setTimeout(()=>G.abort(),18e3);B=(e+m)%m,l.value=String(B),Ve();try{const b=o?.[B];let a=U[B];if(b){const Q=n.get(b[0]),ue=(await g.loadSet(Q)).cards.find(Me=>Me.id===b[1]);if(u!==X)return;if(!ue)throw new Error(b[1]);g.trimSets(3),a={card:ue,set:Q,index:Fe(Q.id,ue.id)}}if(a.set.foilProfile==="yugioh_ocg"){const Q=He(a.card),ue=Q.options.find(Me=>Me.code===(Ie||b?.[3]));a={...a,card:{...a.card,duelFinish:ue?.key??Q.key}}}if(a.set.foilProfile==="mtg_alpha"&&c.value!=="studio"){const Q=Ie||b?.[3]||p.value.split("-")[0];a={...a,index:-1,card:Tt(a.card,Q)}}Ie=null;const{card:d,set:V,index:F}=a,se=d.rarity+"   ·   "+(b&&d.inks?"第 "+Number(V.code)+" 章  № "+de(d):c.value==="studio"?V.name.split(" · ")[0]:"№ "+de(d))+"     "+(B+1)+" / "+m,L=new URLSearchParams({atelier:c.value,card:Ce(V.id,d.id)?.toString()??d.id}),R=r.get("vs");(R==="14"||R==="15"||R==="16"||R==="17"||R==="18"||R==="19"||R==="20"||R==="21"||R==="30"||R==="31"||R==="32"||R==="33"||R==="34")&&L.set("vs",R),p.value!=="all"&&L.set("filter",p.value);const Se=(d.id==="swsh7-215"||d.id==="bt9-016-p2")&&d.lacquerPlate?void 0:me[F]?.[2],[K,Ze]=await Promise.all([Ue(d.artUrl,G.signal),Se?Ue("./atelier/"+Se+".png",G.signal):void 0]);if(u!==X)return;if(clearTimeout(oe),i("title").textContent=b?.[2]??Be(a),i("folio").textContent=se,w={image:K,die:Ze},q=a,Qe(a,L,u),qe(a),S?ke(!1):ye(),I){const Q=I.show(a,w);try{Te(),I?.invalidate()}finally{Q()}}else A();H&&(x.src=K.src,x.hidden=!1),z.hidden=!0,h.style.opacity="1",N.style.visibility="",h.dataset.card=q.card.id,ne()}catch(b){u===X&&(console.warn("卡面",B,b),De(()=>void ie(e)))}finally{clearTimeout(M)}}let fe=Ne([]);function _e(e=null){const o=p.value;i("range").textContent=p.selectedOptions[0]?.textContent??"全弹",U=fe.get(o)?.rows??W.filter(({card:u})=>o==="all"||o===u.rarity),l.replaceChildren(...U.map((u,G)=>new Option(de(u.card)+"  "+(u.card.inks?u.card.name:Be(u))+" · "+u.card.rarity,String(G))));const m=U.findIndex(({card:u})=>u.id===e||e!==null&&de(u)===e||u.id==="sv3pt5-"+e);ie(Math.max(m,0))}async function Ge(e=null,o="all"){const m=++X,u=c.value;j?.abort(),Ve(),i("collection").textContent=c.selectedOptions[0].text;const G=Ae.get(u);if(i("filter-box").hidden=u==="studio"||!!G,U=[],l.replaceChildren(),p.disabled=!0,G){W=[],fe=Ne([]),p.replaceChildren(new Option("选藏","all")),l.replaceChildren(...G.map(([,,M],b)=>new Option(M,String(b)))),await ie(Math.max(0,G.findIndex(([,M])=>M===e)));return}try{let M;const b=async a=>(await g.loadSet(a)).cards;if(u==="studio")M=await Promise.all(me.map(async([a,d],V)=>{const F=n.get(a);return{set:F,card:(await b(F)).find(se=>se.id===d),index:V}}));else{const a=n.get(u==="151"?Le:u);M=(await b(a)).map(V=>({card:V,set:a,index:Fe(a.id,V.id)}))}if(m!==X)return;W=M,p.disabled=!1,g.trimSets(6),fe=Ne(u==="studio"?[]:W),p.replaceChildren(...Mt.filter(([a])=>a==="all"||W.some(({card:d})=>d.rarity===a)).map(([a,d])=>new Option(d,a)));for(const[a,{title:d,rows:V}]of fe)(V.length<W.length||a===o||a==="book-T4"||a.startsWith("duel-"))&&p.add(new Option(d,a));Array.from(p.options).some(a=>a.value===o)&&(p.value=o),_e(e)}catch(M){m===X&&(console.warn("系列",M),De(()=>void Ge(e,o)))}}i("prev").onclick=()=>void ie(B-1),i("next").onclick=()=>void ie(B+1),l.onchange=()=>void ie(Number(l.value)),p.onchange=()=>{p.disabled||_e(q?.card.id)},c.onchange=()=>void Ge(),window.onkeydown=e=>{e.target instanceof HTMLSelectElement||(e.key==="ArrowLeft"&&ie(B-1),e.key==="ArrowRight"&&ie(B+1),e.key==="Escape"&&i("reset").click())};const ge=r.get("atelier")||"151";c.value=ge==="studio"||Ae.has(ge)||n.has(ge)&&ge!==Le?ge:"151",xe(!1),ke(!1),document.getElementById("startup-curtain")?.remove(),await Ge(r.get("card")??(c.value==="151"?"199":null),r.get("filter")||"all")}export{Bt as openAtelier};
