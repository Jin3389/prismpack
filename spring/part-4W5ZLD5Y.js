var Pf=Object.defineProperty;var If=(i,e,t)=>e in i?Pf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var xt=(i,e,t)=>If(i,typeof e!="symbol"?e+"":e,t);var Qo="169";var Lf=0,kl=1,Uf=2;var eh=1,Df=2,cn=3,Rn=0,Rt=1,Nt=2,Tn=0,Si=1,Ai=2,Ol=3,Bl=4,Nf=5,Wn=100,Ff=101,kf=102,Of=103,Bf=104,zf=200,Hf=201,Vf=202,Gf=203,Ea=204,Ra=205,Wf=206,Xf=207,qf=208,Yf=209,$f=210,Zf=211,Kf=212,Jf=213,jf=214,Ca=0,Pa=1,Ia=2,Ei=3,La=4,Ua=5,Da=6,Na=7,th=0,Qf=1,ed=2,An=0,td=1,nd=2,id=3,rd=4,sd=5,ad=6,od=7;var nh=300,Ri=301,Ci=302,Fa=303,ka=304,Rs=306,er=1e3,Yn=1001,Oa=1002,Et=1003,ld=1004;var yr=1005;var Ft=1006,Ys=1007;var $n=1008;var fn=1009,ih=1010,rh=1011,tr=1012,el=1013,Zn=1014,Qt=1015,fr=1016,tl=1017,nl=1018,Pi=1020,sh=35902,ah=1021,oh=1022,Yt=1023,lh=1024,ch=1025,wi=1026,Ii=1027,il=1028,rl=1029,hh=1030,sl=1031;var al=1033,Yr=33776,$r=33777,Zr=33778,Kr=33779,Ba=35840,za=35841,Ha=35842,Va=35843,Ga=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,$a=37810,Za=37811,Ka=37812,Ja=37813,ja=37814,Qa=37815,eo=37816,to=37817,no=37818,io=37819,ro=37820,so=37821,Jr=36492,ao=36494,oo=36495,uh=36283,lo=36284,co=36285,ho=36286;var Qr=2300,uo=2301,$s=2302,zl=2400,Hl=2401,Vl=2402;var cd=3200,hd=3201;var fh=0,ud=1,Mn="",Jt="srgb",Un="srgb-linear",ol="display-p3",Cs="display-p3-linear",es="linear",nt="srgb",ts="rec709",ns="p3";var ii=7680;var Gl=519,fd=512,dd=513,pd=514,dh=515,md=516,gd=517,vd=518,xd=519,Wl=35044;var Xl="300 es",un=2e3,is=2001,Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ql=1234567,Zi=Math.PI/180,nr=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yt[i&255]+yt[i>>8&255]+yt[i>>16&255]+yt[i>>24&255]+"-"+yt[e&255]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[t&63|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function yd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function _d(i,e,t){return i!==e?(t-i)/(e-i):0}function Ki(i,e,t){return(1-t)*i+t*e}function bd(i,e,t,n){return Ki(i,e,1-Math.exp(-t*n))}function Sd(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Td(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ad(i,e){return i+Math.random()*(e-i)}function Ed(i){return i*(.5-Math.random())}function Rd(i){i!==void 0&&(ql=i);let e=ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cd(i){return i*Zi}function Pd(i){return i*nr}function Id(i){return(i&i-1)===0&&i!==0}function Ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dd(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ps={DEG2RAD:Zi,RAD2DEG:nr,generateUUID:Qn,clamp:gt,euclideanModulo:ll,mapLinear:yd,inverseLerp:_d,lerp:Ki,damp:bd,pingpong:Sd,smoothstep:wd,smootherstep:Md,randInt:Td,randFloat:Ad,randFloatSpread:Ed,seededRandom:Rd,degToRad:Cd,radToDeg:Pd,isPowerOfTwo:Id,ceilPowerOfTwo:Ld,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Dd,normalize:bt,denormalize:xi},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=r[0],p=r[3],m=r[6],A=r[1],_=r[4],w=r[7],U=r[2],R=r[5],E=r[8];return s[0]=a*y+o*A+l*U,s[3]=a*p+o*_+l*R,s[6]=a*m+o*w+l*E,s[1]=c*y+h*A+u*U,s[4]=c*p+h*_+u*R,s[7]=c*m+h*w+u*E,s[2]=f*y+d*A+g*U,s[5]=f*p+d*_+g*R,s[8]=f*m+d*w+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(r*c-h*n)*y,e[2]=(o*n-r*a)*y,e[3]=f*y,e[4]=(h*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Zs.makeScale(e,t)),this}rotate(e){return this.premultiply(Zs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zs=new He;function ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){let i=ir("canvas");return i.style.display="block",i}var Yl={};function jr(i){i in Yl||(Yl[i]=!0,console.warn(i))}function Fd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function kd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Od(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var $l=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zl=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),zi={[Un]:{transfer:es,primaries:ts,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Jt]:{transfer:nt,primaries:ts,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Cs]:{transfer:es,primaries:ns,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Zl),fromReference:i=>i.applyMatrix3($l)},[ol]:{transfer:nt,primaries:ns,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Zl),fromReference:i=>i.applyMatrix3($l).convertLinearToSRGB()}},Bd=new Set([Un,Cs]),Je={enabled:!0,_workingColorSpace:Un,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=zi[e].toReference,r=zi[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return zi[i].primaries},getTransfer:function(i){return i===Mn?es:zi[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(zi[e].luminanceCoefficients)}};function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ri,fo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ri===void 0&&(ri=ir("canvas")),ri.width=e.width,ri.height=e.height;let n=ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Mi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Js(r[a].image)):s.push(Js(r[a]))}else s=Js(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Js(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hd=0,wt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,r=Yn,s=Ft,a=$n,o=Yt,l=fn,c=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Qn(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=nh;wt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,w=(d+1)/2,U=(m+1)/2,R=(h+f)/4,E=(u+y)/4,N=(g+p)/4;return _>w&&_>U?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=R/n,s=E/n):w>U?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=R/r,s=N/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=E/s,r=N/s),this.set(n,r,s,t),this}let A=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(p-g)/A,this.y=(u-y)/A,this.z=(f-h)/A,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends Cn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new wt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new rs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ss=class extends wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],g=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let p=1-o,m=l*f+c*d+h*g+u*y,A=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let U=Math.sqrt(_),R=Math.atan2(U,m*A);p=Math.sin(p*R)/U,o=Math.sin(o*R)/U}let w=o*A;if(l=l*p+f*w,c=c*p+d*w,h=h*p+g*w,u=u*p+y*w,p===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return js.copy(this).projectOnVector(e),this.sub(js)}reflect(e){return this.sub(js.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},js=new L,Kl=new Pn,pn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wt):Wt.fromBufferAttribute(s,a),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hi),br.subVectors(this.max,Hi),si.subVectors(e.a,Hi),ai.subVectors(e.b,Hi),oi.subVectors(e.c,Hi),xn.subVectors(ai,si),yn.subVectors(oi,ai),kn.subVectors(si,oi);let t=[0,-xn.z,xn.y,0,-yn.z,yn.y,0,-kn.z,kn.y,xn.z,0,-xn.x,yn.z,0,-yn.x,kn.z,0,-kn.x,-xn.y,xn.x,0,-yn.y,yn.x,0,-kn.y,kn.x,0];return!Qs(t,si,ai,oi,br)||(t=[1,0,0,0,1,0,0,0,1],!Qs(t,si,ai,oi,br))?!1:(Sr.crossVectors(xn,yn),t=[Sr.x,Sr.y,Sr.z],Qs(t,si,ai,oi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},rn=[new L,new L,new L,new L,new L,new L,new L,new L],Wt=new L,_r=new pn,si=new L,ai=new L,oi=new L,xn=new L,yn=new L,kn=new L,Hi=new L,br=new L,Sr=new L,On=new L;function Qs(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){On.fromArray(i,s);let o=r.x*Math.abs(On.x)+r.y*Math.abs(On.y)+r.z*Math.abs(On.z),l=e.dot(On),c=t.dot(On),h=n.dot(On);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vd=new pn,Vi=new L,ea=new L,In=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vi.subVectors(e,this.center);let t=Vi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Vi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vi.copy(e.center).add(ea)),this.expandByPoint(Vi.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},sn=new L,ta=new L,wr=new L,_n=new L,na=new L,Mr=new L,ia=new L,as=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sn.copy(this.origin).addScaledVector(this.direction,t),sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ta.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),_n.copy(this.origin).sub(ta);let s=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=_n.dot(this.direction),l=-_n.dot(wr),c=_n.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ta).addScaledVector(wr,f),d}intersectSphere(e,t){sn.subVectors(e.center,this.origin);let n=sn.dot(this.direction),r=sn.dot(sn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sn)!==null}intersectTriangle(e,t,n,r,s){na.subVectors(t,e),Mr.subVectors(n,e),ia.crossVectors(na,Mr);let a=this.direction.dot(ia),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_n.subVectors(this.origin,e);let l=o*this.direction.dot(Mr.crossVectors(_n,Mr));if(l<0)return null;let c=o*this.direction.dot(na.cross(_n));if(c<0||l+c>a)return null;let h=-o*_n.dot(ia);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,f,d,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,f,d,g,y,p)}set(e,t,n,r,s,a,o,l,c,h,u,f,d,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/li.setFromMatrixColumn(e,0).length(),s=1/li.setFromMatrixColumn(e,1).length(),a=1/li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f+y*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f-y*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,y=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Wd)}lookAt(e,t,n){let r=this.elements;return Lt.subVectors(e,t),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),bn.crossVectors(n,Lt),bn.lengthSq()===0&&(Math.abs(n.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),bn.crossVectors(n,Lt)),bn.normalize(),Tr.crossVectors(Lt,bn),r[0]=bn.x,r[4]=Tr.x,r[8]=Lt.x,r[1]=bn.y,r[5]=Tr.y,r[9]=Lt.y,r[2]=bn.z,r[6]=Tr.z,r[10]=Lt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],A=n[3],_=n[7],w=n[11],U=n[15],R=r[0],E=r[4],N=r[8],Q=r[12],v=r[1],S=r[5],G=r[9],B=r[13],z=r[2],K=r[6],k=r[10],j=r[14],H=r[3],re=r[7],ue=r[11],fe=r[15];return s[0]=a*R+o*v+l*z+c*H,s[4]=a*E+o*S+l*K+c*re,s[8]=a*N+o*G+l*k+c*ue,s[12]=a*Q+o*B+l*j+c*fe,s[1]=h*R+u*v+f*z+d*H,s[5]=h*E+u*S+f*K+d*re,s[9]=h*N+u*G+f*k+d*ue,s[13]=h*Q+u*B+f*j+d*fe,s[2]=g*R+y*v+p*z+m*H,s[6]=g*E+y*S+p*K+m*re,s[10]=g*N+y*G+p*k+m*ue,s[14]=g*Q+y*B+p*j+m*fe,s[3]=A*R+_*v+w*z+U*H,s[7]=A*E+_*S+w*K+U*re,s[11]=A*N+_*G+w*k+U*ue,s[15]=A*Q+_*B+w*j+U*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+s*l*u-r*c*u-s*o*f+n*c*f+r*o*d-n*l*d)+y*(+t*l*d-t*c*f+s*a*f-r*a*d+r*c*h-s*l*h)+p*(+t*c*u-t*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+m*(-r*o*h-t*l*u+t*o*f+r*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],p=e[14],m=e[15],A=u*p*c-y*f*c+y*l*d-o*p*d-u*l*m+o*f*m,_=g*f*c-h*p*c-g*l*d+a*p*d+h*l*m-a*f*m,w=h*y*c-g*u*c+g*o*d-a*y*d-h*o*m+a*u*m,U=g*u*l-h*y*l-g*o*f+a*y*f+h*o*p-a*u*p,R=t*A+n*_+r*w+s*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return e[0]=A*E,e[1]=(y*f*s-u*p*s-y*r*d+n*p*d+u*r*m-n*f*m)*E,e[2]=(o*p*s-y*l*s+y*r*c-n*p*c-o*r*m+n*l*m)*E,e[3]=(u*l*s-o*f*s-u*r*c+n*f*c+o*r*d-n*l*d)*E,e[4]=_*E,e[5]=(h*p*s-g*f*s+g*r*d-t*p*d-h*r*m+t*f*m)*E,e[6]=(g*l*s-a*p*s-g*r*c+t*p*c+a*r*m-t*l*m)*E,e[7]=(a*f*s-h*l*s+h*r*c-t*f*c-a*r*d+t*l*d)*E,e[8]=w*E,e[9]=(g*u*s-h*y*s-g*n*d+t*y*d+h*n*m-t*u*m)*E,e[10]=(a*y*s-g*o*s+g*n*c-t*y*c-a*n*m+t*o*m)*E,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*d-t*o*d)*E,e[12]=U*E,e[13]=(h*y*r-g*u*r+g*n*f-t*y*f-h*n*p+t*u*p)*E,e[14]=(g*o*r-a*y*r-g*n*l+t*y*l+a*n*p-t*o*p)*E,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,y=a*h,p=a*u,m=o*u,A=l*c,_=l*h,w=l*u,U=n.x,R=n.y,E=n.z;return r[0]=(1-(y+m))*U,r[1]=(d+w)*U,r[2]=(g-_)*U,r[3]=0,r[4]=(d-w)*R,r[5]=(1-(f+m))*R,r[6]=(p+A)*R,r[7]=0,r[8]=(g+_)*E,r[9]=(p-A)*E,r[10]=(1-(f+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=li.set(r[0],r[1],r[2]).length(),a=li.set(r[4],r[5],r[6]).length(),o=li.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xt.copy(this);let c=1/s,h=1/a,u=1/o;return Xt.elements[0]*=c,Xt.elements[1]*=c,Xt.elements[2]*=c,Xt.elements[4]*=h,Xt.elements[5]*=h,Xt.elements[6]*=h,Xt.elements[8]*=u,Xt.elements[9]*=u,Xt.elements[10]*=u,t.setFromRotationMatrix(Xt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=un){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r),d,g;if(o===un)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===is)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=un){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),f=(t+e)*c,d=(n+r)*h,g,y;if(o===un)g=(a+s)*u,y=-2*u;else if(o===is)g=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},li=new L,Xt=new et,Gd=new L(0,0,0),Wd=new L(1,1,1),bn=new L,Tr=new L,Lt=new L,Jl=new et,jl=new Pn,en=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xd=0,Ql=new L,ci=new Pn,an=new et,Ar=new L,Gi=new L,qd=new L,Yd=new Pn,ec=new L(1,0,0),tc=new L(0,1,0),nc=new L(0,0,1),ic={type:"added"},$d={type:"removed"},hi={type:"childadded",child:null},ra={type:"childremoved",child:null},Mt=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new en,n=new Pn,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new et},normalMatrix:{value:new He}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(ec,e)}rotateY(e){return this.rotateOnAxis(tc,e)}rotateZ(e){return this.rotateOnAxis(nc,e)}translateOnAxis(e,t){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ec,e)}translateY(e){return this.translateOnAxis(tc,e)}translateZ(e){return this.translateOnAxis(nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(Gi,Ar,this.up):an.lookAt(Ar,Gi,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),ci.setFromRotationMatrix(an),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ic),hi.child=e,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),ra.child=e,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ic),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,Yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Mt.DEFAULT_UP=new L(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=new L,on=new L,sa=new L,ln=new L,ui=new L,fi=new L,rc=new L,aa=new L,oa=new L,la=new L,ca=new st,ha=new st,ua=new st,Xn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qt.subVectors(e,t),r.cross(qt);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){qt.subVectors(r,t),on.subVectors(n,t),sa.subVectors(e,t);let a=qt.dot(qt),o=qt.dot(on),l=qt.dot(sa),c=on.dot(on),h=on.dot(sa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ln.x),l.addScaledVector(a,ln.y),l.addScaledVector(o,ln.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ca.setScalar(0),ha.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,s.x),a.addScaledVector(ha,s.y),a.addScaledVector(ua,s.z),a}static isFrontFacing(e,t,n,r){return qt.subVectors(n,t),on.subVectors(e,t),qt.cross(on).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),on.subVectors(this.a,this.b),qt.cross(on).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ui.subVectors(r,n),fi.subVectors(s,n),aa.subVectors(e,n);let l=ui.dot(aa),c=fi.dot(aa);if(l<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let h=ui.dot(oa),u=fi.dot(oa);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ui,a);la.subVectors(e,s);let d=ui.dot(la),g=fi.dot(la);if(g>=0&&d<=g)return t.copy(s);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(fi,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return rc.subVectors(s,r),o=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(rc,o);let m=1/(p+y+f);return a=y*m,o=f*m,t.copy(n).addScaledVector(ui,a).addScaledVector(fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Er={h:0,s:0,l:0};function fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=ll(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=fa(a,s,e+1/3),this.g=fa(a,s,e),this.b=fa(a,s,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,t=Jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=mh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Je.fromWorkingColorSpace(_t.copy(this),e),Math.round(gt(_t.r*255,0,255))*65536+Math.round(gt(_t.g*255,0,255))*256+Math.round(gt(_t.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(_t.copy(this),t);let n=_t.r,r=_t.g,s=_t.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(_t.copy(this),t),e.r=_t.r,e.g=_t.g,e.b=_t.b,e}getStyle(e=Jt){Je.fromWorkingColorSpace(_t.copy(this),e);let t=_t.r,n=_t.g,r=_t.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Er);let n=Ki(Sn.h,Er.h,t),r=Ki(Sn.s,Er.s,t),s=Ki(Sn.l,Er.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_t=new Ge;Ge.NAMES=mh;var Zd=0,Ln=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Si,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ra,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ls=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new L,Rr=new he,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wl&&(e.usage=this.usage),e}};var sc=class extends Ct{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var cs=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hs=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kd=0,Ot=new et,da=new Mt,di=new L,Ut=new pn,Wi=new pn,mt=new L,$t=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ph(e)?hs:cs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ot.makeRotationFromQuaternion(e),this.applyMatrix4(Ot),this}rotateX(e){return Ot.makeRotationX(e),this.applyMatrix4(Ot),this}rotateY(e){return Ot.makeRotationY(e),this.applyMatrix4(Ot),this}rotateZ(e){return Ot.makeRotationZ(e),this.applyMatrix4(Ot),this}translate(e,t,n){return Ot.makeTranslation(e,t,n),this.applyMatrix4(Ot),this}scale(e,t,n){return Ot.makeScale(e,t,n),this.applyMatrix4(Ot),this}lookAt(e){return da.lookAt(e),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ut.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(mt.addVectors(Ut.min,Wi.min),Ut.expandByPoint(mt),mt.addVectors(Ut.max,Wi.max),Ut.expandByPoint(mt)):(Ut.expandByPoint(Wi.min),Ut.expandByPoint(Wi.max))}Ut.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)mt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(mt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mt.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(e,c),mt.add(di)),r=Math.max(r,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new L,l[N]=new L;let c=new L,h=new L,u=new L,f=new he,d=new he,g=new he,y=new L,p=new L;function m(N,Q,v){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,Q),u.fromBufferAttribute(n,v),f.fromBufferAttribute(s,N),d.fromBufferAttribute(s,Q),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),o[N].add(y),o[Q].add(y),o[v].add(y),l[N].add(p),l[Q].add(p),l[v].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let N=0,Q=A.length;N<Q;++N){let v=A[N],S=v.start,G=v.count;for(let B=S,z=S+G;B<z;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new L,w=new L,U=new L,R=new L;function E(N){U.fromBufferAttribute(r,N),R.copy(U);let Q=o[N];_.copy(Q),_.sub(U.multiplyScalar(U.dot(Q))).normalize(),w.crossVectors(R,Q);let S=w.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,S)}for(let N=0,Q=A.length;N<Q;++N){let v=A[N],S=v.start,G=v.count;for(let B=S,z=S+G;B<z;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ct(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ac=new et,Bn=new as,Cr=new In,oc=new L,Pr=new L,Ir=new L,Lr=new L,pa=new L,Ur=new L,lc=new L,Dr=new L,it=class extends Mt{constructor(e=new $t,t=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ur.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(pa.fromBufferAttribute(u,e),a?Ur.addScaledVector(pa,h):Ur.addScaledVector(pa.sub(t),h))}t.add(Ur)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Bn.copy(e.ray).recast(e.near),!(Cr.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(Cr,oc)===null||Bn.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(s).invert(),Bn.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],A=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=A,U=_;w<U;w+=3){let R=o.getX(w),E=o.getX(w+1),N=o.getX(w+2);r=Nr(this,m,e,n,c,h,u,R,E,N),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let A=o.getX(p),_=o.getX(p+1),w=o.getX(p+2);r=Nr(this,a,e,n,c,h,u,A,_,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],A=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=A,U=_;w<U;w+=3){let R=w,E=w+1,N=w+2;r=Nr(this,m,e,n,c,h,u,R,E,N),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let A=p,_=p+1,w=p+2;r=Nr(this,a,e,n,c,h,u,A,_,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Jd(i,e,t,n,r,s,a,o){let l;if(e.side===Rt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Rn,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dr);return c<t.near||c>t.far?null:{distance:c,point:Dr.clone(),object:i}}function Nr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Pr),i.getVertexPosition(l,Ir),i.getVertexPosition(c,Lr);let h=Jd(i,e,t,n,Pr,Ir,Lr,lc);if(h){let u=new L;Xn.getBarycoord(lc,Pr,Ir,Lr,u),r&&(h.uv=Xn.getInterpolatedAttribute(r,o,l,c,u,new he)),s&&(h.uv1=Xn.getInterpolatedAttribute(s,o,l,c,u,new he)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Xn.getNormal(Pr,Ir,Lr,f.normal),h.face=f,h.barycoord=u}return h}var rr=class i extends $t{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(y,p,m,A,_,w,U,R,E,N,Q){let v=w/E,S=U/N,G=w/2,B=U/2,z=R/2,K=E+1,k=N+1,j=0,H=0,re=new L;for(let ue=0;ue<k;ue++){let fe=ue*S-B;for(let Be=0;Be<K;Be++){let Ve=Be*v-G;re[y]=Ve*A,re[p]=fe*_,re[m]=z,c.push(re.x,re.y,re.z),re[y]=0,re[p]=0,re[m]=R>0?1:-1,h.push(re.x,re.y,re.z),u.push(Be/E),u.push(1-ue/N),j+=1}}for(let ue=0;ue<N;ue++)for(let fe=0;fe<E;fe++){let Be=f+fe+K*ue,Ve=f+fe+K*(ue+1),W=f+(fe+1)+K*(ue+1),J=f+(fe+1)+K*ue;l.push(Be,Ve,J),l.push(Ve,W,J),H+=6}o.addGroup(d,H,Q),d+=H,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function St(i){let e={};for(let t=0;t<i.length;t++){let n=Li(i[t]);for(let r in n)e[r]=n[r]}return e}function jd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Qd={clone:Li,merge:St},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},us=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=un}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wn=new L,cc=new he,hc=new he,Dt=class extends us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wn.x,wn.y).multiplyScalar(-e/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wn.x,wn.y).multiplyScalar(-e/wn.z)}getViewSize(e,t){return this.getViewBounds(e,cc,hc),t.subVectors(hc,cc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pi=-90,mi=1,go=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dt(pi,mi,e,t);r.layers=this.layers,this.add(r);let s=new Dt(pi,mi,e,t);s.layers=this.layers,this.add(s);let a=new Dt(pi,mi,e,t);a.layers=this.layers,this.add(a);let o=new Dt(pi,mi,e,t);o.layers=this.layers,this.add(o);let l=new Dt(pi,mi,e,t);l.layers=this.layers,this.add(l);let c=new Dt(pi,mi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fs=class extends wt{constructor(e,t,n,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ri,super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vo=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ft}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rr(5,5,5),s=new lt({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:Tn});s.uniforms.tEquirect.value=t;let a=new it(r,s),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=Ft),new go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ma=new L,np=new L,ip=new He,hn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ma.subVectors(n,t).cross(np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ma),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ip.getNormalMatrix(e),r=this.coplanarPoint(ma).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zn=new In,Fr=new L,sr=class{constructor(e=new hn,t=new hn,n=new hn,r=new hn,s=new hn,a=new hn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],y=r[10],p=r[11],m=r[12],A=r[13],_=r[14],w=r[15];if(n[0].setComponents(l-s,f-c,p-d,w-m).normalize(),n[1].setComponents(l+s,f+c,p+d,w+m).normalize(),n[2].setComponents(l+a,f+h,p+g,w+A).normalize(),n[3].setComponents(l-a,f-h,p-g,w-A).normalize(),n[4].setComponents(l-o,f-u,p-y,w-_).normalize(),t===un)n[5].setComponents(l+o,f+u,p+y,w+_).normalize();else if(t===is)n[5].setComponents(o,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(e){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fr.x=r.normal.x>0?e.max.x:e.min.x,Fr.y=r.normal.y>0?e.max.y:e.min.y,Fr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function rp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ui=class i extends $t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let A=m*f-a;for(let _=0;_<c;_++){let w=_*u-s;g.push(w,-A,0),y.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){let _=A+c*m,w=A+c*(m+1),U=A+1+c*(m+1),R=A+1+c*m;d.push(_,w,R),d.push(w,U,R)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Rp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Jp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ug=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ag=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Fg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:sp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:fp,batching_pars_vertex:dp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:vp,iridescence_fragment:xp,bumpmap_pars_fragment:yp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:wp,color_fragment:Mp,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Ep,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Lp,emissivemap_fragment:Up,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:kp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:Hp,fog_vertex:Vp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Zp,lights_pars_begin:Kp,lights_toon_fragment:jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:rm,lights_fragment_maps:sm,lights_fragment_end:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:vm,morphcolor_vertex:xm,morphnormal_vertex:ym,morphtarget_pars_vertex:_m,morphtarget_vertex:bm,normal_fragment_begin:Sm,normal_fragment_maps:wm,normal_pars_fragment:Mm,normal_pars_vertex:Tm,normal_vertex:Am,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Um,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:km,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Vm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:$m,specularmap_pars_fragment:Zm,tonemapping_fragment:Km,tonemapping_pars_fragment:Jm,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:rg,background_frag:sg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distanceRGBA_vert:fg,distanceRGBA_frag:dg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:vg,meshbasic_vert:xg,meshbasic_frag:yg,meshlambert_vert:_g,meshlambert_frag:bg,meshmatcap_vert:Sg,meshmatcap_frag:wg,meshnormal_vert:Mg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Eg,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Ig,points_vert:Lg,points_frag:Ug,shadow_vert:Dg,shadow_frag:Ng,sprite_vert:Fg,sprite_frag:kg},ce={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},jt={basic:{uniforms:St([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:St([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:St([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:St([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:St([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:St([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:St([ce.points,ce.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:St([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:St([ce.common,ce.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:St([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:St([ce.sprite,ce.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:St([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:St([ce.lights,ce.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};jt.physical={uniforms:St([jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var kr={r:0,b:0,g:0},Hn=new en,Og=new et;function Bg(i,e,t,n,r,s,a){let o=new Ge(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(A){let _=A.isScene===!0?A.background:null;return _&&_.isTexture&&(_=(A.backgroundBlurriness>0?t:e).get(_)),_}function y(A){let _=!1,w=g(A);w===null?m(o,l):w&&w.isColor&&(m(w,1),_=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(A,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===Rs)?(h===void 0&&(h=new it(new rr(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Li(jt.backgroundCube.uniforms),vertexShader:jt.backgroundCube.vertexShader,fragmentShader:jt.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Hn.copy(_.backgroundRotation),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Hn)),h.material.toneMapped=Je.getTransfer(w.colorSpace)!==nt,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new it(new Ui(2,2),new lt({name:"BackgroundMaterial",uniforms:Li(jt.background.uniforms),vertexShader:jt.background.vertexShader,fragmentShader:jt.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(w.colorSpace)!==nt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,_){A.getRGB(kr,gh(i)),n.buffers.color.setClear(kr.r,kr.g,kr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(A,_=1){o.set(A),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(o,l)},render:y,addToRenderList:p}}function zg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(v,S,G,B,z){let K=!1,k=u(B,G,S);s!==k&&(s=k,c(s.object)),K=d(v,B,G,z),K&&g(v,B,G,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(v,S,G,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,S,G){let B=G.wireframe===!0,z=n[v.id];z===void 0&&(z={},n[v.id]=z);let K=z[S.id];K===void 0&&(K={},z[S.id]=K);let k=K[B];return k===void 0&&(k=f(l()),K[B]=k),k}function f(v){let S=[],G=[],B=[];for(let z=0;z<t;z++)S[z]=0,G[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:G,attributeDivisors:B,object:v,attributes:{},index:null}}function d(v,S,G,B){let z=s.attributes,K=S.attributes,k=0,j=G.getAttributes();for(let H in j)if(j[H].location>=0){let ue=z[H],fe=K[H];if(fe===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor)),ue===void 0||ue.attribute!==fe||fe&&ue.data!==fe.data)return!0;k++}return s.attributesNum!==k||s.index!==B}function g(v,S,G,B){let z={},K=S.attributes,k=0,j=G.getAttributes();for(let H in j)if(j[H].location>=0){let ue=K[H];ue===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor));let fe={};fe.attribute=ue,ue&&ue.data&&(fe.data=ue.data),z[H]=fe,k++}s.attributes=z,s.attributesNum=k,s.index=B}function y(){let v=s.newAttributes;for(let S=0,G=v.length;S<G;S++)v[S]=0}function p(v){m(v,0)}function m(v,S){let G=s.newAttributes,B=s.enabledAttributes,z=s.attributeDivisors;G[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),z[v]!==S&&(i.vertexAttribDivisor(v,S),z[v]=S)}function A(){let v=s.newAttributes,S=s.enabledAttributes;for(let G=0,B=S.length;G<B;G++)S[G]!==v[G]&&(i.disableVertexAttribArray(G),S[G]=0)}function _(v,S,G,B,z,K,k){k===!0?i.vertexAttribIPointer(v,S,G,z,K):i.vertexAttribPointer(v,S,G,B,z,K)}function w(v,S,G,B){y();let z=B.attributes,K=G.getAttributes(),k=S.defaultAttributeValues;for(let j in K){let H=K[j];if(H.location>=0){let re=z[j];if(re===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),re!==void 0){let ue=re.normalized,fe=re.itemSize,Be=e.get(re);if(Be===void 0)continue;let Ve=Be.buffer,W=Be.type,J=Be.bytesPerElement,me=W===i.INT||W===i.UNSIGNED_INT||re.gpuType===el;if(re.isInterleavedBufferAttribute){let se=re.data,Ie=se.stride,Pe=re.offset;if(se.isInstancedInterleavedBuffer){for(let De=0;De<H.locationSize;De++)m(H.location+De,se.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<H.locationSize;De++)p(H.location+De);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let De=0;De<H.locationSize;De++)_(H.location+De,fe/H.locationSize,W,ue,Ie*J,(Pe+fe/H.locationSize*De)*J,me)}else{if(re.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)m(H.location+se,re.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let se=0;se<H.locationSize;se++)p(H.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let se=0;se<H.locationSize;se++)_(H.location+se,fe/H.locationSize,W,ue,fe*J,fe/H.locationSize*se*J,me)}}else if(k!==void 0){let ue=k[j];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(H.location,ue);break;case 3:i.vertexAttrib3fv(H.location,ue);break;case 4:i.vertexAttrib4fv(H.location,ue);break;default:i.vertexAttrib1fv(H.location,ue)}}}}A()}function U(){N();for(let v in n){let S=n[v];for(let G in S){let B=S[G];for(let z in B)h(B[z].object),delete B[z];delete S[G]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let S=n[v.id];for(let G in S){let B=S[G];for(let z in B)h(B[z].object),delete B[z];delete S[G]}delete n[v.id]}function E(v){for(let S in n){let G=n[S];if(G[v.id]===void 0)continue;let B=G[v.id];for(let z in B)h(B[z].object),delete B[z];delete G[v.id]}}function N(){Q(),a=!0,s!==r&&(s=r,c(s.object))}function Q(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:Q,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:p,disableUnusedAttributes:A}}function Hg(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y];for(let y=0;y<f.length;y++)t.update(g,n,f[y])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==Yt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let N=E===fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qt&&!N)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:A,maxVaryings:_,maxFragmentUniforms:w,vertexTextures:U,maxSamples:R}}function Gg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new hn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let A=s?0:n,_=A*4,w=m.clippingState||null;l.value=w,w=h(g,f,_,d);for(let U=0;U!==_;++U)w[U]=t[U];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=d+y*4,A=f.matrixWorldInverse;o.getNormalMatrix(A),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,w=d;_!==y;++_,w+=4)a.copy(u[_]).applyMatrix4(A,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Wg(i){let e=new WeakMap;function t(a,o){return o===Fa?a.mapping=Ri:o===ka&&(a.mapping=Ci),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fa||o===ka)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new vo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ds=class extends us{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yi=4,uc=[.125,.215,.35,.446,.526,.582],qn=20,ga=new ds,fc=new Ge,va=null,xa=0,ya=0,_a=!1,Gn=(1+Math.sqrt(5))/2,gi=1/Gn,dc=[new L(-Gn,gi,0),new L(Gn,gi,0),new L(-gi,0,Gn),new L(gi,0,Gn),new L(0,Gn,-gi),new L(0,Gn,gi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(va,xa,ya),this._renderer.xr.enabled=_a,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:fr,format:Yt,colorSpace:Un,depthBuffer:!1},r=pc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(s)),this._blurMaterial=qg(s,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,ga)}_sceneToCubeUV(e,t,n,r){let o=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(fc),h.toneMapping=An,h.autoClear=!1;let d=new ls({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),g=new it(new rr,d),y=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,y=!0):(d.color.copy(fc),y=!0);for(let m=0;m<6;m++){let A=m%3;A===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):A===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let _=this._cubeSize;Or(r,A*_,m>2?_:0,_,_),h.setRenderTarget(r),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ri||e.mapping===Ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ga)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=dc[(r-s-1)%dc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new it(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*qn-1),y=s/g,p=isFinite(s)?1+Math.floor(h*y):qn;p>qn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qn}`);let m=[],A=0;for(let E=0;E<qn;++E){let N=E/y,Q=Math.exp(-N*N/2);m.push(Q),E===0?A+=Q:E<p&&(A+=2*Q)}for(let E=0;E<m.length;E++)m[E]=m[E]/A;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let w=this._sizeLods[r],U=3*w*(r>_-yi?r-_+yi:0),R=4*(this._cubeSize-w);Or(t,U,R,3*w,2*w),l.setRenderTarget(t),l.render(u,ga)}};function Xg(i){let e=[],t=[],n=[],r=i,s=i-yi+1+uc.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-yi?l=uc[a-i+yi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,p=2,m=1,A=new Float32Array(y*g*d),_=new Float32Array(p*g*d),w=new Float32Array(m*g*d);for(let R=0;R<d;R++){let E=R%3*2/3-1,N=R>2?0:-1,Q=[E,N,0,E+2/3,N,0,E+2/3,N+1,0,E,N,0,E+2/3,N+1,0,E,N+1,0];A.set(Q,y*g*R),_.set(f,p*g*R);let v=[R,R,R,R,R,R];w.set(v,m*g*R)}let U=new $t;U.setAttribute("position",new Ct(A,y)),U.setAttribute("uv",new Ct(_,p)),U.setAttribute("faceIndex",new Ct(w,m)),e.push(U),r>yi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pc(i,e,t){let n=new dn(i,e,t);return n.texture.mapping=Rs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function qg(i,e,t){let n=new Float32Array(qn),r=new L(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function mc(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function gc(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function cl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Yg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fa||l===ka,h=l===Ri||l===Ci;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ps(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new ps(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function $g(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Zg(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let y=d[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let A=d.array;y=d.version;for(let _=0,w=A.length;_<w;_+=3){let U=A[_+0],R=A[_+1],E=A[_+2];f.push(U,R,R,E,E,U)}}else if(g!==void 0){let A=g.array;y=g.version;for(let _=0,w=A.length/3-1;_<w;_+=3){let U=_+0,R=_+1,E=_+2;f.push(U,R,R,E,E,U)}}else return;let p=new(ph(f)?hs:cs)(f,1);p.version=y;let m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Kg(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function u(f,d,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,y,0,g);let m=0;for(let A=0;A<g;A++)m+=d[A];for(let A=0;A<y.length;A++)t.update(m,n,y[A])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function jg(i,e,t){let n=new WeakMap,r=new st;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let Q=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",Q)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let w=o.attributes.position.count*_,U=1;w>e.maxTextureSize&&(U=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let R=new Float32Array(w*U*4*u),E=new ss(R,w,U,u);E.type=Qt,E.needsUpdate=!0;let N=_*4;for(let v=0;v<u;v++){let S=p[v],G=m[v],B=A[v],z=w*U*4*v;for(let K=0;K<S.count;K++){let k=K*N;d===!0&&(r.fromBufferAttribute(S,K),R[z+k+0]=r.x,R[z+k+1]=r.y,R[z+k+2]=r.z,R[z+k+3]=0),g===!0&&(r.fromBufferAttribute(G,K),R[z+k+4]=r.x,R[z+k+5]=r.y,R[z+k+6]=r.z,R[z+k+7]=0),y===!0&&(r.fromBufferAttribute(B,K),R[z+k+8]=r.x,R[z+k+9]=r.y,R[z+k+10]=r.z,R[z+k+11]=B.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new he(w,U)},n.set(o,f),o.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Qg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var ms=class extends wt{constructor(e,t,n,r,s,a,o,l,c,h=wi){if(h!==wi&&h!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=Zn),n===void 0&&h===Ii&&(n=Pi),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Et,this.minFilter=l!==void 0?l:Et,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xh=new wt,vc=new ms(1,1),yh=new ss,_h=new mo,bh=new fs,xc=[],yc=[],_c=new Float32Array(16),bc=new Float32Array(9),Sc=new Float32Array(4);function Fi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=xc[r];if(s===void 0&&(s=new Float32Array(r),xc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Is(i,e){let t=yc[e];t===void 0&&(t=new Int32Array(e),yc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2fv(this.addr,e),pt(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;i.uniform3fv(this.addr,e),pt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4fv(this.addr,e),pt(t,e)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),pt(t,n)}}function s0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;bc.set(n),i.uniformMatrix3fv(this.addr,!1,bc),pt(t,n)}}function a0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;_c.set(n),i.uniformMatrix4fv(this.addr,!1,_c),pt(t,n)}}function o0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2iv(this.addr,e),pt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3iv(this.addr,e),pt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4iv(this.addr,e),pt(t,e)}}function u0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2uiv(this.addr,e),pt(t,e)}}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3uiv(this.addr,e),pt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4uiv(this.addr,e),pt(t,e)}}function m0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(vc.compareFunction=dh,s=vc):s=xh,t.setTexture2D(e||s,r)}function g0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_h,r)}function v0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bh,r)}function x0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yh,r)}function y0(i){switch(i){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return r0;case 35675:return s0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return f0;case 36295:return d0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return x0}}function _0(i,e){i.uniform1fv(this.addr,e)}function b0(i,e){let t=Fi(e,this.size,2);i.uniform2fv(this.addr,t)}function S0(i,e){let t=Fi(e,this.size,3);i.uniform3fv(this.addr,t)}function w0(i,e){let t=Fi(e,this.size,4);i.uniform4fv(this.addr,t)}function M0(i,e){let t=Fi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T0(i,e){let t=Fi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A0(i,e){let t=Fi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E0(i,e){i.uniform1iv(this.addr,e)}function R0(i,e){i.uniform2iv(this.addr,e)}function C0(i,e){i.uniform3iv(this.addr,e)}function P0(i,e){i.uniform4iv(this.addr,e)}function I0(i,e){i.uniform1uiv(this.addr,e)}function L0(i,e){i.uniform2uiv(this.addr,e)}function U0(i,e){i.uniform3uiv(this.addr,e)}function D0(i,e){i.uniform4uiv(this.addr,e)}function N0(i,e,t){let n=this.cache,r=e.length,s=Is(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||xh,s[a])}function F0(i,e,t){let n=this.cache,r=e.length,s=Is(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_h,s[a])}function k0(i,e,t){let n=this.cache,r=e.length,s=Is(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bh,s[a])}function O0(i,e,t){let n=this.cache,r=e.length,s=Is(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),pt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||yh,s[a])}function B0(i){switch(i){case 5126:return _0;case 35664:return b0;case 35665:return S0;case 35666:return w0;case 35674:return M0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return E0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return U0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return O0}}var xo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}},yo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B0(t.type)}},_o=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},ba=/(\w+)(\])?(\[|\.)?/g;function wc(i,e){i.seq.push(e),i.map[e.id]=e}function z0(i,e,t){let n=i.name,r=n.length;for(ba.lastIndex=0;;){let s=ba.exec(n),a=ba.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){wc(t,c===void 0?new xo(o,i,e):new yo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new _o(o),wc(t,u)),t=u}}}var Ti=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);z0(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Mc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H0=37297,V0=0;function G0(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function W0(i){let e=Je.getPrimaries(Je.workingColorSpace),t=Je.getPrimaries(i),n;switch(e===t?n="":e===ns&&t===ts?n="LinearDisplayP3ToLinearSRGB":e===ts&&t===ns&&(n="LinearSRGBToLinearDisplayP3"),i){case Un:case Cs:return[n,"LinearTransferOETF"];case Jt:case ol:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Tc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+G0(i.getShaderSource(e),a)}else return r}function X0(i,e){let t=W0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function q0(i,e){let t;switch(e){case td:t="Linear";break;case nd:t="Reinhard";break;case id:t="Cineon";break;case rd:t="ACESFilmic";break;case ad:t="AgX";break;case od:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Br=new L;function Y0(){Je.getLuminanceCoefficients(Br);let i=Br.x.toFixed(4),e=Br.y.toFixed(4),t=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($i).join(`
`)}function Z0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $i(i){return i!==""}function Ac(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ec(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(i){return i.replace(J0,Q0)}var j0=new Map;function Q0(i,e){let t=ze[e];if(t===void 0){let n=j0.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bo(t)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace(e1,t1)}function t1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function n1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Df?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cn&&(e="SHADOWMAP_TYPE_VSM"),e}function i1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ri:case Ci:e="ENVMAP_TYPE_CUBE";break;case Rs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ci:e="ENVMAP_MODE_REFRACTION";break}return e}function s1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case th:e="ENVMAP_BLENDING_MULTIPLY";break;case Qf:e="ENVMAP_BLENDING_MIX";break;case ed:e="ENVMAP_BLENDING_ADD";break}return e}function a1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function o1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=n1(t),c=i1(t),h=r1(t),u=s1(t),f=a1(t),d=$0(t),g=Z0(s),y=r.createProgram(),p,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($i).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($i).join(`
`),m.length>0&&(m+=`
`)):(p=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($i).join(`
`),m=[Cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?ze.tonemapping_pars_fragment:"",t.toneMapping!==An?q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,X0("linearToOutputTexel",t.outputColorSpace),Y0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($i).join(`
`)),a=bo(a),a=Ac(a,t),a=Ec(a,t),o=bo(o),o=Ac(o,t),o=Ec(o,t),a=Rc(a),o=Rc(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=A+p+a,w=A+m+o,U=Mc(r,r.VERTEX_SHADER,_),R=Mc(r,r.FRAGMENT_SHADER,w);r.attachShader(y,U),r.attachShader(y,R),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(S){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(y).trim(),B=r.getShaderInfoLog(U).trim(),z=r.getShaderInfoLog(R).trim(),K=!0,k=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,U,R);else{let j=Tc(r,U,"vertex"),H=Tc(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+G+`
`+j+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||z==="")&&(k=!1);k&&(S.diagnostics={runnable:K,programLog:G,vertexShader:{log:B,prefix:p},fragmentShader:{log:z,prefix:m}})}r.deleteShader(U),r.deleteShader(R),N=new Ti(r,y),Q=K0(r,y)}let N;this.getUniforms=function(){return N===void 0&&E(this),N};let Q;this.getAttributes=function(){return Q===void 0&&E(this),Q};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(y,H0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=R,this}var l1=0,So=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wo(e),t.set(e,n)),n}},wo=class{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}};function c1(i,e,t,n,r,s,a){let o=new os,l=new So,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,G,B,z){let K=B.fog,k=z.geometry,j=v.isMeshStandardMaterial?B.environment:null,H=(v.isMeshStandardMaterial?t:e).get(v.envMap||j),re=H&&H.mapping===Rs?H.image.height:null,ue=y[v.type];v.precision!==null&&(g=r.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let fe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Be=fe!==void 0?fe.length:0,Ve=0;k.morphAttributes.position!==void 0&&(Ve=1),k.morphAttributes.normal!==void 0&&(Ve=2),k.morphAttributes.color!==void 0&&(Ve=3);let W,J,me,se;if(ue){let At=jt[ue];W=At.vertexShader,J=At.fragmentShader}else W=v.vertexShader,J=v.fragmentShader,l.update(v),me=l.getVertexShaderID(v),se=l.getFragmentShaderID(v);let Ie=i.getRenderTarget(),Pe=z.isInstancedMesh===!0,De=z.isBatchedMesh===!0,Oe=!!v.map,Y=!!v.matcap,T=!!H,ae=!!v.aoMap,ie=!!v.lightMap,ee=!!v.bumpMap,oe=!!v.normalMap,Re=!!v.displacementMap,ge=!!v.emissiveMap,M=!!v.metalnessMap,x=!!v.roughnessMap,D=v.anisotropy>0,X=v.clearcoat>0,$=v.dispersion>0,q=v.iridescence>0,we=v.sheen>0,le=v.transmission>0,ye=D&&!!v.anisotropyMap,We=X&&!!v.clearcoatMap,te=X&&!!v.clearcoatNormalMap,_e=X&&!!v.clearcoatRoughnessMap,Ne=q&&!!v.iridescenceMap,Fe=q&&!!v.iridescenceThicknessMap,be=we&&!!v.sheenColorMap,Xe=we&&!!v.sheenRoughnessMap,ke=!!v.specularMap,Qe=!!v.specularColorMap,C=!!v.specularIntensityMap,ve=le&&!!v.transmissionMap,V=le&&!!v.thicknessMap,Z=!!v.gradientMap,de=!!v.alphaMap,xe=v.alphaTest>0,qe=!!v.alphaHash,ut=!!v.extensions,Tt=An;v.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let Ye={shaderID:ue,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:J,defines:v.defines,customVertexShaderID:me,customFragmentShaderID:se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:De,batchingColor:De&&z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&z.instanceColor!==null,instancingMorph:Pe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Un,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:Y,envMap:T,envMapMode:T&&H.mapping,envMapCubeUVHeight:re,aoMap:ae,lightMap:ie,bumpMap:ee,normalMap:oe,displacementMap:d&&Re,emissiveMap:ge,normalMapObjectSpace:oe&&v.normalMapType===ud,normalMapTangentSpace:oe&&v.normalMapType===fh,metalnessMap:M,roughnessMap:x,anisotropy:D,anisotropyMap:ye,clearcoat:X,clearcoatMap:We,clearcoatNormalMap:te,clearcoatRoughnessMap:_e,dispersion:$,iridescence:q,iridescenceMap:Ne,iridescenceThicknessMap:Fe,sheen:we,sheenColorMap:be,sheenRoughnessMap:Xe,specularMap:ke,specularColorMap:Qe,specularIntensityMap:C,transmission:le,transmissionMap:ve,thicknessMap:V,gradientMap:Z,opaque:v.transparent===!1&&v.blending===Si&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:xe,alphaHash:qe,combine:v.combine,mapUv:Oe&&p(v.map.channel),aoMapUv:ae&&p(v.aoMap.channel),lightMapUv:ie&&p(v.lightMap.channel),bumpMapUv:ee&&p(v.bumpMap.channel),normalMapUv:oe&&p(v.normalMap.channel),displacementMapUv:Re&&p(v.displacementMap.channel),emissiveMapUv:ge&&p(v.emissiveMap.channel),metalnessMapUv:M&&p(v.metalnessMap.channel),roughnessMapUv:x&&p(v.roughnessMap.channel),anisotropyMapUv:ye&&p(v.anisotropyMap.channel),clearcoatMapUv:We&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:te&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&p(v.sheenRoughnessMap.channel),specularMapUv:ke&&p(v.specularMap.channel),specularColorMapUv:Qe&&p(v.specularColorMap.channel),specularIntensityMapUv:C&&p(v.specularIntensityMap.channel),transmissionMapUv:ve&&p(v.transmissionMap.channel),thicknessMapUv:V&&p(v.thicknessMap.channel),alphaMapUv:de&&p(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(oe||D),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(Oe||de),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:z.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===Rt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ut&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&v.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function A(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let G in v.defines)S.push(G),S.push(v.defines[G]);return v.isRawShaderMaterial===!1&&(_(S,v),w(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function w(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),v.push(o.mask)}function U(v){let S=y[v.type],G;if(S){let B=jt[S];G=Qd.clone(B.uniforms)}else G=v.uniforms;return G}function R(v,S){let G;for(let B=0,z=h.length;B<z;B++){let K=h[B];if(K.cacheKey===S){G=K,++G.usedTimes;break}}return G===void 0&&(G=new o1(i,S,v,s),h.push(G)),G}function E(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function N(v){l.remove(v)}function Q(){l.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:U,acquireProgram:R,releaseProgram:E,releaseShaderCache:N,programs:h,dispose:Q}}function h1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function u1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ic(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,d,g,y,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=p),e++,m}function o(u,f,d,g,y,p){let m=a(u,f,d,g,y,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(u,f,d,g,y,p){let m=a(u,f,d,g,y,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||u1),n.length>1&&n.sort(f||Pc),r.length>1&&r.sort(f||Pc)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function f1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Ic,i.set(n,[a])):r>=s.length?(a=new Ic,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function d1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ge};break;case"SpotLight":t={position:new L,direction:new L,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m1=0;function g1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v1(i){let e=new d1,t=p1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let r=new L,s=new et,a=new et;function o(c){let h=0,u=0,f=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let d=0,g=0,y=0,p=0,m=0,A=0,_=0,w=0,U=0,R=0,E=0;c.sort(g1);for(let Q=0,v=c.length;Q<v;Q++){let S=c[Q],G=S.color,B=S.intensity,z=S.distance,K=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=G.r*B,u+=G.g*B,f+=G.b*B;else if(S.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(S.sh.coefficients[k],B);E++}else if(S.isDirectionalLight){let k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let j=S.shadow,H=t.get(S);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=S.shadow.matrix,A++}n.directional[d]=k,d++}else if(S.isSpotLight){let k=e.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(G).multiplyScalar(B),k.distance=z,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,n.spot[y]=k;let j=S.shadow;if(S.map&&(n.spotLightMap[U]=S.map,U++,j.updateMatrices(S),S.castShadow&&R++),n.spotLightMatrix[y]=j.matrix,S.castShadow){let H=t.get(S);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=K,w++}y++}else if(S.isRectAreaLight){let k=e.get(S);k.color.copy(G).multiplyScalar(B),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=k,p++}else if(S.isPointLight){let k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){let j=S.shadow,H=t.get(S);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=S.shadow.matrix,_++}n.point[g]=k,g++}else if(S.isHemisphereLight){let k=e.get(S);k.skyColor.copy(S.color).multiplyScalar(B),k.groundColor.copy(S.groundColor).multiplyScalar(B),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==d||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==p||N.hemiLength!==m||N.numDirectionalShadows!==A||N.numPointShadows!==_||N.numSpotShadows!==w||N.numSpotMaps!==U||N.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=w+U-R,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,N.directionalLength=d,N.pointLength=g,N.spotLength=y,N.rectAreaLength=p,N.hemiLength=m,N.numDirectionalShadows=A,N.numPointShadows=_,N.numSpotShadows=w,N.numSpotMaps=U,N.numLightProbes=E,n.version=m1++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,p=h.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){let _=c[m];if(_.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),u++}else if(_.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),a.identity(),s.copy(_.matrixWorld),s.premultiply(p),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),y++}}}return{setup:o,setupView:l,state:n}}function Lc(i){let e=new v1(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function x1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Lc(i),e.set(r,[o])):s>=a.length?(o=new Lc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mo=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function b1(i,e,t){let n=new sr,r=new he,s=new he,a=new st,o=new Mo({depthPacking:hd}),l=new To,c={},h=t.maxTextureSize,u={[Rn]:Rt,[Rt]:Rn,[Nt]:Nt},f=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:y1,fragmentShader:_1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new it(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let m=this.type;this.render=function(R,E,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let Q=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Tn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=m!==cn&&this.type===cn,z=m===cn&&this.type!==cn;for(let K=0,k=R.length;K<k;K++){let j=R[K],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let re=H.getFrameExtents();if(r.multiply(re),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,H.mapSize.y=s.y)),H.map===null||B===!0||z===!0){let fe=this.type!==cn?{minFilter:Et,magFilter:Et}:{};H.map!==null&&H.map.dispose(),H.map=new dn(r.x,r.y,fe),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ue=H.getViewportCount();for(let fe=0;fe<ue;fe++){let Be=H.getViewport(fe);a.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),G.viewport(a),H.updateMatrices(j,fe),n=H.getFrustum(),w(E,N,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===cn&&A(H,N),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,v,S)};function A(R,E){let N=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new dn(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,N,f,y,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,N,d,y,null)}function _(R,E,N,Q){let v=null,S=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)v=S;else if(v=N.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=v.uuid,B=E.uuid,z=c[G];z===void 0&&(z={},c[G]=z);let K=z[B];K===void 0&&(K=v.clone(),z[B]=K,E.addEventListener("dispose",U)),v=K}if(v.visible=E.visible,v.wireframe=E.wireframe,Q===cn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let G=i.properties.get(v);G.light=N}return v}function w(R,E,N,Q,v){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===cn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let B=e.update(R),z=R.material;if(Array.isArray(z)){let K=B.groups;for(let k=0,j=K.length;k<j;k++){let H=K[k],re=z[H.materialIndex];if(re&&re.visible){let ue=_(R,re,Q,v);R.onBeforeShadow(i,R,E,N,B,ue,H),i.renderBufferDirect(N,null,B,ue,R,H),R.onAfterShadow(i,R,E,N,B,ue,H)}}}else if(z.visible){let K=_(R,z,Q,v);R.onBeforeShadow(i,R,E,N,B,K,null),i.renderBufferDirect(N,null,B,K,R,null),R.onAfterShadow(i,R,E,N,B,K,null)}}let G=R.children;for(let B=0,z=G.length;B<z;B++)w(G[B],E,N,Q,v)}function U(R){R.target.removeEventListener("dispose",U);for(let N in c){let Q=c[N],v=R.target.uuid;v in Q&&(Q[v].dispose(),delete Q[v])}}}var S1={[Ca]:Pa,[Ia]:Da,[La]:Na,[Ei]:Ua,[Pa]:Ca,[Da]:Ia,[Na]:La,[Ua]:Ei};function w1(i){function e(){let C=!1,ve=new st,V=null,Z=new st(0,0,0,0);return{setMask:function(de){V!==de&&!C&&(i.colorMask(de,de,de,de),V=de)},setLocked:function(de){C=de},setClear:function(de,xe,qe,ut,Tt){Tt===!0&&(de*=ut,xe*=ut,qe*=ut),ve.set(de,xe,qe,ut),Z.equals(ve)===!1&&(i.clearColor(de,xe,qe,ut),Z.copy(ve))},reset:function(){C=!1,V=null,Z.set(-1,0,0,0)}}}function t(){let C=!1,ve=!1,V=null,Z=null,de=null;return{setReversed:function(xe){ve=xe},setTest:function(xe){xe?me(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(xe){V!==xe&&!C&&(i.depthMask(xe),V=xe)},setFunc:function(xe){if(ve&&(xe=S1[xe]),Z!==xe){switch(xe){case Ca:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=xe}},setLocked:function(xe){C=xe},setClear:function(xe){de!==xe&&(i.clearDepth(xe),de=xe)},reset:function(){C=!1,V=null,Z=null,de=null}}}function n(){let C=!1,ve=null,V=null,Z=null,de=null,xe=null,qe=null,ut=null,Tt=null;return{setTest:function(Ye){C||(Ye?me(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Ye){ve!==Ye&&!C&&(i.stencilMask(Ye),ve=Ye)},setFunc:function(Ye,At,nn){(V!==Ye||Z!==At||de!==nn)&&(i.stencilFunc(Ye,At,nn),V=Ye,Z=At,de=nn)},setOp:function(Ye,At,nn){(xe!==Ye||qe!==At||ut!==nn)&&(i.stencilOp(Ye,At,nn),xe=Ye,qe=At,ut=nn)},setLocked:function(Ye){C=Ye},setClear:function(Ye){Tt!==Ye&&(i.clearStencil(Ye),Tt=Ye)},reset:function(){C=!1,ve=null,V=null,Z=null,de=null,xe=null,qe=null,ut=null,Tt=null}}}let r=new e,s=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,f=[],d=null,g=!1,y=null,p=null,m=null,A=null,_=null,w=null,U=null,R=new Ge(0,0,0),E=0,N=!1,Q=null,v=null,S=null,G=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,k=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=k>=1):j.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=k>=2);let H=null,re={},ue=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Be=new st().fromArray(ue),Ve=new st().fromArray(fe);function W(C,ve,V,Z){let de=new Uint8Array(4),xe=i.createTexture();i.bindTexture(C,xe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<V;qe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ve+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return xe}let J={};J[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),me(i.DEPTH_TEST),s.setFunc(Ei),ie(!1),ee(kl),me(i.CULL_FACE),T(Tn);function me(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function se(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function Ie(C,ve){return h[C]!==ve?(i.bindFramebuffer(C,ve),h[C]=ve,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Pe(C,ve){let V=f,Z=!1;if(C){V=u.get(ve),V===void 0&&(V=[],u.set(ve,V));let de=C.textures;if(V.length!==de.length||V[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,qe=de.length;xe<qe;xe++)V[xe]=i.COLOR_ATTACHMENT0+xe;V.length=de.length,Z=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,Z=!0);Z&&i.drawBuffers(V)}function De(C){return d!==C?(i.useProgram(C),d=C,!0):!1}let Oe={[Wn]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};Oe[Of]=i.MIN,Oe[Bf]=i.MAX;let Y={[zf]:i.ZERO,[Hf]:i.ONE,[Vf]:i.SRC_COLOR,[Ea]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Zf]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function T(C,ve,V,Z,de,xe,qe,ut,Tt,Ye){if(C===Tn){g===!0&&(se(i.BLEND),g=!1);return}if(g===!1&&(me(i.BLEND),g=!0),C!==Nf){if(C!==y||Ye!==N){if((p!==Wn||_!==Wn)&&(i.blendEquation(i.FUNC_ADD),p=Wn,_=Wn),Ye)switch(C){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}m=null,A=null,w=null,U=null,R.set(0,0,0),E=0,y=C,N=Ye}return}de=de||ve,xe=xe||V,qe=qe||Z,(ve!==p||de!==_)&&(i.blendEquationSeparate(Oe[ve],Oe[de]),p=ve,_=de),(V!==m||Z!==A||xe!==w||qe!==U)&&(i.blendFuncSeparate(Y[V],Y[Z],Y[xe],Y[qe]),m=V,A=Z,w=xe,U=qe),(ut.equals(R)===!1||Tt!==E)&&(i.blendColor(ut.r,ut.g,ut.b,Tt),R.copy(ut),E=Tt),y=C,N=!1}function ae(C,ve){C.side===Nt?se(i.CULL_FACE):me(i.CULL_FACE);let V=C.side===Rt;ve&&(V=!V),ie(V),C.blending===Si&&C.transparent===!1?T(Tn):T(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),s.setFunc(C.depthFunc),s.setTest(C.depthTest),s.setMask(C.depthWrite),r.setMask(C.colorWrite);let Z=C.stencilWrite;a.setTest(Z),Z&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Re(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(C){Q!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),Q=C)}function ee(C){C!==Lf?(me(i.CULL_FACE),C!==v&&(C===kl?i.cullFace(i.BACK):C===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),v=C}function oe(C){C!==S&&(K&&i.lineWidth(C),S=C)}function Re(C,ve,V){C?(me(i.POLYGON_OFFSET_FILL),(G!==ve||B!==V)&&(i.polygonOffset(ve,V),G=ve,B=V)):se(i.POLYGON_OFFSET_FILL)}function ge(C){C?me(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function M(C){C===void 0&&(C=i.TEXTURE0+z-1),H!==C&&(i.activeTexture(C),H=C)}function x(C,ve,V){V===void 0&&(H===null?V=i.TEXTURE0+z-1:V=H);let Z=re[V];Z===void 0&&(Z={type:void 0,texture:void 0},re[V]=Z),(Z.type!==C||Z.texture!==ve)&&(H!==V&&(i.activeTexture(V),H=V),i.bindTexture(C,ve||J[C]),Z.type=C,Z.texture=ve)}function D(){let C=re[H];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Fe(C){Be.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Be.copy(C))}function be(C){Ve.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Ve.copy(C))}function Xe(C,ve){let V=l.get(ve);V===void 0&&(V=new WeakMap,l.set(ve,V));let Z=V.get(C);Z===void 0&&(Z=i.getUniformBlockIndex(ve,C.name),V.set(C,Z))}function ke(C,ve){let Z=l.get(ve).get(C);o.get(ve)!==Z&&(i.uniformBlockBinding(ve,Z,C.__bindingPointIndex),o.set(ve,Z))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},H=null,re={},h={},u=new WeakMap,f=[],d=null,g=!1,y=null,p=null,m=null,A=null,_=null,w=null,U=null,R=new Ge(0,0,0),E=0,N=!1,Q=null,v=null,S=null,G=null,B=null,Be.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:me,disable:se,bindFramebuffer:Ie,drawBuffers:Pe,useProgram:De,setBlending:T,setMaterial:ae,setFlipSided:ie,setCullFace:ee,setLineWidth:oe,setPolygonOffset:Re,setScissorTest:ge,activeTexture:M,bindTexture:x,unbindTexture:D,compressedTexImage2D:X,compressedTexImage3D:$,texImage2D:_e,texImage3D:Ne,updateUBOMapping:Xe,uniformBlockBinding:ke,texStorage2D:We,texStorage3D:te,texSubImage2D:q,texSubImage3D:we,compressedTexSubImage2D:le,compressedTexSubImage3D:ye,scissor:Fe,viewport:be,reset:Qe}}function Uc(i,e,t,n){let r=M1(n);switch(t){case ah:return i*e;case lh:return i*e;case ch:return i*e*2;case il:return i*e/r.components*r.byteLength;case rl:return i*e/r.components*r.byteLength;case hh:return i*e*2/r.components*r.byteLength;case sl:return i*e*2/r.components*r.byteLength;case oh:return i*e*3/r.components*r.byteLength;case Yt:return i*e*4/r.components*r.byteLength;case al:return i*e*4/r.components*r.byteLength;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case Ha:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jr:case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uh:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case co:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M1(i){switch(i){case fn:case ih:return{byteLength:1,components:1};case tr:case rh:case fr:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Zn:case el:case Qt:return{byteLength:4,components:1};case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function T1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,x){return d?new OffscreenCanvas(M,x):ir("canvas")}function y(M,x,D){let X=1,$=ge(M);if(($.width>D||$.height>D)&&(X=D/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let q=Math.floor(X*$.width),we=Math.floor(X*$.height);u===void 0&&(u=g(q,we));let le=x?g(q,we):u;return le.width=q,le.height=we,le.getContext("2d").drawImage(M,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+we+")."),le}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),M;return M}function p(M){return M.generateMipmaps&&M.minFilter!==Et&&M.minFilter!==Ft}function m(M){i.generateMipmap(M)}function A(M,x,D,X,$=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let q=x;if(x===i.RED&&(D===i.FLOAT&&(q=i.R32F),D===i.HALF_FLOAT&&(q=i.R16F),D===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.R8UI),D===i.UNSIGNED_SHORT&&(q=i.R16UI),D===i.UNSIGNED_INT&&(q=i.R32UI),D===i.BYTE&&(q=i.R8I),D===i.SHORT&&(q=i.R16I),D===i.INT&&(q=i.R32I)),x===i.RG&&(D===i.FLOAT&&(q=i.RG32F),D===i.HALF_FLOAT&&(q=i.RG16F),D===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RG8UI),D===i.UNSIGNED_SHORT&&(q=i.RG16UI),D===i.UNSIGNED_INT&&(q=i.RG32UI),D===i.BYTE&&(q=i.RG8I),D===i.SHORT&&(q=i.RG16I),D===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(q=i.RGB16UI),D===i.UNSIGNED_INT&&(q=i.RGB32UI),D===i.BYTE&&(q=i.RGB8I),D===i.SHORT&&(q=i.RGB16I),D===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),D===i.UNSIGNED_INT&&(q=i.RGBA32UI),D===i.BYTE&&(q=i.RGBA8I),D===i.SHORT&&(q=i.RGBA16I),D===i.INT&&(q=i.RGBA32I)),x===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let we=$?es:Je.getTransfer(X);D===i.FLOAT&&(q=i.RGBA32F),D===i.HALF_FLOAT&&(q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(q=we===nt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(M,x){let D;return M?x===null||x===Zn||x===Pi?D=i.DEPTH24_STENCIL8:x===Qt?D=i.DEPTH32F_STENCIL8:x===tr&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Zn||x===Pi?D=i.DEPTH_COMPONENT24:x===Qt?D=i.DEPTH_COMPONENT32F:x===tr&&(D=i.DEPTH_COMPONENT16),D}function w(M,x){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==Et&&M.minFilter!==Ft?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function U(M){let x=M.target;x.removeEventListener("dispose",U),E(x),x.isVideoTexture&&h.delete(x)}function R(M){let x=M.target;x.removeEventListener("dispose",R),Q(x)}function E(M){let x=n.get(M);if(x.__webglInit===void 0)return;let D=M.source,X=f.get(D);if(X){let $=X[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&N(M),Object.keys(X).length===0&&f.delete(D)}n.remove(M)}function N(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let D=M.source,X=f.get(D);delete X[x.__cacheKey],a.memory.textures--}function Q(M){let x=n.get(M);if(M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let $=0;$<x.__webglFramebuffer[X].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[X][$]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let D=M.textures;for(let X=0,$=D.length;X<$;X++){let q=n.get(D[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(D[X])}n.remove(M)}let v=0;function S(){v=0}function G(){let M=v;return M>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+r.maxTextures),v+=1,M}function B(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function z(M,x){let D=n.get(M);if(M.isVideoTexture&&oe(M),M.isRenderTargetTexture===!1&&M.version>0&&D.__version!==M.version){let X=M.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(D,M,x);return}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function K(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){Ve(D,M,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function k(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){Ve(D,M,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function j(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){W(D,M,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let H={[er]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},re={[Et]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Ys]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},ue={[fd]:i.NEVER,[xd]:i.ALWAYS,[dd]:i.LESS,[dh]:i.LEQUAL,[pd]:i.EQUAL,[vd]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function fe(M,x){if(x.type===Qt&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Ft||x.magFilter===Ys||x.magFilter===yr||x.magFilter===$n||x.minFilter===Ft||x.minFilter===Ys||x.minFilter===yr||x.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,H[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,H[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,H[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,re[x.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,re[x.minFilter]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,ue[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Et||x.minFilter!==yr&&x.minFilter!==$n||x.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Be(M,x){let D=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",U));let X=x.source,$=f.get(X);$===void 0&&($={},f.set(X,$));let q=B(x);if(q!==M.__cacheKey){$[q]===void 0&&($[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),$[q].usedTimes++;let we=$[M.__cacheKey];we!==void 0&&($[M.__cacheKey].usedTimes--,we.usedTimes===0&&N(x)),M.__cacheKey=q,M.__webglTexture=$[q].texture}return D}function Ve(M,x,D){let X=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=i.TEXTURE_3D);let $=Be(M,x),q=x.source;t.bindTexture(X,M.__webglTexture,i.TEXTURE0+D);let we=n.get(q);if(q.version!==we.__version||$===!0){t.activeTexture(i.TEXTURE0+D);let le=Je.getPrimaries(Je.workingColorSpace),ye=x.colorSpace===Mn?null:Je.getPrimaries(x.colorSpace),We=x.colorSpace===Mn||le===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let te=y(x.image,!1,r.maxTextureSize);te=Re(x,te);let _e=s.convert(x.format,x.colorSpace),Ne=s.convert(x.type),Fe=A(x.internalFormat,_e,Ne,x.colorSpace,x.isVideoTexture);fe(X,x);let be,Xe=x.mipmaps,ke=x.isVideoTexture!==!0,Qe=we.__version===void 0||$===!0,C=q.dataReady,ve=w(x,te);if(x.isDepthTexture)Fe=_(x.format===Ii,x.type),Qe&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Fe,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Fe,te.width,te.height,0,_e,Ne,null));else if(x.isDataTexture)if(Xe.length>0){ke&&Qe&&t.texStorage2D(i.TEXTURE_2D,ve,Fe,Xe[0].width,Xe[0].height);for(let V=0,Z=Xe.length;V<Z;V++)be=Xe[V],ke?C&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,be.width,be.height,_e,Ne,be.data):t.texImage2D(i.TEXTURE_2D,V,Fe,be.width,be.height,0,_e,Ne,be.data);x.generateMipmaps=!1}else ke?(Qe&&t.texStorage2D(i.TEXTURE_2D,ve,Fe,te.width,te.height),C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,_e,Ne,te.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,te.width,te.height,0,_e,Ne,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ke&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Fe,Xe[0].width,Xe[0].height,te.depth);for(let V=0,Z=Xe.length;V<Z;V++)if(be=Xe[V],x.format!==Yt)if(_e!==null)if(ke){if(C)if(x.layerUpdates.size>0){let de=Uc(be.width,be.height,x.format,x.type);for(let xe of x.layerUpdates){let qe=be.data.subarray(xe*de/be.data.BYTES_PER_ELEMENT,(xe+1)*de/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,xe,be.width,be.height,1,_e,qe,0,0)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,be.width,be.height,te.depth,_e,be.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Fe,be.width,be.height,te.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,be.width,be.height,te.depth,_e,Ne,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,Fe,be.width,be.height,te.depth,0,_e,Ne,be.data)}else{ke&&Qe&&t.texStorage2D(i.TEXTURE_2D,ve,Fe,Xe[0].width,Xe[0].height);for(let V=0,Z=Xe.length;V<Z;V++)be=Xe[V],x.format!==Yt?_e!==null?ke?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,be.width,be.height,_e,be.data):t.compressedTexImage2D(i.TEXTURE_2D,V,Fe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?C&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,be.width,be.height,_e,Ne,be.data):t.texImage2D(i.TEXTURE_2D,V,Fe,be.width,be.height,0,_e,Ne,be.data)}else if(x.isDataArrayTexture)if(ke){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Fe,te.width,te.height,te.depth),C)if(x.layerUpdates.size>0){let V=Uc(te.width,te.height,x.format,x.type);for(let Z of x.layerUpdates){let de=te.data.subarray(Z*V/te.data.BYTES_PER_ELEMENT,(Z+1)*V/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,_e,Ne,de)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(x.isData3DTexture)ke?(Qe&&t.texStorage3D(i.TEXTURE_3D,ve,Fe,te.width,te.height,te.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(x.isFramebufferTexture){if(Qe)if(ke)t.texStorage2D(i.TEXTURE_2D,ve,Fe,te.width,te.height);else{let V=te.width,Z=te.height;for(let de=0;de<ve;de++)t.texImage2D(i.TEXTURE_2D,de,Fe,V,Z,0,_e,Ne,null),V>>=1,Z>>=1}}else if(Xe.length>0){if(ke&&Qe){let V=ge(Xe[0]);t.texStorage2D(i.TEXTURE_2D,ve,Fe,V.width,V.height)}for(let V=0,Z=Xe.length;V<Z;V++)be=Xe[V],ke?C&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,_e,Ne,be):t.texImage2D(i.TEXTURE_2D,V,Fe,_e,Ne,be);x.generateMipmaps=!1}else if(ke){if(Qe){let V=ge(te);t.texStorage2D(i.TEXTURE_2D,ve,Fe,V.width,V.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ne,te)}else t.texImage2D(i.TEXTURE_2D,0,Fe,_e,Ne,te);p(x)&&m(X),we.__version=q.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function W(M,x,D){if(x.image.length!==6)return;let X=Be(M,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+D);let q=n.get($);if($.version!==q.__version||X===!0){t.activeTexture(i.TEXTURE0+D);let we=Je.getPrimaries(Je.workingColorSpace),le=x.colorSpace===Mn?null:Je.getPrimaries(x.colorSpace),ye=x.colorSpace===Mn||we===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let We=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,_e=[];for(let Z=0;Z<6;Z++)!We&&!te?_e[Z]=y(x.image[Z],!0,r.maxCubemapSize):_e[Z]=te?x.image[Z].image:x.image[Z],_e[Z]=Re(x,_e[Z]);let Ne=_e[0],Fe=s.convert(x.format,x.colorSpace),be=s.convert(x.type),Xe=A(x.internalFormat,Fe,be,x.colorSpace),ke=x.isVideoTexture!==!0,Qe=q.__version===void 0||X===!0,C=$.dataReady,ve=w(x,Ne);fe(i.TEXTURE_CUBE_MAP,x);let V;if(We){ke&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Xe,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){V=_e[Z].mipmaps;for(let de=0;de<V.length;de++){let xe=V[de];x.format!==Yt?Fe!==null?ke?C&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,xe.width,xe.height,Fe,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,Xe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,xe.width,xe.height,Fe,be,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,Xe,xe.width,xe.height,0,Fe,be,xe.data)}}}else{if(V=x.mipmaps,ke&&Qe){V.length>0&&ve++;let Z=ge(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){ke?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_e[Z].width,_e[Z].height,Fe,be,_e[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,_e[Z].width,_e[Z].height,0,Fe,be,_e[Z].data);for(let de=0;de<V.length;de++){let qe=V[de].image[Z].image;ke?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,qe.width,qe.height,Fe,be,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,Xe,qe.width,qe.height,0,Fe,be,qe.data)}}else{ke?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Fe,be,_e[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,Fe,be,_e[Z]);for(let de=0;de<V.length;de++){let xe=V[de];ke?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Fe,be,xe.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,Xe,Fe,be,xe.image[Z])}}}p(x)&&m(i.TEXTURE_CUBE_MAP),q.__version=$.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function J(M,x,D,X,$,q){let we=s.convert(D.format,D.colorSpace),le=s.convert(D.type),ye=A(D.internalFormat,we,le,D.colorSpace);if(!n.get(x).__hasExternalTextures){let te=Math.max(1,x.width>>q),_e=Math.max(1,x.height>>q);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,q,ye,te,_e,x.depth,0,we,le,null):t.texImage2D($,q,ye,te,_e,0,we,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),ee(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,$,n.get(D).__webglTexture,0,ie(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,$,n.get(D).__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(M,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let X=x.depthTexture,$=X&&X.isDepthTexture?X.type:null,q=_(x.stencilBuffer,$),we=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=ie(x);ee(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,q,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,M)}else{let X=x.textures;for(let $=0;$<X.length;$++){let q=X[$],we=s.convert(q.format,q.colorSpace),le=s.convert(q.type),ye=A(q.internalFormat,we,le,q.colorSpace),We=ie(x);D&&ee(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ye,x.width,x.height):ee(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,ye,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ye,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(M,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);let X=n.get(x.depthTexture).__webglTexture,$=ie(x);if(x.depthTexture.format===wi)ee(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(x.depthTexture.format===Ii)ee(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Ie(M){let x=n.get(M),D=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let X=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=X}if(M.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");se(x.__webglFramebuffer,M)}else if(D){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=i.createRenderbuffer(),me(x.__webglDepthbuffer[X],M,!1);else{let $=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),me(x.__webglDepthbuffer,M,!1);else{let X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(M,x,D){let X=n.get(M);x!==void 0&&J(X.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ie(M)}function De(M){let x=M.texture,D=n.get(M),X=n.get(x);M.addEventListener("dispose",R);let $=M.textures,q=M.isWebGLCubeRenderTarget===!0,we=$.length>1;if(we||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=x.version,a.memory.textures++),q){D.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[le]=[];for(let ye=0;ye<x.mipmaps.length;ye++)D.__webglFramebuffer[le][ye]=i.createFramebuffer()}else D.__webglFramebuffer[le]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)D.__webglFramebuffer[le]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(we)for(let le=0,ye=$.length;le<ye;le++){let We=n.get($[le]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&ee(M)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let le=0;le<$.length;le++){let ye=$[le];D.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[le]);let We=s.convert(ye.format,ye.colorSpace),te=s.convert(ye.type),_e=A(ye.internalFormat,We,te,ye.colorSpace,M.isXRRenderTarget===!0),Ne=ie(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,_e,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,D.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),me(D.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),fe(i.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let ye=0;ye<x.mipmaps.length;ye++)J(D.__webglFramebuffer[le][ye],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ye);else J(D.__webglFramebuffer[le],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);p(x)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let le=0,ye=$.length;le<ye;le++){let We=$[le],te=n.get(We);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),fe(i.TEXTURE_2D,We),J(D.__webglFramebuffer,M,We,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),p(We)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(le=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,X.__webglTexture),fe(le,x),x.mipmaps&&x.mipmaps.length>0)for(let ye=0;ye<x.mipmaps.length;ye++)J(D.__webglFramebuffer[ye],M,x,i.COLOR_ATTACHMENT0,le,ye);else J(D.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,le,0);p(x)&&m(le),t.unbindTexture()}M.depthBuffer&&Ie(M)}function Oe(M){let x=M.textures;for(let D=0,X=x.length;D<X;D++){let $=x[D];if(p($)){let q=M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,we=n.get($).__webglTexture;t.bindTexture(q,we),m(q),t.unbindTexture()}}}let Y=[],T=[];function ae(M){if(M.samples>0){if(ee(M)===!1){let x=M.textures,D=M.width,X=M.height,$=i.COLOR_BUFFER_BIT,q=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(M),le=x.length>1;if(le)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(M.resolveDepthBuffer&&(M.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let We=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,D,X,0,0,D,X,$,i.NEAREST),l===!0&&(Y.length=0,T.length=0,Y.push(i.COLOR_ATTACHMENT0+ye),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Y.push(q),T.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let We=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ie(M){return Math.min(r.maxSamples,M.samples)}function ee(M){let x=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function oe(M){let x=a.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function Re(M,x){let D=M.colorSpace,X=M.format,$=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||D!==Un&&D!==Mn&&(Je.getTransfer(D)===nt?(X!==Yt||$!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}function ge(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=S,this.setTexture2D=z,this.setTexture2DArray=K,this.setTexture3D=k,this.setTextureCube=j,this.rebindTextures=Pe,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ee}function A1(i,e){function t(n,r=Mn){let s,a=Je.getTransfer(r);if(n===fn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===rh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===Yt)return i.RGBA;if(n===lh)return i.LUMINANCE;if(n===ch)return i.LUMINANCE_ALPHA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===hh)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Yr||n===$r||n===Zr||n===Kr)if(a===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===Ha||n===Va)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ga||n===Wa)return a===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===$a||n===Za||n===Ka||n===Ja||n===ja||n===Qa||n===eo||n===to||n===no||n===io||n===ro||n===so)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jr||n===ao||n===oo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Jr)return a===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===lo||n===co||n===ho)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ao=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},_i=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},E1={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new wt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ro=class extends Cn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=new Eo,p=t.getContextAttributes(),m=null,A=null,_=[],w=[],U=new he,R=null,E=new Dt;E.layers.enable(1),E.viewport=new st;let N=new Dt;N.layers.enable(2),N.viewport=new st;let Q=[E,N],v=new Ao;v.layers.enable(1),v.layers.enable(2);let S=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=_[W];return J===void 0&&(J=new Ji,_[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=_[W];return J===void 0&&(J=new Ji,_[W]=J),J.getGripSpace()},this.getHand=function(W){let J=_[W];return J===void 0&&(J=new Ji,_[W]=J),J.getHandSpace()};function B(W){let J=w.indexOf(W.inputSource);if(J===-1)return;let me=_[J];me!==void 0&&(me.update(W.inputSource,W.frame,c||a),me.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",K);for(let W=0;W<_.length;W++){let J=w[W];J!==null&&(w[W]=null,_[W].disconnect(J))}S=null,G=null,y.reset(),e.setRenderTarget(m),d=null,f=null,u=null,r=null,A=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",z),r.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new dn(d.framebufferWidth,d.framebufferHeight,{format:Yt,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,me=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?Ii:wi,me=p.stencil?Pi:Zn);let Ie={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new dn(f.textureWidth,f.textureHeight,{format:Yt,type:fn,depthTexture:new ms(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(W){for(let J=0;J<W.removed.length;J++){let me=W.removed[J],se=w.indexOf(me);se>=0&&(w[se]=null,_[se].disconnect(me))}for(let J=0;J<W.added.length;J++){let me=W.added[J],se=w.indexOf(me);if(se===-1){for(let Pe=0;Pe<_.length;Pe++)if(Pe>=w.length){w.push(me),se=Pe;break}else if(w[Pe]===null){w[Pe]=me,se=Pe;break}if(se===-1)break}let Ie=_[se];Ie&&Ie.connect(me)}}let k=new L,j=new L;function H(W,J,me){k.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(me.matrixWorld);let se=k.distanceTo(j),Ie=J.projectionMatrix.elements,Pe=me.projectionMatrix.elements,De=Ie[14]/(Ie[10]-1),Oe=Ie[14]/(Ie[10]+1),Y=(Ie[9]+1)/Ie[5],T=(Ie[9]-1)/Ie[5],ae=(Ie[8]-1)/Ie[0],ie=(Pe[8]+1)/Pe[0],ee=De*ae,oe=De*ie,Re=se/(-ae+ie),ge=Re*-ae;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ge),W.translateZ(Re),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ie[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let M=De+Re,x=Oe+Re,D=ee-ge,X=oe+(se-ge),$=Y*Oe/x*M,q=T*Oe/x*M;W.projectionMatrix.makePerspective(D,X,$,q,M,x),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function re(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let J=W.near,me=W.far;y.texture!==null&&(y.depthNear>0&&(J=y.depthNear),y.depthFar>0&&(me=y.depthFar)),v.near=N.near=E.near=J,v.far=N.far=E.far=me,(S!==v.near||G!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,G=v.far);let se=W.parent,Ie=v.cameras;re(v,se);for(let Pe=0;Pe<Ie.length;Pe++)re(Ie[Pe],se);Ie.length===2?H(v,E,N):v.projectionMatrix.copy(E.projectionMatrix),ue(W,v,se)};function ue(W,J,me){me===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=nr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let fe=null;function Be(W,J){if(h=J.getViewerPose(c||a),g=J,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let se=!1;me.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let Pe=0;Pe<me.length;Pe++){let De=me[Pe],Oe=null;if(d!==null)Oe=d.getViewport(De);else{let T=u.getViewSubImage(f,De);Oe=T.viewport,Pe===0&&(e.setRenderTargetTextures(A,T.colorTexture,f.ignoreDepthValues?void 0:T.depthStencilTexture),e.setRenderTarget(A))}let Y=Q[Pe];Y===void 0&&(Y=new Dt,Y.layers.enable(Pe),Y.viewport=new st,Q[Pe]=Y),Y.matrix.fromArray(De.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(De.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Pe===0&&(v.matrix.copy(Y.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(Y)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Pe=u.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&y.init(e,Pe,r.renderState)}}for(let me=0;me<_.length;me++){let se=w[me],Ie=_[me];se!==null&&Ie!==void 0&&Ie.update(se,J,c||a)}fe&&fe(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Ve=new vh;Ve.setAnimationLoop(Be),this.setAnimationLoop=function(W){fe=W},this.dispose=function(){}}},Vn=new en,P1=new et;function I1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,gh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,A,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),y(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,A,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Rt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Rt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let A=e.get(m),_=A.envMap,w=A.envMapRotation;_&&(p.envMap.value=_,Vn.copy(w),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),p.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Vn)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,A,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*A,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,A){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let A=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function L1(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,_){let w=_.program;n.uniformBlockBinding(A,w)}function c(A,_){let w=r[A.id];w===void 0&&(g(A),w=h(A),r[A.id]=w,A.addEventListener("dispose",p));let U=_.program;n.updateUBOMapping(A,U);let R=e.render.frame;s[A.id]!==R&&(f(A),s[A.id]=R)}function h(A){let _=u();A.__bindingPointIndex=_;let w=i.createBuffer(),U=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,U,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,w),w}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let _=r[A.id],w=A.uniforms,U=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,E=w.length;R<E;R++){let N=Array.isArray(w[R])?w[R]:[w[R]];for(let Q=0,v=N.length;Q<v;Q++){let S=N[Q];if(d(S,R,Q,U)===!0){let G=S.__offset,B=Array.isArray(S.value)?S.value:[S.value],z=0;for(let K=0;K<B.length;K++){let k=B[K],j=y(k);typeof k=="number"||typeof k=="boolean"?(S.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,G+z,S.__data)):k.isMatrix3?(S.__data[0]=k.elements[0],S.__data[1]=k.elements[1],S.__data[2]=k.elements[2],S.__data[3]=0,S.__data[4]=k.elements[3],S.__data[5]=k.elements[4],S.__data[6]=k.elements[5],S.__data[7]=0,S.__data[8]=k.elements[6],S.__data[9]=k.elements[7],S.__data[10]=k.elements[8],S.__data[11]=0):(k.toArray(S.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,_,w,U){let R=A.value,E=_+"_"+w;if(U[E]===void 0)return typeof R=="number"||typeof R=="boolean"?U[E]=R:U[E]=R.clone(),!0;{let N=U[E];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return U[E]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function g(A){let _=A.uniforms,w=0,U=16;for(let E=0,N=_.length;E<N;E++){let Q=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,S=Q.length;v<S;v++){let G=Q[v],B=Array.isArray(G.value)?G.value:[G.value];for(let z=0,K=B.length;z<K;z++){let k=B[z],j=y(k),H=w%U,re=H%j.boundary,ue=H+re;w+=re,ue!==0&&U-ue<j.storage&&(w+=U-ue),G.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=w,w+=j.storage}}}let R=w%U;return R>0&&(w+=U-R),A.__size=w,A.__cache={},this}function y(A){let _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function p(A){let _=A.target;_.removeEventListener("dispose",p);let w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Dc=class{constructor(e={}){let{canvas:t=Nd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let d=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=An,this.toneMappingExposure=1;let _=this,w=!1,U=0,R=0,E=null,N=-1,Q=null,v=new st,S=new st,G=null,B=new Ge(0),z=0,K=t.width,k=t.height,j=1,H=null,re=null,ue=new st(0,0,K,k),fe=new st(0,0,K,k),Be=!1,Ve=new sr,W=!1,J=!1,me=new et,se=new et,Ie=new L,Pe=new st,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Y(){return E===null?j:1}let T=n;function ae(b,P){return t.getContext(b,P)}try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qo}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",xe,!1),T===null){let P="webgl2";if(T=ae(P,b),T===null)throw ae(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ie,ee,oe,Re,ge,M,x,D,X,$,q,we,le,ye,We,te,_e,Ne,Fe,be,Xe,ke,Qe,C;function ve(){ie=new $g(T),ie.init(),ke=new A1(T,ie),ee=new Vg(T,ie,e,ke),oe=new w1(T),ee.reverseDepthBuffer&&oe.buffers.depth.setReversed(!0),Re=new Jg(T),ge=new h1,M=new T1(T,ie,oe,ge,ee,ke,Re),x=new Wg(_),D=new Yg(_),X=new rp(T),Qe=new zg(T,X),$=new Zg(T,X,Re,Qe),q=new Qg(T,$,X,Re),Fe=new jg(T,ee,M),te=new Gg(ge),we=new c1(_,x,D,ie,ee,Qe,te),le=new I1(_,ge),ye=new f1,We=new x1(ie),Ne=new Bg(_,x,D,oe,q,f,l),_e=new b1(_,q,ee),C=new L1(T,Re,ee,oe),be=new Hg(T,ie,Re),Xe=new Kg(T,ie,Re),Re.programs=we.programs,_.capabilities=ee,_.extensions=ie,_.properties=ge,_.renderLists=ye,_.shadowMap=_e,_.state=oe,_.info=Re}ve();let V=new Ro(_,T);this.xr=V,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(K,k,!1))},this.getSize=function(b){return b.set(K,k)},this.setSize=function(b,P,F=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,k=P,t.width=Math.floor(b*j),t.height=Math.floor(P*j),F===!0&&(t.style.width=b+"px",t.style.height=P+"px"),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(K*j,k*j).floor()},this.setDrawingBufferSize=function(b,P,F){K=b,k=P,j=F,t.width=Math.floor(b*F),t.height=Math.floor(P*F),this.setViewport(0,0,b,P)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(ue)},this.setViewport=function(b,P,F,O){b.isVector4?ue.set(b.x,b.y,b.z,b.w):ue.set(b,P,F,O),oe.viewport(v.copy(ue).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(fe)},this.setScissor=function(b,P,F,O){b.isVector4?fe.set(b.x,b.y,b.z,b.w):fe.set(b,P,F,O),oe.scissor(S.copy(fe).multiplyScalar(j).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(b){oe.setScissorTest(Be=b)},this.setOpaqueSort=function(b){H=b},this.setTransparentSort=function(b){re=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(b=!0,P=!0,F=!0){let O=0;if(b){let I=!1;if(E!==null){let ne=E.texture.format;I=ne===al||ne===sl||ne===rl}if(I){let ne=E.texture.type,pe=ne===fn||ne===Zn||ne===tr||ne===Pi||ne===tl||ne===nl,Se=Ne.getClearColor(),Me=Ne.getClearAlpha(),Le=Se.r,Ue=Se.g,Ee=Se.b;pe?(d[0]=Le,d[1]=Ue,d[2]=Ee,d[3]=Me,T.clearBufferuiv(T.COLOR,0,d)):(g[0]=Le,g[1]=Ue,g[2]=Ee,g[3]=Me,T.clearBufferiv(T.COLOR,0,g))}else O|=T.COLOR_BUFFER_BIT}P&&(O|=T.DEPTH_BUFFER_BIT,T.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),F&&(O|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ye.dispose(),We.dispose(),ge.dispose(),x.dispose(),D.dispose(),q.dispose(),Qe.dispose(),C.dispose(),we.dispose(),V.dispose(),V.removeEventListener("sessionstart",Cl),V.removeEventListener("sessionend",Pl),Fn.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=Re.autoReset,P=_e.enabled,F=_e.autoUpdate,O=_e.needsUpdate,I=_e.type;ve(),Re.autoReset=b,_e.enabled=P,_e.autoUpdate=F,_e.needsUpdate=O,_e.type=I}function xe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qe(b){let P=b.target;P.removeEventListener("dispose",qe),ut(P)}function ut(b){Tt(b),ge.remove(b)}function Tt(b){let P=ge.get(b).programs;P!==void 0&&(P.forEach(function(F){we.releaseProgram(F)}),b.isShaderMaterial&&we.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,F,O,I,ne){P===null&&(P=De);let pe=I.isMesh&&I.matrixWorld.determinant()<0,Se=Af(b,P,F,O,I);oe.setMaterial(O,pe);let Me=F.index,Le=1;if(O.wireframe===!0){if(Me=$.getWireframeAttribute(F),Me===void 0)return;Le=2}let Ue=F.drawRange,Ee=F.attributes.position,je=Ue.start*Le,tt=(Ue.start+Ue.count)*Le;ne!==null&&(je=Math.max(je,ne.start*Le),tt=Math.min(tt,(ne.start+ne.count)*Le)),Me!==null?(je=Math.max(je,0),tt=Math.min(tt,Me.count)):Ee!=null&&(je=Math.max(je,0),tt=Math.min(tt,Ee.count));let ct=tt-je;if(ct<0||ct===1/0)return;Qe.setup(I,O,Se,F,Me);let Pt,Ze=be;if(Me!==null&&(Pt=X.get(Me),Ze=Xe,Ze.setIndex(Pt)),I.isMesh)O.wireframe===!0?(oe.setLineWidth(O.wireframeLinewidth*Y()),Ze.setMode(T.LINES)):Ze.setMode(T.TRIANGLES);else if(I.isLine){let Ce=O.linewidth;Ce===void 0&&(Ce=1),oe.setLineWidth(Ce*Y()),I.isLineSegments?Ze.setMode(T.LINES):I.isLineLoop?Ze.setMode(T.LINE_LOOP):Ze.setMode(T.LINE_STRIP)}else I.isPoints?Ze.setMode(T.POINTS):I.isSprite&&Ze.setMode(T.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ze.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Ze.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let Ce=I._multiDrawStarts,vt=I._multiDrawCounts,Ke=I._multiDrawCount,Gt=Me?X.get(Me).bytesPerElement:1,ni=ge.get(O).currentProgram.getUniforms();for(let It=0;It<Ke;It++)ni.setValue(T,"_gl_DrawID",It),Ze.render(Ce[It]/Gt,vt[It])}else if(I.isInstancedMesh)Ze.renderInstances(je,ct,I.count);else if(F.isInstancedBufferGeometry){let Ce=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,vt=Math.min(F.instanceCount,Ce);Ze.renderInstances(je,ct,vt)}else Ze.render(je,ct)};function Ye(b,P,F){b.transparent===!0&&b.side===Nt&&b.forceSinglePass===!1?(b.side=Rt,b.needsUpdate=!0,xr(b,P,F),b.side=Rn,b.needsUpdate=!0,xr(b,P,F),b.side=Nt):xr(b,P,F)}this.compile=function(b,P,F=null){F===null&&(F=b),p=We.get(F),p.init(P),A.push(p),F.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),b!==F&&b.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();let O=new Set;return b.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let ne=I.material;if(ne)if(Array.isArray(ne))for(let pe=0;pe<ne.length;pe++){let Se=ne[pe];Ye(Se,F,I),O.add(Se)}else Ye(ne,F,I),O.add(ne)}),A.pop(),p=null,O},this.compileAsync=function(b,P,F=null){let O=this.compile(b,P,F);return new Promise(I=>{function ne(){if(O.forEach(function(pe){ge.get(pe).currentProgram.isReady()&&O.delete(pe)}),O.size===0){I(b);return}setTimeout(ne,10)}ie.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let At=null;function nn(b){At&&At(b)}function Cl(){Fn.stop()}function Pl(){Fn.start()}let Fn=new vh;Fn.setAnimationLoop(nn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(b){At=b,V.setAnimationLoop(b),b===null?Fn.stop():Fn.start()},V.addEventListener("sessionstart",Cl),V.addEventListener("sessionend",Pl),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(P),P=V.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,P,E),p=We.get(b,A.length),p.init(P),A.push(p),se.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Ve.setFromProjectionMatrix(se),J=this.localClippingEnabled,W=te.init(this.clippingPlanes,J),y=ye.get(b,m.length),y.init(),m.push(y),V.enabled===!0&&V.isPresenting===!0){let ne=_.xr.getDepthSensingMesh();ne!==null&&Gs(ne,P,-1/0,_.sortObjects)}Gs(b,P,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(H,re),Oe=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Oe&&Ne.addToRenderList(y,b),this.info.render.frame++,W===!0&&te.beginShadows();let F=p.state.shadowsArray;_e.render(F,b,P),W===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=y.opaque,I=y.transmissive;if(p.setupLights(),P.isArrayCamera){let ne=P.cameras;if(I.length>0)for(let pe=0,Se=ne.length;pe<Se;pe++){let Me=ne[pe];Ll(O,I,b,Me)}Oe&&Ne.render(b);for(let pe=0,Se=ne.length;pe<Se;pe++){let Me=ne[pe];Il(y,b,Me,Me.viewport)}}else I.length>0&&Ll(O,I,b,P),Oe&&Ne.render(b),Il(y,b,P);E!==null&&(M.updateMultisampleRenderTarget(E),M.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(_,b,P),Qe.resetDefaultState(),N=-1,Q=null,A.pop(),A.length>0?(p=A[A.length-1],W===!0&&te.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Gs(b,P,F,O){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ve.intersectsSprite(b)){O&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(se);let pe=q.update(b),Se=b.material;Se.visible&&y.push(b,pe,Se,F,Pe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ve.intersectsObject(b))){let pe=q.update(b),Se=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Pe.copy(pe.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(se)),Array.isArray(Se)){let Me=pe.groups;for(let Le=0,Ue=Me.length;Le<Ue;Le++){let Ee=Me[Le],je=Se[Ee.materialIndex];je&&je.visible&&y.push(b,pe,je,F,Pe.z,Ee)}}else Se.visible&&y.push(b,pe,Se,F,Pe.z,null)}}let ne=b.children;for(let pe=0,Se=ne.length;pe<Se;pe++)Gs(ne[pe],P,F,O)}function Il(b,P,F,O){let I=b.opaque,ne=b.transmissive,pe=b.transparent;p.setupLightsView(F),W===!0&&te.setGlobalState(_.clippingPlanes,F),O&&oe.viewport(v.copy(O)),I.length>0&&vr(I,P,F),ne.length>0&&vr(ne,P,F),pe.length>0&&vr(pe,P,F),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ll(b,P,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new dn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?fr:fn,minFilter:$n,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ne=p.state.transmissionRenderTarget[O.id],pe=O.viewport||v;ne.setSize(pe.z,pe.w);let Se=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(B),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Oe&&Ne.render(F);let Me=_.toneMapping;_.toneMapping=An;let Le=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),W===!0&&te.setGlobalState(_.clippingPlanes,O),vr(b,F,O),M.updateMultisampleRenderTarget(ne),M.updateRenderTargetMipmap(ne),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Ee=0,je=P.length;Ee<je;Ee++){let tt=P[Ee],ct=tt.object,Pt=tt.geometry,Ze=tt.material,Ce=tt.group;if(Ze.side===Nt&&ct.layers.test(O.layers)){let vt=Ze.side;Ze.side=Rt,Ze.needsUpdate=!0,Ul(ct,F,O,Pt,Ze,Ce),Ze.side=vt,Ze.needsUpdate=!0,Ue=!0}}Ue===!0&&(M.updateMultisampleRenderTarget(ne),M.updateRenderTargetMipmap(ne))}_.setRenderTarget(Se),_.setClearColor(B,z),Le!==void 0&&(O.viewport=Le),_.toneMapping=Me}function vr(b,P,F){let O=P.isScene===!0?P.overrideMaterial:null;for(let I=0,ne=b.length;I<ne;I++){let pe=b[I],Se=pe.object,Me=pe.geometry,Le=O===null?pe.material:O,Ue=pe.group;Se.layers.test(F.layers)&&Ul(Se,P,F,Me,Le,Ue)}}function Ul(b,P,F,O,I,ne){b.onBeforeRender(_,P,F,O,I,ne),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),I.onBeforeRender(_,P,F,O,b,ne),I.transparent===!0&&I.side===Nt&&I.forceSinglePass===!1?(I.side=Rt,I.needsUpdate=!0,_.renderBufferDirect(F,P,O,I,b,ne),I.side=Rn,I.needsUpdate=!0,_.renderBufferDirect(F,P,O,I,b,ne),I.side=Nt):_.renderBufferDirect(F,P,O,I,b,ne),b.onAfterRender(_,P,F,O,I,ne)}function xr(b,P,F){P.isScene!==!0&&(P=De);let O=ge.get(b),I=p.state.lights,ne=p.state.shadowsArray,pe=I.state.version,Se=we.getParameters(b,I.state,ne,P,F),Me=we.getProgramCacheKey(Se),Le=O.programs;O.environment=b.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(b.isMeshStandardMaterial?D:x).get(b.envMap||O.environment),O.envMapRotation=O.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",qe),Le=new Map,O.programs=Le);let Ue=Le.get(Me);if(Ue!==void 0){if(O.currentProgram===Ue&&O.lightsStateVersion===pe)return Nl(b,Se),Ue}else Se.uniforms=we.getUniforms(b),b.onBeforeCompile(Se,_),Ue=we.acquireProgram(Se,Me),Le.set(Me,Ue),O.uniforms=Se.uniforms;let Ee=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=te.uniform),Nl(b,Se),O.needsLights=Rf(b),O.lightsStateVersion=pe,O.needsLights&&(Ee.ambientLightColor.value=I.state.ambient,Ee.lightProbe.value=I.state.probe,Ee.directionalLights.value=I.state.directional,Ee.directionalLightShadows.value=I.state.directionalShadow,Ee.spotLights.value=I.state.spot,Ee.spotLightShadows.value=I.state.spotShadow,Ee.rectAreaLights.value=I.state.rectArea,Ee.ltc_1.value=I.state.rectAreaLTC1,Ee.ltc_2.value=I.state.rectAreaLTC2,Ee.pointLights.value=I.state.point,Ee.pointLightShadows.value=I.state.pointShadow,Ee.hemisphereLights.value=I.state.hemi,Ee.directionalShadowMap.value=I.state.directionalShadowMap,Ee.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Ee.spotShadowMap.value=I.state.spotShadowMap,Ee.spotLightMatrix.value=I.state.spotLightMatrix,Ee.spotLightMap.value=I.state.spotLightMap,Ee.pointShadowMap.value=I.state.pointShadowMap,Ee.pointShadowMatrix.value=I.state.pointShadowMatrix),O.currentProgram=Ue,O.uniformsList=null,Ue}function Dl(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=Ti.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function Nl(b,P){let F=ge.get(b);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function Af(b,P,F,O,I){P.isScene!==!0&&(P=De),M.resetTextureUnits();let ne=P.fog,pe=O.isMeshStandardMaterial?P.environment:null,Se=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Un,Me=(O.isMeshStandardMaterial?D:x).get(O.envMap||pe),Le=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ue=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ee=!!F.morphAttributes.position,je=!!F.morphAttributes.normal,tt=!!F.morphAttributes.color,ct=An;O.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ct=_.toneMapping);let Pt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ze=Pt!==void 0?Pt.length:0,Ce=ge.get(O),vt=p.state.lights;if(W===!0&&(J===!0||b!==Q)){let kt=b===Q&&O.id===N;te.setState(O,b,kt)}let Ke=!1;O.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==vt.state.version||Ce.outputColorSpace!==Se||I.isBatchedMesh&&Ce.batching===!1||!I.isBatchedMesh&&Ce.batching===!0||I.isBatchedMesh&&Ce.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Ce.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Ce.instancing===!1||!I.isInstancedMesh&&Ce.instancing===!0||I.isSkinnedMesh&&Ce.skinning===!1||!I.isSkinnedMesh&&Ce.skinning===!0||I.isInstancedMesh&&Ce.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ce.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ce.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ce.instancingMorph===!1&&I.morphTexture!==null||Ce.envMap!==Me||O.fog===!0&&Ce.fog!==ne||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==te.numPlanes||Ce.numIntersection!==te.numIntersection)||Ce.vertexAlphas!==Le||Ce.vertexTangents!==Ue||Ce.morphTargets!==Ee||Ce.morphNormals!==je||Ce.morphColors!==tt||Ce.toneMapping!==ct||Ce.morphTargetsCount!==Ze)&&(Ke=!0):(Ke=!0,Ce.__version=O.version);let Gt=Ce.currentProgram;Ke===!0&&(Gt=xr(O,P,I));let ni=!1,It=!1,Ws=!1,ht=Gt.getUniforms(),vn=Ce.uniforms;if(oe.useProgram(Gt.program)&&(ni=!0,It=!0,Ws=!0),O.id!==N&&(N=O.id,It=!0),ni||Q!==b){ee.reverseDepthBuffer?(me.copy(b.projectionMatrix),kd(me),Od(me),ht.setValue(T,"projectionMatrix",me)):ht.setValue(T,"projectionMatrix",b.projectionMatrix),ht.setValue(T,"viewMatrix",b.matrixWorldInverse);let kt=ht.map.cameraPosition;kt!==void 0&&kt.setValue(T,Ie.setFromMatrixPosition(b.matrixWorld)),ee.logarithmicDepthBuffer&&ht.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ht.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,It=!0,Ws=!0)}if(I.isSkinnedMesh){ht.setOptional(T,I,"bindMatrix"),ht.setOptional(T,I,"bindMatrixInverse");let kt=I.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ht.setValue(T,"boneTexture",kt.boneTexture,M))}I.isBatchedMesh&&(ht.setOptional(T,I,"batchingTexture"),ht.setValue(T,"batchingTexture",I._matricesTexture,M),ht.setOptional(T,I,"batchingIdTexture"),ht.setValue(T,"batchingIdTexture",I._indirectTexture,M),ht.setOptional(T,I,"batchingColorTexture"),I._colorsTexture!==null&&ht.setValue(T,"batchingColorTexture",I._colorsTexture,M));let Xs=F.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Fe.update(I,F,Gt),(It||Ce.receiveShadow!==I.receiveShadow)&&(Ce.receiveShadow=I.receiveShadow,ht.setValue(T,"receiveShadow",I.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(vn.envMap.value=Me,vn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(vn.envMapIntensity.value=P.environmentIntensity),It&&(ht.setValue(T,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&Ef(vn,Ws),ne&&O.fog===!0&&le.refreshFogUniforms(vn,ne),le.refreshMaterialUniforms(vn,O,j,k,p.state.transmissionRenderTarget[b.id]),Ti.upload(T,Dl(Ce),vn,M)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ti.upload(T,Dl(Ce),vn,M),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ht.setValue(T,"center",I.center),ht.setValue(T,"modelViewMatrix",I.modelViewMatrix),ht.setValue(T,"normalMatrix",I.normalMatrix),ht.setValue(T,"modelMatrix",I.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let kt=O.uniformsGroups;for(let qs=0,Cf=kt.length;qs<Cf;qs++){let Fl=kt[qs];C.update(Fl,Gt),C.bind(Fl,Gt)}}return Gt}function Ef(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function Rf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,P,F){ge.get(b.texture).__webglTexture=P,ge.get(b.depthTexture).__webglTexture=F;let O=ge.get(b);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,P){let F=ge.get(b);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,F=0){E=b,U=P,R=F;let O=!0,I=null,ne=!1,pe=!1;if(b){let Me=ge.get(b);if(Me.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(T.FRAMEBUFFER,null),O=!1;else if(Me.__webglFramebuffer===void 0)M.setupRenderTarget(b);else if(Me.__hasExternalTextures)M.rebindTextures(b,ge.get(b.texture).__webglTexture,ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ee=b.depthTexture;if(Me.__boundDepthTexture!==Ee){if(Ee!==null&&ge.has(Ee)&&(b.width!==Ee.image.width||b.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(b)}}let Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(pe=!0);let Ue=ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[P])?I=Ue[P][F]:I=Ue[P],ne=!0):b.samples>0&&M.useMultisampledRTT(b)===!1?I=ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?I=Ue[F]:I=Ue,v.copy(b.viewport),S.copy(b.scissor),G=b.scissorTest}else v.copy(ue).multiplyScalar(j).floor(),S.copy(fe).multiplyScalar(j).floor(),G=Be;if(oe.bindFramebuffer(T.FRAMEBUFFER,I)&&O&&oe.drawBuffers(b,I),oe.viewport(v),oe.scissor(S),oe.setScissorTest(G),ne){let Me=ge.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+P,Me.__webglTexture,F)}else if(pe){let Me=ge.get(b.texture),Le=P||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Me.__webglTexture,F||0,Le)}N=-1},this.readRenderTargetPixels=function(b,P,F,O,I,ne,pe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){oe.bindFramebuffer(T.FRAMEBUFFER,Se);try{let Me=b.texture,Le=Me.format,Ue=Me.type;if(!ee.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-O&&F>=0&&F<=b.height-I&&T.readPixels(P,F,O,I,ke.convert(Le),ke.convert(Ue),ne)}finally{let Me=E!==null?ge.get(E).__webglFramebuffer:null;oe.bindFramebuffer(T.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(b,P,F,O,I,ne,pe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){let Me=b.texture,Le=Me.format,Ue=Me.type;if(!ee.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=b.width-O&&F>=0&&F<=b.height-I){oe.bindFramebuffer(T.FRAMEBUFFER,Se);let Ee=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ee),T.bufferData(T.PIXEL_PACK_BUFFER,ne.byteLength,T.STREAM_READ),T.readPixels(P,F,O,I,ke.convert(Le),ke.convert(Ue),0);let je=E!==null?ge.get(E).__webglFramebuffer:null;oe.bindFramebuffer(T.FRAMEBUFFER,je);let tt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Fd(T,tt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ee),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ne),T.deleteBuffer(Ee),T.deleteSync(tt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,P=null,F=0){b.isTexture!==!0&&(jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,b=arguments[1]);let O=Math.pow(2,-F),I=Math.floor(b.image.width*O),ne=Math.floor(b.image.height*O),pe=P!==null?P.x:0,Se=P!==null?P.y:0;M.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,F,0,0,pe,Se,I,ne),oe.unbindTexture()},this.copyTextureToTexture=function(b,P,F=null,O=null,I=0){b.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1],P=arguments[2],I=arguments[3]||0,F=null);let ne,pe,Se,Me,Le,Ue;F!==null?(ne=F.max.x-F.min.x,pe=F.max.y-F.min.y,Se=F.min.x,Me=F.min.y):(ne=b.image.width,pe=b.image.height,Se=0,Me=0),O!==null?(Le=O.x,Ue=O.y):(Le=0,Ue=0);let Ee=ke.convert(P.format),je=ke.convert(P.type);M.setTexture2D(P,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,P.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,P.unpackAlignment);let tt=T.getParameter(T.UNPACK_ROW_LENGTH),ct=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Pt=T.getParameter(T.UNPACK_SKIP_PIXELS),Ze=T.getParameter(T.UNPACK_SKIP_ROWS),Ce=T.getParameter(T.UNPACK_SKIP_IMAGES),vt=b.isCompressedTexture?b.mipmaps[I]:b.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,vt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,vt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Se),T.pixelStorei(T.UNPACK_SKIP_ROWS,Me),b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,I,Le,Ue,ne,pe,Ee,je,vt.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,I,Le,Ue,vt.width,vt.height,Ee,vt.data):T.texSubImage2D(T.TEXTURE_2D,I,Le,Ue,ne,pe,Ee,je,vt),T.pixelStorei(T.UNPACK_ROW_LENGTH,tt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ct),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Pt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ze),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ce),I===0&&P.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(b,P,F=null,O=null,I=0){b.isTexture!==!0&&(jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,b=arguments[2],P=arguments[3],I=arguments[4]||0);let ne,pe,Se,Me,Le,Ue,Ee,je,tt,ct=b.isCompressedTexture?b.mipmaps[I]:b.image;F!==null?(ne=F.max.x-F.min.x,pe=F.max.y-F.min.y,Se=F.max.z-F.min.z,Me=F.min.x,Le=F.min.y,Ue=F.min.z):(ne=ct.width,pe=ct.height,Se=ct.depth,Me=0,Le=0,Ue=0),O!==null?(Ee=O.x,je=O.y,tt=O.z):(Ee=0,je=0,tt=0);let Pt=ke.convert(P.format),Ze=ke.convert(P.type),Ce;if(P.isData3DTexture)M.setTexture3D(P,0),Ce=T.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)M.setTexture2DArray(P,0),Ce=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,P.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,P.unpackAlignment);let vt=T.getParameter(T.UNPACK_ROW_LENGTH),Ke=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Gt=T.getParameter(T.UNPACK_SKIP_PIXELS),ni=T.getParameter(T.UNPACK_SKIP_ROWS),It=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ct.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ct.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Me),T.pixelStorei(T.UNPACK_SKIP_ROWS,Le),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ue),b.isDataTexture||b.isData3DTexture?T.texSubImage3D(Ce,I,Ee,je,tt,ne,pe,Se,Pt,Ze,ct.data):P.isCompressedArrayTexture?T.compressedTexSubImage3D(Ce,I,Ee,je,tt,ne,pe,Se,Pt,ct.data):T.texSubImage3D(Ce,I,Ee,je,tt,ne,pe,Se,Pt,Ze,ct),T.pixelStorei(T.UNPACK_ROW_LENGTH,vt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ke),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Gt),T.pixelStorei(T.UNPACK_SKIP_ROWS,ni),T.pixelStorei(T.UNPACK_SKIP_IMAGES,It),I===0&&P.generateMipmaps&&T.generateMipmap(Ce),oe.unbindTexture()},this.initRenderTarget=function(b){ge.get(b).__webglFramebuffer===void 0&&M.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?M.setTextureCube(b,0):b.isData3DTexture?M.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?M.setTexture2DArray(b,0):M.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){U=0,R=0,E=null,oe.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ol?"display-p3":"srgb",t.unpackColorSpace=Je.workingColorSpace===Cs?"display-p3":"srgb"}};var Nc=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ar=class extends wt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Et,h=Et,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class extends Ct{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vi=new et,Fc=new et,zr=[],kc=new pn,U1=new et,Xi=new it,qi=new In,Oc=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,U1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vi),kc.copy(e.boundingBox).applyMatrix4(vi),this.boundingBox.union(kc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vi),qi.copy(e.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),e.ray.intersectsSphere(qi)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,vi),Fc.multiplyMatrices(n,vi),Xi.matrixWorld=Fc,Xi.raycast(e,zr);for(let a=0,o=zr.length;a<o;a++){let l=zr[a];l.instanceId=s,l.object=this,t.push(l)}zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(r*this.count),r,this.count,il,Qt));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Co=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vs=new L,xs=new L,Bc=new et,Yi=new as,Hr=new In,Sa=new L,zc=new L,Po=class extends Mt{constructor(e=new $t,t=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)vs.fromBufferAttribute(t,r-1),xs.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=vs.distanceTo(xs);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Hr.radius+=s,e.ray.intersectsSphere(Hr)===!1)return;Bc.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Bc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=c){let m=h.getX(y),A=h.getX(y+1),_=Vr(this,e,Yi,l,m,A);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(d),m=Vr(this,e,Yi,l,y,p);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=c){let m=Vr(this,e,Yi,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Vr(this,e,Yi,l,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Vr(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(vs.fromBufferAttribute(a,r),xs.fromBufferAttribute(a,s),t.distanceSqToSegment(vs,xs,Sa,zc)>n)return;Sa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sa);if(!(l<e.near||l>e.far))return{distance:l,point:zc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Hc=class extends Po{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Vc=class extends wt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,r=[],s=[],a=[],o=new L,l=new et;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(gt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(gt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},or=class extends Bt{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Io=class extends or{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hl(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Gr=new L,wa=new hl,Ma=new hl,Ta=new hl,Lo=class extends Bt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Gr.subVectors(r[0],r[1]).add(r[0]),c=Gr);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Gr.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),wa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,p),Ma.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,p),Ta.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ma.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ta.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(wa.calc(l),Ma.calc(l),Ta.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gc(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function D1(i,e){let t=1-i;return t*t*e}function N1(i,e){return 2*(1-i)*i*e}function F1(i,e){return i*i*e}function ji(i,e,t,n){return D1(i,e)+N1(i,t)+F1(i,n)}function k1(i,e){let t=1-i;return t*t*t*e}function O1(i,e){let t=1-i;return 3*t*t*i*e}function B1(i,e){return 3*(1-i)*i*i*e}function z1(i,e){return i*i*i*e}function Qi(i,e,t,n,r){return k1(i,e)+O1(i,t)+B1(i,n)+z1(i,r)}var ys=class extends Bt{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qi(e,r.x,s.x,a.x,o.x),Qi(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends Bt{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qi(e,r.x,s.x,a.x,o.x),Qi(e,r.y,s.y,a.y,o.y),Qi(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_s=class extends Bt{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Bt{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Bt{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ji(e,r.x,s.x,a.x),ji(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Bt{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ji(e,r.x,s.x,a.x),ji(e,r.y,s.y,a.y),ji(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Bt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Gc(o,l.x,c.x,h.x,u.x),Gc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Lo,CubicBezierCurve:ys,CubicBezierCurve3:Uo,EllipseCurve:or,LineCurve:_s,LineCurve3:Do,QuadraticBezierCurve:bs,QuadraticBezierCurve3:No,SplineCurve:Ss}),ko=class extends Bt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Fo[r.type]().fromJSON(r))}return this}},ws=class extends ko{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _s(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new bs(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new ys(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ss(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new or(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Di=class extends ws{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ws().fromJSON(r))}return this}},H1={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Sh(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,f,d;if(n&&(s=q1(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return lr(s,a,t,o,l,d,0),a}};function Sh(i,e,t,n,r){let s,a;if(r===iv(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Wc(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Wc(s,i[s],i[s+1],a);return a&&Ls(a,a.next)&&(hr(a),a=a.next),a}function Kn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||at(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&J1(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?G1(i,n,r,s):V1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=W1(Kn(i),e,t),lr(i,e,t,n,r,s,2)):a===2&&X1(i,e,t,n,r,s):lr(Kn(i),e,t,n,r,s,1);break}}}function V1(i){let e=i.prev,t=i,n=i.next;if(at(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,f=r>s?r>a?r:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&bi(r,o,s,l,a,c,g.x,g.y)&&at(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function G1(i,e,t,n){let r=i.prev,s=i,a=i.next;if(at(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,y=o>l?o>c?o:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Oo(d,g,e,t,n),A=Oo(y,p,e,t,n),_=i.prevZ,w=i.nextZ;for(;_&&_.z>=m&&w&&w.z<=A;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=p&&_!==r&&_!==a&&bi(o,h,l,u,c,f,_.x,_.y)&&at(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=d&&w.x<=y&&w.y>=g&&w.y<=p&&w!==r&&w!==a&&bi(o,h,l,u,c,f,w.x,w.y)&&at(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=p&&_!==r&&_!==a&&bi(o,h,l,u,c,f,_.x,_.y)&&at(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=A;){if(w.x>=d&&w.x<=y&&w.y>=g&&w.y<=p&&w!==r&&w!==a&&bi(o,h,l,u,c,f,w.x,w.y)&&at(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function W1(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Ls(r,s)&&wh(r,n,n.next,s)&&cr(r,s)&&cr(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),hr(n),hr(n.next),n=i=s),n=n.next}while(n!==i);return Kn(n)}function X1(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ev(a,o)){let l=Mh(a,o);a=Kn(a,a.next),l=Kn(l,l.next),lr(a,e,t,n,r,s,0),lr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function q1(i,e,t,n){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Sh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(Q1(c));for(r.sort(Y1),s=0;s<r.length;s++)t=$1(r[s],t);return t}function Y1(i,e){return i.x-e.x}function $1(i,e){let t=Z1(i,e);if(!t)return e;let n=Mh(t,i);return Kn(n,n.next),Kn(t,t.next)}function Z1(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&bi(a<c?s:n,a,l,c,a<c?n:s,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(s-t.x),cr(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&K1(r,t)))&&(r=t,h=u)),t=t.next;while(t!==o);return r}function K1(i,e){return at(i.prev,i,e.prev)<0&&at(e.next,i,i.next)<0}function J1(i,e,t,n){let r=i;do r.z===0&&(r.z=Oo(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,j1(r)}function j1(i){let e,t,n,r,s,a,o,l,c=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(a>1);return i}function Oo(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Q1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bi(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ev(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tv(i,e)&&(cr(i,e)&&cr(e,i)&&nv(i,e)&&(at(i.prev,i,e.prev)||at(i,e.prev,e))||Ls(i,e)&&at(i.prev,i,i.next)>0&&at(e.prev,e,e.next)>0)}function at(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function wh(i,e,t,n){let r=Xr(at(i,e,t)),s=Xr(at(i,e,n)),a=Xr(at(t,n,i)),o=Xr(at(t,n,e));return!!(r!==s&&a!==o||r===0&&Wr(i,t,e)||s===0&&Wr(i,n,e)||a===0&&Wr(t,i,n)||o===0&&Wr(t,e,n))}function Wr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xr(i){return i>0?1:i<0?-1:0}function tv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cr(i,e){return at(i.prev,i,i.next)<0?at(i,e,i.next)>=0&&at(i,i.prev,e)>=0:at(i,e,i.prev)<0||at(i,i.next,e)<0}function nv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mh(i,e){let t=new Bo(i.i,i.x,i.y),n=new Bo(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Wc(i,e,t,n){let r=new Bo(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bo(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function iv(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var En=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Xc(e),qc(n,e);let a=e.length;t.forEach(Xc);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,qc(n,t[l]);let o=H1.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Xc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ms=class i extends $t{constructor(e=new Di([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:rv,_,w=!1,U,R,E,N;m&&(_=m.getSpacedPoints(h),w=!0,f=!1,U=m.computeFrenetFrames(h,!1),R=new L,E=new L,N=new L),f||(p=0,d=0,g=0,y=0);let Q=o.extractPoints(c),v=Q.shape,S=Q.holes;if(!En.isClockWise(v)){v=v.reverse();for(let Y=0,T=S.length;Y<T;Y++){let ae=S[Y];En.isClockWise(ae)&&(S[Y]=ae.reverse())}}let B=En.triangulateShape(v,S),z=v;for(let Y=0,T=S.length;Y<T;Y++){let ae=S[Y];v=v.concat(ae)}function K(Y,T,ae){return T||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(T,ae)}let k=v.length,j=B.length;function H(Y,T,ae){let ie,ee,oe,Re=Y.x-T.x,ge=Y.y-T.y,M=ae.x-Y.x,x=ae.y-Y.y,D=Re*Re+ge*ge,X=Re*x-ge*M;if(Math.abs(X)>Number.EPSILON){let $=Math.sqrt(D),q=Math.sqrt(M*M+x*x),we=T.x-ge/$,le=T.y+Re/$,ye=ae.x-x/q,We=ae.y+M/q,te=((ye-we)*x-(We-le)*M)/(Re*x-ge*M);ie=we+Re*te-Y.x,ee=le+ge*te-Y.y;let _e=ie*ie+ee*ee;if(_e<=2)return new he(ie,ee);oe=Math.sqrt(_e/2)}else{let $=!1;Re>Number.EPSILON?M>Number.EPSILON&&($=!0):Re<-Number.EPSILON?M<-Number.EPSILON&&($=!0):Math.sign(ge)===Math.sign(x)&&($=!0),$?(ie=-ge,ee=Re,oe=Math.sqrt(D)):(ie=Re,ee=ge,oe=Math.sqrt(D/2))}return new he(ie/oe,ee/oe)}let re=[];for(let Y=0,T=z.length,ae=T-1,ie=Y+1;Y<T;Y++,ae++,ie++)ae===T&&(ae=0),ie===T&&(ie=0),re[Y]=H(z[Y],z[ae],z[ie]);let ue=[],fe,Be=re.concat();for(let Y=0,T=S.length;Y<T;Y++){let ae=S[Y];fe=[];for(let ie=0,ee=ae.length,oe=ee-1,Re=ie+1;ie<ee;ie++,oe++,Re++)oe===ee&&(oe=0),Re===ee&&(Re=0),fe[ie]=H(ae[ie],ae[oe],ae[Re]);ue.push(fe),Be=Be.concat(fe)}for(let Y=0;Y<p;Y++){let T=Y/p,ae=d*Math.cos(T*Math.PI/2),ie=g*Math.sin(T*Math.PI/2)+y;for(let ee=0,oe=z.length;ee<oe;ee++){let Re=K(z[ee],re[ee],ie);se(Re.x,Re.y,-ae)}for(let ee=0,oe=S.length;ee<oe;ee++){let Re=S[ee];fe=ue[ee];for(let ge=0,M=Re.length;ge<M;ge++){let x=K(Re[ge],fe[ge],ie);se(x.x,x.y,-ae)}}}let Ve=g+y;for(let Y=0;Y<k;Y++){let T=f?K(v[Y],Be[Y],Ve):v[Y];w?(E.copy(U.normals[0]).multiplyScalar(T.x),R.copy(U.binormals[0]).multiplyScalar(T.y),N.copy(_[0]).add(E).add(R),se(N.x,N.y,N.z)):se(T.x,T.y,0)}for(let Y=1;Y<=h;Y++)for(let T=0;T<k;T++){let ae=f?K(v[T],Be[T],Ve):v[T];w?(E.copy(U.normals[Y]).multiplyScalar(ae.x),R.copy(U.binormals[Y]).multiplyScalar(ae.y),N.copy(_[Y]).add(E).add(R),se(N.x,N.y,N.z)):se(ae.x,ae.y,u/h*Y)}for(let Y=p-1;Y>=0;Y--){let T=Y/p,ae=d*Math.cos(T*Math.PI/2),ie=g*Math.sin(T*Math.PI/2)+y;for(let ee=0,oe=z.length;ee<oe;ee++){let Re=K(z[ee],re[ee],ie);se(Re.x,Re.y,u+ae)}for(let ee=0,oe=S.length;ee<oe;ee++){let Re=S[ee];fe=ue[ee];for(let ge=0,M=Re.length;ge<M;ge++){let x=K(Re[ge],fe[ge],ie);w?se(x.x,x.y+_[h-1].y,_[h-1].x+ae):se(x.x,x.y,u+ae)}}}W(),J();function W(){let Y=r.length/3;if(f){let T=0,ae=k*T;for(let ie=0;ie<j;ie++){let ee=B[ie];Ie(ee[2]+ae,ee[1]+ae,ee[0]+ae)}T=h+p*2,ae=k*T;for(let ie=0;ie<j;ie++){let ee=B[ie];Ie(ee[0]+ae,ee[1]+ae,ee[2]+ae)}}else{for(let T=0;T<j;T++){let ae=B[T];Ie(ae[2],ae[1],ae[0])}for(let T=0;T<j;T++){let ae=B[T];Ie(ae[0]+k*h,ae[1]+k*h,ae[2]+k*h)}}n.addGroup(Y,r.length/3-Y,0)}function J(){let Y=r.length/3,T=0;me(z,T),T+=z.length;for(let ae=0,ie=S.length;ae<ie;ae++){let ee=S[ae];me(ee,T),T+=ee.length}n.addGroup(Y,r.length/3-Y,1)}function me(Y,T){let ae=Y.length;for(;--ae>=0;){let ie=ae,ee=ae-1;ee<0&&(ee=Y.length-1);for(let oe=0,Re=h+p*2;oe<Re;oe++){let ge=k*oe,M=k*(oe+1),x=T+ie+ge,D=T+ee+ge,X=T+ee+M,$=T+ie+M;Pe(x,D,X,$)}}}function se(Y,T,ae){l.push(Y),l.push(T),l.push(ae)}function Ie(Y,T,ae){De(Y),De(T),De(ae);let ie=r.length/3,ee=A.generateTopUV(n,r,ie-3,ie-2,ie-1);Oe(ee[0]),Oe(ee[1]),Oe(ee[2])}function Pe(Y,T,ae,ie){De(Y),De(T),De(ie),De(T),De(ae),De(ie);let ee=r.length/3,oe=A.generateSideWallUV(n,r,ee-6,ee-3,ee-2,ee-1);Oe(oe[0]),Oe(oe[1]),Oe(oe[3]),Oe(oe[1]),Oe(oe[2]),Oe(oe[3])}function De(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function Oe(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sv(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Fo[r.type]().fromJSON(r)),new i(n,e.options)}},rv={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],y=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(f,1-g),new he(y,1-m)]:[new he(o,1-l),new he(h,1-u),new he(d,1-g),new he(p,1-m)]}};function sv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ts=class i extends $t{constructor(e=new Di([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(s,3)),this.setAttribute("uv",new ot(a,2));function c(h){let u=r.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;En.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let A=g[p];En.isClockWise(A)===!0&&(g[p]=A.reverse())}let y=En.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let A=g[p];d=d.concat(A)}for(let p=0,m=d.length;p<m;p++){let A=d[p];r.push(A.x,A.y,0),s.push(0,0,1),a.push(A.x,A.y)}for(let p=0,m=y.length;p<m;p++){let A=y[p],_=A[0]+u,w=A[1]+u,U=A[2]+u;n.push(_,w,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return av(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function av(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var zo=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends zo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function qr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ov(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ho=class extends Ni{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:s=e,o=2*t-n;break;case Vl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:a=e,l=2*n-t;break;case Vl:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,A=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*y+.5*g,w=d*p-d*y;for(let U=0;U!==o;++U)s[U]=m*a[h+U]+A*a[c+U]+_*a[l+U]+w*a[u+U];return s}},Vo=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Go=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case $s:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return $s}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&ov(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$s,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=uo;var Jn=class extends Zt{constructor(e,t,n){super(e,t,n)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Qr;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Zt{};Wo.prototype.ValueTypeName="color";var Xo=class extends Zt{};Xo.prototype.ValueTypeName="number";var qo=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(s,0,a,c-o,a,c,l);return s}},As=class extends Zt{InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Zt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Qr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Zt{};Yo.prototype.ValueTypeName="vector";var $c={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$o=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},lv=new $o,ur=class{constructor(e){this.manager=e!==void 0?e:lv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends ur{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$c.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=ir("img");function l(){h(),$c.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Zc=class extends ur{constructor(e){super(e)}load(e,t,n,r){let s=new wt,a=new Zo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Es=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Aa=new et,Kc=new L,Jc=new L,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kc),Jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jc),t.updateMatrixWorld(),Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jo=class extends Ko{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jc=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Jo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qc=class extends Es{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var tn=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ul="\\[\\]\\.:\\/",cv=new RegExp("["+ul+"]","g"),fl="[^"+ul+"]",hv="[^"+ul.replace("\\.","")+"]",uv=/((?:WC+[\/:])*)/.source.replace("WC",fl),fv=/(WCOD+)?/.source.replace("WCOD",hv),dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),mv=new RegExp("^"+uv+fv+dv+pv+"$"),gv=["material","materials","bones","map"],jo=class{constructor(e,t,n){let r=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(e){let t=mv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);gv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=jo;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ay=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qo);var Ht=Uint8Array,ki=Uint16Array,vv=Int32Array,Th=new Ht([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ah=new Ht([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xv=new Ht([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Eh=function(i,e){for(var t=new ki(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new vv(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Rh=Eh(Th,2),Ch=Rh.b,yv=Rh.r;Ch[28]=258,yv[258]=28;var Ph=Eh(Ah,0),_v=Ph.b,cy=Ph.r,ml=new ki(32768);for($e=0;$e<32768;++$e)mn=($e&43690)>>1|($e&21845)<<1,mn=(mn&52428)>>2|(mn&13107)<<2,mn=(mn&61680)>>4|(mn&3855)<<4,ml[$e]=((mn&65280)>>8|(mn&255)<<8)>>1;var mn,$e,dr=function(i,e,t){for(var n=i.length,r=0,s=new ki(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new ki(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ki(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=e-i[r],u=a[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[ml[u]>>l]=c}else for(o=new ki(n),r=0;r<n;++r)i[r]&&(o[r]=ml[a[i[r]-1]++]>>15-i[r]);return o},pr=new Ht(288);for($e=0;$e<144;++$e)pr[$e]=8;var $e;for($e=144;$e<256;++$e)pr[$e]=9;var $e;for($e=256;$e<280;++$e)pr[$e]=7;var $e;for($e=280;$e<288;++$e)pr[$e]=8;var $e,Ih=new Ht(32);for($e=0;$e<32;++$e)Ih[$e]=5;var $e;var bv=dr(pr,9,1);var Sv=dr(Ih,5,1),dl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Kt=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},pl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},wv=function(i){return(i+7)/8|0},Lh=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Ht(i.subarray(e,t))};var Mv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],zt=function(i,e,t){var n=new Error(e||Mv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,zt),!t)throw n;return n},Tv=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,y=e.m,p=e.n;if(!r||h&&!d)return o?new Ht(0):t.subarray(0,e.b||0);o&&(t=new Ht(r*3));var m=function(Oe){var Y=t.length;if(Oe>Y){var T=new Ht(Math.max(Y*2,Oe));T.set(t),t=T}};do{if(!d){h=Kt(i,u,1);var A=Kt(i,u+1,3);if(u+=3,A)if(A==1)d=bv,g=Sv,y=9,p=5;else if(A==2){var R=Kt(i,u,31)+257,E=Kt(i,u+10,15)+4,N=R+Kt(i,u+5,31)+1;u+=14;for(var Q=new Ht(N),v=new Ht(19),S=0;S<E;++S)v[xv[S]]=Kt(i,u+S*3,7);u+=E*3;for(var G=dl(v),B=(1<<G)-1,z=dr(v,G,1),S=0;S<N;){var K=z[Kt(i,u,B)];u+=K&15;var _=K>>4;if(_<16)Q[S++]=_;else{var k=0,j=0;for(_==16?(j=3+Kt(i,u,3),u+=2,k=Q[S-1]):_==17?(j=3+Kt(i,u,7),u+=3):_==18&&(j=11+Kt(i,u,127),u+=7);j--;)Q[S++]=k}}var H=Q.subarray(0,R),re=Q.subarray(R);y=dl(H),p=dl(re),d=dr(H,y,1),g=dr(re,p,1)}else zt(1);else{var _=wv(u)+4,w=i[_-4]|i[_-3]<<8,U=_+w;if(U>r){l&&zt(0);break}c&&m(f+w),t.set(i.subarray(_,Math.min(U,_+t.length-f)),f),e.b=f+=w,e.p=u=U*8,e.f=h;continue}if(u>a){l&&zt(0);break}}c&&m(f+131072);for(var ue=(1<<y)-1,fe=(1<<p)-1,Be=u;;Be=u){var k=d[pl(i,u)&ue],Ve=k>>4;if(u+=k&15,u>a){l&&zt(0);break}if(k||zt(2),Ve<256)t[f++]=Ve;else if(Ve==256){Be=u,d=null;break}else{var W=Ve-254;if(Ve>264){var S=Ve-257,J=Th[S];W=Kt(i,u,(1<<J)-1)+Ch[S],u+=J}var me=g[pl(i,u)&fe],se=me>>4;me||zt(3),u+=me&15;var re=_v[se];if(se>3){var J=Ah[se];re+=pl(i,u)&(1<<J)-1,u+=J}if(u>a){l&&zt(0);break}c&&m(f+131072);var Ie=f+W;if(f<re){var Pe=s-re,De=Math.min(re,Ie);for(Pe+f<0&&zt(3);f<De;++f)t[f]=n[Pe+f]}for(;f<Ie;++f)t[f]=t[f-re]}}e.l=d,e.p=Be,e.b=f,e.f=h,d&&(h=1,e.m=y,e.d=g,e.n=p)}while(!h&&(c||f<t.length));return f!=t.length&&o?Lh(t,0,f):t.subarray(0,f)};var Av=new Ht(0);var Ev=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&zt(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&zt(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function hy(i,e){return Tv(i.subarray(Ev(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var gl=typeof TextDecoder<"u"&&new TextDecoder,Rv=0;try{gl.decode(Av,{stream:!0}),Rv=1}catch{}var Cv=function(i){for(var e="",t=0;;){var n=i[t++],r=(n>127)+(n>223)+(n>239);if(t+r>i.length)return{s:e,r:Lh(i,t-1)};r?r==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}};function uy(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(gl)return gl.decode(i);var r=Cv(i),s=r.s,t=r.r;return t.length&&zt(8),s}}var Uh={calm:"pilot_rift_calm",mind:"pilot_rift_mind",body:"pilot_rift_body",order:"pilot_rift_order",fury:"pilot_rift_fury",chaos:"pilot_rift_chaos"};function Pv(i){return Object.prototype.hasOwnProperty.call(Uh,i)}function Dh(i){let e=/\[domain:([a-z]+),(\d+)\]$/.exec(i);if(!e)return;let t=e[1];if(t&&Pv(t))return{element:Uh[t],seed:Number(e[2])}}var Iv={thunder:"pilot_pair_thunder",verdict:"pilot_pair_verdict",breath:"pilot_pair_breath",focus:"pilot_pair_focus",gravity:"pilot_pair_gravity",lotus:"pilot_pair_lotus",dew:"pilot_pair_dew",rift:"pilot_pair_rift",vow:"pilot_pair_vow"};function Nh(i){let e=/\[pair:(dew|rift|vow|focus|gravity|lotus|thunder|verdict|breath),(\d+)\]$/.exec(i);if(e)return{element:Iv[e[1]],seed:Number(e[2])}}var my={pilot_rift_calm:"#61F1BC",pilot_rift_mind:"#67CFFF",pilot_rift_body:"#F78429",pilot_rift_order:"#FFDD81",pilot_rift_fury:"#FF5A36",pilot_rift_chaos:"#B97AFC",pilot_pair_thunder:"#80CFFF",pilot_pair_verdict:"#FF7543",pilot_pair_breath:"#B9F286",pilot_pair_focus:"#FF9065",pilot_pair_gravity:"#C299FF",pilot_pair_lotus:"#FFDF99",pilot_pair_dew:"#71E7F5",pilot_pair_rift:"#FF806C",pilot_pair_vow:"#FFCB73"};function Fh(){let i=new Uint8Array(262144),e=2084777950;for(let n=0;n<i.length;n++)e^=e<<13,e^=e>>>17,e^=e<<5,i[n]=e>>>24;let t=new ar(i,256,256);return t.wrapS=t.wrapT=er,t.minFilter=t.magFilter=Ft,t.generateMipmaps=!1,t.needsUpdate=!0,t}var Us=`
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(position.xy*2.,centre.z/max(.001,centre.w),1.);
}`,Ds=`
precision highp float;
uniform sampler2D uNoise;
uniform float uHandoff,uReveal,uCut,uPrevious,uAspect,uAge,uTier,uSeed,uA,uB;
uniform vec4 uCard;
varying vec2 vUv;
float sat(float x){return clamp(x,0.,1.);}
float hash21(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.).x;
}
`,mr=`
void main(){
  vec3 c=max(renderScene(vUv),vec3(0.));
  float m=max(c.r,max(c.g,c.b));
  float h=max(0.,m-.76);
  c*=1.-h*h/((.24+h)*max(.001,m));
  float alpha=smoothstep(.0,.21,uReveal);
  if(uTier<2.5) alpha*=1.-smoothstep(1.75,2.30,uReveal);
  c+=(hash21(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(c,alpha*uHandoff);
}`;function kh(){return{uHandoff:{value:1},uIgnition:{value:0},uSpark:{value:new L},uReveal:{value:0},uHabit:{value:0},uCut:{value:0},uPrevious:{value:0},uTier:{value:1},uAge:{value:0},uAspect:{value:.48},uCard:{value:new st(.15,.25,.85,.78)},uSeed:{value:0},uA:{value:0},uB:{value:0},uNoise:{value:Fh()}}}function Oh(i,e,t="Motion",n=mr){let r=new lt({name:t,uniforms:e,vertexShader:Us,fragmentShader:Ds+i+n,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1}),s=new it(new Ui(1,1),r);return s.position.z=-.91,s.frustumCulled=!1,s.visible=!1,s.renderOrder=-2,s}var Bh=`float pwSoft(float x){return exp2(-x*x);}
float pwDisc(vec2 p){return exp2(-dot(p,p));}
vec4 pwNoise(vec2 p){
 vec2 f=fract(p);
 return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.);
}`,zh=`// Fixed points in the moving plane. Light falls off over the head and
// extends back along the ray, with individual lengths and scattering lobes.
float pwStars(vec2 p,vec2 dir,float slide,float zoom,float cut){
 vec4 v=texture2D(uNoise,(floor(p)+.5)/256.);
 vec2 q=fract(p)-.5-.53*(v.zy-.5);
 float along=dot(q,dir);
 float across=dot(q,vec2(dir.y,-dir.x));
 float r=(.015+.054*v.x*v.x)*zoom;
 float tail=along/(r+.007+.16*slide*(.31+v.z));
 float ray=pwSoft(across/r)*pwSoft(tail);
 return smoothstep(cut,.998,v.w)*(.74+.25*sin(uReveal*(1.13+v.x)+v.y*39.))
  *(ray+.125*pwDisc(.32*q/r))*(1.-smoothstep(.264,.47,abs(along)));
}`,Hh=`vec3 throughSpark(vec2 uv){
 vec2 q=uv;
 vec3 emitted=vec3(0.);
 float transmission=1.;
 if(uIgnition>.5&&(uReveal<2.22+max(.0,uAspect-.58)||abs(uv.x-.5)>.16)){
   float full=step(2.5,uTier),high=step(3.5,uTier);
   float t=uReveal,key=uSeed*57.13;
   float age=(t-pwStart())*pwRate();
   vec2 d=vec2((uv.x-.5)*uAspect,uv.y-pwOrigin());
   float radius=length(d);
   vec2 shift=vec2(0.);
   vec3 white=vec3(1.12,1.07,.949);
   vec3 ice=vec3(.28,.51,.99);
   vec3 gold=vec3(1.14,.59,.172);
   vec3 tint=mix(uSpark,white,.266);
   float residual=full*smoothstep(.91,1.72,age);
   vec2 dir=d/max(radius,.0001);
   float axis=d.x-pwAxis(d.y);
   vec2 p=vec2(axis,d.y);
   vec4 cloud=pwNoise(vec2(13.,11.)*p+vec2(.152*t+key,-.241*t));
   vec4 shear=pwNoise(p*vec2(31.,29.)+cloud.yz*1.91+vec2(-.38*t,key));
   vec4 crystal=pwNoise(p*vec2(96.,117.)+shear.wx*1.94+vec2(.691*t,.84*t));
   float ripple=.59*(cloud.x-.5)+.29*(shear.g-.5)+.12*(crystal.g-.5);
   float side=axis/sqrt(.000061+axis*axis);
   float grit=(.22+.78*cloud.z)*(.49+.82*crystal.w);
   vec3 prism=mix(ice,gold,smoothstep(.14,.87,shear.z+.19*side));
   vec3 fringe=mix(prism,uSpark,.52);
   if(age<1.73+max(.0,uAspect-.58)){
     float lead=age-pwDelay(d);
     float charge=smoothstep(.0,pwStart(),t);
     float impact=pwSoft(age*9.33);
     float flight=smoothstep(-.064,.219,age);
     float escape=smoothstep(.31,1.39,age);
     // The high pass folds out first. The fold then travels down to the
     // lower verge. It never reverses when the ignition dissipates.
     float scar=lead+ripple*(.193-.098*(1.-full))*smoothstep(.002,.084,radius);
     float mouth=smoothstep(-.018,.053,scar);
     float edge=pwSoft(12.7*scar);
     float veil=pwSoft(6.41*scar);
     float trail=pwSoft((scar-.054)*20.4);
     float iris=smoothstep(-.087,.056,age);
     float stepIn=flight*(1.-escape)*(.24+.46*full+.30*high);
     // Distant pinpoints approach the camera in perspective. The two
     // scales retain their individual positions and velocities.
     float drift=.042*t+.331*flight+.47*smoothstep(.03,1.16,age);
     float warp=1.-.35*flight;
     vec2 at=d*warp*exp2(-drift*.48);
     float scatter=pwStars(at*49.+key,dir,stepIn,1.,.53)
                 +.54*pwStars(at*89.+4.73+key,dir,stepIn,1.23,.37);
     float veilLight=.21+.41*charge+.66*impact;
     float surf=abs(axis+.083*ripple);
     float nerve=pwSoft(16.*surf)*pwSoft(d.y*3.1);
     float filament=pwSoft((surf-.01)*98.);
     vec3 beyond=vec3(.006,.008,.033)+vec3(.053,.046,.128)*cloud.r*shear.z;
     beyond+=fringe*nerve*(.087+.56*filament)*grit*veilLight;
     beyond+=mix(ice,white,.36)*scatter*(.23+.89*high+.48*impact);
     // Matter aligns in the shear before the planes part. The light is
     // confined to the two folded lips. Fine caustics follow the same relief.
     float bundle=scar+(.012+.017*high)*(shear.z-.51)+.012*(crystal.r-.51);
     float seam=pwSoft(bundle*128.);
     float caustic=pwSoft((bundle-.009-.024*shear.g)*131.);
     float filament2=pwSoft((bundle+.015+.044*cloud.z)*84.);
     float torn=.29+.62*shear.b+.16*crystal.a+.28*cloud.w;
     float swelling=iris*(.41+.32*full+.29*high);
     float light=swelling*torn;
     vec3 lip=fringe*(.42*veil+.56*edge+.46*trail*crystal.b);
     lip+=mix(white,tint,.43)*seam*(.86+.63*crystal.b);
     lip+=mix(tint,prism,.61)*(caustic*.64+filament2*.52)*full;
     lip+=tint*edge*shear.x*crystal.r*high;
     float stage=1.-mouth;
     emitted=beyond*stage+lip*light;
     transmission=mouth*(1.-.47*trail);
     // Short focal collapse then a single crossing. Perspective stretches
     // the luminous residue towards the flanks instead of a circular wipe.
     float source=charge*(1.-smoothstep(.005,.206,age));
     float pin=pwDisc(d*vec2(202.,236.));
     float glint=pwDisc(d*vec2(12.,453.))+.48*pwDisc(p*vec2(489.,18.));
     float spill=pwDisc(d*vec2(17.,23.));
     emitted+=white*(pin*3.48+.58*glint)*(source+.54*impact);
     emitted+=mix(tint,white,.34)*spill*(.34*source+.91*impact);
     if(high>.5){
       vec2 ray=dir+.071*(shear.rg-.5);
       vec4 streak=pwNoise(ray*27.+key-.39*t);
       float shard=pow(max(.001,streak.b),5.)*(.51+.44*streak.r);
       float rays=smoothstep(-.128,.03,age)*pwSoft((age-radius*.88)*5.8)*pwSoft(radius*3.34);
       emitted+=mix(tint,prism,.47)*shard*rays*1.43;
       emitted+=white*scatter*pwSoft((lead-.139)*4.86)*1.69;
     }
     vec2 normal=vec2(side,-.29*side+.29*dir.y);
     shift=normal*(.017+.012*high)*trail+dir*.036*impact*pwSoft(radius*6.);
   }
   // One irregular, refracting remnant at opposite outer flanks, never
   // an outline around the card. A travelling glint catches it in repose.
   if(residual>.0){
     float turn=cos(key)<.0?-1.:1.;
     float x=d.x*turn/uAspect,y=uv.y;
     float shearSide=2.*smoothstep(.26,.82,y)-1.;
     float bank=x*shearSide;
     float local=y+.17*sin(x*4.9+.39*t+key);
     float run=.5+.5*cos(5.7*local-1.49*t+key);
     float caust=.453+.026*sin(13.*y+key+.59*t)+.084*ripple-bank;
     float broken=.28+.72*shear.w;
     float trim=smoothstep(.16,.35,bank)*residual*(.18+.29*high);
     float fold=pwSoft(caust*14.)*trim*(.16+run);
     float witness=fold*broken*pwSoft((caust+.021*(crystal.b-.5))*69.);
     float sparks=pwStars((uv+vec2(.014,-.022)*t)*vec2(14.,38.)+key,dir,.16,1.41,.59);
     emitted+=mix(fringe,tint,.65)*fold*grit*.51+prism*witness;
     emitted+=white*sparks*(.11+.47*high)*residual*smoothstep(.24,.47,bank);
     shift+=vec2(turn*shearSide*.015,.006)*fold;
     transmission*=1.-.34*fold;
   }
   q=clamp(uv-shift/vec2(uAspect,1.),vec2(.0001),vec2(.9999));
 }
 return renderScene(q)*transmission+emitted;
}`;var Vh=`float pwOrigin(){return clamp(uCard.w+.104,.846,.899);}
float pwStart(){return uTier<2.5?.229:uTier<3.5?.365:.471;}
float pwRate(){return uTier<2.5?1.39:uTier<3.5?1.12:1.;}`,Gh=`float pwAxis(float y){
  float side=cos(11.*uSeed)<0.?-1.:1.;
  return side*(.203*y+.036*sin(y*9.2))*.25/max(.25,uAspect)
   +.021*(sin(y*13.+uSeed*11.)-sin(uSeed*11.));
}
float pwDelay(vec2 d){
  float across=abs(d.x-pwAxis(d.y));
  return .417*abs(d.y)+across*(1.46+.59*abs(d.y))+.22*across*across;
}`,Wh=`float enteredPlane(vec2 clip){
  if(uIgnition<.5)return 1.;
  vec2 d=vec2(clip.x*uAspect*.5,clip.y*.5+.5-pwOrigin());
  float age=(uReveal-pwStart())*pwRate()-pwDelay(d);
  return smoothstep(.045,.189,age);
}`;var vl=`
${Vh}
${Gh}
`,Nn=`
uniform float uIgnition,uReveal;
uniform vec4 uCard;
${vl}
${Wh}
`;var Xh=`
uniform vec3 uSpark;
uniform float uIgnition;
${vl}
${Bh}
${zh}
${Hh}
`;var Hy=["pilot_aether","pilot_land","pilot_space","pilot_ring","pilot_ignite","pilot_ignite","pilot_ignite","pilot_charge","pilot_seal","pilot_azure","pilot_ruby"],qh=/\[forge:(10|[0-9]),(\d+),(\d+)\]$/;var Yh={variants:["mtg.relic~c2339ac3b8","mtg.relic~04ddcefb3f","mtg.relic~66a0412b87","mtg.relic~0e2a5f6a42","mtg.relic~f48223791d","mtg.relic~8496b6872e","mtg.relic~c0e97ef039","mtg.relic~7b662ebf0f","mtg.relic~b49b4ce92f","mtg.relic~4e83c55bdf","mtg.relic~bdb3cfd918","mtg.relic~9f2a73b84d","mtg.relic~343fd6c92f","mtg.relic~17deb7c0c7","mtg.relic~e184411013","mtg.relic~db64c49ab8","mtg.relic~cc38fd78df","mtg.relic~54a165b5b4","mtg.relic~be60a054cc","mtg.relic~4d6308bad4","mtg.relic~8a4c9543fe","mtg.relic~fc4ee21ce5","mtg.gear~fb64a18a0b","mtg.engine~ad7304b35e","mtg.engine~9c348686fb"],prints:{"blb-243":"3,0,4110791/1/1","blb-244":"6,32,1804346/1/16","blb-245":"6,0,3533873/1/21","blb-246":"6,16,8006746/2/17","blb-247":"6,0,1439030/2/11","blb-248":"7,0,5350201/2/22","blb-249":"7,48,4430719/2/22","blb-250":"8,0,658642/2/24","blb-251":"3,0,7065179/1/4","blb-395":"7,48,6433290/3/22","fin-252":"8,16,2331221/1/23","fin-253":"7,0,7265739/4/22","fin-254":"6,0,7307596/1/14","fin-255":"7,48,6102352/4/22","fin-256":"6,32,4995786/2/20","fin-257":"7,48,3309742/3/22","fin-258":"7,0,39115/3/22","fin-259":"6,32,1582319/1/14","fin-260":"3,0,7337869/1/1","fin-261":"7,0,6610941/2/22","fin-262":"6,0,4180607/1/13","fin-263":"3,0,4143155/1/10","fin-264":"7,48,5997369/3/22","fin-265":"7,0,7527853/1/22","fin-266":"3,0,3531504/2/1","fin-267":"8,0,1557707/3/23","fin-268":"3,0,3234386/2/0","fin-269":"6,48,2781459/2/11","fin-270":"6,16,5209383/1/16","fin-350":"7,0,7265739/4/22","fin-351":"7,48,6102352/4/22","fin-352":"7,48,3309742/4/22","fin-353":"7,48,5997369/4/22","fin-562":"7,0,344370/3/22","fin-563":"7,0,2221507/3/22","isd-216":"7,0,2027438/1/22","isd-217":"7,48,285596/2/22","isd-218":"6,0,6963760/2/18","isd-219":"7,32,8128056/1/22","isd-220":"3,0,2922682/3/2","isd-221":"7,32,5395273/2/22","isd-222":"3,0,4799190/2/3","isd-223":"3,0,3951310/2/2","isd-224":"6,0,6237490/1/13","isd-225":"6,0,6083941/2/12","isd-226":"6,16,8359822/4/15","isd-227":"7,0,7656408/2/22","isd-228":"3,32,5473340/3/1","isd-229":"7,32,4769551/2/22","isd-230":"3,0,7884204/1/1","isd-231":"7,0,2802516/3/22","isd-232":"7,0,1971144/2/22","isd-233":"7,48,7406360/2/22","isd-234":"6,48,1151533/1/16","isd-235":"7,48,7148971/2/22","isd-236":"4,32,4567142/3/13","isd-237":"7,0,4542643/1/22","lea-230":"6,0,5979394/3/19","lea-231":"5,0,5172975/2/17","lea-233":"6,0,7954217/2/19","lea-234":"4,48,7872871/2/11","lea-235":"6,0,5362978/4/13","lea-236":"3,0,4738619/3/0","lea-237":"6,0,74847/2/13","lea-238":"6,0,4525413/2/19","lea-239":"4,0,1884560/2/12","lea-240":"6,0,4691018/3/15","lea-241":"6,0,3530810/3/19","lea-242":"6,0,5438231/3/13","lea-243":"6,48,7851661/3/19","lea-244":"6,0,1854887/3/13","lea-245":"4,32,1816665/2/13","lea-246":"6,0,5333400/3/13","lea-247":"6,0,1877227/3/17","lea-248":"6,0,5588223/2/13","lea-249":"6,0,1386619/3/19","lea-250":"6,0,1566641/2/12","lea-251":"6,32,2876788/2/12","lea-252":"6,0,198871/3/19","lea-253":"6,0,326197/2/13","lea-254":"6,16,7464045/3/14","lea-255":"3,0,4499581/2/1","lea-256":"6,0,6428218/3/13","lea-257":"6,16,666994/2/13","lea-258":"3,16,6628051/2/1","lea-260":"6,0,1796907/3/17","lea-261":"4,21,4382941/4/11","lea-262":"4,19,6347051/4/11","lea-263":"4,17,5250659/4/11","lea-264":"4,20,2747782/4/11","lea-266":"6,0,3420407/3/13","lea-267":"3,0,2695520/2/1","lea-268":"6,0,388708/2/19","lea-269":"5,0,7410048/2/11","lea-270":"6,0,1979017/2/12","lea-271":"4,32,7369551/3/13","lea-272":"6,0,6545084/3/18","lea-273":"6,0,4019621/2/12","lea-274":"6,0,5702112/4/17","lea-275":"6,0,5744399/3/17","lea-276":"6,0,2170441/2/12","ltr-0":"6,48,1937411/4/15","ltr-236":"7,48,550054/4/22","ltr-237":"7,48,5785925/2/22","ltr-238":"6,32,6895297/2/15","ltr-239":"7,48,8194946/4/22","ltr-240":"6,0,6322905/3/18","ltr-241":"6,0,4990128/3/13","ltr-242":"5,0,8367419/1/11","ltr-243":"6,32,7855325/1/14","ltr-244":"4,32,7814500/2/14","ltr-245":"7,32,3250777/3/22","ltr-246":"6,48,1937411/4/15","ltr-247":"4,32,5655139/4/15","ltr-248":"4,0,1292685/3/14","ltr-249":"3,0,3220642/1/4","ltr-250":"7,48,4761557/3/22","ltr-251":"6,0,5504026/2/20","ltr-252":"5,0,2235476/1/14","ltr-298":"7,32,5985768/3/22","ltr-398":"7,32,134625/4/22","ltr-400":"5,0,2235476/2/14","ltr-409":"7,48,4761557/4/22","ltr-451":"6,48,1937411/4/15","ltr-746":"7,48,550054/4/22","ltr-747":"7,48,8194946/4/22","ltr-748":"6,48,1937411/4/15","ltr-749":"4,32,5655139/4/15","mh3-120":"3,0,2617715/2/1","mh3-209":"6,0,4950/3/13","mh3-210":"6,0,5285922/2/15","mh3-211":"5,0,2232217/2/11","mh3-212":"6,0,2392781/2/14","mh3-213":"6,0,1099685/3/17","mh3-291":"5,21,1245702/3/13","mh3-292":"5,19,6503077/3/13","mh3-293":"3,32,6557462/2/1","mh3-294":"5,17,1034240/3/13","mh3-295":"5,20,1462415/3/13","mh3-296":"5,18,4729472/3/13","mh3-297":"6,0,4398596/3/13","mh3-298":"5,0,6411920/2/11","mh3-345":"5,21,1245702/4/13","mh3-346":"5,19,6503077/4/13","mh3-347":"5,17,1034240/4/13","mh3-348":"5,20,1462415/4/13","mh3-349":"5,18,4729472/4/13","mtg:2X2:298:en::":"5,0,51969/3/15","mtg:2X2:299:en::":"7,48,439081/3/22","mtg:2X2:300:en::":"7,0,4802763/2/22","mtg:2X2:301:en::":"5,0,8282613/2/11","mtg:2X2:302:en::":"7,0,641037/3/22","mtg:2X2:303:en::":"6,0,7792997/4/13","mtg:2X2:304:en::":"7,32,996370/3/22","mtg:2X2:305:en::":"6,0,6849410/2/13","mtg:2X2:306:en::":"5,4,6035378/2/13","mtg:2X2:307:en::":"7,0,655619/2/22","mtg:2X2:309:en::":"7,0,4899409/3/22","mtg:2X2:310:en::":"6,0,2727284/3/13","mtg:2X2:311:en::":"5,0,5411478/3/16","mtg:2X2:312:en::":"6,0,6187742/3/13","mtg:2X2:313:en::":"6,0,8076602/3/21","mtg:2X2:314:en::":"6,0,8175549/3/14","mtg:2X2:315:en::":"6,0,1567531/3/13","mtg:2X2:316:en::":"6,48,1151533/1/16","mtg:2X2:317:en::":"6,0,1936359/3/13","mtg:2X2:391:en::":"5,0,51969/3/15","mtg:2X2:392:en::":"7,48,439081/3/22","mtg:2X2:393:en::":"6,0,7792997/4/13","mtg:2X2:395:en::":"6,0,2727284/3/13","mtg:2X2:396:en::":"5,0,5411478/3/16","mtg:2X2:397:en::":"6,0,6187742/3/13","mtg:2X2:398:en::":"6,0,8175549/3/14","mtg:2X2:399:en::":"6,0,1936359/3/13","mtg:2X2:555:en::":"5,0,51969/3/15","mtg:2X2:556:en::":"7,48,439081/3/22","mtg:2X2:557:en::":"7,0,641037/3/22","mtg:2X2:558:en::":"6,0,7792997/4/13","mtg:2X2:559:en::":"7,32,996370/3/22","mtg:2X2:561:en::":"7,0,4899409/3/22","mtg:2X2:562:en::":"6,0,2727284/3/13","mtg:2X2:563:en::":"5,0,5411478/3/16","mtg:2X2:564:en::":"6,0,6187742/3/13","mtg:2X2:565:en::":"6,0,8076602/3/21","mtg:2X2:566:en::":"6,0,8175549/3/14","mtg:2X2:567:en::":"6,0,1567531/3/13","mtg:2X2:568:en::":"6,0,1936359/3/13","mtg:LTR:375:en::":"7,48,550054/4/22","mtg:LTR:376:en::":"7,48,8194946/4/22","mtg:LTR:377:en::":"6,0,6322905/3/18","mtg:LTR:378:en::":"6,0,4990128/3/13","mtg:LTR:379:en::":"7,32,3250777/3/22","mtg:LTR:380:en::":"6,48,1937411/4/15","mtg:LTR:381:en::":"4,32,5655139/4/15","mtg:LTR:382:en::":"4,0,1292685/3/14","mtg:LTR:397:en::":"7,32,5985768/3/22","mtg:LTR:687:en::":"7,48,550054/4/22","mtg:LTR:688:en::":"7,48,5785925/2/22","mtg:LTR:689:en::":"6,32,6895297/2/15","mtg:LTR:690:en::":"7,48,8194946/4/22","mtg:LTR:691:en::":"6,0,6322905/3/18","mtg:LTR:692:en::":"6,0,4990128/3/13","mtg:LTR:693:en::":"5,0,8367419/1/11","mtg:LTR:694:en::":"6,32,7855325/1/14","mtg:LTR:695:en::":"4,32,7814500/2/14","mtg:LTR:696:en::":"7,32,3250777/3/22","mtg:LTR:697:en::":"6,48,1937411/4/15","mtg:LTR:698:en::":"4,32,5655139/4/15","mtg:LTR:699:en::":"4,0,1292685/3/14","mtg:LTR:700:en::":"3,0,3220642/1/4","mtg:LTR:701:en::":"7,48,4761557/3/22","mtg:LTR:702:en::":"6,0,5504026/2/20","mtg:LTR:703:en::":"5,0,2235476/1/14","mtg:LTR:746z:en::":"7,48,550054/4/22","mtg:LTR:747z:en::":"7,48,8194946/4/22","mtg:LTR:748z:en::":"6,48,1937411/4/15","mtg:LTR:749z:en::":"4,32,5655139/4/15","mtg:LTR:786:en::":"7,48,550054/4/22","mtg:LTR:787:en::":"7,48,8194946/4/22","mtg:LTR:788:en::":"6,0,6322905/3/18","mtg:LTR:789:en::":"6,0,4990128/3/13","mtg:LTR:790:en::":"7,32,3250777/3/22","mtg:LTR:791:en::":"6,48,1937411/4/15","mtg:LTR:792:en::":"4,32,5655139/4/15","mtg:LTR:793:en::":"4,0,1292685/3/14","mtg:MH3:461:en::":"6,0,4950/3/13","mtg:MH3:462:en::":"6,0,1099685/3/17","mtg:MH3:519:en::":"5,0,2232217/2/11","mtg:NEO:496:en::":"7,0,2859898/3/22","mtg:NEO:497:en::":"8,32,6385279/3/23","mtg:NEO:498:en::":"4,32,4758091/3/13","mtg:NEO:499:en::":"8,32,5190405/3/23","mtg:NEO:500:en::":"8,16,3486316/3/23","mtg:RAV:254:en::":"6,0,5033411/3/15","mtg:RAV:255:en::":"5,32,1577136/1/11","mtg:RAV:256:en::":"6,0,5073917/3/20","mtg:RAV:257:en::":"6,0,8229149/4/13","mtg:RAV:258:en::":"6,0,704614/3/13","mtg:RAV:259:en::":"6,0,5929443/2/13","mtg:RAV:260:en::":"5,32,4103142/1/11","mtg:RAV:261:en::":"3,0,3815950/2/1","mtg:RAV:262:en::":"5,32,4056585/1/11","mtg:RAV:263:en::":"7,48,64429/2/22","mtg:RAV:264:en::":"3,0,1794734/2/1","mtg:RAV:265:en::":"3,0,7090495/2/1","mtg:RAV:266:en::":"3,32,1944049/3/1","mtg:RAV:267:en::":"7,32,784114/3/22","mtg:RAV:268:en::":"7,32,1719524/2/22","mtg:RAV:269:en::":"6,0,7734640/3/15","mtg:RAV:270:en::":"5,32,2980242/1/11","mtg:RAV:271:en::":"5,0,5950704/2/13","mtg:RAV:272:en::":"7,0,514442/3/22","mtg:RAV:273:en::":"4,48,1239513/1/14","mtg:RAV:274:en::":"6,0,4461221/2/16","mtg:ROE:215:en::":"6,32,4459091/3/14","mtg:ROE:216:en::":"5,0,1268542/2/14","mtg:ROE:217:en::":"3,0,7477091/2/9","mtg:ROE:218:en::":"7,0,3500206/3/22","mtg:ROE:219:en::":"6,0,3769224/3/13","mtg:ROE:220:en::":"7,48,4897292/2/22","mtg:ROE:221:en::":"7,48,6559875/2/22","mtg:ROE:222:en::":"4,48,4724337/1/14","mtg:ROE:223:en::":"3,16,7874185/1/1","mtg:ROE:224:en::":"3,0,498997/2/1","mtg:ROE:225:en::":"6,0,6518899/3/15","mtg:ROE:226:en::":"7,0,808757/2/22","mtg:STX:251:en::":"3,32,4157246/1/1","mtg:STX:252:en::":"3,0,6818687/1/8","mtg:STX:253:en::":"3,0,5098452/3/6","mtg:STX:254:en::":"3,0,1461268/1/1","mtg:STX:255:en::":"3,16,4831901/1/1","mtg:STX:256:en::":"6,0,5595573/1/14","mtg:STX:257:en::":"3,0,3952235/2/1","mtg:STX:258:en::":"5,0,1995447/2/15","mtg:STX:259:en::":"6,0,1714514/3/15","mtg:STX:260:en::":"7,0,7235046/2/22","mtg:STX:261:en::":"7,32,2362782/2/22","mtg:STX:357:en::":"3,0,5098452/3/6","mtg:STX:358:en::":"6,0,1714514/3/15","mtg:USG:286:en::":"6,16,1131615/3/15","mtg:USG:287:en::":"3,0,7239523/2/4","mtg:USG:288:en::":"6,0,4095058/3/13","mtg:USG:289:en::":"6,0,1388276/3/21","mtg:USG:290:en::":"6,0,633498/2/16","mtg:USG:291:en::":"3,0,7055731/3/10","mtg:USG:292:en::":"4,0,7187259/2/16","mtg:USG:293:en::":"6,0,2754637/2/15","mtg:USG:294:en::":"6,0,7968708/2/17","mtg:USG:295:en::":"6,0,3126290/3/13","mtg:USG:296:en::":"6,0,5591639/3/14","mtg:USG:297:en::":"3,0,6302794/2/1","mtg:USG:298:en::":"3,0,6041203/4/1","mtg:USG:299:en::":"6,0,6059414/3/13","mtg:USG:300:en::":"5,0,5789374/3/15","mtg:USG:301:en::":"6,0,5766758/3/18","mtg:USG:302:en::":"6,0,5947401/3/13","mtg:USG:303:en::":"3,16,2874776/2/1","mtg:USG:304:en::":"6,0,8246893/3/13","mtg:USG:305:en::":"3,0,3009767/3/3","mtg:USG:306:en::":"6,0,1871383/3/18","mtg:USG:307:en::":"6,0,5141154/2/16","mtg:USG:308:en::":"6,0,7981000/3/19","mtg:USG:309:en::":"6,0,6718625/4/15","mtg:USG:310:en::":"6,0,7226312/3/13","mtg:USG:311:en::":"5,0,5691804/2/11","mtg:USG:312:en::":"6,0,3727992/3/12","mtg:USG:313:en::":"6,0,3555157/2/19","mtg:USG:314:en::":"5,0,4185912/2/17","mtg:USG:315:en::":"3,16,2845528/2/1","mtg:USG:316:en::":"6,0,8315863/3/13","mtg:USG:317:en::":"3,0,2130635/2/1","mtg:USG:318:en::":"5,0,6411920/2/11","mtg:WAR:237:en::":"5,4,6035378/2/13","mtg:WAR:238:en::":"6,0,4251230/2/12","mtg:WAR:239:en::":"4,0,4344814/1/14","mtg:WAR:240:en::":"3,0,6958985/1/0","mtg:WAR:241:en::":"4,48,2942499/1/11","mtg:WAR:242:en::":"3,0,2645938/1/4","mtg:WAR:243:en::":"3,32,3120216/1/1","mtg:WOE:242:en::":"6,32,2511767/4/15","mtg:WOE:243:en::":"6,32,6549561/1/14","mtg:WOE:244:en::":"5,0,4924642/2/16","mtg:WOE:245:en::":"6,32,7416033/2/17","mtg:WOE:246:en::":"3,0,1331365/1/9","mtg:WOE:247:en::":"6,0,2723757/3/14","mtg:WOE:248:en::":"5,0,4842030/3/11","mtg:WOE:249:en::":"4,48,4724337/1/14","mtg:WOE:250:en::":"3,0,4172624/1/4","mtg:WOE:251:en::":"6,0,1978659/2/20","mtg:WOE:252:en::":"3,0,996878/3/0","mtg:WOE:253:en::":"6,32,1282236/2/19","mtg:WOE:366:en::":"6,32,2511767/4/15","mtg:WOE:367:en::":"6,0,2723757/3/14","mtg:WOE:368:en::":"5,0,4842030/3/11","mtg:WOE:369:en::":"3,0,996878/3/0","neo-239":"3,0,6183407/1/4","neo-240":"7,0,1798519/2/22","neo-241":"8,0,2425325/1/23","neo-242":"3,32,5554908/2/5","neo-243":"3,0,2123833/2/6","neo-244":"3,0,4934137/1/0","neo-245":"7,0,2859898/3/22","neo-246":"6,0,6495689/1/15","neo-247":"8,16,5809681/2/23","neo-248":"3,0,6934449/1/0","neo-249":"8,32,6385279/3/23","neo-250":"4,32,4758091/3/13","neo-251":"5,0,6197592/1/17","neo-252":"7,0,6360210/1/22","neo-253":"3,0,2833236/1/5","neo-254":"3,0,509990/2/0","neo-255":"8,32,5190405/3/23","neo-256":"3,0,3239113/2/1","neo-257":"3,0,4061131/2/1","neo-258":"3,0,3309726/1/7","neo-259":"3,0,3659143/1/8","neo-260":"8,16,3486316/3/23","neo-261":"8,32,4415760/1/23","neo-262":"3,0,3975305/2/0","neo-263":"3,0,2722314/2/3","neo-401":"7,0,2859898/4/22","neo-402":"8,32,6385279/4/23","neo-403":"4,32,4758091/4/13","neo-404":"8,32,5190405/4/23","neo-405":"8,16,3486316/4/23","tdm-238":"5,32,1284002/2/18","tdm-239":"3,32,2086305/1/1","tdm-240":"7,48,900774/3/22","tdm-241":"4,0,4568321/1/15","tdm-242":"3,0,6419190/1/8","tdm-243":"3,0,1902749/1/1","tdm-244":"5,32,5079840/2/18","tdm-245":"5,32,5010749/2/18","tdm-246":"4,52,5839983/4/11","tdm-247":"5,32,710697/2/18","tdm-248":"5,32,7821480/2/18","tdm-249":"3,0,5827045/1/9","tdm-323":"3,32,2086305/2/1","tdm-324":"7,48,900774/4/22","tdm-325":"4,52,5839983/4/11","tdm-419":"4,52,5839983/4/11"}};var $h=/\[relic:([0-8]),([0-9]{1,2}),(\d+)\]$/,Uv=[{element:"pilot_lotus",variant:"mtg.relic~cc38fd78df",seed:1792645,prints:["lea-232"]},{element:"pilot_sapphire",variant:"mtg.relic~9f2a73b84d",seed:3092825,prints:["lea-265"]},{element:"pilot_vault",variant:"mtg.relic~54a165b5b4",seed:6772491,prints:["lea-259","mtg:2X2:308:en::","mtg:2X2:394:en::","mtg:2X2:560:en::"]}],Dv=["pilot_lotus","pilot_sapphire","pilot_vault","pilot_anima","pilot_facet","pilot_reserve","pilot_unseal","pilot_armour","pilot_drive"],Nv=Yh.prints,Yy=new Map(Object.entries(Nv).map(([i,e])=>[i,Dv[Number(e[0])]])),Fv=new Map;Uv.forEach((i,e)=>i.prints.forEach(t=>Fv.set(t,e)));var Zh=/\[poly:([0-4]),(\d+),(\d+)\]$/,kv=[{element:"pilot_confluence",variant:"mtg.quad~96658e0f47",motion:0,seed:2167931,prints:["ltr-192","ltr-317","ltr-434","ltr-741","mtg:LTR:643:en::","mtg:LTR:741z:en::","mtg:LTR:809:en::"]},{element:"pilot_sundering",variant:"mtg.five~f7b491beec",motion:9,seed:5234432,prints:["mtg:2X2:192:en::","mtg:2X2:481:en::"]},{element:"pilot_skycoil",variant:"mtg.five~1f30264969",motion:5,seed:3864991,prints:["tdm-174","tdm-309"]},{element:"pilot_songflight",variant:"mtg.five~baa527dd2d",motion:0,seed:1884937,prints:["ltr-234","ltr-331","ltr-745","mtg:LTR:685:en::","mtg:LTR:745z:en::","mtg:LTR:823:en::"]},{element:"pilot_conduit",variant:"mtg.five~e46f54a8cd",motion:1,seed:5782064,prints:["mtg:WAR:208:en::"]}],Ov=new Map;kv.forEach((i,e)=>i.prints.forEach(t=>Ov.set(t,e)));var e2=["pilot_wur","pilot_ubg","pilot_wbr","pilot_wbg","pilot_urg","pilot_wub","pilot_ubr","pilot_wrg","pilot_brg","pilot_wug"],Kh=/\[triad:(\d),(\d+),(\d+)\]$/;var Jh=`  vec4 laminaRand(float id){
    vec4 r=fract((id+17.18*uSeed)*vec4(.11138,.1089,.15961,.13679));
    r+=dot(r,r.ywxz+19.23);
    return fract((r.xxyz+r.zyww)*r.wyzx);
  }
  vec2 leafTurn(float angle,vec2 p){
    float c=cos(angle),s=sin(angle);
    return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  }`,jh=`  vec2 unfoldSeed(float id,float a,float v,vec4 r,float full,float high){
    float t=rgTime();
    float groupId=floor(id/3.);
    float part=id-3.*groupId;
    float nut=1.-step(.5,part);
    float shell=1.-nut;
    float hand=part<1.5?-1.:1.;
    float origin=rgSlot(groupId);
    float dt=rgTimeOfFlight(t,groupId);
    float flight=max(.0,dt);
    float repeatFlight=step(.1,t-rgSpark(origin)-dt);
    float terminal=mix(.93,1.24+.39*r.x+.18*r.w,full);
    float rise=rgRise(flight,terminal);
    float heat=rgBell((dt-.08)*4.1);
    float base=rgLog(origin)-.005+.013*sin(groupId*11.+uSeed*16.);
    float ceiling=.315+.52*full+.023*high+.089*r.y;
    float x=origin,y=base;
    float handOff=smoothstep(.024,.325,flight);
    float cant=.7*sin(17.*groupId+3.41*uSeed)*(1.-handOff);
    float weight=1.;
    float open=.0,tilt=.0,angle=.0;
    float slip=.0;
    if(nut>.5){
      float side=origin<.5?-1.:1.;
      if(full<.5){
        // One fruit has only a short updraft. Let it bank broadside over
        // the dark gap above the coals before the table comes back.
        float climb=rgRise(flight,.72);
        float bankLite=smoothstep(.12,.66,flight);
        float drift=max(.0,flight-.52);
        x=origin+side*.107*climb-side*.24*drift*drift;
        y=mix(base,.19+.009*r.y,climb)-.106*drift*drift;
        angle=1.57+side*1.34*bankLite-.19*side*sin(6.1*drift);
        tilt=mix(.94,-.46,bankLite)+.31*sin(5.7*drift);
        open=.96*bankLite;
        slip=.11*bankLite;
      }else{
        float edge=.5+side*(.441+.029*r.z);
        float carry=flight-terminal;
        float after=max(.0,carry);
        float slipstream=sin(3.51*flight+8.*r.w);
        x=mix(origin,edge,smoothstep(.0,.38+.105*full,flight));
        x+=.023*slipstream*handOff;
        float sail=rgRise(max(.0,carry+.18+.31*r.w),1.38+.89*r.z);
        x-=side*(.37+.47*r.y)*sail;
        float roll=sin((3.27+1.51*r.z)*after+r.x*6.28);
        float buoyancy=high*.033*roll+.021*sin(after*2.8+4.*r.w);
        y=mix(base,ceiling,rise)+sail*buoyancy-.053*after*after*(.76+.49*r.z);
        y+=.031*handOff*(1.-rise);
        float turn=smoothstep(-.44,.183,carry+.139*r.y);
        // Start tangent to the updraft. Turn through a single quarter arc
        // towards the centre, then let each wing bank at its own rate.
        float bank=.34*side*roll+.79*sin((1.83+.74*r.w)*after+r.y*5.);
        float hover=1.57+side*1.57+bank;
        tilt=mix(.781+.24*slipstream,.67*roll+.51*cos(2.37*after+r.y*5.2),turn);
        angle=mix(1.57+.62*slipstream*handOff,hover,turn);
        open=turn*(.57+.17*full+.26*high);
        weight=1.-smoothstep(1.41,2.44,carry);
        slip=.17*roll*turn;
      }
    }else{
      y+=flight*(.214+.235*r.x-(.614+.48*r.y)*flight);
      x+=hand*flight*(.11+.37*r.z)+flight*.046;
      angle=1.57+hand*(.26+.29*r.w+flight*(2.15+r.x*4.1));
      tilt=.34+.74*sin(flight*5.7+r.z*3.);
      weight=1.-smoothstep(.39,.86,flight);
    }
    weight*=mix(1.,smoothstep(-.47,-.15,dt),repeatFlight);
    // The two halves rotate away at the moment the seed lifts.
    float almond=sqrt(max(.0,1.-(a*2.-1.)*(a*2.-1.)));
    float core=sqrt(max(.0,1.-(a*8.2-1.)*(a*8.2-1.)));
    float sail=sin(3.14159*a)*(.29+.38*r.y+(.89-.56*r.y)*a);
    float breadth=mix(.0072*almond,.0078*core+.0186*sail*(.56+.48*r.w),open);
    float span=mix(.012+.017*r.z,.043+.065*r.x,open);
    float farWing=smoothstep(.25,.93,r.y);
    span*=.73+.27*farWing;
    breadth*=.68+.32*farWing;
    float fold=tilt+(.21+.43*r.y)*a+.26*open*v;
    float bend=almond*(.0019+.027*open*(r.w-.5))+a*a*slip*.081;
    float offset=breadth*v*cos(fold)+bend+.005*shell*hand*almond;
    offset+=open*(a*a*.017*(r.y-.46)+.004*sin(7.4*a+3.*r.w));
    float spread=full*smoothstep(.609,.791,y);
    if(full<.5&&nut>.5){
      spread=smoothstep(.12,.65,flight);
      span=mix(span,.079+.024*r.x,spread);
      breadth*=1.24;
    }
    float plane=.68+.42*r.w;
    // Spread the banks in depth only after the shell is well below the arc.
    y+=full*spread*open*(.041*(r.w-.5)+.016*(r.x-.5));
    weight*=1.-spread*open*.32*(1.-r.w);
    // A hard fruit remains at the leading edge as the much thinner blade banks.
    // Only the blade folds edge-on. Keep the nut round even on the narrow side.
    float neck=smoothstep(.11,.34,a);
    float body=core*.00855*(.71+.32*farWing)*v*plane;
    float tipBias=.76+.48*r.x+.46*(a-.55)*(r.z-.5);
    float vane=breadth*v*cos(fold)*tipBias*plane;
    float arc=(a-.15)*(a-.15)*(.038*(r.w-.5)+slip*.104);
    float twist=.0055*sin(5.47*a+7.*r.z+.67*tilt)+.005*r.x*a;
    float edge=body+vane*neck+arc+twist;
    offset=mix(offset,edge,spread*open);
    span*=1.+full*spread*open*(plane-.975+.105*r.z);
    vec2 delta=leafTurn(angle+cant,vec2(span*(a-.135),offset));
    float ray=rgIncident(vec2(x*uAspect,y)+delta);
    float sun=rgShaft(ray,rgBreeze(t));
    vSky=vec3(spread,sun,sin(fold+.57*angle));
    float glow=(.089+.79*heat+.93*nut*handOff*(1.-open))*(1.-.34*repeatFlight);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(open,glow,weight,cos(fold));
    vKind=vec4(nut,shell,r.y,r.w);
    return vec2(((x-.5)*uAspect+delta.x)*rgHand(),y-.5+delta.y);
  }`,Qh=`  vec2 peelGold(float id,float a,float v,vec4 r,float full,float high){
    float t=wbTime();
    float x=.083+.831*r.x;
    float bank=step(.436,r.z);
    float side=r.w>.51?1.:-1.;
    float beat=wbBeat(x);
    float age=t-beat+.29-.36*r.y;
    float launch=age;
    float rest=step(2.66,t);
    float branch=.0;
    if(rest>.5){
      float period=3.88+1.43*r.w;
      launch=mod(t-2.66+period*r.z,period)-.2;
      branch=smoothstep(2.66,3.07,t);
    }
    float dt=max(.0,launch);
    float stretch=smoothstep(-.06,.238,launch);
    float price=wbCut(x,t,bank);
    float base=wbContour(x,t,bank)+side*price;
    float radius=.012+.046*r.w;
    float sweep=1.-exp(-2.96*dt);
    float turn=side*(dt*(3.16+4.21*r.z)+.26*r.x);
    float bend=1.23*sin(3.*a+turn+4.*r.z);
    float spin=turn+bend+.67*a;
    float tip=sin(a*3.141593);
    float pulse=wbPeak((launch-.163)*4.62);
    float depth=cos(spin+.29*v);
    float peel=(.57+.2*full+.23*high)*(1.-rest*.31);
    float width=(.0026+.0066*r.z)*tip*(.55+.33*stretch+.25*sin(7.2*a+2.1*r.z));
    vec2 flake=vec2((a-.5)*radius,(v*width*depth+.005*tip*sin(spin))*side);
    float flip=turn*.37+.41*side*r.z*sin(dt*4.);
    vec2 offset=leafTurn(flip,flake)*peel;
    float drift=(r.y-.47)*.236*sweep+.026*sin(6.*dt+r.w*19.)*stretch;
    float height=base-side*price*sweep+.042*sin(4.31*dt+r.x*7.)*sweep;
    // A flake thrown from the lower lip rises towards the missing
    // strip. At the upper edge the corresponding flakes settle in place.
    height-=dt*dt*mix(.024,.154,bank)*peel;
    float courier=bank*high*step(.53,r.y);
    float transit=smoothstep(.02,1.12,dt);
    float target=wbContour(x,t,.0);
    height=mix(height,mix(base,1.048-target,transit),courier);
    float flank=x<.5?.046:.954;
    drift=mix(drift,(flank-x)*sin(3.14159*transit)+.013*sin(turn),courier);
    float weight=smoothstep(-.209,.032,launch)*(1.-smoothstep(.418+.49*courier,1.29,dt));
    weight*=mix(1.-smoothstep(2.39,2.66,t),branch*smoothstep(.33,.95,r.w),rest);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(stretch,pulse,weight,depth);
    vKind=vec4(bank,side,r.y,r.w);
    return vec2(((x-.5)*uAspect+drift*uAspect+offset.x)*wbHand(),
                mix(height,1.048-height,bank)-.5+offset.y);
  }`,eu=`  float flare(float x){return exp2(-x*x);}
  void main(){
    float a=vSheet.x,v=vSheet.y,q=vSheet.z,r=vSheet.w;
    float open=vTurn.x,heat=vTurn.y;
    float facing=vTurn.w;
    float shine=flare((facing-.356+.227*v)*7.4);
    float rim=smoothstep(.57,.92,abs(v));
    vec4 flake=texture2D(uNoise,vec2(a*17.+r*65.,v*3.29+q*87.)/256.);
    vec4 slice=texture2D(uNoise,vec2(a*39.+r*103.,v*6.+q*7.)/256.);
    float light=.24+.42*abs(facing)+.33*flake.z;
    vec3 color;
    float opacity=1.;
    if(uA==1.){
      vec3 gold=mix(vec3(.31,.115,.017),vec3(1.,.72,.184),light);
      color=gold*(.58+.31*heat+.42*rim+.47*slice.z);
      color+=vec3(1.,.934,.754)*(shine+.74*rim+.14*heat)*(.39+.72*flake.x);
      opacity=.69+.27*flake.w;
    }else{
      float nut=vKind.x;
      float membrane=open*smoothstep(.14,.27,a);
      float radius=abs(v+.46-.22*sin(a*3.51));
      float mid=flare(radius*15.);
      float veins=fract(a*(5.7+3.1*r)-.47*v-.148*v*v+.04*flake.x);
      float rib=flare((veins-.5)*8.3)*smoothstep(.17,.35,a);
      vec3 hull=vec3(.147,.052,.014)*(.42+.62*light+.41*flake.g);
      hull+=vec3(1.,.318,.036)*heat*(.23+.29*rim+.29*light+.21*slice.x);
      hull+=vec3(1.,.851,.354)*nut*(.23+.61*heat)*(.38+.38*light+.35*shine);
      vec3 green=mix(vec3(.117,.47,.103),vec3(.943,.891,.216),vKind.z);
      vec3 skin=green*(.43+.64*light+.27*slice.x);
      skin+=vec3(.932,1.,.624)*(.35*mid+.177*rib+.187*rim+.37*shine);
      color=mix(hull,skin,membrane);
      opacity=mix(.97,.39+.34*light+.29*mid+.17*rib+.12*rim,membrane);
      if(vSky.x>.0){
        // Riblets fan out from the seed instead of crossing a regular grid.
        float tilt=vSky.z;
        float beam=vSky.y;
        float edgeLight=flare((v+.805-.141*a)*10.);
        float stem=flare((v+.54-.19*sin(3.74*a))*(7.7+4.*a));
        float path=(v+.63)/(a+.37)+.135*v*v+.08*slice.y;
        float strand=fract((4.22+2.69*r)*path+.49*q-.55*sqrt(max(.001,a+.02)));
        float stria=flare((strand-.48)*9.3)*smoothstep(.28,.64,a);
        float border=smoothstep(.68,.99,abs(v));
        float window=flare((a-.53+.18*tilt)*3.3);
        float depthMix=.38+.62*smoothstep(.18,.9,vKind.z);
        float scatter=.37+.34*abs(facing)+.41*beam;
        float flick=flare((tilt-.21+.49*v+.16*a)*4.6);
        vec3 olive=mix(vec3(.105,.499,.117),vec3(.863,.678,.173),.107+.786*vKind.z);
        vec3 ivory=vec3(1.,.956,.609);
        vec3 copper=vec3(.942,.416,.047);
        vec3 gradient=mix(copper,olive,smoothstep(.13,.59,a))*(.38+.67*scatter);
        vec3 skinLight=gradient*(.45+.41*slice.z+.28*flake.x+.17*window);
        skinLight+=ivory*(.29*stem+.123*stria+.43*edgeLight+.29*flick+.24*border)*(.52+.67*scatter);
        skinLight+=vec3(.52,.77,.31)*(.17+.21*flick)*window;
        // The forward-facing rim of the fruit glows until the charcoal core cools.
        float end=flare((a-.126)*10.1);
        float glint=flare((v+.39+.26*tilt)*3.6)*end;
        float smoothNut=(.51+.49*end)*(1.-.68*v*v);
        float translucency=(.41+.37*heat+.28*beam)*(.68+.41*depthMix);
        vec3 fruit=vec3(.093,.036,.013)+copper*(.36+.68*flake.x)*translucency*smoothNut;
        fruit+=ivory*glint*(.13+.33*beam+.16*heat);
        fruit+=vec3(1.,.526,.076)*(.64*edgeLight+.5*border+.21*heat);
        float blade=smoothstep(.121,.273,a);
        vec3 lit=mix(fruit,skinLight,blade);
        float veil=.34+.25*depthMix+.24*stem+.19*border+.19*flick+.1*stria;
        color=mix(color,lit,vSky.x*smoothstep(.14,.67,open));
        opacity=mix(opacity,mix(.99,veil,blade),vSky.x*smoothstep(.14,.67,open));
      }
    }
    float visible=smoothstep(.08,.31,uAge);
    if(uTier<2.5)visible*=1.-smoothstep(1.64,2.29,uAge);
    color/=1.+max(.0,max(color.r,max(color.g,color.b))-.91)*.71;
    gl_FragColor=vec4(color,vTurn.z*min(1.,opacity)*visible*(1.-smoothstep(.81,1.,abs(v))));
  }`;var tu=`  float rgTime(){return uAge*(uB==1.?1.104:uB==4.?.943:1.);}
  float rgHand(){return uSeed>.65?-1.:1.;}
  float rgBell(float x){return exp2(-x*x);}
  // Shared source direction for the air and the seed blade. In both passes
  // coordinates are in viewport heights, before horizontal mirroring.
  float rgBreeze(float t){
    return sin(.93*t+17.*uSeed)+.38*sin(1.62*t-17.*uSeed);
  }
  float rgIncident(vec2 p){
    return (p.x-.088*uAspect)/max(.082,1.135-p.y);
  }
  float rgShaft(float ray,float breeze){
    return rgBell((ray-.82-.043*breeze)*2.27);
  }`,nu=`  float rgLog(float x){
    return .113+.071*x+.022*sin(x*6.64+uSeed*9.)+.008*sin(18.17*x+uSeed*11.);
  }
  float rgSpark(float x){
    if(uTier<2.5)return .45+.23*x;
    float delay=(uB==8.?abs(x-.5)*1.5:x);
    return .437+.722*delay+.062*sin(x*5.+uSeed*8.);
  }`,iu=`  float rgInterval(){return 5.36+.48*uSeed;}
  float rgSlot(float id){
    // Interleave the near and far seeds rather than sorting along the slope.
    return .106+.785*fract(.185+id*.618034+.033*sin(17.*id+uSeed*18.));
  }
  float rgTimeOfFlight(float t,float id){
    float start=rgSpark(rgSlot(id));
    float first=t-start;
    if(id>mix(.5,4.5,step(3.5,uTier))||uTier<2.5)return first;
    float again=t-5.74-.89*id-.21*sin(11.*id+8.*uSeed);
    float stepTime=rgInterval();
    return again<-.48?first:mod(again+.48,stepTime)-.48;
  }
  float rgRise(float dt,float top){
    float k=clamp(dt/top,.0,1.);
    return k*k*(3.-2.*k);
  }`,ru=`  vec3 rgGlow(float y){
    float w=clamp(y,.0,1.);
    float q=w*w;
    return vec3(.927,.149,.017)*w+vec3(1.,.58,.064)*q+vec3(.946,.969,.612)*q*q;
  }`,su=`  vec3 rgFire(vec3 night,vec2 p,float t,float full,float high){
    float x=p.x,y=p.y;
    float stem=rgLog(x);
    float h=y-stem;
    float first=t-rgSpark(x);
    float local=dLobe((x-rgSlot(0.))*6.4);
    float landing=mix(local,1.,full);
    float wave=dLobe((first-.067)*4.87);
    float thrust=dLobe((first-.326)*3.41);
    float dying=dLobe((first-.697)*2.26);
    float coal=smoothstep(1.6,3.16,t);
    float pulse=.0;
    if(full>.5&&t>4.89){
      float rest=rgTimeOfFlight(t,.0);
      pulse=local*dLobe(rest*3.29);
      if(high>.5){
        for(int i=1;i<=4;i++){
          float slot=float(i);
          pulse+=dLobe((x-rgSlot(slot))*6.42)*dLobe(rgTimeOfFlight(t,slot)*3.1);
        }
      }
    }
    float warmth=(wave+.67*thrust+.28*dying)*landing+pulse*.53;
    float wake=.11+.1*sin(x*17.+.8*t)+.06*sin(x*11.-1.41*t);
    float live=(.19+coal*wake+.98*warmth)*(.52+.25*full+.23*high);
    float clock=.63*t+.94*(1.-exp(-1.37*t));
    // Curling sheets of hot air lift away from stationary black bark.
    vec2 hot=vec2(x*uAspect,h);
    vec2 loft=hot*vec2(11.6,5.77)+vec2(uSeed*7.,-clock);
    vec4 plume=dTap(loft);
    vec4 roll=dTap(2.29*loft+1.59*plume.yz-vec2(.21*t,.36*t));
    vec4 fold=dTap(4.74*loft+1.37*roll.rg+.97*plume.xy);
    vec4 spin=dTap(10.82*loft+1.87*fold.zx);
    float fuel=.38*plume.y+.31*roll.g+.179*fold.r+.131*spin.w;
    float shoulder=.033+.14*warmth+.025*high;
    float flame=smoothstep(.16,.694,fuel-.36*max(.0,h)/shoulder);
    float tongue=dLobe((fuel-.397-.28*max(.0,h)/shoulder)*13.);
    float power=live*flame*(.71+.62*plume.z+.17*spin.y);
    float curl=live*tongue*(.31+.43*roll.w+.36*fold.x);
    vec3 heat=rgGlow(power+.51*curl+.07*spin.y*live);
    heat+=vec3(.82,.103,.013)*live*dLobe(h*7.)*(.37+.47*plume.g);
    vec3 c=night+heat*dFall(.055,.36,h);
    // A dry layer of cracked pod scales. Inner seams glow in advance
    // of the opening wave. The hulls themselves are in the mesh pass.
    if(h<.062){
      vec2 wood=vec2(x*uAspect,h)*vec2(21.,47.)+uSeed;
      vec4 burl=dTap(wood);
      vec4 bark=dTap(wood*2.42+1.15*burl.wx);
      vec4 dust=dTap(wood*6.78+1.46*bark.yz);
      float z=h+.038*(burl.g-.5)+.016*(bark.x-.5)+.007*(dust.z-.5);
      float edge=dLobe(z*117.);
      float pattern=burl.x*.49+.294*bark.w+.216*dust.y;
      float fissure=dLobe((pattern-.5)*34.)*(.2+.86*bark.g);
      vec3 bed=vec3(.027,.013,.009)+vec3(.197,.076,.011)*pattern*(.44+.76*dust.w);
      bed+=rgGlow(live*(.11+.21*burl.x+.66*fissure)*dLobe(z*11.7));
      c=mix(bed,c,smoothstep(-.008,.006,z));
      c+=rgGlow(edge*live*(.44+.56*bark.y));
    }
    return c;
  }`,au=`  // Out-of-focus highlights are projected through the same canopy gaps as the
  // shafts. Each one moves with the layer that casts it, not with the embers.
  float rgBokeh(vec2 q,float focus){
    vec2 f=fract(q);
    vec4 r=texture2D(uNoise,(floor(q)+.5)/256.);
    vec2 d=f-.5-(r.yz-.5)*.48;
    float radius=.052+.141*r.y;
    float z=dot(d,d)/(radius*radius);
    return smoothstep(.34,.86,r.x)*dFall(.54*focus,2.16-.87*focus,z)*(.34+.66*r.w);
  }`,ou=`  vec3 rgGlade(vec2 p,float t,float high,float day,vec4 air){
    float x=p.x/uAspect,y=p.y;
    float s=17.*uSeed;
    float wake=dLobe((t-2.42)*2.08)*high;
    float breeze=rgBreeze(t);
    float whorl=sin(.68*t+7.31*x+s);
    float gust=.42*smoothstep(1.37,2.85,t)*high;
    vec2 leafShift=vec2(.009*breeze+.016*gust,.004*whorl);
    // A warm clearing breaks up the silhouette of the distant crown. The
    // darkest overhang is close, with tighter dry edges catching the light.
    vec2 q=p+leafShift+vec2(s*.139,.0);
    vec4 branch=dTap(q*vec2(10.,12.));
    vec4 mass=dTap(q*vec2(23.,31.)+1.34*branch.yz);
    vec4 sprays=dTap(q*vec2(61.,78.)+.94*mass.xz+.31*branch.wy);
    vec4 bud=dTap(q*vec2(147.,192.)+.82*sprays.yz);
    float density=.28*branch.w+.28*mass.x+.26*sprays.y+.18*bud.x;
    float ray=rgIncident(p);
    float eye=dSpot(vec2((ray-.69)*2.43,(1.006-y)*12.37));
    float wind=.029*breeze+.08*gust;
    vec4 mask=dTap(vec2(ray*6.2+wind,s*.893+.047*breeze));
    vec4 split=dTap(vec2(ray*21.76+wind*2.2,.31*mask.y+.052*whorl));
    float raking=rgShaft(ray,breeze);
    float cracks=.28*mask.w+.39*mask.r+.33*split.x;
    float slit=smoothstep(.38,.83,cracks);
    float sunshafts=(.063+.56*slit+.24*mask.g*mask.g)*raking;
    float thin=dLobe((ray-.44+.013*whorl)*12.)+.44*dLobe((ray-.987-.02*breeze)*22.);
    float light=sunshafts+.49*thin;
    float daylight=.23+.38*day+.39*wake;
    float gap=smoothstep(.42,.66,density+.36*eye-.098*(1.-eye));
    float dist=density+.15*eye+.063*air.z;
    float fringe=smoothstep(.33,.57,dist)*dFall(.57,.81,dist);
    float glow=eye*(.21+.79*gap);
    // Preserve thin breaks in the sunlit canopy without flashing subpixel edges.
    float rimWidth=29.*fwidth(dist);
    float aa=inversesqrt(1.+.22*rimWidth*rimWidth);
    float rim=aa*dLobe((dist-.543)*(29.*aa));
    vec3 deep=vec3(.003,.036,.035);
    vec3 c=deep+vec3(.015,.09,.069)*(.21+.74*mass.y+.49*sprays.z)*(.31+.69*gap);
    c+=vec3(.018,.143,.055)*fringe*(.18+.68*mass.w+.36*bud.z)*(.22+daylight*.86);
    c+=vec3(.11,.226,.069)*rim*(.18+.82*mass.y)*(.64*eye+.28*light)*daylight;
    c+=vec3(.089,.265,.076)*gap*(.13+.21*air.x+.43*eye)*daylight;
    c+=vec3(1.12,.837,.383)*glow*(.165+.47*mask.y)*daylight;
    c+=vec3(1.,.83,.511)*dLobe((ray-.694)*4.23)*dLobe((y-1.001)*25.)*gap*daylight;
    // The gaps face the incident light. A separate set of defocused highlights
    // extends behind the seeds and stays attached to the distant branches.
    float dew=rgBokeh(q*42.+.38*branch.yz,.69);
    float circles=rgBokeh(q*21.4+.21*mass.wy,.27);
    c+=vec3(1.,.962,.418)*(dew*(.44+.7*gap)+.38*circles)*daylight*(.23+.47*light+.41*eye);
    float fall=dFall(.014,.201,1.-y);
    vec2 over=p-1.64*leafShift+vec2(s*.35,.0);
    vec4 nearLeaf=dTap(over*vec2(14.2,19.7));
    vec4 edge=dTap(over*vec2(49.,64.)+.997*nearLeaf.xy);
    float shadow=.49*nearLeaf.w+.26*edge.z+.25*sprays.x+.39*fall-.35*eye+.18*abs(x-.5);
    float veil=smoothstep(.743,1.026,shadow);
    vec3 nearC=vec3(.007,.051,.025)*(.34+.77*edge.w)
      +vec3(.092,.24,.038)*dLobe((shadow-.86)*16.)*(.4+light)*daylight;
    c=mix(c,nearC,veil*(.91-.26*eye));
    float haze=(.31+.63*air.w+.18*mass.y)*(.65+.35*fall);
    c+=vec3(.886,.818,.449)*light*haze*daylight*(.91+.3*wake)*(1.-.62*veil);
    return c*(.68+.32*fall);
  }`,lu=`  vec3 samaraScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float x=.5+(uv.x-.5)*rgHand(),y=uv.y,t=rgTime();
    vec2 p=vec2(x*uAspect,y);
    float day=smoothstep(.67,2.44,t)*full;
    float sun=dLobe((t-2.45)*2.02)*high;
    float shaft=(p.x-.28*uAspect)/max(.166,1.208-y);
    vec4 air=dTap(p*vec2(5.,7.)+vec2(.073*t,9.3*uSeed-.085*t));
    float canopy=smoothstep(.31,.962,y);
    vec3 c=mix(vec3(.048,.009,.018),vec3(.006,.057,.049),smoothstep(.2,.63,y));
    float spill=.0;
    if(y<.61||full<.5){
      vec4 crown=dTap(p*vec2(14.,17.)+.84*air.yz+vec2(.111*t,uSeed*41.));
      vec4 nearAir=dTap(p*vec2(34.,38.)+.91*crown.xw-.124*t);
      float pores=smoothstep(.283,.79,crown.z*.53+.29*nearAir.g+.18*air.x);
      float leaks=dTap(vec2(shaft*7.68+.12*t,air.w*.82+uSeed*21.)).b;
      float split=dTap(vec2(shaft*18.63+.151*t,air.y+.12*t)).w;
      float lobe=dLobe((shaft+.11)*1.49);
      float beam=lobe*(.21+.61*leaks*leaks+.28*split*split);
      c+=vec3(.049,.194,.084)*(air.x*.58+pores*.72)*canopy*(.42+.83*day);
      c+=vec3(.133,.375,.084)*pores*pores*canopy*(.17+.63*day);
      c+=vec3(.91,.827,.29)*beam*canopy*(.09+.26*day+.49*sun)*(.41+.59*air.w);
      spill=beam*(.085+.5*pores);
    }
    if(y>.5&&full>.5){
      float edge=smoothstep(.5,.61,y);
      c=mix(c,rgGlade(p,t,high,day,air),edge);
      spill*=1.-edge;
    }
    // The hot column never pulls back. It loses light as seeds break out.
    float rise=.147*t+.99*smoothstep(.35,2.51,t);
    float swirl=.077*sin(8.*y-1.71*t+uSeed*12.);
    vec2 up=vec2(p.x+swirl,y-rise);
    vec4 convection=dTap(up*vec2(17.,4.)+1.05*air.xy);
    float margin=dLobe((min(x,1.-x)-.047)*6.23);
    float front=dLobe((y-.154-.478*(t-.67))*5.8);
    float lift=dLobe((t-2.17)*2.54)*high*canopy;
    c+=vec3(1.,.705,.132)*lift*(.035+.39*margin)*(.17+convection.z*convection.z);
    c+=vec3(.876,.942,.373)*lift*spill;
    c+=vec3(.862,.238,.026)*margin*front*convection.y*convection.y*(.19+.26*full+.54*high);
    if(y<.56)c=mix(c,rgFire(c,vec2(x,y),t,full,high),dFall(.414,.56,y));
    // The plume is a heat wave, not the path of each fleck. Use separate
    // integrated displacements for the two masses. Neither reverses at rest.
    float draught=.207*smoothstep(.51,2.71,t);
    vec2 fineAsh=vec2(p.x+.029*sin(7.*y-1.09*t+uSeed*12.),y-.109*t-draught);
    vec2 embers=vec2(p.x+.044*sin(5.*y-.88*t+uSeed*9.)+.012*t,y-.084*t-.63*draught);
    float coal=dDust(fineAsh,38.,t,.091);
    float spark=dDust(embers,17.,t,.07);
    float pollen=dDust(p-vec2(.038*t,.017*sin(t)),27.,t,.123);
    float green=dDust(p-vec2(.016*t,.017*t),10.,t,.117);
    c+=vec3(1.,.516,.117)*(.68*coal+spark)*(.3+.97*front+.51*margin)*(.34+.66*full);
    c+=vec3(.849,.997,.511)*canopy*(pollen*.69+green*.42)*(.15+.52*day+.41*sun);
    return c*(.36+.64*smoothstep(.0,.132,y))*(.53+.25*full+.22*high);
  }`;var Ns=`
${tu}
${nu}
${iu}
`,cu=`
${ru}
${su}
${au}
${ou}
${lu}
`;var hu=`    vec4 flake=dTap(grain);
    vec4 thin=dTap(2.32*grain+1.31*flake.xy);
    vec4 dust=dTap(5.16*grain+thin.wx*1.56);
    vec4 leaf=dTap(12.6*grain+dust.xz*1.26);
    float rag=.53*(flake.y-.5)+.287*(thin.z-.5)+.13*(dust.y-.5)+.053*(leaf.x-.5);
`,uu=`  float wbTime(){return uAge*(uB==1.?1.13:uB==4.?.95:1.);}
  float wbHand(){return uSeed>.5?-1.:1.;}
  float wbPeak(float x){return exp2(-x*x);}
  float wbBeat(float x){
    float side=uB==7.?-.19:uB==2.?.33:.148;
    float late=uB==11.?.24*smoothstep(.48,.74,x):.0;
    return 1.14+side*(x-.5)+late+.056*sin(6.283*uSeed+5.4*x);
  }
  float wbContour(float x,float t,float bank){
    float seed=6.28*uSeed+bank*2.14;
    float arch=.025*sin(5.72*x+seed+.29*sin(t*.873))
               +.008*sin(12.4*x+seed+.64*t);
    return .886+.061*(x-.5)+arch+.003*sin(18.*x-.39*t);
  }`,fu=`  float wbAmount(float x,float t){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float dt=t-wbBeat(x);
    float count=smoothstep(-.58,.48,dt);
    float snap=smoothstep(-.182,.229,dt);
    float payment=mix(count,.27*count+.73*snap,high);
    float hold=smoothstep(.81,2.18,dt);
    float phase=1.031*t+5.2*uSeed;
    float pocket=wbPeak((x-.46-.36*sin(phase))*(4.1+.47*cos(.91*t)));
    float small=wbPeak((x-.54-.4*cos(.713*t+6.17*uSeed))*9.4);
    float exchange=.88-.36*pocket-.14*small+.036*sin(7.5*x-1.33*t);
    return mix(payment,exchange,hold*full);
  }
  float wbCut(float x,float t,float bank){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float center=.46+.093*sin(7.6*uSeed);
    float extent=wbPeak((x-center)*(4.98-2.11*full-1.06*high));
    float cost=(.027+.031*full+.033*high)*extent;
    float given=wbAmount(x,t);
    float debit=mix(1.-given,given,bank);
    return .0007+cost*debit;
  }`,du=`  // The in-plane gilding remains fixed to its folds. Only a thin zone
  // actually curls out of the plane, reversing the facing of the foil.
  vec3 wbLeaf(vec3 dark,float x,float y,float bank,float t,float full,float high){
    float s=uAspect;
    float seed=6.28*uSeed+bank*2.14;
    float dt=t-wbBeat(x);
    float paid=wbAmount(x,t);
    float progress=mix(1.-paid,paid,bank);
    float axis=wbContour(x,t,bank);
    float gap=wbCut(x,t,bank);
    float moment=dLobe(dt*5.);
    float after=dLobe((dt-.32)*3.8);
    float charge=.45+.28*full+.27*high;
    vec2 paper=vec2(x*s,y-axis);
    vec2 grain=paper*vec2(18.,28.)+vec2(seed,17.*bank);
${hu}    float z=paper.y+.026*rag;
    float flank=sign(z);
    float tear=.014*(.18+.82*progress)*(thin.y-.48)+.0052*(dust.x-.5);
    float dist=abs(z)-gap+tear;
    float shadow=dFall(-.006,.0,dist);
    float covered=smoothstep(-.0016,.0018,dist);
    float lip=.008+.005*flake.x+.013*moment+.008*high*progress;
    float curl=dist/lip;
    float edge=dLobe(curl*.81);
    float facing=dLobe((curl-.46-.17*flank-.21*rag)*3.74);
    float back=dLobe((curl-.96-.34*rag)*4.6);
    float burnish=dLobe((dist+.0008)*443.);
    // A broad ivory satin undertone and much tighter, moving reflections.
    float fold=x+.67*z+.036*sin(10.*x+seed-.37*t)+.042*flake.w;
    float sheen=.5+.5*sin(11.24*fold+.87*sin(.79*t+seed)-1.84*paid+seed);
    float reflect=dLobe((sheen-.815)*12.);
    float crest=dLobe((fold-.44-.26*sin(.89*t+seed))*10.3);
    float deposit=1.-progress;
    float filigree=.43*flake.x+.28*thin.z+.18*dust.w+.11*leaf.x;
    float flecks=dLobe((filigree-.534)*34.);
    float worn=smoothstep(.24,.53,filigree+.068*sheen);
    float depth=dLobe((abs(z)-gap)*13.);
    float face=.14+.39*sheen+.087*reflect+.22*crest+.14*filigree;
    vec3 honey=vec3(.953,.54,.128),metal=vec3(1.,.796,.363);
    vec3 ivory=vec3(1.,.956,.86),cold=vec3(.571,.545,.703);
    vec3 light=mix(cold,ivory,.23+.65*sheen+.12*flake.w);
    vec3 silk=light*face*(.26+.74*deposit)*(.51+.49*depth);
    silk+=ivory*(.35*deposit+.297*moment+.19*after)*depth*(.36+.64*sheen);
    float foil=smoothstep(.42,.73,filigree+.23*sheen+.21*edge);
    vec3 leafFace=honey*(.2+.52*flake.x+.29*thin.z)*(.29+.79*sheen);
    leafFace+=metal*(.16*dust.z+.42*reflect+.41*crest+.246*flecks)*worn;
    leafFace+=ivory*pow(max(.001,leaf.z),6.)*(.068+.56*reflect+.62*crest);
    silk=mix(silk,leafFace,(.16+.67*edge+.13*bank)*foil);
    silk*=1.-.71*back;
    float recess=dLobe((curl+1.41)*.82);
    vec3 voidColor=dark*(.69+.31*shadow)+vec3(.125,.071,.144)*recess*(.37+.39*light.g);
    vec3 c=mix(voidColor,silk,covered);
    // A dark underside is visible just before the gold turns over.
    c+=vec3(.344,.152,.047)*dLobe((curl+.22)*6.)*(.39+.41*flake.y);
    float gold=.45+.32*flake.x+.28*leaf.y+.28*moment;
    c+=metal*edge*(.076+.28*worn)*gold;
    c+=ivory*(.33+.57*sheen+.22*moment)*facing*gold*(.34+.76*worn);
    c+=metal*burnish*(.71+.67*flecks+.66*moment);
    c+=honey*(.23+.38*moment)*dLobe(dist*24.);
    float fire=dLobe((dist-.004)*135.)*dLobe((x-.32-.29*sin(.986*t+seed))*8.);
    c+=ivory*fire*(.2+.97*moment+.32*after)*charge;
    // As the last section seats, light spills down from that exact seam.
    float join=(1.-bank)*dLobe((dt-.18)*5.06)*dLobe((x-.57)*3.5);
    c+=ivory*join*dLobe(z*22.)*(.16+.47*high)*(.52+.51*deposit);
    float size=mix(dLobe((x-.46)*5.1),1.,full);
    float projection=dFall(.088,.187,abs(paper.y))*(.14+.86*dLobe((x-.5)*1.72));
    return mix(dark,c,charge*projection*size);
  }`,pu=`  vec3 titheScene(vec2 uv){
    float x=.5+(uv.x-.5)*wbHand(),y=uv.y;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=wbTime();
    vec2 p=vec2(x*uAspect,y);
    vec4 veil=dTap(vec2(p.x*6.+uSeed*47.,p.y*4.+t*.128));
    vec4 waves=dTap(p*vec2(15.,8.)+1.24*veil.xz-vec2(.09,.14)*t);
    float time=t-wbBeat(x);
    float wink=dLobe((time-.19)*4.7);
    float depth=dLobe((y-.55)*2.82);
    vec3 c=vec3(.014,.008,.029)+vec3(.112,.065,.166)*(.21+.64*waves.z)*veil.y;
    c+=vec3(.138,.084,.112)*depth*(.23+veil.z*.57);
    vec3 dark=c;
    if(y>.592)c=mix(c,wbLeaf(dark,x,y,.0,t,full,high),smoothstep(.592,.775,y));
    if(y<.43)c=mix(c,wbLeaf(dark,x,1.048-y,1.,t,full,high),dFall(.294,.43,y));
    float ray=(p.x-.54*uAspect)/max(.129,1.07-y);
    vec4 spread=dTap(vec2(ray*7.13+.11*t,uSeed+.077*t));
    float lance=dTap(vec2(ray*16.96-.051*t,spread.z+.109*t)).y;
    float beam=(.12+.61*spread.r*spread.r+.32*lance*lance)*(.29+.67*veil.y);
    float open=dFall(.73,.894,y)*smoothstep(.139,.818,y);
    c+=vec3(.789,.613,.39)*open*beam*(.12+full*.25+high*.59*wink);
    float drift=.026*t+.091*smoothstep(.81,1.53,t);
    float mote=dDust(p-vec2(.013*sin(1.46*t+4.*y),drift),35.,t,.111);
    float ash=dDust(p+vec2(.008,-.016)*t,64.,t,.074);
    c+=vec3(1.,.813,.48)*(.72*mote+.31*ash)*(.26+.36*full+.27*high+.61*wink);
    return c*(.35+.65*smoothstep(.0,.118,y));
  }`;var Fs=`
${uu}
${fu}
`,mu=`
${du}
${pu}
`;var Bv=`
  uniform float uAge,uTier,uAspect,uSeed,uA,uB;
  ${Nn}
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
  ${Ns}
  ${Fs}
${Jh}
${jh}
${Qh}
  void main(){
    float a=position.x,v=position.y;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float id=float(gl_InstanceID);
    vec4 r=laminaRand(id+1.);
    vec2 q;
    vSky=vec3(.0);
    if(uA==1.)q=peelGold(id,a,v,r,full,high);
    else q=unfoldSeed(id,a,v,r,full,high);
    vec4 center=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(q*vec2(2./uAspect,2.),center.z/max(.001,center.w),1.);
    vTurn.z*=enteredPlane(gl_Position.xy);
  }
`,zv=`
  precision highp float;
  uniform float uA,uTier,uAge;
  uniform sampler2D uNoise;
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
${eu}
`;function gu(i){let e=new tn,t=[],n=[];for(let a=0;a<=18;a++)t.push(a/18,-1,0,a/18,1,0),a<18&&n.push(2*a,2*a+1,2*a+2,2*a+2,2*a+1,2*a+3);e.setIndex(n),e.setAttribute("position",new ot(t,3)),e.instanceCount=0;let r=new lt({name:"ManaLaminae",uniforms:i,vertexShader:Bv,fragmentShader:zv,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Nt});r.forceSinglePass=!0;let s=new it(e,r);return s.position.z=.008,s.frustumCulled=!1,s.renderOrder=-1,s.visible=!1,s}var vu=`  vec4 sprayRandom(float i){
    vec4 r=fract((i+uSeed*53.)*vec4(.1031,.13271,.11369,.1098));
    r+=dot(r,r.wzxy+15.24);
    return fract((r.yxxz+r.xzzw)*r.wzyx);
  }`,xu=`  vec3 throughGill(float t,float b,vec4 rand,float lane){
    vec4 pump=ugPump(t,b);
    float travel=pump.z*(.573+.205*rand.z)+rand.x;
    float d=fract(travel);
    float throat=ugInlet(b);
    float a=d*1.22-.11;
    // Keep a tracer in view at the intake, accelerate in the throat, fan out.
    float q=a-throat;
    float x=a+.143*q/sqrt(q*q+.014);
    float y=ugHeight(x,t,b,lane,pump)+.0039*sin(rand.x*54.+t*3.)*abs(q);
    float side=ugHand()*(1.-2.*b);
    float expose=1.-smoothstep(.07,.162,abs(y-.875));
    if(b>.5){y=1.043-y;expose*=smoothstep(.43,1.24,t);}
    return vec3((x-.5)*side*uAspect,y-.5,expose);
  }`;var xl=`
  float dSoft(float x){return 1./(1.+x*x);}
  float dLobe(float x){return exp2(-x*x);}
  float dSpot(vec2 q){return exp2(-dot(q,q));}
  float dFall(float low,float high,float x){return 1.-smoothstep(low,high,x);}
  vec4 dTap(vec2 q){
    vec2 k=fract(q);
    return texture2D(uNoise,(floor(q)+.5+k*k*(3.-2.*k))/256.);
  }
  // Patches of far luminous sediment. Each cell carries one seed; analytic
  // soft profile, no floor edges. Advection is separate from the caustics.
  float dDust(vec2 q,float scale,float t,float radius){
    vec2 f=q*scale;
    vec4 r=texture2D(uNoise,(floor(f)+.5)/256.);
    // Leave room for the core before the cell boundary. Ease out the
    // outer halo to zero on *both* sides before changing seeds.
    vec2 cell=fract(f)-.5;
    vec2 delta=cell-(r.xy-.5)*clamp(1.-4.4*radius,.4,.68);
    float fade=1.-smoothstep(.42,.5,max(abs(cell.x),abs(cell.y)));
    float e=dot(delta,delta)/(radius*radius*(.20+r.w));
    return fade*smoothstep(.62,.98,r.z)*(.43+.36*sin(6.28*r.x+t*(.5+r.y))+.1*r.w)
      *(.87*exp2(-e)+.13*exp2(-.18*e));
  }
`;var yu=`  float ugTime(){return uAge*(uB==1.?1.13:uB==9.?.92:1.);}
  float ugHand(){return uSeed>.59||uB==7.?-1.:1.;}
  float ugPulse(float z){return exp2(-z*z);}
  float ugInlet(float b){return .49+.053*sin(17.*uSeed+2.3*b)+.055*b;}
  float ugPhase(float t,float b){
    float lag=(uB==11.?2.2:2.84)*b;
    return 2.11*(t-3.15)-lag+.22*sin(1.07*t+uSeed*6.4);
  }`,_u=`  // xy = expansion and discharge, z = integrated travel, w = incident water.
  vec4 ugPump(float t,float b){
    float full=step(2.5,uTier),power=step(3.5,uTier);
    float a=t-.34*b;
    float first=ugPulse(3.36*(a-.67));
    float catchment=power*ugPulse(3.1*(a-1.49));
    float push=power*ugPulse(3.67*(a-1.97));
    float rest=smoothstep(2.01,2.9,a);
    float phase=ugPhase(t,b);
    float open=.5+.5*cos(phase);
    float jet=.5+.5*sin(phase);
    float draw=first*(.57+.43*full)+catchment;
    draw+=rest*full*(.08+.23*open+.69*power*open*open);
    float send=push+.49*ugPulse((a-.99)*4.)+rest*full*(.12+.21*jet+.72*power*jet*jet*jet);
    // Integral of a pressure-driven speed. Its minimum derivative stays
    // positive even at the long pause between strokes.
    float distance=(.146+.069*full)*t+.38*smoothstep(.13,1.19,a);
    float free=max(.0,a-2.26);
    distance+=power*(.65*smoothstep(1.31,2.33,a)+.194*free*free/(free+.125));
    distance-=rest*(.015+.078*power)*cos(phase);
    return vec4(draw,send,distance,first);
  }`,bu=`  float ugStream(float x,float t,float b){
    float v=x-ugInlet(b);
    return .886+.009*sin(5.8*uSeed)+.024*v+.038*b*v+.010*sin(6.7*v+.88*t+2.*b)
      +.024*sin(9.2*v-1.87*t+uSeed*8.)*smoothstep(.03,.47,v);
  }
  float ugSpread(float v,vec4 pump){
    float mouth=1.-smoothstep(-.411,-.025,v);
    float outflow=smoothstep(.034,.57,v);
    return .008+.021*pump.x+mouth*(.128-.056*pump.x)+outflow*(.091-.049*pump.y);
  }
  float ugHeight(float x,float t,float b,float lane,vec4 pump){
    float v=x-ugInlet(b);
    float fanned=smoothstep(.003,.25,v);
    float ribbon=sin(11.*v-2.34*t+5.*lane+3.4*b);
    return ugStream(x,t,b)+ugSpread(v,pump)*lane+.013*fanned*ribbon;
  }`,Su=`  // Accumulate optical depth and local refraction before sampling the current.
  // The same stream is continuous outside and behind the transparent margin.
  void ugFilm(inout vec3 lit,inout vec3 medium,inout vec2 refractUV,
              vec2 p,float side,float layer,float t,float bank,vec4 state){
    float seed=6.283*uSeed+1.43*layer+3.6*bank+side;
    float throat=ugInlet(bank);
    float anchor=throat+.263-.24*layer+.049*side+.064*bank*side;
    float span=.689+.038*side+.032*sin(seed)-.189*layer-.051*bank*side;
    float arc=(anchor-p.x)/span;
    if(arc<=.0||arc>=1.)return;
    float bend=arc*(2.-arc);
    float delayed=.093+.318*layer+.417*arc+.089*side;
    vec2 previous=mix(state.xy,state.zw,delayed);
    float wet=smoothstep(.03,.57,t-.14*arc-.055*layer-.18*bank);
    float pressure=previous.x*(1.-.31*layer);
    float wake=previous.y;
    float und=sin(7.8*arc-1.81*t+seed);
    float tilt=sin(5.4*arc+seed-.82*t);
    // The foot remains broad and rolls into the surrounding water.
    // Only the unsupported fold lifts. Pressure rounds its free edge.
    float cup=4.*arc*(1.-arc);
    float lever=bend*(1.-.58*smoothstep(.67,1.,arc));
    float flex=(.042*pressure-.005*wake+.006*und)*lever;
    float rim=.005+.025*layer+.112*(1.-bend)+.057*arc*arc*arc;
    rim+=flex+.014*tilt*cup+.026*(1.-wet)+.008*side*(arc-.3);
    float d=side*p.y-rim;
    if(d<-.03||d>.159)return;
    float mask=smoothstep(.0,.21,arc)*dFall(.72,1.,arc)*wet;
    float width=(.064+.047*cup+.02*pressure-.018*layer)*(.61+.39*wet);
    float v=d/width;
    vec2 local=vec2(arc*4.9+seed,v*2.81+.21*tilt);
    vec4 pool=dTap(local+vec2(.093*t,.064*t));
    vec4 cell=dTap(local*2.96+1.81*pool.xw+vec2(.17*t,seed));
    vec4 grain=dTap(local*6.8+1.36*cell.yz+.56*pool.zw);
    float fold=.61*(pool.g-.5)+.29*(cell.w-.5)+.1*(grain.x-.5);
    float seam=d+.014*fold;
    float inside=smoothstep(-.0018,.0027,seam);
    float fall=dFall(.26,1.04,v);
    float belly=sqrt(max(.0,1.-(1.-2.*v)*(1.-2.*v)));
    float body=inside*fall*mask;
    float incidence=.49+.31*tilt+.16*und+.35*pressure;
    float band=seam*(55.-14.*pressure);
    float normal=dLobe(band)*(.52+.26*incidence)+.21*belly+.24*fold;
    float facing=normal+.19*pool.b+.13*cell.x+.044*grain.y;
    float convergence=dLobe((facing-.706)*14.);
    float glint=dLobe((facing-.901)*27.)*smoothstep(.32,.74,cell.b+.22*tilt);
    float web=dLobe((cell.r+.115*grain.z+.16*pool.x-.677)*18.);
    float focus=body*(.5+.52*pressure+.16*wake);
    float rimLight=dLobe(seam*465.);
    float lip=dLobe((seam-.007)*99.);
    // Bend transmitted streaks into the curved surface; leave the
    // uncompressed water in the channel and particle trajectories alone.
    float lens=body*(.82*normal+.27*fold);
    refractUV+=lens*vec2(.043*(cell.y-.48)+.026*und,-side*(.034+.014*pressure));
    vec3 jade=mix(vec3(.014,.59,.43),vec3(.39,.94,.37),.17+.58*pool.z);
    if(side<.0)jade=mix(vec3(.02,.43,.65),vec3(.076,.91,.68),.14+.61*pool.z);
    vec3 edge=mix(vec3(.42,1.,.94),vec3(.921,1.,.65),.34+.32*tilt);
    float dense=body*(.52+.49*belly+.29*lip);
    vec3 absorb=vec3(.54,.27,.43)*dense;
    medium*=1.-absorb;
    lit*=1.-absorb;
    float gap=1.-.71*dLobe((seam-.016)*83.);
    float soft=dLobe((seam-.013-.018*pool.x)*31.);
    float daylight=smoothstep(.16,.86,pool.z+.32*cell.y-.14*tilt);
    float splash=dLobe((pool.x+.146*cell.y+.064*grain.g-.67)*21.);
    lit+=jade*body*gap*(.11+.17*belly+.105*pool.x+.076*und+.043*pressure);
    lit+=jade*body*soft*daylight*(.026+.28*splash);
    lit+=edge*body*(.059+.41*web)*splash*daylight;
    lit+=jade*focus*(.21*web+.17*convergence+.092*lip);
    lit+=edge*focus*(1.13*glint+.11*convergence+.049*grain.x);
    float reflecting=.21+1.31*smoothstep(.32,.95,cell.y+.19*tilt+.15*und);
    float crest=dLobe((seam-.0031-.002*cell.y)*523.);
    float speck=dLobe((grain.w-.67)*10.)*smoothstep(.63,.87,grain.x);
    lit+=edge*mask*crest*(.27+.87*daylight)*(.28+.39*wake);
    lit+=vec3(.69,1.,.98)*body*speck*(.15+.56*daylight);
    lit+=edge*mask*rimLight*reflecting*(.62+.61*pressure);
    lit+=jade*mask*dLobe(seam*72.)*(.049+.107*reflecting);
  }`,wu=`  vec3 ugChannel(vec3 col,vec2 p,float bank,float t,float full,float high){
    vec4 pump=ugPump(t,bank);
    float u=p.x-ugInlet(bank);
    float across=p.y-ugStream(p.x,t,bank);
    float narrow=ugSpread(u,pump);
    vec4 delayed=ugPump(t-.331,bank);
    vec4 state=vec4(pump.xy,delayed.xy);
    vec2 q=vec2(p.x,across);
    vec3 lit=vec3(0.),medium=vec3(1.);
    vec2 bend=vec2(0.);
    if(full>.5)ugFilm(lit,medium,bend,q,-1.,1.,t,bank,state);
    if(high>.5)ugFilm(lit,medium,bend,q,1.,1.,t,bank,state);
    ugFilm(lit,medium,bend,q,-1.,0.,t,bank,state);
    if(full>.5)ugFilm(lit,medium,bend,q,1.,0.,t,bank,state);
    float lens=(across+bend.y)/(.012+narrow);
    float flare=dLobe((u-.03)*3.12)*pump.x;
    // Keep a little memory in the water. Discharge travels downstream
    // from the aperture instead of lighting the entire channel at once.
    float downstream=max(.0,u);
    float jet=mix(pump.y,delayed.y,smoothstep(.0,.41,downstream));
    float pressure=jet*smoothstep(-.19,.26,u);
    float tide=.19+.55*pump.w+.51*pressure+.34*flare;
    vec2 phase=vec2((u+bend.x-pump.z)*4.3,lens*4.1);
    vec4 water=dTap(phase+vec2(uSeed*14.,bank*3.));
    vec4 fluid=dTap(phase*vec2(1.85,3.81)+water.xy*1.33);
    float part=dLobe((water.z+.17*fluid.r-.53)*10.2);
    float groove=sin(6.5*lens+water.r*5.+.62*fluid.g);
    float ridge=dLobe((groove-.11)*4.);
    vec3 ray=vec3(.106,.79,.98),pale=vec3(.73,1.,.921);
    float flow=dLobe(lens*(.936-.19*pressure))*(.25+water.y*.35+part*.4+.21*ridge);
    float sweep=u-.22;
    float wake=dLobe(sweep*5.1)*smoothstep(.025,.239,u)*jet;
    float intake=smoothstep(.0,.36,pump.x-delayed.x)*dLobe((u+.242)*5.4)*high;
    col+=vec3(.12,.87,.73)*intake*flow*(.69+.68*part);
    float spray=dLobe((abs(lens)-.48-.19*water.z)*4.1);
    col+=ray*(.11*flare*spray+1.2*spray*wake*(.18+.39*ridge));
    col+=pale*wake*flow*(.47+.76*part);
    col+=ray*tide*flow*(.61+.39*full);
    col+=pale*tide*ridge*part*dLobe(lens)*(.14+.59*pressure);
    col+=vec3(.22,.88,.67)*dLobe(u*7.)*dLobe(across*24.)*(.08+.19*flare+.28*pressure);
    return col*medium+lit;
  }`,Mu=`  vec3 gillScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=ugTime(),x=.5+(uv.x-.5)*ugHand(),y=uv.y;
    vec2 p=vec2(x*uAspect,y);
    vec4 sea=dTap(p*vec2(5.2,6.)+vec2(.123*t,uSeed*11.));
    vec4 veil=dTap(p*vec2(15.,11.)+sea.xy*1.35+vec2(-.14*t,.071*t));
    vec4 detail=dTap(p*vec2(39.,25.)+veil.yz*.91-vec2(.19*t,0.));
    float s=(p.x-.37*uAspect)/max(.13,1.2-y);
    float rays=dTap(vec2(7.*s+.15*t,sea.z+.089*t)).w;
    float stem=dTap(vec2(19.*s+.23*t,veil.z)).g;
    float light=dLobe(s*1.76)*(.07+.61*rays*rays+.29*stem*stem);
    vec3 deep=vec3(.003,.029,.078)+vec3(.008,.154,.224)*(.11+.68*sea.y+.23*veil.x);
    vec3 c=deep+vec3(.124,.68,.81)*(.078+.31*light)*(.25+.89*y*y);
    float windows=dLobe((sea.w+.206*veil.r+.073*detail.x-.617)*15.);
    c+=vec3(.031,.47,.444)*windows*(.17+.75*light)*(.12+.19*high);
    float motes=dDust(p-vec2(.015,.022)*t,21.,.93*t,.089);
    float spores=dDust(p+vec2(.016,-.011)*t,51.,t,.069);
    c+=vec3(.44,.887,.93)*(.61*motes+.31*spores)*(.37+.45*full+.31*high);
    if(y>.65)c=mix(c,ugChannel(c,vec2(x,y),0.,t,full,high),smoothstep(.65,.76,y));
    if(high>.5&&y<.35){
      vec2 lower=vec2(1.-x,1.-y+.046);
      vec3 through=ugChannel(c,lower,1.,t,full,high);
      c=mix(c,through,.87*dFall(.254,.35,y)*smoothstep(.42,1.2,t));
    }
    float shade=.48+.33*full+.19*high;
    return c*shade*(.39+.61*smoothstep(.0,.108,y));
  }`;var yl=`
${yu}
${_u}
${bu}
`,Tu=`
${Su}
${wu}
${Mu}
`;var Au=`  float coalTime(){return uAge*(uB==1.?1.11:uB==4.?.933:1.);}
  float coalHand(){return uSeed>.54?-1.:1.;}
  float brPulse(float v){return exp2(-v*v);}
  float brSeat(float branch){return .172+.047*sin(13.*uSeed)+branch*.105;}
  float brColumn(float y,float t,float branch){
    float wave=uSeed*8.71+branch*3.81;
    float into=smoothstep(.112,.355,y);
    float open=smoothstep(.736+.047*branch,1.03+.018*branch,y);
    float reach=(uB==7.?.652:.483)-.219*branch+.109*sin(2.27*t+wave)+.064*sin(y*24.-2.7*t+wave);
    float tilt=.016*sin(y*23.-t*2.21+wave)+.023*cos(y*12.-t*1.6+wave)+.031*sin(36.*y-t*3.+wave)*smoothstep(.70,.86,y);
    return mix(brSeat(branch),.047,into)+tilt*(.1+.79*into)+open*reach;
  }`,Eu=`  // x = ignition time relative to the front, y = start height,
  // z = local fuel, w = time since the foot caught fire.
  vec4 brEvent(float t,float branch){
    float full=step(2.5,uTier);
    float tail=step(3.07,t);
    float span=4.96+.58*uSeed;
    float loop=mod(max(.0,t-3.07),span);
    float start=.258+full*(.682-.064*branch);
    float tip=mix(start,.291+full*(.59-.034*branch),tail);
    float launch=mix(.89,1.02+branch*1.86,tail);
    float a=mix(t,loop,tail)-launch;
    float duration=.51+full*(.43+.137*branch);
    return vec4(a,tip,mix(1.,.55,tail),a-duration);
  }`,Ru=`  vec3 cinder(float t,vec4 r,float i){
    float high=step(3.5,uTier),full=step(2.5,uTier);
    float branch=high*step(.52,r.x);
    float late=step(3.07,t);
    float launch=1.44+.41*full+.137*branch;
    float initial=mix(.04,launch,step(.21,r.y));
    float dt=t-initial-.237*r.z;
    float age=dt;
    if(late>.5){
      age=mod(t-3.07,4.96+.58*uSeed)-launch-.17-1.86*branch-.31*r.z;
    }
    float heat=1.-.34*late;
    float rise=max(.0,age);
    float lift=rise*(.24+.59*r.w)*(.48+.52*high)*heat/(1.+rise*1.11);
    float y=.121+lift;
    float offset=(r.y-.47)*.16+.11*sin(6.*rise+r.z*5.)*rise+(r.z-.53)*rise*.54;
    float x=mix(brSeat(branch),brColumn(y,t,branch),.74*smoothstep(.0,.214,lift))+offset;
    float glow=smoothstep(.0,.07,age)*(1.-smoothstep(.29,.90,age));
    glow*=.64+.34*r.x+.17*sin(t*11.+r.z*72.);
    if(r.y<.23&&full>.5){
      // A few specks of hot soot stay in the outgoing gas even while
      // the flame front travels towards them from above.
      float drift=fract(r.w+t*(.139+.057*r.z));
      y=.131+drift*.906;
      x=brColumn(y,t,branch)+.16*(r.z-.53)+.029*sin(t*3.+r.x*16.);
      glow=smoothstep(.0,.12,drift)*(1.-smoothstep(.739,1.,drift))*(.27+.18*r.w+.11*sin(4.2*t+19.*r.x));
    }
    return vec3((x-.5)*uAspect*coalHand()*(1.-2.*branch),y-.5,glow*(r.y<.23&&full>.5?1.:heat));
  }`,Cu=`  // Slow, broad rolls of gas at the top. Counter-rotating ridges in a
  // continuously ascending domain keep the unlit plume visible.
  vec3 brPlume(vec3 sky,vec2 p,float b,float t,float full,float high){
    float y=p.y,seed=7.*uSeed+3.62*b;
    float route=brColumn(y,t,b);
    float offset=(p.x-route)*uAspect;
    float summit=smoothstep(.721,.958,y);
    float blade=.043+.023*full+.029*summit-.013*b;
    if(abs(offset)>.246||y<.067||(full<.5&&y>.427))return sky;
    float vent=t*1.12+.36*(1.-exp(-1.48*t));
    vec2 st=vec2((p.x*uAspect-.25*offset)*10.+seed,9.34*y-vent);
    float u=sin(6.34*y-1.6*t+seed);
    vec4 cloud=dTap(st+vec2(-.24*vent,.11*seed));
    vec2 warp=vec2(cloud.w-.5,cloud.x-.5);
    vec4 puff=dTap(st*1.93+1.92*warp+vec2(seed,-.53*vent));
    vec2 eddy=vec2(puff.w-.5,.5-puff.z);
    vec2 vortex=st+.43*warp+.31*eddy;
    vec4 roll=dTap(2.71*vortex+.67*warp+vec2(seed,-.21*vent));
    vec4 turn=dTap(4.51*vortex+1.41*roll.yw+vec2(.113*t,seed));
    vec4 curl=dTap(8.62*vortex+1.54*turn.xy+roll.yz);
    vec4 wisp=dTap(vortex*vec2(16.,16.3)+1.27*curl.rg+turn.w);
    float density=.28*cloud.w+.34*puff.g+.22*roll.y+.088*turn.x+.052*curl.g+.02*wisp.z;
    float outer=offset/blade+2.92*(density-.5)+.48*(puff.w-.5)+.27*u;
    float bed=dLobe(outer*1.08);
    float thick=.32*cloud.y+.26*puff.r+.22*roll.w+.127*turn.w+.052*curl.y+.021*wisp.r;
    float drift=thick-.162*outer*outer+.12*(density-.52);
    float dark=smoothstep(.132,.48,drift);
    float depth=smoothstep(.29,.607,drift);
    float body=bed*(.16+.84*dark);
    vec4 event=brEvent(t,b);
    float time=event.x;
    float life=event.z;
    float height=event.y;
    float span=event.x-event.w;
    float a=sat((height-y)/(height-.123));
    float at=time-span*(1.16*a-.16*a*a);
    float progress=at+.125*(turn.z-.5)+.055*(curl.r-.5)+.258*(density-.5);
    float wet=dFall(height-.003,height+.095,y);
    float match=dLobe((time-.018)*8.8)*dLobe((y-height)*19.);
    float ign=smoothstep(-.083,.018,progress)*dFall(.046,.407,progress)*wet;
    float front=ign*life;
    float hot=dLobe((progress-.051)*8.)*life*wet;
    float initial=smoothstep(.0,.16,t)*dFall(.236,.684,t);
    float release=smoothstep(-.091,.055,event.w)*dFall(.13,.83,event.w);
    float flame=initial*.88+release*life;
    float feed=dLobe((y-.123)*5.37);
    float plume=smoothstep(.11,.205,y)*dFall(.39,.63,y);
    float heightMask=dFall(.243+full*.55,.427+full*.62,y);
    float open=smoothstep(.0,.69,t)*(.75+.14*full+.11*high);
    float shadow=smoothstep(.139,.42,t)*dFall(.48,.813,t);
    float slip=.49+.26*full+.25*high;
    float smoke=smoothstep(.067,.15,y)*heightMask;
    smoke*=dFall(.193,.26,abs(offset));
    float light=.19+.48*roll.w+.29*turn.w+.14*curl.y;
    float scattering=dLobe((drift-.341)*11.16)*(.28+.72*light);
    float shimmer=dLobe((density-.47)*18.)*.56+.44*curl.w;
    float occlude=body*(.135+.26*shadow+.117*depth);
    float billow=.46*roll.z+.27*turn.z+.18*curl.x+.09*wisp.w;
    float silk=dLobe((billow-.561)*15.)*(.38+.57*curl.w);
    vec3 soot=vec3(.031,.025,.043)+vec3(.201,.162,.211)*(1.-depth)*light;
    soot+=vec3(.168,.139,.205)*(.52*silk+.81*billow*billow)*(.62+.46*light);
    soot+=vec3(.182,.036,.017)*billow*bed*exp2(-abs(y-.148)*5.);
    float silver=dLobe((drift-.261)*32.)*light;
    float cover=smoothstep(.057,.34,drift);
    soot+=vec3(.254,.242,.33)*scattering*(.13+.18*shimmer);
    soot+=vec3(.322,.269,.19)*silver*(.09+.29*wisp.r);
    vec3 mixAir=mix(sky,soot,cover*open);
    mixAir*=1.-occlude*(.4+.47*shadow);
    float after=smoothstep(.0,.27,progress)*dFall(.19,.67,progress)*wet*life;
    float fire=front+flame*feed;
    float sheet=dLobe((drift-.367)*19.)*(.49+.51*curl.y);
    float licks=bed*(.54*roll.z+.49*turn.y+.14*curl.x+.16*wisp.z);
    float vein=bed*smoothstep(.21,.49,drift)*(.21+.47*light+.52*shimmer);
    float hotspot=body*(match*life+hot);
    float core=fire*(vein*.76+sheet*1.35+.54*licks)+.71*hotspot;
    float edge=dLobe((drift-.396)*62.);
    float ridge=dLobe((drift-.497)*36.);
    float ragged=clamp(.37+.91*roll.g+.46*curl.r-.37*cloud.y,0.,1.51);
    float heat=core*ragged+fire*(.53*edge+.27*ridge);
    // Small translucent internal gaps break up large hot lobes.
    float wrinkles=.22+.98*smoothstep(.335,.8,billow)+.29*silk;
    float orange=heat*(.31+.21*wrinkles)+.19*hotspot;
    float hair=sheet*(.29+.52*silk)+.48*edge+.32*ridge;
    float flash=fire*hair*(.36+.46*thick);
    vec3 flameHue=brFlame(orange*wrinkles+.56*flash);
    flameHue+=vec3(.96,.306,.035)*flash*(.32+.68*light);
    flameHue+=vec3(.57,.076,.007)*heat*(.22+.22*turn.g);
    flameHue+=vec3(.32,.027,.005)*dLobe(outer*.74)*fire;
    flameHue+=vec3(1.,.413,.089)*hotspot*(.24+1.14*edge);
    flameHue+=vec3(.91,.048,.013)*bed*(.167*fire+.18*match*life+.061*after);
    flameHue+=brFlame((.71*flame*plume+.52*after)*licks*sheet);
    mixAir+=flameHue*slip;
    mixAir+=vec3(.96,.22,.091)*bed*match*life*(.27+.84*sheet);
    mixAir+=vec3(.37,.098,.039)*scattering*cover*(.18+.36*flame+.26*feed+.21*high);
    float flare=brPulse(7.86*(event.w-.27))*life*high;
    mixAir+=vec3(.26,.073,.039)*scattering*flare;
    return mix(sky,mixAir,smoke);
  }`,Pu=`  vec3 brHearth(vec3 c,vec2 p,float t,float full,float high){
    float x=p.x,y=p.y;
    vec2 grain=vec2(x*uAspect,y)*vec2(15.,32.)+uSeed*18.;
    vec4 rock=dTap(grain);
    vec4 chips=dTap(grain*2.72+rock.yz*1.36);
    vec4 pits=dTap(grain*8.19+chips.rg*1.57);
    vec4 ash=dTap(grain*17.77+pits.zx*1.6);
    float profile=dTap(vec2(grain.x*.73,18.+uSeed*7.)).g;
    float strata=dTap(vec2(grain.x*3.4,1.+profile*.77)).r;
    float slope=.133+.059*(profile-.5)+.029*(strata-.5)+.006*(pits.r-.46);
    float fracture=y-slope;
    float above=smoothstep(-.005,.004,fracture);
    float channel=.59*rock.z+.251*chips.w+.097*pits.w+.062*ash.z-.5;
    float seam=dLobe(channel*26.);
    float lip=dLobe((fracture+.003)*101.);
    float seat=brSeat(0.);
    float dist=abs(x-seat);
    float opposite=abs(1.-x-brSeat(1.));
    float first=dLobe(dist*4.53),other=high*dLobe(opposite*5.89);
    float tA=brEvent(t,0.).w,tB=brEvent(t,1.).w;
    float lit=brEvent(t,0.).z;
    float hit=first*dLobe((tA-.056)*4.9)+other*dLobe((tB-.07)*5.8);
    float rest=.56+.29*sin(7.*x+2.81*t)+.15*sin(17.*x-1.3*t);
    float breathe=.21*rest*smoothstep(2.44,3.09,t);
    float warm=first+other;
    float power=lit*hit*1.09+(.29+.33*dFall(.18,.57,t)+breathe)*warm;
    float dark=1.-.86*smoothstep(.14,.51,t)*dFall(.85,1.58,t);
    float kindle=power*dark;
    float tail=fracture*(1.-.32*high);
    vec3 halo=vec3(.82,.049,.013)*power*dLobe(tail*16.)*(.47+.5*chips.y);
    c+=halo*(.13+kindle);
    vec3 coal=vec3(.009,.006,.012)+vec3(.147,.068,.06)*(.43*rock.y+.54*pits.w)*(.4+.49*ash.y);
    float heat=(seam*(.31+.69*chips.x)+lip*.82+.21*dLobe(channel*11.))*kindle;
    coal+=brFlame(heat)+vec3(.91,.098,.012)*lip*(.08+.75*power);
    coal+=vec3(.35,.08,.029)*kindle*dLobe(tail*16.)*(.18+.66*chips.z);
    vec3 ridge=mix(coal,c,above);
    float split=brPulse((tA-.42)*3.74)*high*lit;
    float spread=brPulse((x-.17-.927*tA)*5.96)*split;
    ridge+=vec3(1.08,.28,.067)*spread*(.54+1.42*seam)*dLobe(tail*14.);
    ridge+=brFlame((.7+.53*ash.g)*lip*kindle);
    return mix(c,ridge,dFall(.26,.34,y));
  }`,Iu=`  vec3 coalScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=coalTime(),x=.5+(uv.x-.5)*coalHand(),y=uv.y;
    vec2 p=vec2(x,y);
    vec2 air=vec2(x*uAspect,y);
    vec4 soot=dTap(air*vec2(4.1,6.5)+vec2(4.*uSeed,-.109*t));
    vec4 fog=dTap(air*vec2(8.2,17.)+soot.xw*1.5-vec2(.0,.31*t));
    float weight=.49+.34*full+.17*high;
    float summit=dLobe((y-.89)*6.4);
    vec3 c=vec3(.013,.006,.022)+vec3(.113,.047,.06)*(.28+.69*soot.y+.23*fog.x);
    c+=vec3(.143,.071,.092)*(.64+.4*fog.r)*summit*full;
    float ash=dDust(air-vec2(.004,.034)*t,24.,t,.084);
    float far=dDust(air-vec2(.012,.062)*t,46.,t,.082);
    c+=vec3(.812,.61,.424)*(.32*ash+.22*far)*weight;
    c=brPlume(c,p,.0,t,full,high);
    if(high>.5)c=brPlume(c,vec2(1.-x,y),1.,t,full,high);
    if(y<.34)c=brHearth(c,p,t,full,high);
    return c*(.41+.59*weight)*(.37+.63*smoothstep(.0,.113,y));
  }`;var Hv=`  float tmSq(float x){return x*x;}
  float tmG(float x){return exp2(-x*x);}
  float tmCut(float a,float b,float x){return 1.-smoothstep(a,b,x);}
`,Vv=`  vec4 tmCloud(vec2 p,float t){
    vec4 v=dTap(p);
    mat2 r=mat2(1.65,1.28,-1.28,1.65);
    p=r*p+vec2(5.3,t*.063);
    v+=.52*dTap(p);
    p=r*p+vec2(t*.12,-.19*t);
    v+=.27*dTap(p);
    return .516*(v+.147*dTap(r*p));
  }
  // Height and derivative of the same three crests. Fine ripples are
  // optically significant even when their displacement is sub-pixel.
  vec2 tmWave(float x,float t,float push){
    vec3 w=vec3(20.2,43.,79.);
    vec3 a=vec3(.006,.0034,.0019)*(.56+push);
    vec3 phi=x*w+vec3(1.21,-1.73,2.08)*t+vec3(.0,1.57,.88);
    return vec2(dot(sin(phi),a),dot(cos(phi),w*a));
  }
`,Gv=`  // Distinct sizes and flight times. Points travel on a rising or a
  // falling branch of a ballistic arc; sparkles are restricted to its wake.
  vec3 tmSpray(vec2 p,float k,float hot,float drive,float side){
    float scale=48.+k*27.;
    vec2 v=p*scale;
    vec4 r=texture2D(uNoise,(floor(v)+.5)/256.);
    vec2 q=fract(v)-.5-.61*(r.xy-.5);
    float size=.034+.094*r.w*r.w;
    float e=dot(q,q)/tmSq(size);
    float a=tmCut(.26,1.18,e);
    float front=tmG((p.x-side)*11.);
    vec3 col=mix(vec3(.36,.86,1.),vec3(1.,.67,.32),hot);
    float glint=exp2(-dot(q+size*vec2(.37,.43),q+size*vec2(.37,.43))*8./tmSq(size));
    return (col*(a*(.24+.92*tmG((e-.52)*5.))+.083*exp2(-e*.21))
       +vec3(1.,.92,.79)*1.64*glint)*smoothstep(.53,.92,r.z)*drive*(.4+.61*front);
  }

`,Wv=`  // Light scattered by curved liquid films, with two off-axis glints.
  // Cell motion is vertical, never tied to the amplitude of a pulse.
  vec3 tmFilm(vec2 p,float speed,float phase,float size,float threshold,float heat){
    vec2 coord=(p+vec2(.007*sin(8.*p.y+phase),-speed*phase))*size;
    vec2 cell=floor(coord);
    vec4 r=texture2D(uNoise,(cell+.5)/256.);
    vec2 q=(fract(coord)-.5-.48*(r.xy-.5))/(.061+.143*r.z*r.z);
    float rad=dot(q,q);
    float nz=sqrt(max(0.,1.-rad));
    float light=tmG((rad-.78)*5.)*(.47+.43*q.y-.23*q.x);
    float catchSun=tmG(length(q-vec2(-.34,.46))*4.6);
    float bounce=tmG(length(q+vec2(-.24,.67))*3.8);
    vec3 film=mix(vec3(.31,.79,1.),vec3(1.,.45,.065),heat);
    float scatter=smoothstep(threshold,.99,r.w)*tmCut(.88,1.12,rad);
    return scatter*(film*(light*.72+.16*nz+1.3*bounce)+vec3(1.,.94,.83)*catchSun);
  }

`,Xv=Hv+Vv+Gv+Wv;var _l=`  // Turbulent convection, not synchronous opacity changes.
  vec4 forgeFlow(vec2 flow){
    vec4 a=dTap(flow);
    vec4 b=dTap(flow*2.27+1.68*(a.gb-.5));
    vec4 f=dTap(flow*5.91+1.52*(b.xy-.5));
    return .51*a+.32*b+.17*f;
  }
  vec3 forgeMetal(float k,float rim){
    vec3 col=vec3(.58,.034,.008)*k+vec3(.97,.327,.022)*k*k;
    vec3 hot=mix(vec3(1.,.41,.033),vec3(1.,.96,.67),smoothstep(.79,1.38,k));
    return mix(col,hot*(1.+.57*rim),smoothstep(.47,1.06,k));
  }
`,bl=`  vec3 brFlame(float density){
    float warm=clamp(density,.0,1.06);
    float hot=warm*warm;
    return vec3(.91,.044,.008)*warm+vec3(.92,.389,.017)*hot
      +vec3(.59,1.13,.69)*hot*hot*1.24;
  }
`;var qv=`  vec4 inkCloud(vec2 p){
    vec4 a=dTap(p);
    vec4 b=dTap(p*2.41+1.37*(a.yz-.5));
    vec4 c=dTap(p*5.8+1.61*(b.wx-.5));
    return .54*a+.31*b+.15*c;
  }
`;var Sl=`
${Au}
${Eu}
${Ru}
`,Lu=`
${bl}${Cu}
${Pu}
${Iu}
`;var Uu=`
  ${xl}
  ${yl}
  ${Tu}
  ${Sl}
  ${Lu}
  ${Fs}
  ${mu}
  ${Ns}
  ${cu}
  vec3 renderScene(vec2 uv){
    if(uA==1.)return titheScene(uv);
    if(uA==9.)return samaraScene(uv);
    if(uA==6.)return gillScene(uv);
    return coalScene(uv);
  }
`,Yv=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA;
  ${Nn}
  varying vec2 spot;
  varying vec3 radiance;
  ${yl}
  ${Sl}
${vu}
${xu}
  void main(){
    float i=float(gl_InstanceID);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec4 r=sprayRandom(i+1.);
    vec2 loc,prev;
    float size,lifetime;
    vec3 color;
    if(uA==6.){
      float t=ugTime();
      float bank=high*step(88.,i);
      float lane=(r.y-.5)*1.74;
      vec3 now=throughGill(t,bank,r,lane);
      vec3 before=throughGill(t-.014,bank,r,lane);
      vec4 pump=ugPump(t,bank);
      loc=now.xy;prev=before.xy;
      size=.00071+.00141*r.w*r.w;
      color=mix(vec3(.33,.86,1.),vec3(.79,1.,.46),r.z*r.z);
      lifetime=now.z*(.41+.68*r.w+.21*pump.y+.31*pump.x);
    }else{
      float t=coalTime();
      vec3 now=cinder(t,r,i);
      vec3 before=cinder(t-.014,r,i);
      loc=now.xy;prev=before.xy;
      color=mix(vec3(1.14,.169,.014),vec3(1.41,.898,.27),r.w*r.w);
      size=.00072+.00156*r.w*r.w;
      lifetime=now.z;
    }
    vec2 dir=loc-prev;
    float d=length(dir);
    vec2 along=d>.000001?dir/d:vec2(0.,1.);
    float lengthPx=size+min(.006,d*.62);
    spot=position.xy*2.;
    vec2 here=loc+along*lengthPx*(spot.y-1.)*1.86+vec2(-along.y,along.x)*size*spot.x*2.23;
    float fade=smoothstep(.07,.33,uAge);
    if(uTier<2.5)fade*=1.-smoothstep(1.72,2.29,uAge);
    radiance=color*lifetime*fade*(.46+.29*full+.25*high);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(here*vec2(2./uAspect,2.),centre.z/max(.001,centre.w),1.);
    radiance*=enteredPlane(gl_Position.xy);
  }
`,$v=`
  precision highp float;
  varying vec2 spot;
  varying vec3 radiance;
  void main(){
    float f=dot(spot,spot);
    float core=exp2(-11.*f)+.24*exp2(-4.*f);
    gl_FragColor=vec4(radiance,core*(.78+.22*spot.y));
  }
`;function Du(i){let e=new tn;e.setAttribute("position",new ot([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.setIndex([0,1,2,2,1,3]),e.instanceCount=0;let t=new lt({name:"ManaSuspension",vertexShader:Yv,fragmentShader:$v,uniforms:i,blending:Ai,depthWrite:!1,depthTest:!0,transparent:!0,toneMapped:!1}),n=new it(e,t);return n.position.z=.008,n.frustumCulled=!1,n.renderOrder=-1,n.visible=!1,n}var Nu=`  vec4 wgHash(float id){
    vec4 n=fract((id+uSeed*17.3)*vec4(.1071,.1173,.0927,.1389));
    n+=dot(n,n.wzyx+21.42);
    return fract((n.yxwy+n.xzzw)*n.zyxx);
  }`,Fu=`  void main(){
    float id=float(gl_InstanceID);
    float row=floor(id/12.);
    float idx=id-row*12.;
    float wood=1.-step(.5,idx);
    float a=position.x,v=position.y;
    vec4 r=wgHash(id+2.),line=wgHash(167.+row);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=wgTime();
    float hand=1.-2.*mod(row,2.);
    float depth=step(3.5,row);
    float lower=step(5.5,row)*(1.-step(7.5,row));
    float near=step(7.5,row);
    float origin=hand>.0?-.09:1.09;
    float span=.456+.143*line.y-.225*depth-.087*near;
    if(row<.5)span=.535+.074*line.x;
    if(row==1.)span=.48+.122*line.x;
    if(lower>.5)span=.37+.132*line.x-.092*mod(row,2.);
    float mount=(idx-.47+.51*(r.x-.5))/10.7;
    float k=mix(.18+.82*mount,a,wood);
    float x=origin+k*hand*span;
    float base=.867+.088*line.r-.074*near;
    float end=.866+.027*(line.z-.5)-.026*depth;
    if(row==2.||row==3.){base=.993-.033*line.z;end=1.039-.029*line.r;}
    if(lower>.5){base=.083+.056*line.z;end=.144+.069*line.y-.064*mod(row,2.);}
    float late=.046*depth+.038*line.g+.066*near+.215*lower;
    vec4 lamp=wgContact(t);
    vec4 pressure=wgContact(t-late);
    float transmit=wgBell((x-pressure.x)*2.63);
    float rebound=pressure.w;
    float load=wgWeight(x,pressure);
    float bend=k*(.58+.42*k);
    float displacement=(-.05*load+.037*rebound*transmit)*bend;
    float arch=(.011+.013*line.b)*(mod(row,3.)<1.?1.:-1.);
    float y=mix(base,end,k)+arch*sin(3.14159*k)+.006*sin(6.28*k)*k;
    if(lower>.5)displacement=.021*bend*(rebound-load);
    y+=displacement;
    float turn=mod(idx,2.)*2.-1.;
    float slope=(end-base+3.14159*arch*cos(3.14159*k))/(span*uAspect);
    float press=mix(load,.48*load+rebound*.32,lower);
    float attitude=.205+.92*r.z+.143*sin(idx*2.31);
    float hang=.105*sin(2.53*idx+line.w*5.9)-.28*near;
    float air=sin(1.38*t+line.z*5.7-1.31*k)+.43*sin(2.19*t+r.w*2.8);
    float breeze=.061*air*(.42+.58*lower)*smoothstep(1.64,2.91,t);
    float angle=slope+turn*attitude+hang-.61*press+.31*rebound*transmit+breeze;
    float len=(.034+.042*r.y)*(.92+.18*depth+.39*near);
    float ratio=.128+.133*r.w;
    float width=sin(3.14159*a);
    float silhouette=pow(max(.0001,width),.68+.37*r.y);
    silhouette*=1.+(.57-a)*(.24+.58*r.x)+v*.078*sin(6.28*a+11.*r.x);
    float curl=(r.z-.47)*.33*width+.027*sin(6.28*a+r.z*4.)*width;
    float twist=(.89+.18*sin(4.42*a+r.w*11.))+v*.11*cos(a*3.+r.w);
    float lateral=ratio*v*silhouette*twist+curl;
    vec2 blade=len*vec2(a*cos(angle)-lateral*sin(angle),a*sin(angle)+lateral*cos(angle));
    vec2 stem=vec2(.0,v*(.00348-.00222*k)*(.84+.53*line.w));
    vec2 p=vec2(x*uAspect,y)+mix(blade*vec2(hand,1.),stem,wood);
    // Leave irregular apertures rather than closing a wreath around the card.
    if(wood<.5 && ((depth>.5&&r.x<.30)||(near>.5&&mod(idx,3.)==1.))){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec2 ray=p-vec2(lamp.x*uAspect,lamp.y);
    float incident=wgBell(length(ray)*9.2);
    float gap=wgBell(ray.x*6.);
    float flash=lamp.w*gap*(.35+.65*high)+.41*lamp.z*incident;
    if(lower>.5){
      incident=gap*(.24+.43*wgBell((t-1.73)*3.01))+.067;
      flash=rebound*(.37+.45*gap);
    }
    float orientation=.46+.36*cos(2.4*angle+1.7*r.y+3.7*press)+.15*turn;
    float pass=clamp(orientation+.42*flash+.32*incident,.02,1.);
    vBlade=vec4(a,v,wood,r.w);
    vLight=vec4(incident,flash,pass,gap);
    vAir=vec3(.27+.66*r.x,near,lower);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4((2.*p.x/uAspect-1.)*wgSide(),2.*p.y-1.,centre.z/max(.001,centre.w),1.);
    vPassage=enteredPlane(gl_Position.xy);
  }`,ku=`  void main(){
    float a=vBlade.x,v=vBlade.y,wood=vBlade.z,r=vBlade.w;
    float near=vAir.y,low=vAir.z;
    float light=vLight.x,flare=vLight.y,pass=vLight.z;
    float shade=.27+.59*pass;
    vec2 uv=vec2(13.*a,2.6*v)+83.3*r;
    vec4 fibre=texture2D(uNoise,uv/256.);
    vec4 cells=texture2D(uNoise,(2.73*uv+1.7*fibre.xy)/256.);
    float contour=abs(v)+.035*(fibre.w-.5);
    float rim=smoothstep(.73,.97,contour);
    // Integrate the midrib over the pixel as a blade turns edge-on.
    // Measure side veins before wrapping the phase or staggering the halves.
    float dv=19.*fwidth(v);
    float energy=inversesqrt(1.+.096*dv*dv);
    float centre=energy*exp2(-pow(abs(v)*19.*energy,2.));
    float ribs=(a-.21*abs(v)-.043*v*v+.008*fibre.y)*(6.5+4.*r);
    float width=fwidth(ribs);
    float distanceToRib=abs(fract(ribs+.5*step(.0,v))-.5);
    float aa=max(.063,min(.42,.51*width));
    float web=1.-smoothstep(.077-aa,.077+aa,distanceToRib);
    // The original smooth stripe covers .014 + .14 of each period.
    web=mix(web,.154,smoothstep(.15,.68,width));
    float vein=centre+.36*web*(1.-.64*abs(v));
    float facet=.23+.71*smoothstep(-.13,.31,v)+.12*cos(a*5.8+r*13.);
    float flesh=.64+.14*fibre.z+.094*cells.x+.27*facet;
    vec3 sap=vec3(.029,.192,.052)+vec3(.098,.21,.022)*vAir.x;
    vec3 pale=vec3(.94,.92,.17),straw=vec3(1.,.811,.34);
    float thin=pass*(.53+.47*facet);
    vec3 c=mix(vec3(.006,.052,.026),sap,shade)*flesh*(.77+.32*thin);
    c+=pale*thin*thin*(.17+.33*light+.41*flare)*flesh;
    c+=vec3(.64,.93,.25)*(vein*.39+rim*.37)*(.32+.6*thin)*(.34+light+.62*flare);
    c+=straw*exp2(-35.*abs(v+.19-.32*sin(a*2.91+r*4.)))*(.038+.142*light)*pass;
    c+=straw*(.19*light+.35*flare)*(.3+.7*pass)*(.71+.33*cells.y);
    c*=1.-near*.51;
    c*=1.-.28*low;
    c=mix(c,mix(vec3(.068,.077,.016),vec3(.91,.689,.145),shade*(.23+.91*light+.39*flare))*(.59+.42*facet),wood);
    c+=straw*(.071+.13*rim)*vLight.w*flare;
    float peak=max(max(c.r,c.g),c.b);
    c/=1.+max(.0,peak-.84)*.88;
    float opacity=smoothstep(.03,.37,uAge);
    if(uTier<2.5)opacity*=1.-smoothstep(1.68,2.29,uAge);
    float feather=1.-smoothstep(.74-.18*near+.14*wood,1.,contour);
    gl_FragColor=vec4(c,opacity*feather*vPassage);
  }`;var Ou=`  float wgBell(float x){return exp2(-x*x);}
  float wgTime(){return uAge*(uB==1.?1.14:uB==9.?.90:1.);}
  float wgSide(){return uSeed>.51?-1.:1.;}
  vec4 wgContact(float t){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float seed=uSeed*6.283;
    float relay=uB==11.?1.:0.;
    float start=.375+.06*cos(seed)-.084*relay;
    float spread=smoothstep(.65,1.64,t);
    float impact=wgBell((t-.86)*5.16);
    float recovery=wgBell((t-1.42)*4.35);
    float settle=smoothstep(1.63,2.94,t);
    float phase=t*.88+.47*sin(.79*t+seed);
    float x=start+(.139+.139*relay)*spread;
    x+=settle*(.18*sin(phase+seed)+.066*sin(.67*t-seed));
    float load=impact*(.52+.26*full+.22*high);
    load+=relay*.44*wgBell((t-1.23)*6.)*high;
    load+=full*settle*(.29+.18*cos(phase*2.+2.*seed)+.068*sin(2.2*t));
    float recoil=recovery*(.21+.31*full+.48*high);
    float y=.919+.139*(1.-smoothstep(-.06,.69,t))-.064*load+.052*recoil;
    y+=settle*.009*sin(1.48*t+seed);
    return vec4(x,y,load,recoil);
  }`,Bu=`  float wgWeight(float x,vec4 contact){
    float w=.19+.086*step(3.5,uTier);
    return contact.z*wgBell((x-contact.x)/w);
  }`,Zv=`    // The opening warms as the light comes down. Transmitted shafts spread
    // out from this point and are occluded under the loaded branches.
    vec2 shadow=mat2(.8,.6,-.6,.8)*vec2(p.x+.017*sin(y*6.+seed),y+.044*local-.019*send);
    vec4 mist=dTap(shadow*vec2(5.2,4.4)+vec2(.061*t,seed-.035*t));
    vec4 glade=dTap(mat2(.92,-.392,.392,.92)*shadow*12.7+mist.xy*1.03);
    vec4 grove=dTap(shadow*27.5+1.21*glade.zw);
    vec4 canopy=dTap(shadow*63.+.86*grove.zy);
    float holes=smoothstep(.33,.83,.42*glade.y+.36*grove.z+.22*canopy.x);
    float depth=dLobe((y-.884)*4.8);
    vec3 leaf=vec3(.217,.572,.128);
    vec3 gold=vec3(1.,.74,.287);
    vec3 milk=vec3(1.,.986,.77);
    vec3 c=vec3(.005,.025,.026)+vec3(.036,.152,.102)*mist.z*(.31+.75*glade.x);
    c+=vec3(.059,.211,.061)*holes*(.62+grove.w)*(.76+.51*depth);
    c+=leaf*holes*holes*(.12+depth*.38);
    float angle=d.x/(.127+abs(d.y));
    vec4 band=dTap(vec2(10.61*angle+.19*t,seed+.24*t));
    float shafts=dLobe((angle+.26)*1.37)*(.31+.69*band.y*band.y);
    shafts+=.34*dLobe((angle-.38)*4.56)*(.47+.53*band.x);
    float shade=1.-.75*local*smoothstep(.017,.11,-d.y);
    float sun=shafts*shade*(.39+.4*glade.g+.24*mist.w);
    float incident=.42+.34*full+.24*high+.41*send;
    c+=gold*sun*depth*incident*(.17+.38*holes+.25*send);
    c+=milk*sun*incident*(.112+.47*scatter)*dFall(-.094,.03,d.y)*(.39+.61*depth);`,Kv=`    // At contact the luminous body spreads laterally, between the leaves.
    // On release it divides into smaller shafts and follows the gaps up.
    float squash=.58*load;
    vec2 lens=d*vec2(1.-.34*load,1.+squash);
    vec4 silk=dTap(lens*vec2(23.,31.)+vec2(.23*t,.56*t)+seed);
    vec4 prism=dTap(lens*vec2(56.,61.)+silk.rg*1.19+vec2(.12,-.55)*t);
    float radius=.017+.005*full+.008*high+.006*send;
    float inside=length(lens)/radius;
    float warmth=.31+.54*full+.26*high;
    float core=dLobe(inside*(1.08+.28*silk.x));
    float ring=dLobe((inside+.26*silk.g+.1*prism.z-.93)*5.);
    float bloom=dLobe(inside*.42);
    c+=vec3(1.,.56,.122)*bloom*warmth*(.49+.49*silk.w+.36*scatter);
    c+=milk*warmth*(core*(1.82+1.21*prism.r)+ring*.63*prism.w);
    c+=gold*dLobe(d.y*(46.+73.*load))*dLobe(d.x*6.)*(.38+1.12*load)*silk.x;
    float split=dLobe((d.x+.19*d.y)*39.)*dLobe(d.y*12.);
    float axis=dLobe(d.x*(68.-29.*load))*dLobe(d.y*19.);
    c+=milk*(.19*split+.34*axis)*(.19+.88*send+.46*high)*silk.g;
    float glitter=dDust(p+vec2(.021*sin(.93*t+5.*y),-.029*t),38.,t,.078);
    float distant=dDust(p+vec2(-.01*t,-.012*t),16.,t,.094);
    float drift=t*.048+.12*smoothstep(.98,1.91,t);
    float motes=dDust(p-vec2(.008*sin(1.7*t),drift),61.,t,.091);
    c+=milk*(.18+.63*depth+.74*spill)*glitter*(.31+.62*full);
    c+=gold*(.51*distant+.87*motes)*(.22+.57*depth+high*scatter)*(.4+sun+.34*high);`,Jv=`    // Broken pools of reflected light drift between the lower boughs.
    if(y<.39){
      float foot=dLobe((y-.129)*7.7);
      vec4 later=wgContact(t-.31);
      float transmitted=dLobe((x-later.x)*2.53);
      float through=(.136+.665*spill+.27*later.w+.15*high*dwell)*full;
      vec2 bank=mat2(.73,.68,-.68,.73)*p*12.5+.42*mist.yw;
      vec4 blur=dTap(bank+vec2(.15*t,seed));
      vec4 scatterLeaf=dTap(bank*2.35+1.27*blur.xy);
      float dapple=smoothstep(.31,.872,.45*blur.w+.3*scatterLeaf.r+.25*glade.g);
      float air=transmitted*(.31+.51*holes+.35*dapple)+.39*dapple;
      c+=vec3(.91,.94,.36)*foot*air*through;
      c+=gold*foot*through*(.36+air)*(.65*distant+.85*glitter+1.32*motes);
      c+=leaf*foot*(.11+.19*full)*dapple;
      float grain=dDust(p-vec2(.0,.039*t),26.,t,.093);
      float trail=(.24+.76*later.w)*transmitted*foot;
      c+=milk*grain*(.34+.81*trail)*full;
      float proj=(x-later.x)/max(.43,1.-y);
      float fan=dTap(vec2(14.*proj,seed+.285*t)).r;
      float aperture=dTap(vec2(4.1*proj+.048*t,seed-.19*t)).w;
      float shaft=smoothstep(.26,.93,.31*fan+.69*aperture);
      c+=vec3(.94,.93,.55)*shaft*foot*(.54+.65*through)*(.29+.46*spill)*full;
      c+=vec3(.97,.84,.46)*foot*transmitted*through*fan*fan*.36;
    }`;function jv(i={}){return`  vec3 canopyScene(vec2 uv){
    float x=.5+(uv.x-.5)*wgSide(),y=uv.y,s=uAspect;
    float t=wgTime(),seed=uSeed*6.283;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec4 source=wgContact(t);
    float load=source.z;
    float send=source.w;
    float dwell=smoothstep(1.89,3.3,t);
    float local=wgWeight(x,source);
    float spill=high*dLobe((t-1.73)*3.24);
    float scatter=dLobe((t-1.24)*3.79);
    vec2 p=vec2(x*s,y);
    vec2 d=vec2((x-source.x)*s,y-source.y);
${i.firstLight??Zv}
${i.reflectedRays??Kv}
${i.lowerBoughs??Jv}
    return c*(.46+.34*full+.2*high)*(.43+.57*smoothstep(.0,.14,y));
  }`}var zu=jv();var Hu=`
${Ou}
${Bu}
`,U_=`
${zu}
`;var Qv=`
  uniform float uAge,uTier,uSeed,uAspect,uB;
  ${Nn}
  varying vec4 vBlade;
  varying vec4 vLight;
  varying vec3 vAir;
  varying float vPassage;
  ${Hu}
${Nu}
${Fu}
`,ex=`
  precision highp float;
  uniform float uAge,uTier;
  uniform sampler2D uNoise;
  varying vec4 vBlade;
  varying vec4 vLight;
  varying vec3 vAir;
  varying float vPassage;
${ku}
`;function Vu(i){let e=new tn,t=[],n=[];for(let a=0;a<=16;a++)t.push(a/16,-1,0,a/16,1,0),a<16&&n.push(2*a,2*a+1,2*a+2,2*a+2,2*a+1,2*a+3);e.setIndex(n),e.setAttribute("position",new ot(t,3)),e.instanceCount=120;let r=new lt({name:"ManaBoughs",uniforms:i,vertexShader:Qv,fragmentShader:ex,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Nt});r.forceSinglePass=!0;let s=new it(e,r);return s.frustumCulled=!1,s.position.z=.008,s.renderOrder=-1,s.visible=!1,s}var Gu=`  vec4 sampleDrop(float id){
    vec4 r=fract((id+13.*uSeed)*vec4(.1031,.13787,.0998,.11369));
    r+=dot(r,r.ywxz+19.19);
    return fract((r.xxyz+r.yzzw)*r.zywx);
  }`,Wu=`  vec2 molten(float t,vec4 rnd,float high,float spare,float ember){
    float part=t+ember*(.2-rnd.y*.28);
    float beat=.88;
    float start=.235+.285*rnd.x;
    float dt=max(0.,part-start);
    float speed=.24+.64*rnd.y;
    float mass=.46+.51*rnd.x;
    float x=.108+.014*rnd.x+dt*speed;
    float startY=.737+.087*rnd.z;
    float up=.47+.31*rnd.w;
    float y=startY+(up-mass*dt)*dt;
    float free=max(0.,part-beat);
    float run=free*free/(free+.085);
    // Free droplets continue falling. The rest land in the same hot fold,
    // then leave with different speeds according to mass and distance.
    float catchAt=beat+(1.-high)*(.25*rnd.z-.14);
    float grip=smoothstep(catchAt,catchAt+.18+.07*rnd.x,part)*(1.-spare);
    x+=grip*run*(.61+.61*rnd.z-.34*rnd.x);
    float ridge=forgeCrest(x,forgeTime());
    float lane=ridge+(.013+.061*rnd.w)*(1.-.52*run)-.123*run*run+.012*sin(22.*x+rnd.y*19.);
    return vec2(x,mix(y,lane,grip));
  }`,Xu=`  vec2 crumble(float phase,vec4 r,float side){
    float k=clamp(phase,0.,1.);
    float start=mix(.068+.238*r.x,.284+.139*r.x,side);
    float x=mix(start,.027+.044*r.y,smoothstep(.0,.39,k));
    x+=.017*sin(k*9.+r.z*5.)+.011*cos(k*18.+r.x*4.);
    float end=leafRoot(phase)+.041*(r.x-.42);
    x=mix(x,end,smoothstep(.875,1.,k));
    x=mix(x,1.-x,side);
    float y=mix(.922+.039*r.z-.032*r.x-.064*side,.109,k*(.29+.71*k));
    return vec2(x,y);
  }`;var qu=`  float fg(float a){return exp2(-a*a);}
  float forgeSign(){return (uB==9.||uB==5.||uCut==2.||uSeed>.69)?-1.:1.;}
  float forgeTime(){return uAge*(uB==1.?1.14:uB==9.?.88:1.);}
  float forgeSeed(){return uSeed*19.+uCut*2.3;}
  float forgeFoot(float y,float t){
    float low=1.-smoothstep(.12,.79,y);
    float turn=smoothstep(.715,.924,y);
    // Pin the source in the pool. Both bends propagate towards the shoulder.
    float sway=.014*sin(y*13.-t*3.61+forgeSeed())+.01*cos(y*6.-t*1.78);
    return .047+turn*.134+low*low*(uB==9.?.42:.23)+sway*smoothstep(.078,.32,y);
  }`,Yu=`  // A slug leaves the vent before it reaches the shoulder. The leading
  // edge and the slower recovery pass through the sheet only once per load.
  float forgeLoad(float t){
    if(uTier<3.5||t<2.9)return 0.;
    float period=4.58+.56*uSeed;
    float phase=mod(t-3.23-.47*uSeed,period)-1.7;
    return smoothstep(-.32,.014,phase)*(1.-smoothstep(.014,.7,phase));
  }
  float forgeStrain(float x,float t){
    float run=max(0.,x-.165);
    return forgeLoad(t-run*(1.12+.18*run))*fg((x-.204)*1.31);
  }`,$u=`  float forgeCrest(float x,float t){
    float z=x-.166;
    float sweep=uB==2.||uCut==1.?1.:0.;
    float bow=uB==9.?.136:.086;
    float h=.873+z*(.163-.063*sweep)-bow*2.8*z*z;
    h+=.012*sin(10.*x-1.8*t+forgeSeed())+.008*sin(19.*x-2.71*t+.72);
    h-=.048*sweep*z+.056*step(1.5,uCut)*z;
    if(uTier>3.5&&t>3.)
      h+=.049*forgeStrain(x,t)-.014*forgeStrain(x,t-.39);
    return h;
  }
  float forgeCatch(float t){return .5+.5*cos(1.72*t+.65*sin(.91*t+forgeSeed()));}`,tx=`    // A pool seen edge-on. The outgoing compression reaches the lips in order.
    if(y<.36){
      float floorY=.128+.041*x+.026*sin(x*4.+seed);
      float depth=floorY-y;
      float perspective=1./(.51+max(-.071,depth)*3.7);
      vec2 q=vec2((x-.24)*s*7.,.94)*perspective;
      vec4 ash=forgeFlow(q+vec2(-.19*t,.11*t));
      vec4 rock=dTap(q*vec2(6.,14.)+ash.ba*2.9);
      lipY+=.018*(ash.z-.5)+.008*(rock.y-.5)+.009*sin(vent*29.+seed);
      float seam=ash.y+.128*(rock.z-.5)-.53;
      float vein=fg(seam*24.)*.57+fg(seam*12.)*.43;
      float warmth=.46+.41*smoke.y+.38*sin(5.*x-.88*t+seed);
      float pressure=fg((t-.13-.34*abs(x-source))*5.4)+peak*fg((t-1.11-.35*abs(x-source))*5.8);
      pressure+=.64*charge*fg(vent*10.);
      float heat=vein*(.22+.49*warmth+pressure*.58)+.086*rock.y;
      vec3 basalt=vec3(.095,.035,.039)*(.41+.91*rock.r)+forgeMetal(heat,ash.w)*glow;
      c+=ember*fg(depth*21.)*(.06+.29*pressure+.29*ash.z)*glow;
      c=mix(c,basalt,smoothstep(-.051,.025,depth+.059*(ash.z-.5)));
      float crack=fg(vent*9.4)*fg(lipY*37.);
      float pool=fg(vent*(14.4-2.2*heavy))*fg(lipY*61.);
      float depthHeat=.63+.25*pressure+.15*ignite+.12*breathe;
      float sourceHeat=depthHeat*(.48*crack+.87*pool+.36*vein*crack);
      c+=forgeMetal(sourceHeat,.29*rock.x)*glow*(.83+.45*ash.x);
    }`,nx=`    // Free plume at the outer shoulder. The leading lip travels upwards.
    if(x<.68||y<.32){
      float lift=rise*(.92-.24*sweep);
      float distanceUp=max(.0,above);
      float travel=t-distanceUp*.38;
      float feed=smoothstep(.08,.31,travel)*(1.-smoothstep(.95,1.47,travel));
      float flowPulse=full*forgeCatch(t-distanceUp*1.64)*rest;
      float arrived=1.-smoothstep(lift+.013,lift+.166,y-.19*sweep);
      float base=fg((y-.185)*8.);
      float taper=1.-smoothstep(.77,.94,y);
      float slug=forgeLoad(t+1.36*(1.-smoothstep(.07,.87,y)));
      float shape=.017+.022*base+.008*full+.012*heavy+.01*feed+.017*slug;
      float advect=y-flow*.427;
      vec2 gas=vec2(d*17.+.71*sin(6.4*advect+seed),advect*6.);
      vec4 n=forgeFlow(gas+vec2(seed,.0));
      float strip=(d+.056*(n.y-.5)+.032*(n.z-.5))/shape;
      float heat=fg(strip*1.13)*(.12+1.22*n.x+.39*n.z);
      float thread=fg((strip+.45-.77*n.w)*5.4)*(.2+.8*n.x);
      float root=smoothstep(-.012,.014,lipY+.006*(n.w-.5));
      float coreTemp=mix(.86*fg(d*(24.-4.*heavy)),heat+thread*.53,smoothstep(.009,.072,lipY));
      float jet=coreTemp*taper*arrived*(.69+.57*feed+.13*heavy+.11*flowPulse+.54*slug)*root;
      float bed=fg(lipY*25.)*fg(d*12.2)*arrived;
      c+=bed*fg(d*24.)*gold*(.14+.34*feed+.13*flowPulse)*glow;
      c+=bed*(ember*(.18+.26*n.z)+gold*(.09+.28*feed+.11*flowPulse)*n.x);
      c+=forgeMetal(jet,thread)*glow+ember*fg(d*9.)*taper*arrived*glow*n.y*.29*root;
    }`,ix=`    if(y>.46){
      float h=.009+.013*full+.016*burst+.008*peak*wake+.008*strain;
      float advance=.39*t+.26*(1.-exp(-3.8*t))+.33*smoothstep(.86,1.62,t);
      vec2 along=vec2((x-advance)*5.+seed,edge*33.);
      vec4 q=forgeFlow(along);
      vec4 l=dTap(vec2(7.*(x-advance),edge*117.+2.4*q.y));
      float warp=(q.x-.5)*(.051-.034*burst-.026*strain)+.013*(l.z-.5);
      float core=(edge+warp)/h;
      float sheet=fg(core*1.67)*(.26+.74*q.w);
      float curls=fg((core+.47+.37*sin(x*10.-t*2.7)+.47*q.y)*5.8);
      float sparks=smoothstep(.38,.76,l.r*.58+q.w*.42);
      float rim=fg((core-.18)*10.)*(.18+.92*sparks);
      float molten=sheet+.39*curls+.19*rim+.16*fg(core*.68);
      vec3 forgeSheet=forgeMetal(molten*(.66+.49*drive),rim)*.82;
      forgeSheet+=argent*(rim+.43*curls)*(.15+.91*burst+.43*peak*wake);
      // The compressed lip whitens only on the face towards the light.
      if(strain>.001){
        float fold=fg((core-.58-.16*q.b)*5.1);
        forgeSheet+=argent*strain*(.41+1.18*sparks)*fold;
        c+=argent*strain*fg((edge-.037)*19.)*(.12+.38*smoke.w)*window;
      }
      // Rays originate in one broad white opening. The dark gaps linger.
      float fall=max(.015,.13-ray.y);
      float angle=(ray.x-.86*ray.y)/fall;
      float pressure=(.16+.43*full+.24*peak+.54*ignite+.33*breathe);
      vec4 silk=dTap(vec2(angle*5.3+.23*t,.34*t+seed));
      float light=fg((angle+.46)*1.53)*fg(ray.y*3.3);
      float curtain=light*(.22+.58*silk.z*silk.z+.17*dTap(vec2(47.*angle,t*.27)).w);
      float ceiling=smoothstep(-.067,.023,edge+warp);
      c+=argent*pressure*curtain*(.09+.84*ceiling)*(.42+.58*smoke.w);
      c+=argent*glow*fg(length(ray)*10.)*(.33+.33*meet);
      c+=forgeSheet*window*drive+gold*window*fg(core*.59)*(.23+.31*burst)*dusk;
      c+=ember*fg((edge+.053)*11.)*window*drive*.27;
      float flash=(.75*meet+peak*clampDown+.26*breathe+.14*full);
      c+=argent*(hotSpot*1.57+pinch*fg(edge*32.)*.74)*flash;
      c+=gold*fg((edge-.018)*56.)*fg(z*18.)*flash;
    }`;function rx(i={}){return`  vec3 forgeScene(vec2 uv){
    float hand=forgeSign();
    float x=(uv.x-.5)*hand+.5,y=uv.y,s=uAspect,t=forgeTime();
    float full=step(2.5,uTier),peak=step(3.5,uTier);
    float seed=forgeSeed();
    float sweep=uB==2.||uCut==1.?1.:0.;
    float heavy=uB==9.?1.:0.;
    float keen=step(1.5,uCut);
    float rise=smoothstep(.03,.50,t);
    float meet=fg((t-.59)*5.5);
    float clampDown=fg((t-.895)*11.2);
    float rest=smoothstep(1.66,2.68,t);
    float wave=forgeCatch(t);
    float breathe=rest*wave*wave;
    float charge=forgeLoad(t+1.36);
    float strain=peak>.5&&t>3.?forgeStrain(x,t):.0;
    float ignite=smoothstep(.19,.53,t)*(1.-smoothstep(.93,1.43,t));
    float glow=.27+.34*full+.22*peak+.46*meet+.27*breathe;
    float flow=t+.42*(1.-exp(-3.8*t));
    vec3 gold=vec3(1.,.621,.235);
    vec3 argent=vec3(1.,.923,.755);
    vec3 ember=vec3(1.,.108,.019);
    float d=(x-forgeFoot(y,t))*s;
    float source=.047+(heavy>.5?.42:.23);
    float baseY=.093+.013*sin(source*4.+seed);
    float above=y-baseY;
    float path=forgeCrest(x,t);
    float edge=y-path;
    float z=(x-.165)*s;
    vec2 p=vec2(s*x,y);
    float haze=fg(length(vec2(.89*z,y-.857))*4.66);
    float foot=fg((y-.13)*6.2);
    vec4 smoke=forgeFlow(p*vec2(6.,4.)+vec2(.1,-.26)*flow+seed);
    float dusk=.17+1.23*smoke.x*smoke.y;
    vec3 c=vec3(.022,.012,.026)+vec3(.14,.032,.026)*dusk;
    c+=vec3(.13,.104,.108)*fg((x-.91)*2.7)*smoothstep(.12,.91,y)*dusk;
    c+=vec3(.27,.056,.01)*haze*(.27+.8*dusk)*(glow+peak*clampDown);
    c+=ember*foot*glow*dusk*(.27+.27*heavy);
    // Keep the molten opening fixed in the crust. A small hot seam
    // spreads along the vent lip under the column, even at low pressure.
    float vent=(x-source)*s;
    float lipY=above;
${i.moltenPool??tx}
${i.plumeRise??nx}
    // Incandescent air bends down into the droplet fan. Local pressure
    // tightens loose eddies into long, thin, hot laminae at the hit.
    // One travelling front. The impact changes the leading lip's speed
    // without replacing its position. The wake cools from near to far.
    float launched=smoothstep(.28,.86,t);
    float push=smoothstep(.85,1.79-.14*keen,t);
    float end=.23+.28*full;
    float front=mix(.12+(end-.12)*launched,.105+.19*launched+.99*push,peak);
    float local=t-max(.0,x-.165)*(.57-.13*keen);
    float burst=peak*smoothstep(.829,.959,local)*(1.-smoothstep(1.36,2.07,local));
    float breath=rest*forgeCatch(t-.95*x);
    float wake=breath*breath;
    float drive=.23*full+.28*peak+burst+.36*wake+.31*meet+.52*strain;
    float reach=rise*(1.-smoothstep(front-.105,front+.123,x));
    float cool=peak*smoothstep(1.36,2.07,local);
    reach*=1.-cool*smoothstep(.49,1.12,x)*(.94-.39*wake-.62*strain);
    reach*=mix(.16+.36*full,1.,smoothstep(.77,1.03,t));
    float window=reach*smoothstep(.012,.165,x);
    float pinch=(.62+.38*peak)*fg((z+.013)*10.);
    vec2 ray=vec2((x-.82)*s,y-.998);

    float hotSpot=fg(length(vec2(z,y-.873))*23.);
${i.loadedFold??ix}
    float fleck=dDust(p-vec2(.018,.06)*flow,37.,flow,.117);
    c+=gold*fleck*(.13+.53*full+.5*peak)*(foot+.21+haze);
    return c*(.65+.26*full+.12*peak)*(.61+.39*smoothstep(.0,.127,y));
  }`}var Zu=rx();var Ku=`
${qu}
${Yu}
${$u}
`,J_=`
${_l}${Zu}
`;var Ju=`  float leafSign(){return uB==5.||uB==1.||uSeed<.42?-1.:1.;}
  float leafTime(){return uTier<2.5?uAge:uAge*(uB==1.?1.18:uB==9.?.89:1.);}
  float leafPulse(float t){return .5+.5*sin(1.43*t+uSeed*6.28+.67*sin(.93*t));}
  float leafRoot(float t){return .076+.021*sin(uSeed*27.);}
  float leafLanding(){return 1.12;}
  float leafSwell(float t){
    return smoothstep(leafLanding(),2.34,t)+.097*exp2(-pow(abs(t-2.19)*3.35,2.));
  }`,ju=`  // Both generations read the same blade coordinates, including the scar.
  vec3 lamina(vec3 bg,vec2 p,float t,float young,float full,float high,float sprout,float life,float tilt,float lag){
    float seed=6.283*uSeed;
    float lateral=uB==2.?1.:0.;
    float hanging=uB==5.?1.:0.;
    float sway=.014*sin(t*.88+seed)+.007*sin(1.73*t+seed);
    float l0=leafRoot(t);
    float unfold=sat(sprout);
    float stem=mix(-.062,l0,young);
    float span=mix(.89+.055*sin(seed),.27+(.35+.21*high)*sprout,young);
    float l=(p.x-stem)/span;
    if(l<-.02||l>1.025)return bg;
    float a=sat(l);
    float arch=sin(3.141593*a);
    float curl=.012*sin(7.2*a+seed)*arch+.005*cos(17.*a+seed)*arch;
    float bend=sway*a*a+.006*sin(7.*a-.86*t)*a;
    float old=.954-(.131+.039*hanging-.059*lateral)*a+.018*arch;
    float archY=.109+(.057+.031*unfold)*a+.025*arch+.018*(1.-unfold)*arch;
    // Keep the support of the primary vein. Only the distal tip flexes.
    float blade=archY+curl*.62+.0038*lag*smoothstep(.68,1.,a);
    float openFold=1.-smoothstep(.06,.52,unfold-a*.51);
    float spine=mix(old+bend+curl,blade,young);
    float width=mix(.081-.008*hanging,(.069+.005*high)*(.25+.75*unfold),young);
    float side=(p.y-spine)/width;
    float roll=1.-young*(.71*openFold+.032*tilt);
    float v=side/roll;
    if(abs(v)>1.56)return bg;

    vec4 macro=dTap(vec2(a*7.3,v*2.36)+seed);
    vec4 tissue=dTap(vec2(a*28.,v*7.3)+macro.xy*.86+seed);
    vec4 fine=dTap(vec2(a*86.,v*21.)+tissue.wz*2.1);
    float vane=v+.068*(tissue.x-.5)+.039*(macro.r-.5);
    float ribs=9.6+1.57*cos(seed);
    vec4 veins=leafRibs(vec2(a,vane),tissue,fine,ribs);
    float tooth=fract(a*32.+.43*step(.0,v)+tissue.y*.32);
    float lobes=.033*(1.-abs(tooth*2.-1.))+.081*(macro.x-.5)+.046*(fine.z-.5);
    float profile=pow(max(.0001,arch),.72)*(1.19-.47*a+lobes+.06*veins.a);
    float outer=profile-abs(vane)*(.94+.139*sin(v*2.+seed+4.*a));
    float edgeWidth=fwidth(outer);
    float aa=max(.54*edgeWidth,.018+young*(.036*(1.-unfold)+.012*openFold));
    float alpha=smoothstep(-aa,aa,outer)*smoothstep(.0,.036,a)*(1.-smoothstep(.971,1.,a));
    // Spread subpixel silhouette highlights while conserving their intensity.
    float coverage=inversesqrt(1.+75.*edgeWidth*edgeWidth);
    float rim=coverage*leafLobe(outer*(25.*coverage));
    // The supply moves from blade tissue into the standing skeleton.
    float scar=.33*macro.z+.37*tissue.w+.13*fine.y+.07*macro.r+.11*abs(vane);
    float dissolve=smoothstep(.16,.97,t);
    float scab=scar+.36*veins.x+.087*veins.y+.045*veins.a;
    float progress=.129+(.248+.079*full+.108*high)*dissolve;
    progress+=.049*life*sin(12.*a-1.18*t+seed)+.045*(a-.42);
    float solid=smoothstep(-.085,.078,scab-progress);
    float lip=leafLobe((scab-progress)*16.);
    float xylem=veins.x+.23*veins.y;
    float relief=.27*veins.z+.09*veins.a+.2*(fine.w-.43);
    float sun=leafLobe((a-.42-.27*sin(t*.54+seed))*3.2);
    float warmth=.29+.41*sun+.14*macro.b+.154*tissue.x;
    float shade=sat(.43+.34*vane+.16*sin(11.*a-1.04*t)+relief);
    float glint=leafLobe((vane+.34+.23*sin(7.*a-.96*t))*4.8);
    if(young>.5){
      // Specular motion follows the lit fold of the turning blade.
      shade=sat(.445+.34*vane+.12*sin(9.*a+seed)+.067*tilt+relief);
      glint=leafLobe((vane+.32+.19*sin(6.*a+seed)+.15*tilt)*4.8);
    }
    vec3 col;
    if(young<.5){
      float shed=leafLobe((t-.58-a*.24)*5.1);
      vec3 dry=mix(vec3(.089,.026,.061),vec3(.64,.255,.079),shade*warmth);
      dry+=vec3(.41,.197,.055)*(xylem*.77+glint*.17)*warmth;
      col=dry*mix(.51,1.12,tissue.g)+vec3(.55,.39,.16)*rim*(.31+sun);
      col+=vec3(1.,.53,.15)*(lip+.38*xylem)*(.074+shed*(.5+.56*high)+life*(.16+.23*sun));
      col+=vec3(.97,.37,.162)*veins.x*life*(.19+.29*sun);
      alpha*=max(solid,sat(veins.x*1.55+.42*veins.y));
    }else{
      // Reveal the live margin as a fold. Fine vein noise lights up inside
      // the blade but cannot punch single-pixel holes through the growing tip.
      float edge=1.4*unfold-.104-.94*a-.09*abs(vane);
      float receive=smoothstep(-.104,.084,edge+.043*(macro.z-.5)+.035*veins.x);
      float wave=leafLobe((edge-.047+.04*veins.x)*6.5)*(1.-smoothstep(.70,.84,unfold));
      float feed=leafLobe((a-.49-.51*sin(.86*t+seed))*6.)*life;
      float sheen=leafLobe((vane+.13-.26*sin(3.7*a+seed)-.23*tilt)*6.8);
      float fleck=smoothstep(.36,.87,tissue.w+.11*fine.g);
      vec3 jade=mix(vec3(.008,.071,.066),vec3(.105,.375,.201),shade);
      float green=sat(.43*macro.b+.24*tissue.g+.31*sun+.22*vane-.18);
      jade=mix(jade,vec3(.55,.77,.142),green*green)*(.71+.33*warmth);
      col=jade*(.7+.39*tissue.r+.24*veins.z)+vec3(.15,.365,.133)*xylem;
      col+=vec3(.78,.92,.46)*(.49*rim+.32*glint*shade)*warmth;
      col+=vec3(.84,1.,.30)*(wave*(.21+.65*xylem)+feed*xylem*.58)*(.38+.71*high);
      col+=vec3(.24,.423,.089)*smoothstep(.06,.86,vane)*(.13+sun*.53);
      col+=vec3(.69,.91,.84)*sheen*(.06+.24*fleck)*(.45+.55*sun)*full;
      col+=vec3(1.,.82,.23)*xylem*leafLobe((a-.41-.44*sin(t*.71+seed))*9.)*high*(.36+fleck*.43);
      // A rolled shoot is only a few pixels wide. Resolve its smooth midrib
      // first and expose the smaller veins as the blade opens.
      float detail=smoothstep(.14,.55,unfold-.09*openFold);
      vec3 bud=mix(vec3(.054,.24,.116),vec3(.73,.96,.27),leafLobe((vane-.15)*1.69));
      col=mix(bud*(.78+.23*wave),col,detail);
      alpha*=mix(smoothstep(-.132,.104,edge),receive,detail)*smoothstep(.0,.22,unfold);
    }
    return mix(bg,col,alpha);
  }`,Qu=`  // A brief load, then a much smaller spring return and a quiet interval.
  // The smaller blade leans into the same air from the opposite side.
  vec3 shoot(vec3 c,vec2 p,float t,float full,float high,float sprout,float life,float twin){
    if(sprout<=.0)return c;
    float seed=uSeed*6.283;
    float clock=t-.31*twin;
    float draft=.68*sin(1.14*clock+seed)+.32*sin(1.87*clock+1.38*seed);
    float load=smoothstep(-.17,.96,draft);
    float settle=clock-2.14;
    float spread=leafLobe(settle*4.34)-.26*leafLobe((settle-.37)*5.9);
    float tilt=full*spread+life*(load-.33+.11*sin(.67*clock+seed))*(1.-1.91*twin);
    float lag=life*.57*cos(1.14*clock+seed)*load+full*leafLobe((settle-.24)*6.);
    float angle=(.046+.008*twin)*tilt;
    float cs=cos(angle),sn=sin(angle);
    float root=leafRoot(t);
    vec2 anchor=vec2(root,.109-.01*twin);
    vec2 unit=vec2(uAspect,1.);
    vec2 d=(p-anchor)*unit;
    // Invert one rotation about the petiole in physical screen space.
    vec2 r=vec2(dot(d,vec2(cs,sn)),dot(d,vec2(-sn,cs)))/unit;
    // The back shoot follows a lower arch into the gap below the front
    // blade. Keep the petiole fixed and avoid adding a second sway.
    if(twin>.5){
      float reach=smoothstep(.015,.41,r.x);
      r.y=(r.y+.031*r.x+.056*reach-.019*smoothstep(.33,.49,r.x))/.62;
      r.x*=1.14;
    }
    vec2 blade=r+vec2(root,.109);
    if(abs(d.x)<.043 && d.y<.028){
      float k=sat((d.y+.054)/.069);
      float axis=d.x+.013*(1.-k)-.005*k*k+.002*sin(4.3*k);
      float radius=.0048-.0022*k;
      float section=axis/radius;
      float end=mix(-.023,.016,smoothstep(.0,.18,sprout));
      float base=smoothstep(-.055,-.016,d.y)*(1.-smoothstep(end-.014,end,d.y));
      float skin=1.-smoothstep(.51,1.39,abs(section));
      float shine=leafLobe((section+.37)*2.45);
      vec3 sap=mix(vec3(.035,.088,.035),vec3(.55,.89,.20),(.27+.61*shine)*(.4+.6*k));
      c=mix(c,sap,skin*base*smoothstep(.0,.21,sprout));
    }
    return lamina(c,blade,t,1.,full,high,sprout,life,tilt,lag);
  }`,ef=`  vec3 loamScene(vec2 uv){
    float x=.5+(uv.x-.5)*leafSign(),y=uv.y;
    float t=leafTime(),seed=uSeed*6.283;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float life=full*smoothstep(1.81,3.46,t);
    float shed=leafLobe((t-.7)*4.2);
    float sprout=full>.5?leafSwell(t):.91*smoothstep(leafLanding(),1.65,t);
    float pulse=leafPulse(t);
    float flourish=leafLobe((t-2.16)*2.64);
    float hit=leafLobe((t-leafLanding())*9.6);
    vec2 p=vec2(x,y);
    vec2 world=vec2(x*uAspect,y);
    float soil=.089+.012*sin(5.46*x+seed)+.016*sin(13.*x-1.9);
    float near=leafLobe((y-soil)*8.5);
    float source=leafLobe(length(vec2((x-.16)*uAspect,y-.89))*5.);
    float receive=leafLobe((x-leafRoot(t)) * 6.);
    float light=.24+.23*full+.22*high;
    vec4 fog=dTap(world*vec2(6.,5.)+vec2(.093*t+seed,.086*t));
    vec4 moss=dTap(world*vec2(27.,17.)+fog.xy*2.17);
    vec4 motes=dTap(world*vec2(69.,39.)+moss.yw*1.51);
    float pool=leafLobe((y-.164)*6.4);
    float sun=leafLobe((x-.48-.28*sin(.56*t+seed))*3.);
    vec3 gold=vec3(1.,.655,.21);
    vec3 mint=vec3(.37,.99,.47);
    vec3 c=vec3(.019,.012,.037)+vec3(.126,.049,.176)*fog.g*(.5+.56*moss.x);
    float ray=(x-.063)*uAspect/max(.125,1.14-y);
    float shafts=dTap(vec2(ray*8.+.14*t,t*.19)).w;
    float gleam=(.29+.71*shafts*shafts)*leafLobe((ray-.58)*1.23);
    float drop=.15+.29*life+.24*high*life*pulse+.74*shed;
    float twilight=leafLobe((y-.932)*4.7);
    c+=vec3(.47,.205,.47)*(gleam+.35*source)*twilight*(.52+drop)*(.33+.89*fog.x);
    c+=gold*source*(.11+.34*shed+.12*life*sun);
    float germ=hit*.86+.43*sprout+.17*pulse*life;
    float bank=light*(.41+.41*fog.x+.43*sun);
    c+=vec3(.033,.224,.153)*(1.37-y)*fog.r*bank*(.23+sprout);
    c+=mint*pool*(.16+sun*.14)*germ*bank;
    c+=vec3(.58,1.,.17)*receive*near*light*(.14+germ*.64);
    // The rising bend of a second, smaller shoot catches the transmitted light.
    if(y<.38){
      // The soil is dry and fixed. Drifting fog modulates the light only.
      vec2 soilUV=mat2(.8,.6,-.6,.8)*world;
      vec4 mound=dTap(soilUV*17.3+seed);
      vec4 humus=dTap(mat2(.6,-.8,.8,.6)*world*47.+mound.yz*.74);
      vec4 grit=dTap(soilUV*133.+.64*humus.xw);
      float delta=y-soil+.028*(mound.r-.5)+.015*(humus.z-.5)+.007*(grit.w-.5);
      float ground=1.-smoothstep(-.026,.022,delta);
      float mantle=leafLobe(delta*42.);
      float groundLight=(.12+.46*germ)*(.54+.46*sun);
      vec3 bed=mix(vec3(.01,.012,.023),vec3(.087,.060,.071),.51*mound.w+.49*humus.g);
      bed*=.73+.46*grit.z;
      bed+=vec3(.12,.28,.069)*mantle*(.21+.79*humus.y)*groundLight;
      float flecks=dDust(soilUV+seed,46.,t*.42,.115);
      float bokeh=dDust(soilUV.yx-1.4,19.,t*.31,.167);
      bed+=mix(gold,mint,mound.x)*(.18+germ*.44)*(.79*flecks+.42*bokeh);
      c+=vec3(.16,.42,.078)*mantle*groundLight*(.41+.59*grit.y);
      c=mix(c,bed,ground);
      float front=x-.06-.98*sprout;
      c+=vec3(.7,1.,.18)*leafLobe(front*4.6)*pool*(.19+.31*mound.x)*flourish*high;
      float kernel=leafLobe(length(vec2((x-leafRoot(t))*uAspect,y-.109))*37.);
      c+=mint*near*receive*(hit+.15*life*pulse)*(.51+.30*humus.x);
      c+=gold*kernel*(hit*1.31+.24*life*pulse);
      c+=gold*kernel*leafLobe((t-1.24)*6.)*high;
      c+=mint*pool*leafLobe((x-.78)*5.)*flourish*high*(.22+.24*mound.w);
      if(high>.5){
        float twin=.84*smoothstep(1.58,2.69,t);
        vec3 shade=vec3(.68,.83,.94);
        c=shade*shoot(c/shade,vec2(1.-x,y),t,full,.0,twin,life,1.);
      }
      float openLeaf=full>.5?smoothstep(leafLanding(),2.25,t):sprout;
      c=shoot(c,p,t,full,high,openLeaf,life,.0);
    }
    if(y>.62)c=lamina(c,p,t,0.,full,high,sprout,life,.0,.0);
    float dust=dDust(world+vec2(.013*sin(t*.7+5.*y),t*.046),42.,t,.108);
    float pollen=dDust(world-vec2(.017*t,t*.028),31.,t,.101);
    c+=gold*dust*(.23+twilight+.41*shed)*(.31+.57*full);
    c+=mint*pollen*(.32+.36*sun)*pool*sprout*(.66+.48*high);
    c+=gold*gleam*twilight*(.23*high*shed+.066*life)*motes.w;
    return c*(.65+.34*full+.08*high)*(.49+.51*smoothstep(.0,.135,y));
  }`;var sx=`  // Advection shared by the sheets, specks and leaf centres. The
  // velocity peaks once during lift-off, then remains strictly positive.
  float liftClock(float t){
    float a=max(.0,t-.14);
    return .114*t+.704*(1.-(1.+3.65*a)*exp(-3.65*a));
  }
  vec2 airPath(float y,float lift,float key,float layer){
    float theta=6.73*y-3.46*lift+.48*sin(2.14*y-1.76*lift+key)+key+layer*2.48;
    float neck=.91-.24*dLobe((y-.49)*4.7);
    float x=.5+.087*sin(4.7*y-.84*lift+key)+(.451-.046*layer)*neck*sin(theta);
    return vec2(x,.5+.5*cos(theta));
  }
`,rb=`  // Projected midrib, asymmetric vanes and a narrow petiole. The tip
  // twists later than the stem. Project each half separately so that a
  // rolled leaf foreshortens without collapsing into a straight line.
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 local=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=local.x+.44;
    if(u<-.15||u>1.)return;
    float k=fract(.743*key+.27);
    float type=fract(key*.38197+.18);
    float phi=roll+.97*(u-.3)*flex+.43*sin(u*3.+key);
    float s=sin(phi),c=cos(phi);
    float bow=(.067+.092*k)*flex+.036*sin(key);
    float arch=4.*u*(1.-u);
    float spine=arch*(bow+.046*sin(key+4.91*u))+.036*s*u*u;
    float y=local.y-spine;
    float shaft=dLobe(y/(.005+.0055*(1.-u)));
    if(u<.0){
      col=mix(col,mix(vec3(.239,.123,.034),pollen,.68*sun),shaft*opacity*smoothstep(-.15,-.082,u));
      return;
    }
    float hand=y>.0?1.:-1.;
    float tilt=.33+.24*sin(3.*u+key);
    float proj=abs(c* .94+hand*s*tilt);
    float breadth=.254;
    float body=sqrt(arch)*(.51+.76*(1.-u));
    float lobe=.0;
    if(type<.33){
      // Long, bowed lance with a taper carried almost to the tip.
      breadth=.137;body=arch*(1.11-.54*u);
    }else if(type<.69){
      // Lobed leaf. The two banks do not share the same cuts.
      float scallop=sin(26.2*u-1.6*u*u+.71*hand);
      lobe=.112*scallop-.137*dLobe((scallop+.91)*4.2);
      body=sqrt(arch)*(.66+.52*u+lobe);
    }else{
      // Broad, heart-shaped base and a pointed, folded apex.
      breadth=.318;body*=1.08-.35*u+.086*sin(7.1*u);
    }
    float wide=max(.0001,breadth*body*(.215+.778*proj)*(.95+.09*hand*sin(5.*u+key)));
    float r=abs(y)/wide;
    if(r>1.38&&shaft<.001)return;
    float v=u-.17*r+.046*hand-.098*r*r;
    float lane=v*(type<.33?12.:8.3)+.26*sin(v*6.3+key);
    vec4 cells=dTap(vec2(lane*3.1+key,5.67*r));
    vec4 flecks=dTap(vec2(lane*9.73,14.6*r+key)+cells.rg*.74);
    float edge=r+.047*(cells.y-.5)+.026*(flecks.r-.5)+.017*sin(v*114.);
    float mask=dFall(.887,1.023,edge)*dFall(.973,1.,u);
    float vein=dLobe(sin(lane*3.14159)*5.13)*dFall(.32,.94,r);
    float thread=dLobe((edge-.864)*18.);
    float fold=cos(phi+hand*(tilt+.24*r));
    float ridge=clamp(.48+.36*fold+.35*hand*s+.16*sin(4.9*u+key)+.19*sun,.0,1.);
    float grazing=dLobe((fold-.47+.12*sin(lane*3.14))*6.);
    float back=smoothstep(-.47,.93,-c);
    vec3 dark=mix(vec3(.002,.034,.024),vec3(.067,.105,.019),k*k);
    vec3 hue=mix(vec3(.182,.768,.062),vec3(.93,.702,.067),k*k*.57);
    vec3 color=mix(dark,hue,ridge*ridge*(.41+.54*sun));
    color*=.61+.32*cells.y+.27*flecks.r+.17*fold;
    color+=vec3(.17,.46,.27)*(.27*back+.43*grazing)*sun;
    color+=mix(newLeaf,tipLight,k)*(.16*vein+.32*shaft+.20*thread)*(.28+sun);
    float clear=dLobe((u-.72-.13*flex)*3.9)*smoothstep(.04,.75,r+.31*hand);
    color+=hue*clear*(.15+.37*sun)*(.43+.71*flecks.g);
    color+=vec3(.72,.944,.29)*clamp(.51*back+.23,.0,1.)*smoothstep(.76,1.,edge)*sun;
    color+=pollen*(.09+.28*sun)*dLobe((u-.84)*5.)*back;
    col=mix(col,color,opacity*max(mask,.78*shaft)*dFall(.982,1.,u));
  }
${sx}`,tf=`  float leafLobe(float a){return exp2(-a*a);}
  // Two staggered branch systems grow out of the midrib. Every segment
  // tapers and has a convex face toward the skylight and a dark underside.
  vec4 leafRibs(vec2 st,vec4 grain,vec4 grain2,float density){
    float l=st.x, v=abs(st.y),flip=step(.0,st.y);
    float along=(l-.133*v-.061*v*v+.018*(grain.g-.5))*density+.51*flip;
    float local=fract(along+.5)-.5;
    float ridge=smoothstep(.025,.68,v);
    float slope=local+.056*sin(7.*v+floor(along+.5)*2.)+.069*(grain2.g-.5);
    float bias=.025+.049*(1.-clamp(v,.0,1.));
    float rib=leafLobe(slope/bias);
    float minor=fract(v*8.4+.092*sin(l*43.)-.85*abs(slope)+.34*grain2.z)-.5;
    float off=leafLobe(minor*11.4)*leafLobe(2.4*slope)*ridge;
    float mid=leafLobe(st.y/(.019+.044*(1.-l)));
    float main=max(mid,rib*(1.-.56*ridge));
    float shade=.68*leafLobe((slope-.086)*10.)+.78*leafLobe((st.y-.059)*20.);
    float hat=leafLobe((slope+.045)*12.)+.66*leafLobe((st.y+.03)*22.);
    return vec4(main,off,hat-shade,cos(6.28*local));
  }
`;var nf=`
${Ju}
`,hb=`
${tf}${ju}
${Qu}
${ef}
`;var ax=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA,uCut;
  ${Nn}
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  ${Ku}
  ${nf}
${Gu}
${Wu}
${Xu}
  void main(){
    float id=float(gl_InstanceID);
    vec4 r=sampleDrop(id+1.);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec2 pos,prior;
    float size,fade,tilt,stretch,hand,thin;
    float spark=1.-step(5.,uA);
    if(spark>.5){
      float a=forgeTime();
      float second=step(1.89,a);
      float duration=2.77+r.z*.92;
      float time=mix(a,mod(a-1.89+r.w*2.61,duration),second);
      float loose=step(.82,r.z);
      float spare=max(loose,second*step(.54,r.y));
      pos=molten(time,r,high,spare,second);
      prior=molten(time-.014,r,high,spare,second);
      hand=forgeSign();
      float launch=.235+.285*r.x-second*(.2-r.y*.28);
      float end=mix(1.18+.36*r.w,1.41+.42*r.z,high);
      fade=smoothstep(launch,launch+.095,time)*(1.-smoothstep(end-.27,end,time));
      fade*=mix(1.,.29+.54*forgeCatch(a),second)*mix(1.,smoothstep(1.89,2.55,a),second);
      float count=(10.+23.*full+48.*high)*(1.-second*.49);
      fade*=1.-step(count,id);
      size=.00112+.00358*r.w*r.w+.00104*high*r.y;
      stretch=.39+.41*high;
      tilt=0.;
      thin=.91;
      vHeat=.48+.23*r.x+.55*(1.-spare)*fg((time-.96)*4.);
    }else{
      float t=leafTime();
      float late=step(2.25,t);
      float cycle=3.43+1.57*r.w;
      if(id<.5)r=vec4(.42,.93,.53,.66);
      float start=.39+.29*r.z;
      float when=leafLanding()+step(.5,id)*(.52*r.x+.13*r.w);
      float phase=mix((t-start)/(when-start),mod(t-2.25+r.y*3.44,cycle)/(2.24+.62*r.y),late);
      float side=step(.77,r.z)*high;
      pos=crumble(phase,r,side);
      prior=crumble(phase-.007,r,side);
      hand=leafSign();
      fade=smoothstep(.0,.084,phase)*(1.-smoothstep(.969,1.,phase));
      fade*=mix(1.,.59*smoothstep(2.25,2.89,t),late);
      fade*=1.-step((5.+10.*full+23.*high)*(1.-.49*late),id);
      size=.00151+.00485*r.y*r.y+.00054*high;
      stretch=.04;
      tilt=phase*(4.+4.5*r.w)+r.x*8.;
      thin=.21+.79*abs(sin(tilt+.3));
      vHeat=.21+.64*r.z+.62*smoothstep(.84,.981,phase);
    }
    if(fade<.001){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec2 delta=(pos-prior)*vec2(uAspect*hand,1.);
    float speed=length(delta);
    vec2 aim=delta/max(speed,.000001);
    if(spark<.5)aim=vec2(cos(tilt),sin(tilt));
    float tail=min(.026,speed*stretch);
    vec2 wh=vec2(size*3.9+tail,size*3.9*thin);
    vec2 offset=position.xy*wh*2.;
    vLocal=offset/vec2(size,size*thin);
    vec2 world=vec2((pos.x-.5)*uAspect*hand,pos.y-.5);
    world+=aim*(offset.x-tail*.84)+vec2(-aim.y,aim.x)*offset.y;
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(world*vec2(2./uAspect,2.),centre.z/max(.001,centre.w),1.);
    fade*=enteredPlane(gl_Position.xy);
    vMatter=vec4(fade,tail/size,spark,r.x);
  }
`,ox=`
  precision highp float;
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  uniform float uTier,uAge;
  void main(){
    vec2 q=vLocal;
    float len=vMatter.y;
    q.x-=len*.84;
    float drag=clamp(-q.x/max(.3,len*1.67),0.,1.);
    vec2 tip=q;
    tip.x+=drag*len*1.67;
    float k=dot(tip,tip);
    float env=vMatter.x*smoothstep(.0,.21,uAge);
    if(uTier<2.5)env*=1.-smoothstep(1.75,2.30,uAge);
    vec3 c;
    if(vMatter.z>.5){
      float f=exp2(-k*1.6)*(1.-drag);
      float glow=exp2(-k*.31)*(.25-.17*drag);
      c=vec3(1.,.19,.018)*(glow+f*.89)+vec3(1.,.78,.39)*f*f*vHeat;
      c+=vec3(1.,.98,.82)*exp2(-k*8.)*.74*vHeat;
    }else{
      float nick=.85+.22*sin(q.y*5.+vMatter.w*27.);
      float piece=1.-smoothstep(.59,1.33,abs(q.y)+abs(q.x+.22*q.y)*nick*.81);
      c=mix(vec3(.92,.42,.07),vec3(.79,1.,.32),smoothstep(.82,1.21,vHeat));
      c*=vHeat*(piece+.19*exp2(-k*.32))*(.69+.28*q.y);
    }
    gl_FragColor=vec4(c,env);
  }
`;function rf(i){let e=new tn;e.setIndex([0,1,2,2,1,3]),e.setAttribute("position",new ot([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.instanceCount=81;let t=new lt({name:"ManaScatter",uniforms:i,vertexShader:ax,fragmentShader:ox,transparent:!0,blending:Ai,depthWrite:!1,depthTest:!0,toneMapped:!1}),n=new it(e,t);return n.frustumCulled=!1,n.position.z=.008,n.renderOrder=-1,n.visible=!1,n}function lx(i){return!!i?.endsWith(" \xB7 \u6A2A\u7248\u7FA4\u50CF")}function gr(i){return i?lx(i)?1:i.includes("\u6A2A\u7248\u6218\u573A")?-1:i.startsWith("\u6D1B\u5361\u7EB3")&&i.includes("\xB7 \u5730\u70B9 \xB7")?1:0:0}function bb(i){return-gr(i)*Math.PI/2}var cx=["","\u9519\u91D1","\u51B7\u94F6","\u6731\u6F06","\u7FE0\u91C9","\u7D2B\u91C9","\u73E0\u6BCD","\u4E4C\u6F06"],hx=["paper","gilt","silver","enamel","enamel","enamel","nacre","etched"];function ux(i){if(!i.id.startsWith("sgs:")||!i.silk)return;let[e,t,n,r,s]=i.silk,a=Number(i.rarity[1]),o=cx[e]??"\u7D20\u94F6",l=a===1?i.pressPlate?o+"\u63CF\u7EBF":"\u58A8\u7EBF\u6E05\u6F06":a===2?o+"\u6D6E\u5370":o+"\u6D6E\u96D5",c=i.gilt?.[2],h=i.gilt?["\u7EC7\u9526\u7EE2\u5149",i.gilt[1]]:[a===1?"\u751F\u5BA3\u67D4\u5149":a===2?"\u7EE2\u9762\u67D4\u5149":"\u7EC7\u9526\u7EE2\u5149",l];c&&h.push(c);let u=i.gilt?/紫晶/.test(i.gilt[1])?5:/翠釉/.test(i.gilt[1])?4:/银/.test(i.gilt[1])?2:1:e,f=i.gilt?c?/云母/.test(c)?8:/朱漆|流火|火漆/.test(c)?3:/翠釉|青玉/.test(c)?4:/紫釉/.test(c)?5:/金/.test(c)?1:/银/.test(c)?2:6:0:e;return{kind:e,level:a,alloy:u,glaze:f,angle:t*Math.PI/180,x:n*.01,y:r*.01,previous:s,stock:a===1?"paper":a===2?"satin":hx[e],wide:gr(i.subtitle)===1,layers:h,label:i.gilt?i.gilt[0]+" \xB7 "+i.gilt[1]:l}}var fx={stock:[1,"\u67D4\u5149\u7EB8","\u7EB8\u9762\u67D4\u5149","\u58A8\u7EBF\u6E05\u6F06","paper"],gloss:[2,"\u4EAE\u58A8","\u7F0E\u9762\u67D4\u5149","\u4EAE\u58A8\u7EC6\u95EA","satin"],satin:[3,"\u4E1D\u7F51\u538B\u5370","\u58A8\u8272\u4E1D\u5149","\u7EC6\u7EB9\u538B\u5370","enamel"],relief:[4,"\u73E0\u5149\u6D6E\u5370","\u73E0\u5149\u6CB9\u58A8","\u8F6E\u5ED3\u6D6E\u96D5","engraving"],epic:[5,"\u5F69\u94F6\u6D6E\u5370","\u5F69\u94F6\u5E95\u7B94","\u58A8\u7EBF\u6D6E\u96D5","silver"],pearl:[6,"\u73E0\u6BCD\u6C34\u5F69","\u73E0\u6BCD\u67D4\u5149","\u4E91\u6BCD\u7EC6\u95EA","nacre"],dusk:[7,"\u591C\u8272\u4EAE\u6F06","\u6DF1\u8272\u4EAE\u6F06","\u6D41\u5149\u7EC6\u7EBF","enamel"],prism:[8,"\u8679\u5F69\u7248\u753B","\u5206\u8272\u8679\u7B94","\u58A8\u7EBF\u538B\u5370","glass"],sketch:[9,"\u94DC\u58A8\u624B\u7A3F","\u7EB8\u7EB9\u538B\u5370","\u94DC\u58A8\u8680\u523B","etched"],frame:[10,"\u5F69\u91C9\u9576\u91D1","\u5F69\u91C9","\u91D1\u7EBF\u538B\u5370","gilt"],tide:[11,"\u6D41\u5F69\u73E0\u5149","\u6D41\u5F69\u6CB9\u58A8","\u73E0\u5149\u7EC6\u95EA","nacre"],medal:[12,"\u91D1\u7B94\u6D6E\u5370","\u91D1\u7B94\u629B\u5149","\u5F69\u58A8\u6D6E\u96D5","gilt"],frost:[13,"\u51B0\u6676\u94F6\u7B94","\u51B7\u94F6\u6298\u5149","\u6676\u7802\u538B\u7EB9","silver"],jewel:[14,"\u7409\u7483\u5957\u8272","\u7409\u7483\u504F\u5149","\u4EAE\u58A8\u538B\u5370","enamel"]},sf={"01":"pearl","02":"pearl","03":"relief","04":"dusk","05":"prism","06":"sketch","07":"frame","08":"tide","09":"medal",10:"dusk",11:"frost",12:"frame",13:"jewel",14:"tide"},dx={"01:205":"medal","01:213":"dusk","01:216":"relief","02:205":"medal","02:207":"jewel","02:208":"prism","02:214":"tide","03:205":"dusk","03:206":"medal","03:209":"dusk","03:217":"tide","04:206":"medal","04:207":"frame","04:213":"jewel","04:221":"relief","05:207":"pearl","05:210":"dusk","05:214":"pearl","05:220":"pearl","07:205":"pearl","07:210":"jewel","07:217":"medal","07:218":"frost","08:212":"medal","08:213":"frost","08:220":"prism","08:222":"medal","09:223":"pearl","09:228":"dusk","09:232":"jewel","09:233":"prism","09:236":"pearl","09:237":"tide","09:240":"frost","10:224":"medal","10:231":"frame","10:234":"medal","10:236":"frost","11:223":"tide","11:224":"pearl","11:228":"tide","11:230":"jewel","12:223":"medal","12:226":"tide","12:228":"dusk","12:239":"medal","13:227":"prism","13:230":"medal","13:234":"frame","13:235":"pearl","13:236":"pearl","13:238":"medal","13:243":"dusk","14:223":"medal","14:224":"frame","14:227":"dusk","14:228":"prism","14:233":"frame","14:236":"frost","14:239":"medal","14:240":"dusk"},px={"09:241":["frame","\u7425\u73C0\u91D1\u7B94",.61,.222,.143,.21,.392,.091,-.67,1],"09:242":["jewel","\u73AB\u7470\u91D1\u7B94",.42,.221,.143,.865,.34,.075,.41,1],"10:241":["pearl","\u91D1\u4E1D\u629B\u5149",.321,.184,.113,0,0,0,-.39,1],"10:242":["dusk","\u84DD\u7130\u504F\u5149",.645,.198,.112,0,0,0,.81,2],"11:241":["medal","\u7D2B\u94DC\u5957\u8272",.48,.145,.083,0,0,0,-.56,3],"11:242":["tide","\u6D41\u94F6\u538B\u7EB9",.55,.196,.171,.44,.42,.115,.54,2],"12:241":["jewel","\u8584\u91D1\u9576\u8FB9",.508,.265,.102,0,0,0,-.83,1],"12:242":["relief","\u8D64\u94DC\u7EC6\u7EBF",.45,.148,.085,0,0,0,.65,3],"13:244":["jewel","\u7425\u73C0\u4EAE\u58A8",.215,.205,.129,.687,.154,.13,-.21,1],"13:245":["tide","\u88D9\u8936\u938F\u91D1",.395,.229,.073,.572,.135,.096,.3,1],"14:241":["frame","\u6696\u91D1\u629B\u5149",.45,.268,.136,0,0,0,.79,1],"14:242":["frost","\u6708\u767D\u94F6\u7EBF",.493,.159,.088,0,0,0,-.49,2]},mx={Common:"stock",Uncommon:"stock",Rare:"gloss",Super_rare:"satin",Legendary:"relief",Epic:"epic"},gx={Amber:0,Amethyst:1,Emerald:2,Ruby:3,Sapphire:4,Steel:5};function vx(i){let e=/^lorcana:(\d\d):(\d+[a-z]?):/.exec(i.id);if(!e||!sf[e[1]])return;let t=e[1],n=t+":"+e[2],r=i.sourceRarity??i.subtitle?.split("\xB7").pop()?.trim()??"",s=r==="Iconic"?px[n]:void 0,a=gr(i.subtitle)===1,o=r==="Enchanted"||r==="Iconic",l=r==="Epic",c=i.subtitle?.includes("\u884C\u52A8/\u6B4C\u66F2")??!1,h=i.inks?i.inks.length>1:!!i.subtitle?.split("\xB7")[1]?.includes("/"),u={T1:"stock",T2:"gloss",T3:"satin",T4:"pearl"}[i.rarity],f=s?.[0]??(o?dx[n]??sf[t]:mx[r]??u),[d,g,y,p,m]=fx[f],A=[y,p];h&&d!==9&&(A[0]="\u53CC\u8272"+(d<=3?"\u4EAE\u58A8":d===13?"\u51B0\u7B94":"\u504F\u5149")),s&&A.push(s[1]);let _=s?s.slice(2,8):[0,0,0,0,0,0];return{kind:d,wide:a,opened:o,epic:l,song:c,dual:h,layers:A,stock:m,grade:r,face:_,chapter:t,label:(h?"\u53CC\u8272":"")+g+(s?" \xB7 "+s[1]:""),angle:s?.[8]??(a?1.27:c?-.66:.37),foil:s?.[9]??0,ink:gx[i.inks?.[0]??""]??0,gain:s?1.05:o?1:l?.9:r==="Legendary"?.78:r==="Super_rare"?.71:r==="Rare"?.65:h?.52:.4}}var xx=[["\u7EC6\u7EB9\u7EB8","paper"],["\u57DF\u8272\u94F6\u7B94","silver"],["\u6D6E\u96D5\u91D1\u7EBF","engraving"],["\u5F02\u753B\u7F0E\u5149","satin"],["\u8D85\u7F16\u53F7\u73E0\u5149","nacre"],["\u7B7E\u540D\u538B\u7B94","gilt"],["\u7279\u5178\u6676\u91C9","glass"],["\u5CA9\u5C42\u8680\u523B","etched"]],yx=["ogn","sfd","unl","ven","rad"];function _x(i){let e=(i.subtitle??"").split("\xB7").map(R=>R.trim()),t=e[1]??"",n=e[2]??"",r=t.includes("/"),s=e.includes("\u6A2A\u7248\u6218\u573A")||n==="\u6218\u573A",a=n==="\u7B26\u6587",o=n==="\u4F20\u5947",l=s?3:a?2:o?1:0,c=e.includes("\u7B7E\u540D\u7248 Signature"),h=e.includes("\u8D85\u7F16\u53F7 Overnumbered"),u=e.includes("\u7279\u5178 SP Promo"),f=e.includes("\u5F02\u753B\u7248 Alt Art"),d=i.sourceRarity??e.find(R=>/^(Common|Uncommon|Rare|Epic|Showcase)$/.test(R)),g=yx.indexOf(i.id.split("-")[0]),y=/^ven-(?:16[7-9]|1[7-8]\d|19[0-7])-166$/.test(i.id),p=c?5:u?6:h?4:i.id==="unl-238-219"?7:f?3:d==="Epic"?2:d==="Rare"?1:0,[m,A]=xx[p],_=s?h:o||a&&f||y||p>=4,w=s?h?"\u821E\u53F0\u5149\u7B94":"\u6218\u573A\u7EB8\u672C":a?f?"\u7B26\u6587\u538B\u7B94":"\u7B26\u6587\u7EB8\u672C":c&&g===2?"\u7B7E\u540D\u7D2B\u7B94":r&&p<3?"\u53CC\u57DF\u94F6\u7B94":m;return{process:p,edition:g,kind:l,dual:r,open:_,sign:c,stock:A,label:w,version:p===7?"\u7EC8\u6781":c?"\u7B7E\u540D":h?"\u8D85\u7F16\u53F7":f?"\u5F02\u753B":u?"\u7279\u5178":"\u6B63\u7F16",domain:t}}function af(i){let e=/^mtg:([A-Z0-9]+):/.exec(i)?.[1]?.toLowerCase()??/^(lea|isd|neo|ltr|mh3|blb|tdm|fin)-\d/.exec(i)?.[1];return e?"mtg-"+(e==="lea"?"alpha":e):void 0}var bx=[["\u539F\u5370","paper"],["\u4F20\u7EDF\u95EA","prism"],["\u8680\u523B\u95EA","etched"],["\u94F6\u7B94\u95EA","silver"],["\u6D8C\u52A8\u95EA","nacre"],["\u6CE2\u7EB9\u95EA","satin"],["\u6D6E\u96D5\u91D1\u7B94","gilt"],["\u5F69\u5C51\u95EA","glass"],["\u7EB9\u7406\u95EA","engraving"],["\u9713\u8679\u6CB9\u58A8","enamel"],["\u53CC\u8679\u95EA","prism"],["\u9646\u884C\u9E1F\u8DB3\u8FF9\u95EA","gilt"]],Sx={silverfoil:3,surgefoil:4,ripplefoil:5,raisedfoil:6,confettifoil:7,textured:8,neonink:9,doublerainbow:10,chocobotrackfoil:11};function wx(i,e=!1){let t=(i.printStyle??"").split("|"),n=i.subtitle??"",r=new Set(t),s=i.printings??[],a=t.map(v=>Sx[v]).find(v=>v!==void 0)??1,o=["nonfoil","foil","etched"].filter(v=>s.includes(v)).map((v,S)=>{let G=S===0?"regular":v==="etched"?"etched":"foil",B=v==="nonfoil"?0:v==="etched"?2:a,[z,K]=bx[B];return{key:G,process:B,label:z,stock:K,source:v}});o.length||o.push({key:"regular",process:0,label:"\u539F\u5370",stock:"paper",source:"nonfoil"});let l=o.find(v=>v.key===i.manaFinish)??o[0],c=i.id.includes(":sta-"),h=r.has("scroll"),u=!e&&(r.has("saga")||r.has("fandfc")||n.includes("\u4F20\u8BB0")),f=e?n.includes("// \u9E4F\u6D1B\u5BA2")||/^mtg:MH3:(46[89]|47[012]):/.test(i.id)||i.id==="isd-181":n.split("//")[0].includes("\u9E4F\u6D1B\u5BA2")||r.has("jpwalker"),d=i.id.startsWith("lea-")||i.id.startsWith("mtg:USG:"),g=r.has("borderless")||r.has("full_art")||r.has("poster"),y=r.has("extendedart"),p=c&&i.id.includes(":ja:"),m=!e&&r.has("full_art"),A=/^mtg:(?:FIN:57[2-6]|WOE:26[2-6]|LTR:7(?:1[3-9]|2[0-2])):/.test(i.id)||i.id==="mh3-309",_=m&&(n.split(" \xB7 ").includes("\u57FA\u672C\u5730")||A),w=m&&r.has("inverted"),U=m&&r.has("headliner"),R=_&&af(i.id)==="mtg-neo",E=R?/^neo-29[34]$/.test(i.id)?12:11:10,N=_?E:w?r.has("concept")?14:13:U?15:p?8:c?5:h?6:u?3:f?4:r.has("poster")?9:g?2:d?0:y?7:1;return{...l,options:o,frame:N,window:R?[.031,.022,.969,.924]:_?[.031,.108,.969,.844]:N===9?[.023,.02,.977,.916]:N===13?[.018,.095,.982,.889]:N===14?[.03,.095,.97,.553]:N===15?[.035,.04,.965,.898]:p?[.028,.045,.972,.584]:c?[.049,.12,.951,.552]:h?[.062,.123,.938,.553]:u?[.5,.112,.92,.839]:f?[.067,.118,.933,.495]:g?[.004,.094,.996,.555]:d?[.087,.099,.912,.531]:y?[.006,.114,.994,.555]:[.077,.114,.923,.554],open:g,archive:c,legacy:d,back:e}}var Mx={"sakura-clow":["sakura","tomoyo","syaoran","touya","kaho","kerberos"],"sakura-cards":["yukito","nakuru","spinel-sun","eriol","clow","sakura"]},Tx=Object.entries(Mx).flatMap(([i,e])=>{let t=i==="sakura-cards";return e.map((n,r)=>({setId:i,id:(t?"sakura":"clow")+"-character-"+n,serial:(t?"SAKU-":"CLOW-")+((t?55:54)+r)}))}),Ax=new Set(Tx.map(i=>i.id));function Bb(i){return Ax.has(i)}var of={id:"pokemon",shortName:"\u5B9D\u53EF\u68A6",accentColor:"#60a5fa",defaultAspectRatio:.716,defaultCornerRadiusRatio:.053,setPrefix:"pokemon-",audioStyle:"tcg",backdropTheme:0,totemKind:"pokeball",totemScaleMul:1.12,landingGlbUrl:"./assets/models/pokeball.glb",bgmUrl:"./assets/bgm/pokemon.mp3",packBannerPrefix:"POK\xC9MON TCG",packMidTone:"#1B3568",packCrimpTone:"#22407A",setPackToneOverrides:{"pokemon-neo1":{midTone:"#10244A",crimpTone:"#19366B"},"pokemon-xy7":{midTone:"#0C3028",crimpTone:"#144A3E"},"pokemon-sm12":{midTone:"#2E1C52",crimpTone:"#442A78"},"pokemon-swsh7":{midTone:"#0F343A",crimpTone:"#164951"},"pokemon-sv3pt5":{midTone:"#3A2449",crimpTone:"#4E3161"},"pokemon-sv8pt5":{midTone:"#241645",crimpTone:"#382269"},"pokemon-cel25":{midTone:"#11254E",crimpTone:"#19346B"}},enterLabel:"\u8FDB\u5165\u5B9D\u53EF\u68A6\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u7CBE\u7075\u7403 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},ks={pokemon:of,sakura:{id:"sakura",shortName:"\u5E93\u6D1B",accentColor:"#e8bf72",defaultAspectRatio:.453,defaultCornerRadiusRatio:.036,setPrefix:"sakura-",audioStyle:"clow",backdropTheme:1,setBackdropOverrides:{"sakura-cards":2},totemKind:"clow_book",totemScaleMul:.9,landingGlbUrl:null,bgmUrl:"./assets/bgm/sakura.mp3",packBannerPrefix:"CARDCAPTOR SAKURA",packMidTone:"#581224",packCrimpTone:"#74182D",setPackToneOverrides:{"sakura-cards":{midTone:"#70204A",crimpTone:"#8B2B5C"}},enterLabel:"\u8F7B\u542F\u5C01\u5370\u4E4B\u4E66",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u5C01\u5370\u4E4B\u4E66 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u542F\u5C01"},yugioh:{id:"yugioh",shortName:"\u6E38\u620F\u738B",accentColor:"#d9ae43",defaultAspectRatio:.686,defaultCornerRadiusRatio:.022,setPrefix:"yugioh-",audioStyle:"yugioh",backdropTheme:3,totemKind:"millennium_puzzle",totemScaleMul:1.06,landingGlbUrl:"./assets/models/millennium_puzzle.glb",bgmUrl:"./assets/bgm/yugioh.mp3",packBannerPrefix:"YU-GI-OH! OCG",packMidTone:"#2D214C",packCrimpTone:"#3B2B63",setPackToneOverrides:{"yugioh-dm25":{midTone:"#1F1733",crimpTone:"#2E224B"},"yugioh-crv":{midTone:"#1B253A",crimpTone:"#2B3A59"},"yugioh-tdgs":{midTone:"#0F2F42",crimpTone:"#16445E"},"yugioh-prio":{midTone:"#171A4A",crimpTone:"#252B6E"},"yugioh-flod":{midTone:"#3B1120",crimpTone:"#591A30"},"yugioh-pote":{midTone:"#4A141D",crimpTone:"#631B27"},"yugioh-ra01":{midTone:"#261742",crimpTone:"#3B2463"}},enterLabel:"\u8FDB\u5165\u51B3\u6597\u602A\u517D\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u5343\u5E74\u79EF\u6728 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},digimon:{id:"digimon",shortName:"\u6570\u7801",accentColor:"#38bdf8",defaultAspectRatio:.716,defaultCornerRadiusRatio:.048,setPrefix:"digimon-",audioStyle:"digimon",backdropTheme:4,totemKind:"digivice",totemScaleMul:1.1,landingGlbUrl:"./assets/models/digivice.glb",bgmUrl:"./assets/bgm/digimon.mp3",packBannerPrefix:"DIGIMON CARD GAME",packMidTone:"#12396A",packCrimpTone:"#184A84",setPackToneOverrides:{"digimon-bt05":{midTone:"#1A254D",crimpTone:"#25356B"},"digimon-bt08":{midTone:"#152B4D",crimpTone:"#1F3F70"},"digimon-bt09":{midTone:"#3B1626",crimpTone:"#542037"},"digimon-bt13":{midTone:"#251E4A",crimpTone:"#342B66"},"digimon-bt14":{midTone:"#3D2212",crimpTone:"#59321B"},"digimon-ex02":{midTone:"#4D1422",crimpTone:"#691C2F"},"digimon-ex06":{midTone:"#2B1342",crimpTone:"#3F1C61"}},enterLabel:"\u8FDB\u5165\u6570\u7801\u5B9D\u8D1D\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u795E\u5723\u8BA1\u5212 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},mtg:{id:"mtg",shortName:"\u4E07\u667A\u724C",accentColor:"#c89d5c",defaultAspectRatio:.716,defaultCornerRadiusRatio:.056,setPrefix:"mtg-",audioStyle:"mtg",backdropTheme:5,totemKind:"mtg_grimoire",totemScaleMul:1.06,landingGlbUrl:"./assets/models/mtg_grimoire.glb",bgmUrl:"./assets/bgm/mtg.mp3",packBannerPrefix:"MAGIC: THE GATHERING",packMidTone:"#332042",packCrimpTone:"#412952",setPackToneOverrides:{"mtg-isd":{midTone:"#331738",crimpTone:"#4B2252"},"mtg-neo":{midTone:"#133042",crimpTone:"#1C465E"},"mtg-ltr":{midTone:"#3D2510",crimpTone:"#573517"},"mtg-mh3":{midTone:"#281E4A",crimpTone:"#3B2C6B"},"mtg-blb":{midTone:"#1D3B28",crimpTone:"#2A573B"},"mtg-tdm":{midTone:"#402130",crimpTone:"#5E3046"},"mtg-fin":{midTone:"#112E38",crimpTone:"#194352"}},enterLabel:"\u8FDB\u5165\u4E07\u667A\u724C\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u79D8\u6CD5\u5178\u7C4D \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},sgs:{id:"sgs",shortName:"\u4E09\u56FD\u6740",accentColor:"#92d7b3",setPrefix:"sgs-",defaultAspectRatio:.707,defaultCornerRadiusRatio:.045,audioStyle:"mtg",backdropTheme:1,totemKind:"imperial_seal",totemScaleMul:1.08,landingGlbUrl:"./assets/artifacts/seal.glb",bgmUrl:null,packBannerPrefix:"\u4E09\u56FD\u6740",packMidTone:"#16362F",packCrimpTone:"#235145",enterLabel:"\u8FDB\u5165\u4E09\u56FD\u6740\u9986",soulArtifactLabel:"\u4F20\u56FD\u7389\u73BA \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},lorcana:{id:"lorcana",shortName:"\u6D1B\u5361\u7EB3",accentColor:"#e2b8ff",setPrefix:"lorcana-",defaultAspectRatio:.717,defaultCornerRadiusRatio:.052,audioStyle:"clow",backdropTheme:5,totemKind:"quill",totemScaleMul:1.13,landingGlbUrl:"./assets/artifacts/quill.glb",bgmUrl:null,packBannerPrefix:"LORCANA",packMidTone:"#282444",packCrimpTone:"#4a3468",enterLabel:"\u8FDB\u5165\u6D1B\u5361\u7EB3\u9986",soulArtifactLabel:"\u58A8\u6C34\u4E0E\u7FBD\u7B14 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},riftbound:{id:"riftbound",shortName:"\u7B26\u6587\u6218\u573A",accentColor:"#2dd4bf",defaultAspectRatio:.716,defaultCornerRadiusRatio:.045,setPrefix:"riftbound-",audioStyle:"riftbound",backdropTheme:6,totemKind:"hextech_core",totemScaleMul:1.04,landingGlbUrl:"./assets/models/riftbound_hextech_core.glb",bgmUrl:"./assets/bgm/riftbound.mp3",packBannerPrefix:"RIFTBOUND \xB7 LOL",packMidTone:"#0D3338",packCrimpTone:"#154B52",setPackToneOverrides:{"riftbound-ogn":{midTone:"#231A3D",crimpTone:"#352759"},"riftbound-sfd":{midTone:"#0C3832",crimpTone:"#135249"},"riftbound-unl":{midTone:"#421622",crimpTone:"#5E2031"},"riftbound-ven":{midTone:"#2B1319",crimpTone:"#421D26"},"riftbound-rad":{midTone:"#2E1A47",crimpTone:"#4A2B70"}},enterLabel:"\u8FDB\u5165\u7B26\u6587\u6218\u573A\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u6D77\u514B\u65AF\u5B9D\u7BB1 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"}},Ex=Object.values(ks);function lf(i){return Ex.find(e=>i===e.id||i.startsWith(e.setPrefix))?.id}function Rx(i,e){let t=typeof i=="string"?"":i.franchiseId??"";if(t&&t in ks)return t;let n=typeof i=="string"?i:i.id,r=e??(typeof i=="string"?void 0:i.ritualType);return n in ks?n:r==="clow_book"?"sakura":r==="mtg_grimoire"?"mtg":r==="hextech_core"?"riftbound":lf(n)||t||"pokemon"}function Cx(i,e){let t=Rx(i,e);return ks[t]??of}function wl(i){let e=Cx(i);return{aspectRatio:e.defaultAspectRatio,cornerRadiusRatio:e.defaultCornerRadiusRatio}}var cf={steel:["bt1-025","bt1-044","bt1-114","bt1-025-p1","bt1-025-p2","bt1-044-p1","bt5-019-p1","bt5-081-p2","bt5-087-p1","bt5-087-p2","bt5-111","bt6-016-p1","bt6-030-p1","bt6-078-p1","bt6-111","bt7-013-p1","bt7-016-p1","bt7-026-p1","bt7-040-p1","bt7-041-p1","bt7-065-p1","bt7-112-p2","bt8-032-p1","bt8-038-p1","bt8-069-p1","bt8-070-p1","bt8-070-p2","bt8-112","bt8-112-p1","bt8-038-p3","bt9-016-p1","bt9-017-p1","bt9-031-p1","bt9-044-p1","bt9-055-p1","bt9-068-p1","bt9-111","bt9-111-p1","bt10-013-p1","bt10-024-p1","bt10-024-p2","bt10-041-p1","bt10-068-p1","bt10-069-p1","bt10-086-p1","bt10-086-p2","bt13-020-p1","bt13-033-p1","bt13-058-p1","bt13-075-p2","bt13-111-p2","bt14-014-p2","bt14-026-p1","bt14-026-p2","bt14-056-p1","bt14-068-p1","bt14-081-p1","bt14-101","bt14-101-p1","bt14-014-p3","bt14-014-p4","bt14-026-p3","bt15-026-p1","bt15-026-p2","bt15-101","bt15-101-p1","bt17-028-p1","bt17-040-p1","bt17-041-p1","bt17-051-p1","bt17-076-p1","bt17-078-p1","bt17-078-p3","bt17-078-p4","ex1-073","ex1-073-p1","ex1-073-p3","ex2-011-p1","ex2-038-p1","ex2-073","ex2-073-p1","ex2-074","ex4-012-p1","ex4-021-p1","ex4-022-p1","ex4-030-p1","ex4-049-p1","ex4-051-p1","ex4-058-p1","ex4-073","ex4-073-p1","ex4-074","ex4-074-p1","ex4-074-p2","ex4-074-p3","ex4-074-p4","ex6-027-p1","ex6-043-p1","ex6-062-p1"],cut:["bt17-018-p3","bt5-081-p1","bt5-112","bt5-112-p1","bt5-112-p2","bt6-111-p1","bt6-112","bt7-063-p1","bt8-111-p1","bt9-081-p1","bt9-109-p2","bt9-112","bt9-112-p1","bt9-112-p2","bt10-057-p1","bt10-112","bt13-007-p1","bt13-091-p1","bt13-092-p1","bt14-081-p2","bt14-101-p3","bt14-101-p4","bt15-064-p1","bt15-076-p1","bt15-102","bt15-102-p1","bt17-060-p1","bt17-073-p1","bt17-101","bt17-101-p1","ex1-065-p1","ex1-073-p4","ex2-012-p1","ex2-043-p1","ex2-044-p1","ex2-074-p1","ex4-060-p1","ex4-073-p2","ex6-043-p2","ex6-054-p2","ex6-073"],gild:["bt1-063","bt1-084","bt1-084-p1","bt5-086-p2","bt6-086-p1","bt7-111-p1","bt7-112-p1","bt8-039-p1","bt8-039-p2","bt8-082-p1","bt8-038-p4","bt10-042-p2","bt13-020-p2","bt13-033-p2","bt13-040-p2","bt13-046-p1","bt13-075-p1","bt13-077-p1","bt13-111","bt13-111-p1","bt13-112","bt13-112-p1","bt14-037-p2","bt15-014-p2","bt17-017-p1","bt17-077-p1","bt17-077-p3","bt17-077-p4","bt17-101-p2","bt17-102-p2","bt17-102-p3","ex1-073-p2","ex2-024-p2","ex2-044-p2","ex2-073-p2","ex6-011-p1","ex6-030-p1","ex6-031-p1","ex6-057-p2","ex6-073-p1","ex6-074-p2"],noir:["bt6-111-p2","bt10-042-p3","bt10-057-p2","bt10-112-p2","ex6-073-p2","ex6-035-p3"],cameo:["bt1-084-p2","bt8-112-p3","bt13-112-p2","bt14-101-p2","bt15-101-p2","bt17-078-p2"],scarlet:["bt17-018-p2","bt17-041-p2"],pearl:["bt1-060-p1","bt1-060-p2","bt5-001-p2","bt5-020-p2","bt5-021-p2","bt5-033-p2","bt5-092-p2","bt6-044-p1","bt6-064-p1","bt8-008-p2","bt8-059-p2","bt8-071-p2","bt9-004-p2","bt9-082-p1","bt9-083-p1","bt10-042-p1","bt13-060-p1","bt13-060-p2","bt13-093-p2","bt13-100-p2","bt14-001-p2","bt14-007-p1","bt14-009-p2","bt14-020-p1","bt14-033-p1","bt14-033-p2","bt14-037-p1","bt14-044-p1","bt14-049-p1","bt14-102","bt14-102-p1","bt14-037-p3","bt14-049-p3","bt15-007-p1","bt15-020-p1","bt15-037-p1","bt15-038-p1","bt17-018-p1","ex2-001-p2","ex2-006-p2","ex2-019-p2","ex2-025-p2","ex6-015-p1","ex6-029-p1","ex6-035-p1"],portrait:["bt5-088-p2","bt5-090-p2","bt8-091-p2","bt8-092-p2","bt10-083-p1","bt13-095-p2","bt14-085-p2","ex2-056-p2","ex2-061-p2","ex6-074","ex6-074-p1"],enamel:["bt1-082","bt1-082-p1","bt5-007-p2","bt6-018-p1","bt6-067-p1","bt6-081-p1","bt7-079-p1","bt7-112","bt8-012-p2","bt8-013-p2","bt8-095-p2","bt8-108-p2","bt8-111","bt10-016-p1","bt10-111","bt10-111-p1","bt13-008-p2","bt13-012-p2","bt13-015-p2","bt13-018-p2","bt13-019-p2","bt13-092-p2","bt14-049-p2","bt14-071-p1","bt15-014-p1","bt15-038-p2","bt15-043-p1","bt15-049-p1","bt15-049-p2","bt15-056-p1","bt17-018-p4","bt17-030-p1","bt17-102","bt17-102-p1","bt17-102-p4","ex2-008-p2","ex2-010-p2","ex2-017-p1","ex2-039-p2","ex2-071-p2","ex4-013-p1","ex4-037-p1","ex6-054-p1","ex6-057-p1","ex6-059-p1"],twins:["bt8-057-p1","bt8-083-p1","bt8-084-p1","bt13-007-p2","bt13-110-p2","ex6-054-p3"],pixel:["bt1-114-p1","bt1-115-p2","bt5-111-p1","bt8-038-p2","bt15-102-p2","ex1-009-p1","ex1-021-p1","ex1-022-p1","ex1-029-p1","ex1-030-p1","ex1-043-p1","ex1-063-p1"],opal:["bt15-081-p1","bt17-077-p2","ex6-011-p2","ex6-027-p2","ex6-028-p2","ex6-029-p2","ex6-035-p2"],ink:["bt6-081-p2","ex2-074-p2"],armor:["bt9-016-p2"],original:["bt1-115","bt1-083-p1","bt1-114-p2","bt1-115-p1","bt5-085-p1","bt5-086-p1","bt5-111-p2","bt6-112-p1","bt7-029-p1","bt7-111","bt8-082-p2","bt10-112-p1","bt13-087-p2","bt14-014-p1","ex2-024-p1","ex2-029-p1","ex6-029-p3"]},Ml=new Map;for(let i of Object.keys(cf))for(let e of cf[i])Ml.set(e,i);var Px={steel:[1,"\u955C\u94E0\u6D6E\u96D5","\u953B\u94A2\u955C\u9762","\u68F1\u7EBF\u6D6E\u96D5"],cut:[2,"\u4EA4\u53C9\u94F6\u523B","\u62C9\u4E1D\u51B7\u94A2","\u4EA4\u53C9\u8680\u523B"],gild:[3,"\u938F\u91D1\u6D6E\u96D5","\u94E0\u7532\u6D6E\u96D5","\u5B9E\u91D1\u629B\u5149"],noir:[4,"\u4E4C\u91D1\u7EBF\u523B","\u4E4C\u91D1\u7EBF\u523B","\u9ED1\u6F06\u4EAE\u91C9"],cameo:[5,"\u53CC\u8272\u5957\u5370","\u5206\u8272\u91D1\u5C5E","\u6D45\u538B\u5370"],scarlet:[6,"\u5F69\u7B94\u538B\u5370","\u8272\u7B94\u955C\u9762","\u7EBF\u7A3F\u538B\u5370"],pearl:[7,"\u73E0\u5149\u6D6E\u5370","\u73E0\u6BCD\u67D4\u5149","\u65E0\u7B94\u538B\u5370"],portrait:[8,"\u7EE2\u9762\u4EAE\u58A8","\u7EE2\u9762\u67D4\u5149","\u8F6E\u5ED3\u4EAE\u58A8"],enamel:[9,"\u73D0\u7405\u5957\u8272","\u5F69\u91C9","\u91C9\u9762\u6D6E\u96D5"],twins:[10,"\u53CC\u8272\u504F\u5149","\u53CC\u8272\u504F\u5149","\u8F6E\u5ED3\u94F6\u523B"],pixel:[11,"\u6570\u7801\u6676\u683C","\u7EC6\u683C\u53CD\u5149","\u8F6E\u5ED3\u538B\u5370"],opal:[12,"\u8679\u5F69\u7248\u753B","\u6B27\u6CCA\u504F\u5149","\u58A8\u7EBF\u51F9\u5370"],ink:[13,"\u7B7E\u540D\u70EB\u91D1","\u58A8\u8272\u6D6E\u96D5","\u7B7E\u540D\u70EB\u91D1"],armor:[14,"\u7B7E\u540D\u955C\u94E0","\u7532\u7247\u91D1\u5C5E","\u68F1\u7EBF\u6D6E\u96D5","\u7B7E\u540D\u70EB\u91D1"],satin:[15,"\u7F0E\u9762\u7EC6\u95EA","\u7F0E\u9762\u7EC6\u95EA","\u7EC6\u7EBF\u538B\u7EB9"],prism:[16,"\u788E\u6676\u538B\u7EB9","\u788E\u6676\u5207\u9762","\u7EC6\u7EB9\u94F6\u523B"],stars:[17,"\u661F\u7802\u73E0\u5149","\u73E0\u5F69\u4EAE\u7B94","\u661F\u7802\u7EC6\u95EA"]};function Vt(i){let[e,t,...n]=Px[i];return{kind:e,label:t,layers:n}}function hf(i,e,t,n,r,s){let a=Ml.get(i);if(a)return a==="original"?void 0:Vt(a);if(!(t==="paper"||r)){if(t==="satin")return Vt("satin");if(e===1)return Vt("portrait");if(e===3)return Vt("pearl");if(e===2)return Vt(n===7?"pixel":"twins");if(n===2)return Vt("prism");if(n===7)return Vt("pixel");if(n===3)return Vt("twins");if(n===1)return Vt("stars");if(n===4)return Vt("cut");if(n===6)return Vt("steel");if(n===5||n===8)return Vt(t==="nacre"?"pearl":s>2?"enamel":"gild")}}function uf(i){return i==="paper"?1:i==="satin"||i==="nacre"?2:i==="etched"||i==="engraving"||i==="gilt"?3:i==="prism"||i==="glass"?4:5}var ff={paper:[0,0,0,0],satin:[0,.13,.29,.12],prism:[1,.16,.22,.27],enamel:[.43,.48,.61,.41],engraving:[.08,.89,.28,1],silver:[0,1,.34,.81],gilt:[.04,.95,.12,.94],nacre:[.08,.24,.94,.35],glass:[.71,.18,.61,.33],etched:[.28,.76,.25,.92]};function df(i,e,t){let n=ff[i],r=ff[e];return n.map((s,a)=>s+(r[a]-s)*t)}function Qb(i,e,t,n="",r="",s=""){return[i,e,t,n,r,s].map(encodeURIComponent).join("/")}var Ix={"digimon-bt01":{title:"\u661F\u7802",stock:"nacre",die:[1,.28,.37,.68]},"digimon-bt05":{title:"\u788E\u94BB",stock:"prism",die:[2,.04,-.62,.78]},"digimon-bt08":{title:"\u53CC\u8272",stock:"glass",die:[3,0,.91,.71]},"digimon-bt09":{title:"\u4EA4\u53C9\u8680\u523B",stock:"etched",die:[4,-.24,-.79,1.17]},"digimon-bt13":{title:"\u938F\u91D1",stock:"gilt",die:[5,.86,.27,1.12]},"digimon-bt14":{title:"\u955C\u94E0",stock:"silver",die:[6,-.31,-.43,1.2]},"digimon-ex02":{title:"\u6676\u683C",stock:"prism",die:[7,-.14,.1,.64]},"digimon-ex06":{title:"\u4E4C\u91D1",stock:"gilt",die:[8,.72,-.31,1.1]},"digimon-bt06":{title:"\u53CC\u94BB",stock:"prism",die:[2,-.1,.72,.83]},"digimon-bt07":{title:"\u661F\u8F89",stock:"nacre",die:[1,.13,-.49,.76]},"digimon-bt10":{title:"\u4EA4\u9519",stock:"etched",die:[4,.08,.71,1.02]},"digimon-bt15":{title:"\u51B7\u94F6",stock:"silver",die:[6,-.22,.56,1.09]},"digimon-bt17":{title:"\u7130\u91D1",stock:"gilt",die:[5,.66,-.35,1.14]},"digimon-ex01":{title:"\u50CF\u7D20",stock:"enamel",die:[7,.16,-.48,.74]},"digimon-ex04":{title:"\u53CC\u8272",stock:"glass",die:[3,.12,-.82,.82]}},Tl={title:"\u7EC6\u95EA",stock:"enamel",die:[0,0,.4,.8]},Lx={"bt6-016-p1":{stock:"silver",label:"\u5203\u5149\u94F6\u7B94",warmth:.08},"bt7-013-p1":{stock:"enamel",label:"\u9752\u7130\u73D0\u7405",warmth:-.18},"ex1-009-p1":{stock:"satin",label:"\u590D\u53E4\u7F0E\u5149"},"bt10-024-p2":{stock:"silver",label:"\u51B7\u94A2\u94F6\u523B",warmth:-.45},"ex4-012-p1":{stock:"engraving",label:"\u5251\u950B\u6D6E\u96D5",warmth:.38},"bt15-014-p2":{stock:"gilt",label:"\u8D64\u91D1\u6D6E\u96D5",warmth:.79},"bt17-018-p1":{stock:"nacre",label:"\u767D\u7FBD\u73E0\u5149",warmth:-.11},"bt17-018-p2":{stock:"gilt",label:"\u6731\u91D1\u538B\u5370",warmth:.83},"bt17-018-p3":{stock:"etched",label:"\u7130\u5149\u8680\u523B",warmth:.39},"bt17-018-p4":{stock:"enamel",label:"\u6731\u7EA2\u73D0\u7405",warmth:.19},"bt5-001-p2":{stock:"nacre",label:"\u67D4\u73E0\u8D1D\u5149"},"bt8-012-p1":{stock:"glass",label:"\u53CC\u8272\u6676\u7247"},"bt9-016-p2":{stock:"engraving",label:"\u4EA4\u53C9\u94F6\u523B",warmth:-.24},"bt13-112-p2":{stock:"engraving",label:"\u767D\u91D1\u6D6E\u96D5",warmth:.37},"bt14-014-p1":{stock:"prism",label:"\u788E\u6676\u94E0"},"bt14-014-p2":{stock:"silver",label:"\u955C\u94F6\u94E0"},"ex6-073-p2":{stock:"gilt",label:"\u9ED1\u91D1\u6D6E\u96D5",warmth:.94}};function Al(i){let e=/^digimon:(bt|ex)0*(\d+):/i.exec(i)??/^(bt|ex)0*(\d+)[-_]/i.exec(i);return e?"digimon-"+e[1].toLowerCase()+e[2].padStart(2,"0"):void 0}function El(i){return(/^digimon:[^:]+:([^:]+):/i.exec(i)?.[1]??i).toLowerCase().replace(/_p(?=\d+$)/,"-p")}function Ux(i,e){let t=/^digimon:[^:]+:([^:]+):/i.exec(i)?.[1]??i,n=/[-_]p([1-9]\d*)$/i.exec(t)?.[1]??/异画\s*p(\d+)/i.exec(e)?.[1];return n?Number(n):/\bparallel\b|异画/i.test(e)?1:0}function Dx(i,e=Al(i.id)){let t=e&&Ix[e]||Tl,n=i.subtitle??"",r=Ux(i.id,n),s=/驯兽师|\btamer\b/i.test(n)?1:/选项卡|\boption\b/i.test(n)?2:/数码蛋|digi-egg/i.test(n)?3:0,a=i.rarity==="T4"||/\bSEC\b/i.test(n),o=e===Al(i.id)?Lx[El(i.id)]:void 0,l=t.die[0]===8,c=l&&/圣白|\bwhite\b/i.test(n)&&!o,h=c?"nacre":t.stock,u=c?"\u73E0\u6BCD":t.title,f=o?.stock??(r===1?"prism":r===2?c?"nacre":l?"gilt":"engraving":r?"enamel":i.rarity==="T1"?"paper":i.rarity==="T2"?"satin":h),d=o?.label??(f==="paper"?"\u7D20\u9762\u5370\u5237":f==="satin"?"\u7F0E\u9762\u7EC6\u95EA":r===1?h==="prism"?u+"\u68F1\u955C":u+"\u788E\u95EA":r===2?u+(c?"\u538B\u5370":"\u6D6E\u96D5"):r?u+"\u73D0\u7405":u+(a?"\u538B\u5370":"\u7B94")),g=o&&(o.stock==="silver"||i.id.startsWith("digimon:")),p=df(f,h,f==="paper"||f==="satin"||g?0:r===1?.32:r===2?.22:0);if(!r&&!a&&f!=="satin")for(let U=0;U<4;U++)p[U]=p[U]*.73;let m=[...t.die];(c||f==="nacre")&&(m[1]=.07),o?.warmth!=null&&(m[1]=o.warmth);let A=e===Al(i.id)&&t!==Tl?hf(El(i.id),s,f,m[0],i.rarity==="T4",r):void 0,_=i.rarity==="T4"?1:i.rarity==="T2"?.64:.86,w=El(i.id)==="bt6-081-p2"?1:0;return{stock:f,weights:p,die:m,alt:r,role:s,surface:A,power:_,signature:w,accent:uf(f),label:A?.label??d,known:t!==Tl}}var Bs=[["Common","N","\u5E73\u5370","paper"],["Rare","R","\u94F6\u5B57","silver"],["Super Rare","SR","\u9762\u95EA","satin"],["Ultra Rare","UR","\u91D1\u5B57\u9762\u95EA","gilt"],["Secret Rare","SCR","\u659C\u7EB9\u788E\u95EA","prism"],["Ultimate Rare","UTR","\u6D6E\u96D5\u8680\u523B","engraving"],["Ghost Rare","HR","\u5E7B\u5F71\u5168\u606F","nacre"],["Collector's Rare","CR","\u6536\u85CF\u8680\u7EB9","etched"],["Platinum Secret Rare","PSR","\u767D\u91D1\u788E\u95EA","silver"],["Quarter Century Secret Rare","QCSR","\u5468\u5E74\u91D1\u788E","gilt"],["Starlight Rare","StR","\u661F\u5149\u788E\u95EA","glass"],["Prismatic Secret Rare","PrSR","\u68F1\u955C\u788E\u95EA","prism"]],l3=Object.fromEntries(Bs.map(([,i,e])=>[i,e])),Os=new Map(Bs.map(([i],e)=>[i,e])),zs=new Map(Bs.map(([,i],e)=>[i,e]));Os.set("Short Print",0);Os.set("Super Short Print",0);zs.set("SER",4);zs.set("SP",0);zs.set("SSP",0);function Nx(i){let e=i.subtitle||"",t=new Set;for(let c of i.printings??[]){let h=Os.get(c);h!==void 0&&t.add(h)}if(!t.size){let c=e.split("\xB7").pop()?.trim().split("/")[0]??"";t.add(Os.get(i.sourceRarity??"")??zs.get(c)??0)}let n=[...t].sort((c,h)=>c-h).map((c,h)=>{let[,u,f,d]=Bs[c];return{key:h===0?"regular":u,process:c,code:u,label:f,stock:d}}),r=n.find(c=>c.key===i.duelFinish)??n[0],s=e.includes("\u7075\u6446"),a=e.includes("\u8FDE\u63A5"),o=/超量|连接|魔法(?!师)|陷阱/.test(e);return{...r,options:n,pendulum:s,link:a,lightTitle:o,window:s?[.064,.179,.9345,.623]:[.118,.182,.883,.706]}}var pf=["\u7D20\u9762\u5370\u5237","\u521D\u4EE3\u661F\u8292","\u5B87\u5B99\u5168\u606F","\u6A2A\u7EB9\u5168\u606F","\u7EB5\u7EB9\u5168\u606F","\u94F6\u8FB9\u5168\u606F","\u9006\u95EA","\u7CBE\u7075\u7403\u7EB9","\u5927\u5E08\u7403\u7EB9","\u7834\u6846\u4EAE\u7B94","\u5168\u56FE\u538B\u7EB9","\u63D2\u753B\u7EC6\u95EA","\u5F02\u753B\u538B\u7EB9","\u5F69\u8679\u6D6E\u96D5","\u8680\u91D1","\u592A\u6676\u5207\u9762","\u5468\u5E74\u788E\u95EA","\u738B\u724C\u7B94","\u5F02\u8272\u91D1\u8FB9","\u7279\u7ED8\u8680\u523B","\u661F\u7B94 ex","\u5F02\u8272\u5C40\u90E8\u7B94","\u661F\u5C18\u94F6\u6846","\u4EA4\u7EC7\u83F1\u5149","\u91D1\u8272\u6A2A\u7248"],Fx=["base1","neo1","xy7","sm12","swsh7","sv3pt5","sv8pt5","cel25","cel25c"],mf=["Colorless","Fire","Water","Grass","Lightning","Psychic","Fighting","Metal","Darkness","Dragon","Fairy"],kx=[167,175,180,182,184,186,189,192,194,196,198],Ox=[205,209,212,215,218,220],Bx=[6,12,14,17,23,26,27,28,30,34,41,58,60,73,75,92],zx=[144,145,146,148,149,150,152,153,155,156,160,161,165,167,169],Hx=["143a","211","215","221","224","226","227"];function gf(i,e,t){return e===1?[.03,.045,.97,.91]:e===2?[.036,.1,.964,.595]:e===4?[.042,.14,.958,.74]:e===3?i<=1||i===8&&["15_A2","73_A"].includes(t)?[.112,.228,.888,.58]:[.102,.147,.898,.526]:i===0?[.102,.128,.898,.519]:i===1?[.105,.119,.896,.52]:i===8?["2_A","4_A","15_A1","15_A3","8_A","24_A","20_A","66_A"].includes(t)?[.11,.128,.89,.52]:[.067,.1,.933,.539]:i===2?[.084,.1,.916,.507]:[.085,.1,.915,.49]}var Vx={base3:[0,62],base5:[1,83],neo4:[1,113],ex6:[1,116],ex8:[1,108],bw9:[2,122],xy12:[2,113],sm115:[3,69],swsh8:[4,284],swsh11:[4,217],swsh12pt5:[4,160]},Gx={bw9:[106,[13,38,53,85,86,98]],xy12:[99,[1,2,12,13,16,21,22,26,27,32,46,52,60,64,65,72]],sm115:[65,[6,9,14,16,20,31,36,42,44]],swsh8:[244,[6,21,22,23,26,39,40,43,44,45,73,76,78,79,86,103,104,113,114,146,156,157,158,185,201,217,218]],swsh11:[171,[27,48,49,56,57,58,69,82,92,93,118,119,123,124,129,130,131,135,136,137,146,147]]};function Wx(i,e,t){let n=/^pokemon:([A-Z0-9]+):([a-z0-9]+)-(SV|GG)?(0?[1-9]|[1-9]\d+):en::$/.exec(i);if(!n)return;let[,r,s,a,o]=n,l=r.toLowerCase(),c=Vx[l],h=Number(o);if(!c||o!==String(h).padStart(a==="GG"?2:1,"0")||(a==="SV"?l!=="sm115"||s!=="sma"||h>94:a==="GG"?l!=="swsh12pt5"||s!=="swsh12pt5gg"||h>70:s!==l||h>c[1]))return;let u=c[0],f=e.split(" \xB7 "),d=f[f.length-1],g=f.includes("Trainer"),y=f.includes("Energy"),p=g?3:y?4:0,m=0,A="";a==="GG"?(p=1,m=h<=34?11:h<=66?19:14):a==="SV"?(p=h<=45?0:1,m=h<=45?21:h<=86?10:14):l==="base3"||l==="base5"||l==="neo4"?((d==="Rare Holo"||l==="base5"&&h===83)&&(m=u===0?1:2),d==="Rare Shining"&&(m=21)):l==="ex6"||l==="ex8"?d==="Rare Holo EX"||l==="ex6"&&h>=114||l==="ex8"&&h===108?m=22:d==="Rare Holo Star"?(m=2,p=2,A="\u91D1\u661F\u5168\u606F"):(d==="Rare Holo"||d==="Rare Secret")&&(m=2):l==="swsh8"&&[245,251,253,255,257,269,270,271].includes(h)||l==="swsh11"&&[177,180,184,186].includes(h)?(p=1,m=12):l==="swsh12pt5"&&h===160?(p=1,m=11):d==="Rare Secret"?l==="bw9"?(m=14,p=g?3:0):l!=="xy12"&&(m=14,p=1):d==="Rare BREAK"?(m=24,p=1):d==="Radiant Rare"?m=23:d==="ACE SPEC"?m=17:d==="Rare Rainbow"?(m=13,p=1):d==="Rare Ultra"||d==="Rare Holo VMAX"||d==="Rare Holo VSTAR"?(m=10,p=1):d==="Rare Holo EX"||d==="Rare Holo GX"||d==="Rare Holo V"?(m=9,p=2,A=u===2?"EX \u7834\u6846":u===3?"GX \u4EAE\u7B94":"V \u955C\u9762"):d==="Rare Holo"&&(m=l==="xy12"?2:u===4?4:3);let _=["regular"],w=Gx[l];!a&&w&&h<=w[0]&&!w[1].includes(h)&&_.push("reverse");let U=_.includes(t)?t:"regular";U==="reverse"&&(m=6,A="");let R=gf(u,p,o);return p===0&&((l==="ex6"||l==="ex8")&&(R=[.087,.103,.914,.466]),l==="xy12"&&(R=[.099,.123,.901,.521]),l==="bw9"&&(R=[.081,.101,.919,.49])),{era:u,process:m,label:A||pf[m],layout:p,window:R,parallels:_,type:Math.max(0,mf.indexOf(f[0]??"")),detail:0,selected:U}}var Xx={vmax:{family:1,label:"\u8679\u6D41\u538B\u7EB9",layers:["\u8679\u6D41\u7B94","\u6DA1\u7EB9\u538B\u5370"]},vstar:{family:2,label:"\u94C2\u94F6\u938F\u91D1",layers:["\u94C2\u94F6\u5207\u9762","\u938F\u91D1\u68F1\u7EBF"]},supporter:{family:3,label:"\u4E1D\u7F0E\u7EC7\u9526",layers:["\u4E1D\u7F0E\u67D4\u5149","\u7EC7\u9526\u7EC6\u7EB9"]}};function qx(i,e,t="regular"){let n=Yx(i,e,t);if(n){if(i==="swsh7-215"&&(n.label="\u6CB9\u5F69\u91D1\u73AF"),n.layout===1&&n.process===10&&[3,4,6,7].includes(n.era)){let r=e.split(" \xB7 ").pop();r==="Rare Holo VMAX"&&n.era!==7?n.specialty="vmax":r==="Rare Holo VSTAR"?n.specialty="vstar":e.startsWith("Trainer \xB7 ")&&(n.specialty="supporter"),n.specialty&&(n.label=Xx[n.specialty].label)}return n}}function Yx(i,e,t){if(i.startsWith("pokemon:"))return Wx(i,e,t);let[n,r]=i.split("-");if(!n||!r)return;let s=Fx.indexOf(n);if(s<0)return;let a=parseInt(r,10),o=e.split(" \xB7 "),l=o[o.length-1],c=o.includes("Trainer"),h=o.includes("Energy")||l==="Basic Energy",u=Math.max(0,mf.indexOf(o[0]??"")),f=c?3:h?4:0,d=0,g=0,y=["regular"];s===0||s===1?a<=(s===0?16:19)&&(d=s===0?1:2):s===8?(d=16,["113_A","114_A"].includes(r)?f=1:["54_A","97_A","76_A","60_A"].includes(r)?f=2:["109_A","145_A","88_A","93_A","17_A","9_A","107_A"].includes(r)&&(g=1)):s===7?a===25?(f=1,d=14):a===5||a===24||l==="Rare Holo VMAX"?(f=1,d=10):l==="Rare Holo V"?(f=2,d=9):(d=4,a===23&&(g=2)):s===2&&a>=96&&a<=98?(f=1,d=18):l==="Gold Hyper Rare"||l==="Rare Secret"?(f=1,d=14):s===4&&(kx.includes(a)||Ox.includes(a))||s===3&&Hx.includes(r)?(f=1,d=12):l==="Rare Rainbow"?(f=1,d=13):l==="Special Illustration Rare"?(f=1,d=s===6&&zx.includes(a)?15:19,g=3):l==="Illustration Rare"?(f=1,d=11):l==="Rare Ultra"||l==="Ultra Rare"||l==="Rare Holo VMAX"?(f=1,d=10):l==="Rare Holo EX"||l==="Rare Holo GX"||l==="Rare Holo V"?(f=2,d=9):l==="Double Rare"?(f=2,d=s===6&&Bx.includes(a)?15:20):l==="ACE SPEC Rare"?d=17:(l==="Rare Holo"&&(d=s===4?4:3),s>=5&&l==="Rare"&&(d=5),(!h||s===2||s===3||s===4)&&(y.push("reverse"),s===6&&(y.push("poke"),!c&&a<=92&&y.push("master")))),s===2&&a>=99&&(f=3),s===2&&[11,15,18,21,32,35,50,58,67].includes(a)&&(f=2,g=4);let p=y.includes(t)?t:"regular";p!=="regular"&&(d=p==="master"?8:p==="poke"?7:6);let m=d===9?["EX \u7834\u6846","GX \u4EAE\u7B94","V \u955C\u9762"][s-2]??"V \u955C\u9762":d===12&&s===3?"\u8054\u753B\u538B\u7EB9":d===15&&i==="sv8pt5-149"?"\u5F69\u7A97\u7279\u7ED8":d===15&&g===3?"\u592A\u6676\u7279\u7ED8":d===11&&s===3?"\u89D2\u8272\u63D2\u753B":pf[d];return{era:s,process:d,label:m,window:gf(s,f,r),layout:f,parallels:y,type:u,detail:g,selected:p}}var vf={T1:"\u53E4\u7C4D\u7F8A\u76AE\u539F\u5178",T2:"\u8FB9\u6846\u938F\u91D1\u53CD\u95EA",T3:"\u65E5\u6708\u6D6E\u96D5\u91C9\u5149",T4:"\u5723\u6D01\u661F\u8F89\u79D8\u5370"};var xf={T1:"\u51B3\u6597\u539F\u5178 N/R",T2:"\u94F6\u5B57\u9762\u95EA SR",T3:"\u6D6E\u96D5\u91D1\u95EA UR/UTR",T4:"25\u5468\u5E74\u91D1\u788E\u661F\u94BB QCSR"};var $x={T1:"\u661F\u4E4B\u539F\u5178",T2:"\u6A31\u6846\u938F\u91D1\u538B\u7EB9",T3:"\u6A31\u8272\u73E0\u5149\u91C9\u95EA",T4:"\u661F\u8292\u79D8\u5370\u5168\u606F"},ti={T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R / SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR"},Hs={...ti,T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},ei={T1:"\u6570\u7801\u539F\u5178 C / U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u91D1\u95EA SR / \u5F02\u753B",T4:"\u7A76\u6781 SEC / SR \u5F02\u753B"},gn={T1:"\u539F\u58A8 C / U",T2:"\u58A8\u5F69\u94F6\u8FB9 Rare",T3:"\u938F\u91D1 SR / \u4F20\u5947",T4:"\u5E7B\u5F69\u5168\u56FE Enchanted"},Oi={...gn,T3:"\u938F\u91D1 SR / \u4F20\u5947 / \u53F2\u8BD7",T4:"\u5E7B\u5F69 Enchanted / Iconic"},Zx={"pokemon-base3":{T1:"\u5316\u77F3\u539F\u5178 C / U",T2:"\u5316\u77F3\u539F\u5370 Rare",T3:"\u5316\u77F3\u661F\u8292\u5168\u606F",T4:"\u4F20\u8BF4\u5178\u85CF\u5168\u606F"},"pokemon-base5":{T1:"\u706B\u7BAD\u961F\u539F\u5178 C / U",T2:"\u706B\u7BAD\u961F\u539F\u5370 Rare",T3:"\u6697\u9ED1\u661F\u8292\u5168\u606F",T4:"\u6697\u9ED1\u5178\u85CF / \u79D8\u7A00"},"pokemon-neo4":{T1:"\u91D1\u94F6\u539F\u5178 C / U",T2:"\u5149\u6697\u539F\u5370 Rare",T3:"\u5149\u6697\u5B87\u5B99\u5168\u606F",T4:"\u5F02\u8272\u95EA\u8000 Shining"},"pokemon-ex6":{T1:"\u706B\u7EA2\u53F6\u7EFF C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u94F6\u8FB9\u5168\u606F ex",T4:"\u5178\u85CF ex / \u79D8\u7A00"},"pokemon-ex8":{T1:"\u4E30\u7F18\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u94F6\u8FB9\u5168\u606F ex",T4:"\u91D1\u661F \u2605 / \u79D8\u7A00"},"pokemon-bw9":{T1:"\u7B49\u79BB\u5B50\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"ACE / EX / \u5168\u56FE",T4:"\u51B0\u5C01\u91D1\u8FB9\u79D8\u7A00"},"pokemon-xy12":{T1:"\u590D\u523B\u539F\u5178 C / U",T2:"\u590D\u523B\u539F\u5370 / \u5168\u606F",T3:"BREAK / EX / \u5168\u56FE",T4:"\u590D\u523B\u5178\u85CF / \u79D8\u7A00"},"pokemon-sm115":{T1:"\u65E5\u6708\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5F02\u8272 / GX / \u5168\u56FE",T4:"\u5F02\u8272 GX / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh8":{T1:"\u878D\u5408\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"V / VMAX / \u5168\u56FE",T4:"\u5F02\u753B / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh11":{T1:"\u5931\u843D\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5149\u8F89 / V / VSTAR",T4:"\u5F02\u753B / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh12pt5":{T1:"\u738B\u51A0\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5149\u8F89 / V / \u753B\u5ECA\u7279\u7ED8",T4:"\u5168\u56FE\u79D8\u7A00 / \u9EC4\u91D1 VSTAR"},"yugioh-mrd":ti,"yugioh-mrl":ti,"yugioh-psv":ti,"yugioh-mfc":ti,"yugioh-ioc":ti,"yugioh-tlm":{T1:"GX \u539F\u5178 N",T2:"\u94F6\u5B57\u7A00\u6709 R",T3:"\u955C\u9762\u9762\u95EA SR",T4:"\u82F1\u96C4\u70EB\u91D1\u95EA UR"},"yugioh-csoc":Hs,"yugioh-ptdn":Hs,"yugioh-ltgy":Hs,"yugioh-duea":Hs,"yugioh-ldk2":{T1:"\u4F20\u5947\u5361\u7EC4 N",T2:"\u7ECF\u5178\u738B\u724C N",T3:"\u70EB\u91D1\u95EA UR",T4:"\u5E7B\u795E UR / \u788E\u95EA SCR"},"yugioh-cotd":{...ti,T1:"\u8FDE\u63A5\u539F\u5178 N"},"digimon-bt06":ei,"digimon-bt07":ei,"digimon-ex01":ei,"digimon-bt10":ei,"digimon-ex04":ei,"digimon-bt15":ei,"digimon-bt17":ei,"mtg-usg":{T1:"\u4E4C\u5C14\u624E\u539F\u5178 Common",T2:"\u94F6\u5370 Uncommon",T3:"\u91D1\u5370 Rare",T4:"\u4F20\u5947\u91D1\u5370\u5178\u85CF Rare"},"mtg-rav":{T1:"\u516C\u4F1A\u539F\u5178 Common",T2:"\u516C\u4F1A\u94F6\u5370 Uncommon",T3:"\u516C\u4F1A\u91D1\u5370 Rare",T4:"\u62C9\u5C3C\u5361\u5178\u85CF Rare"},"mtg-roe":{T1:"\u8D5E\u8FEA\u5361\u539F\u5178 Common",T2:"\u6676\u77F3\u94F6\u5370 Uncommon",T3:"\u6676\u77F3\u91D1\u5370 Rare",T4:"\u5965\u672D\u5947\u79D8\u7A00 Mythic"},"mtg-war":{T1:"\u706B\u82B1\u539F\u5178 Common",T2:"\u706B\u82B1\u94F6\u5370 Uncommon",T3:"\u706B\u82B1\u91D1\u5370 Rare",T4:"\u706B\u82B1\u79D8\u7A00 Mythic"},"mtg-stx":{T1:"\u5B66\u9662\u539F\u5178 Common",T2:"\u5B66\u9662\u94F6\u5370 Uncommon",T3:"\u5B66\u9662\u91D1\u5370 Rare",T4:"\u5B66\u9662\u79D8\u7A00 Mythic"},"mtg-2x2":{T1:"\u53CC\u661F\u539F\u5178 Common",T2:"\u53CC\u661F\u94F6\u5370 Uncommon",T3:"\u53CC\u661F\u91D1\u5370 Rare",T4:"\u53CC\u661F\u79D8\u7A00 Mythic"},"mtg-woe":{T1:"\u827E\u5353\u539F\u5178 Common",T2:"\u4ED9\u8E2A\u94F6\u5370 Uncommon",T3:"\u4ED9\u8E2A\u91D1\u5370 Rare",T4:"\u79D8\u7A00 Mythic / \u5178\u85CF Rare"},"lorcana-01":gn,"lorcana-02":gn,"lorcana-03":gn,"lorcana-04":gn,"lorcana-05":gn,"lorcana-06":gn,"lorcana-07":gn,"lorcana-08":gn,"lorcana-09":Oi,"lorcana-10":Oi,"lorcana-11":Oi,"lorcana-12":Oi,"lorcana-13":Oi,"lorcana-14":Oi,"sgs-generals":{T1:"\u751F\u5BA3\u6E05\u6F06",T2:"\u7EE2\u9762\u6D6E\u5370",T3:"\u7EC7\u9526\u6D6E\u96D5",T4:"\u9526\u7EE3\u5D4C\u5F69"},"sgs-legends":{T1:"\u751F\u5BA3\u6E05\u6F06",T2:"\u7EE2\u9762\u6D6E\u5370",T3:"\u7EC7\u9526\u6D6E\u96D5",T4:"\u9526\u7EE3\u5D4C\u5F69"},"pokemon-base1":{T1:"\u521D\u4EE3\u539F\u5178 C/U/R",T2:"\u521D\u4EE3\u73CD\u7A00\u539F\u5370",T3:"\u521D\u4EE3\u661F\u8292\u5168\u606F",T4:"\u521D\u4EE3\u5178\u85CF\u661F\u8292"},"pokemon-neo1":{T1:"\u91D1\u94F6\u539F\u5178 C/U",T2:"\u91D1\u94F6\u73CD\u7A00\u539F\u5370",T3:"\u91D1\u94F6\u5B87\u5B99\u5168\u606F Holo",T4:"\u91D1\u94F6\u5178\u85CF\u5B87\u5B99\u95EA"},"pokemon-xy7":{T1:"XY \u539F\u5178 C/U",T2:"\u5168\u606F / EX \u95EA\u5361",T3:"\u5168\u56FE\u6D6E\u96D5 Ultra Rare",T4:"\u5F02\u8272\u91D1\u8FB9\u79D8\u7A00 / \u738B\u724C UR"},"pokemon-sm12":{T1:"\u65E5\u6708\u539F\u5178 C/U",T2:"\u5168\u606F / TAG TEAM GX",T3:"\u5168\u56FE UR / \u4EBA\u7269\u5168\u56FE CHR",T4:"\u5F02\u753B\u738B\u724C / \u8679\u95EA / \u8680\u91D1"},"pokemon-swsh7":{T1:"\u5251\u76FE\u539F\u5178 C/U",T2:"\u955C\u9762 Holo / V",T3:"\u5168\u56FE SR / VMAX",T4:"\u5F02\u753B / \u5F69\u8679 / \u8680\u91D1"},"pokemon-sv3pt5":{T1:"\u6731\u7D2B\u539F\u5178 C/U",T2:"\u95EA\u5361 Rare / RR",T3:"\u5168\u56FE\u63D2\u753B IR / UR",T4:"\u7279\u7ED8 SIR / \u8680\u91D1 HR"},"pokemon-sv8pt5":{T1:"\u592A\u6676\u539F\u5178 C/U",T2:"\u592A\u6676\u95EA\u5361 Rare / RR",T3:"\u5168\u56FE UR / ACE SPEC",T4:"\u5F69\u7A97\u7279\u7ED8 SIR / \u8680\u91D1 HR"},"pokemon-cel25":{T1:"25\u5468\u5E74\u5168\u606F Rare",T2:"25\u5468\u5E74\u68F1\u955C Holo",T3:"\u7ECF\u5178\u590D\u523B / V",T4:"\u5468\u5E74\u5178\u85CF / \u91D1\u5361"},"yugioh-lob":{T1:"\u521D\u4EE3\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u521D\u4EE3\u70EB\u91D1\u95EA UR",T4:"\u521D\u4EE3\u9690\u79D8\u788E\u95EA SCR/UR"},"yugioh-crv":{T1:"GX \u539F\u5178 N",T2:"\u94F6\u5B57\u7A00\u6709 R",T3:"\u9762\u95EA / \u6D6E\u96D5 SR/UTR",T4:"\u7ACB\u4F53\u6D6E\u96D5 UTR / UR"},"yugioh-dm25":xf,"yugioh-tdgs":{T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},"yugioh-prio":{T1:"\u8D85\u91CF\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},"yugioh-flod":{T1:"\u8FDE\u63A5\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u659C\u7EB9\u788E\u95EA SCR"},"yugioh-pote":{T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u955C\u9762\u9762\u95EA SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u659C\u7EB9\u788E\u95EA SCR / SER"},"yugioh-ra01":{T1:"25\u5468\u5E74\u539F\u5178 N/SR",T2:"\u6CDB\u7528\u9762\u95EA SR",T3:"\u70EB\u91D1\u6D6E\u96D5 UR/UTR",T4:"25\u5468\u5E74\u91D1\u788E\u661F\u94BB QCSR"},"digimon-bt01":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0\u91D1\u95EA SR",T4:"\u7A76\u6781\u661F\u94BB SEC"},"digimon-bt05":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-bt08":{T1:"\u89C9\u9192\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u5408\u4F53 SR / \u5F02\u753B P1",T4:"\u5723\u9A91 SEC / \u5F02\u753B P2"},"digimon-bt09":{T1:"X\u6297\u4F53\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"X\u6297\u4F53 SR / \u5F02\u753B P1",T4:"\u738B\u9F99\u5251 SEC / \u5F02\u753B P2"},"digimon-bt13":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-bt14":{T1:"\u738B\u724C\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"ACE SR / \u5F02\u753B P1",T4:"\u738B\u724C SEC / \u5F02\u753B P2"},"digimon-ex02":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-ex06":{T1:"\u70BC\u72F1\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u9B54\u738B \xB7 \u5929\u4F7F ACE / P1",T4:"\u5965\u53E4\u90FD SEC / \u5F02\u753B P2"},"mtg-alpha":{T1:"\u521D\u4EE3\u539F\u5178 Common",T2:"\u521D\u4EE3\u79D8\u672F Uncommon",T3:"\u521D\u4EE3\u7A00\u6709 Rare",T4:"Power Nine / \u521D\u4EE3\u4F20\u5947"},"mtg-isd":{T1:"\u4F9D\u5C3C\u7FE0\u539F\u5178 Common",T2:"\u6708\u8680\u9540\u8FB9 Uncommon",T3:"\u54E5\u7279\u6CB9\u5F69 Rare",T4:"\u6697\u591C\u79D8\u7A00 Mythic / \u9E4F\u6D1B\u5BA2"},"mtg-neo":{T1:"\u795E\u6CB3\u539F\u5178 Common",T2:"\u9713\u8679\u9540\u8FB9 Uncommon",T3:"\u9713\u8679\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u548C\u98CE\u5F02\u753B"},"mtg-ltr":{T1:"\u4E2D\u571F\u539F\u5178 Common",T2:"\u938F\u8FB9\u79D8\u672F Uncommon",T3:"\u53E4\u5377\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u5F02\u753B\u5B64\u54C1"},"mtg-mh3":{T1:"\u65B0\u7BC7\u539F\u5178 Common",T2:"\u68F1\u955C\u9540\u8FB9 Uncommon",T3:"\u627E\u5730\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u65E0\u6846\u6CF0\u5766"},"mtg-blb":{T1:"\u6797\u5730\u539F\u5178 Common",T2:"\u56DB\u5B63\u9540\u8FB9 Uncommon",T3:"\u7ED8\u672C\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u6797\u5730\u5F02\u753B"},"mtg-tdm":{T1:"\u9791\u5951\u539F\u5178 Common",T2:"\u9F99\u5C9A\u9540\u8FB9 Uncommon",T3:"\u90E8\u65CF\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u9F99\u65CF\u5F02\u753B"},"mtg-fin":{T1:"\u5E7B\u60F3\u539F\u5178 Common",T2:"\u6676\u8F89\u9540\u8FB9 Uncommon",T3:"\u6676\u5F69\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u65E0\u6846\u5F02\u753B"},"sakura-clow":vf,"sakura-cards":$x,"riftbound-ogn":{T1:"\u8D77\u6E90\u539F\u5178 C/U",T2:"\u6D77\u514B\u65AF\u68F1\u95EA Rare",T3:"\u8680\u91D1\u94ED\u6587 Epic / \u5F02\u753B",T4:"\u8D77\u6E90\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248"},"riftbound-sfd":{T1:"\u7075\u94F8\u539F\u5178 C/U",T2:"\u7FE0\u91D1\u68F1\u95EA Rare",T3:"\u7075\u94F8\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u7075\u94F8\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248"},"riftbound-unl":{T1:"\u72C2\u6F6E\u539F\u5178 C/U",T2:"\u88C2\u9699\u68F1\u95EA Rare",T3:"\u88C2\u9699\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u72C2\u6F6E\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248 / \u7EC8\u6781\u7248"},"riftbound-ven":{T1:"\u5BBF\u6028\u539F\u5178 C/U",T2:"\u6697\u91D1\u68F1\u95EA Rare",T3:"\u5F71\u8680\u94ED\u6587 Epic / \u5F02\u753B",T4:"\u5BBF\u6028\u8D85\u7F16\u53F7 / \u7279\u5178 SP"},"riftbound-rad":{T1:"\u8F89\u8000\u539F\u5178 C/U",T2:"\u661F\u8F89\u68F1\u95EA Rare",T3:"\u7480\u74A8\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u8F89\u8000\u8D85\u7F16\u53F7 / K/DA \u7279\u5178 SP"}};var Kx={standard:0,prism_holo:1,brass_etched:2,stellar_cosmos:3},Jx={standard:0,digimon_common:0,rb_common:0,prism_holo:1,reverse_holo:1,ygo_sr:1,digimon_rare:1,rb_rare:1,brass_etched:2,full_art_cosmos:2,ygo_ur:2,digimon_sr:2,rb_epic:2,stellar_cosmos:3,sar_etched:3,ygo_qcsr:3,digimon_sec:3,rb_showcase:3},jx={T1:0,T2:1,T3:2,T4:3};function U3(i,e,t){let n=Kx[i]??Jx[i],r=n!==void 0?n:t?jx[t]:0;return e==="clow_parchment"?r+4:e==="yugioh_ocg"?r+8:e==="digimon_dcg"?r+12:e==="mtg_alpha"?r+16:e==="riftbound_hex"?r+20:r}var D3={T1:{zh:"\u4E3B\u5F39 Rare",craft:"\u67D4\u5149\u5168\u606F"},T2:{zh:"\u5168\u606F Holo",craft:"\u68F1\u955C\u8679\u95EA"},T3:{zh:"\u7ECF\u5178\u590D\u523B / V",craft:"\u7CBE\u5DE5\u8680\u91D1"},T4:{zh:"\u521D\u4EE3\u81FB\u7A00 / VMAX",craft:"\u53CC\u5C42\u661F\u6CB3\u95EA\u7C89"}};var Bi={aspectRatio:.716,cornerRadiusRatio:.053,thickness:.018,orientation:"portrait",backMode:"shared"};var Qx=2.26,ey=3.16,Rl=.01;function Vs(i=Bi){let e=Ps.clamp(i.aspectRatio||.716,.35,1.5),t=Math.min(ey,Qx/e),n=t*e,r=Math.min(n,t)*Ps.clamp(i.cornerRadiusRatio,.015,.12),s=Ps.clamp(i.thickness||.018,.014,.048);return{width:n,height:t,depth:s,cornerRadius:r}}function bf(i,e,t){let n=i*.5,r=e*.5,s=new Di;return s.moveTo(-n+t,-r),s.lineTo(n-t,-r),s.quadraticCurveTo(n,-r,n,-r+t),s.lineTo(n,r-t),s.quadraticCurveTo(n,r,n-t,r),s.lineTo(-n+t,r),s.quadraticCurveTo(-n,r,-n,r-t),s.lineTo(-n,-r+t),s.quadraticCurveTo(-n,-r,-n+t,-r),s}var yf=new Map;function _f(i,e){let t=bf(i.width,i.height,i.cornerRadius),n=new Ts(t,10),r=n.attributes.position,s=n.attributes.uv,a=1-Rl*2;for(let o=0;o<r.count;o++){let l=r.getX(o)/i.width+.5,c=r.getY(o)/i.height+.5,h=Rl+l*a,u=Rl+c*a;s.setXY(o,h,u)}return s.needsUpdate=!0,e&&n.rotateY(Math.PI),n}function ty(i){let e=bf(i.width-.004,i.height-.004,i.cornerRadius),t=new Ms(e,{depth:i.depth,bevelEnabled:!0,bevelThickness:.004,bevelSize:.0045,bevelSegments:2,curveSegments:10});return t.translate(0,0,-i.depth*.5),t}function B3(i=Bi){let e=`${i.aspectRatio.toFixed(3)}_${i.cornerRadiusRatio.toFixed(3)}_${i.thickness.toFixed(3)}`,t=yf.get(e);if(t)return t;let n=Vs(i),r={dims:n,frontGeo:_f(n,!1),backGeo:_f(n,!0),rimGeo:ty(n)};return yf.set(e,r),r}var Sf=Xh+mr.replace("renderScene(vUv)","throughSpark(vUv)"),ny={W:[1.14,.87,.39],U:[.21,.7,1.18],B:[.54,.21,.87],R:[1.3,.28,.063],G:[.13,.94,.46],C:[.65,.82,.96]},Tf=i=>Vs({...Bi,...wl(i)}),iy=Tf("yugioh"),ry=Tf("riftbound"),wf=Math.tan(19*Math.PI/180),Mf=class{constructor(e,t,n){xt(this,"uniforms",kh());xt(this,"scatter");xt(this,"boughs");xt(this,"flux");xt(this,"laminae");xt(this,"spray");xt(this,"crown");xt(this,"nativeDims");xt(this,"dims");xt(this,"root");xt(this,"running",!1);xt(this,"hasScatter",!1);xt(this,"hasBoughs",!1);xt(this,"hasFlux",!1);xt(this,"specimen");xt(this,"wood");this.dims=this.nativeDims=Vs({...Bi,...wl(t==="relic"||t==="poly"||t==="triad"||t==="mono"?"mtg":t)});let r=["mono","mtg","triad"].includes(t)?Sf:mr;this.root=Oh(e,this.uniforms,"PrismField/"+t,r),n&&(this.crown=n(this.uniforms),this.root.add(this.crown.mesh)),t==="mtg"&&(this.scatter=rf(this.uniforms),this.boughs=Vu(this.uniforms),this.flux=new it(this.root.geometry,new lt({name:"ManaFlow",uniforms:this.uniforms,vertexShader:Us,fragmentShader:Ds+Uu+Sf,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})),this.flux.frustumCulled=!1,this.flux.renderOrder=-2,this.flux.visible=!1,this.spray=Du(this.uniforms),this.laminae=gu(this.uniforms),this.root.add(this.scatter,this.boughs,this.flux,this.spray,this.laminae))}withLeafMap(e,t){return this.wood?.dispose(),this.wood=t,t?this.root.material.uniforms.uRootstock={value:t}:delete this.root.material.uniforms.uRootstock,this.specimen?.dispose(),this.specimen=e,this.root.material.uniforms.uLeafScan={value:e},this}variant(e,t){return new lt({name:e,uniforms:this.uniforms,vertexShader:Us,fragmentShader:Ds+t+mr,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})}setPrint(e,t=!1){this.dims=e.includes("[origin:rb]")?ry:e.includes("[origin:ygo]")?iy:this.nativeDims;let n=/\[spark:([WUBRGC]+)\] \[(?:mono|field|triad|forge):/.exec(e)?.[1],r=this.uniforms.uSpark.value.set(0,0,0);if(this.uniforms.uIgnition.value=n?1:0,n){for(let u of n){let f=ny[u];r.x+=f[0],r.y+=f[1],r.z+=f[2]}r.multiplyScalar(1/Math.max(r.x,r.y,r.z))}this.uniforms.uPrevious.value=t?1:0,this.uniforms.uHabit.value=Number(/\[growth:([1-3])\] \[mono:4,/.exec(e)?.[1]??0);let s=Dh(e)??Nh(e);if(s){this.uniforms.uSeed.value=s.seed/8388593;return}let a=/\[arrival:[0-5],(\d+)\]$/.exec(e);if(a){this.uniforms.uSeed.value=Number(a[1])/8388593;return}let o=/\[mono:([0-4]),(\d+),(\d+),(\d+)\]$/.exec(e),l=qh.exec(e)??Kh.exec(e)??Zh.exec(e)??$h.exec(e);if(l){let u=this.uniforms;u.uA.value=Number(l[1]),u.uB.value=Number(l[2]),u.uCut.value=e.includes("[extract] [poly:")?1:0,u.uSeed.value=Number(l[3])/8388593;return}if(o){let u=this.uniforms;u.uA.value=Number(o[1]),u.uB.value=Number(o[2]),u.uCut.value=Number(o[3]),u.uSeed.value=Number(o[4])/8388593;return}let c=/\[field:[012],(\d+),(-?\d+),(\d+)\]$/.exec(e),h=this.uniforms;this.hasScatter=!!this.scatter&&/\[field:0,(2|8),/.test(c?.[0]??""),this.hasBoughs=!!this.boughs&&c?.[0].startsWith("[field:0,3,")===!0,this.hasFlux=!!this.flux&&/\[field:0,(1|6|7|9),/.test(c?.[0]??""),h.uCut.value=Number(/\[temper:(\d)\] \[field:/.exec(e)?.[1]??0),h.uA.value=Number(c?.[1]??0),h.uB.value=Number(c?.[2]??0),h.uSeed.value=Number(c?.[3]??0)/997}trigger(e){if(this.running=e>1,this.root.visible=!1,this.crown){let{mesh:t,limits:n}=this.crown,r=this.uniforms;t.visible=this.running&&(r.uB.value===1||r.uHabit.value===2),t.geometry.instanceCount=t.visible?n[e]:0}if(this.scatter){let t=this.uniforms.uA.value;this.scatter.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasScatter,this.scatter.geometry.instanceCount=t===2?[0,0,10,33,81][e]:[0,0,5,15,38][e]}if(this.boughs&&(this.boughs.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasBoughs,this.boughs.geometry.instanceCount=[0,0,12,48,120][e]),this.flux&&this.spray&&this.laminae){let t=this.uniforms.uA.value,n=this.running&&!this.uniforms.uPrevious.value&&this.hasFlux;this.root.material.visible=!n,this.flux.visible=n,this.spray.visible=n&&(t===6||t===7),this.laminae.visible=n&&(t===1||t===9),this.laminae.geometry.instanceCount=(t===1?[0,0,5,17,39]:[0,0,3,15,33])[e],this.spray.geometry.instanceCount=(t===6?[0,0,26,68,156]:[0,0,11,35,78])[e]}this.uniforms.uTier.value=e,this.uniforms.uReveal.value=0,this.uniforms.uAge.value=0}update(e){if(!this.running)return;if(e.level===2&&e.age>=2.3){this.clear();return}let t=this.uniforms;t.uReveal.value=e.age;let n=e.level===2?.22:e.level===3?.38:.46;t.uAge.value=t.uIgnition.value?Math.max(0,e.age-n)*(e.level===2?1.16:1):e.age,t.uAspect.value=e.visHalfW/e.visHalfH;let s=.5/(Math.max(1,e.visHalfH/wf-.85)*wf),a=s/t.uAspect.value,o=Math.min(.46,a*.47*this.dims.width),l=Math.min(.355,s*.47*this.dims.height),c=.5+.17*s;t.uCard.value.set(.5-o,c-l,.5+o,c+l),this.root.visible=!0}clear(){this.running=!1,this.root.visible=!1,this.crown&&(this.crown.mesh.visible=!1,this.crown.mesh.geometry.instanceCount=0),this.scatter&&(this.scatter.visible=!1),this.boughs&&(this.boughs.visible=!1),this.root.material.visible=!0,this.flux&&(this.flux.visible=!1),this.spray&&(this.spray.visible=!1),this.laminae&&(this.laminae.visible=!1)}dispose(){this.clear(),this.uniforms.uNoise.value.dispose(),this.wood?.dispose(),this.specimen?.dispose(),this.crown?.mesh.geometry.dispose(),this.crown?.mesh.material.dispose(),this.scatter?.geometry.dispose(),this.scatter?.material.dispose(),this.boughs?.geometry.dispose(),this.boughs?.material.dispose(),this.flux?.material.dispose(),this.spray?.geometry.dispose(),this.spray?.material.dispose(),this.laminae?.geometry.dispose(),this.laminae?.material.dispose(),this.root.geometry.dispose(),this.root.material.dispose()}};export{xt as a,Nt as b,Ai as c,rd as d,er as e,Ft as f,$n as g,Yt as h,il as i,hh as j,Mn as k,Jt as l,Ps as m,he as n,wt as o,st as p,dn as q,Pn as r,L as s,Ge as t,ls as u,sc as v,ot as w,$t as x,it as y,lt as z,Dt as A,Ui as B,_i as C,Dc as D,Nc as E,ar as F,gs as G,Oc as H,Co as I,Po as J,Hc as K,Vc as L,Di as M,Ms as N,zo as O,Yc as P,Zc as Q,jc as R,Qc as S,tn as T,Xx as U,qx as V,bb as W,ux as X,vx as Y,_x as Z,wx as _,Bb as $,lf as aa,l3 as ba,Nx as ca,Qb as da,Dx as ea,vf as fa,$x as ga,hy as ha,uy as ia,U3 as ja,D3 as ka,Bi as la,Rl as ma,B3 as na,Dh as oa,Nh as pa,my as qa,Hy as ra,qh as sa,$h as ta,Dv as ua,Zh as va,kv as wa,e2 as xa,Kh as ya,Ds as za,mr as Aa,xl as Ba,qv as Ca,sx as Da,Mf as Ea};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
