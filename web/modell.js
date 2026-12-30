var So="170",YA={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},XA={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qc=0,Aa=1,$c=2;var dc=1,tl=2,rA=3,xA=0,De=1,oA=2,DA=0,dn=1,na=2,ia=3,sa=4,el=5,RA=100,Al=101,nl=102,il=103,sl=104,rl=200,ol=201,al=202,cl=203,ar=204,cr=205,ll=206,hl=207,fl=208,ul=209,dl=210,gl=211,pl=212,Pl=213,ml=214,lr=0,hr=1,fr=2,wn=3,ur=4,dr=5,gr=6,pr=7,gc=0,wl=1,vl=2,MA=0,Bl=1,El=2,Cl=3,Dl=4,Ml=5,xl=6,Ql=7;var pc=300,vn=301,Bn=302,Pr=303,mr=304,vs=306,wr=1e3,LA=1001,vr=1002,je=1003,yl=1004;var ri=1005;var Ze=1006,ys=1007;var kA=1008;var hA=1009,Pc=1010,mc=1011,Yn=1012,Uo=1013,FA=1014,aA=1015,Ai=1016,bo=1017,Go=1018,En=1020,wc=35902,vc=1021,Bc=1022,He=1023,Ec=1024,Cc=1025,gn=1026,Cn=1027,Dc=1028,Ro=1029,Mc=1030,zo=1031;var Lo=1033,Ri=33776,zi=33777,Li=33778,ki=33779,Br=35840,Er=35841,Cr=35842,Dr=35843,Mr=36196,xr=37492,Qr=37496,yr=37808,Tr=37809,_r=37810,Ir=37811,Sr=37812,Ur=37813,br=37814,Gr=37815,Rr=37816,zr=37817,Lr=37818,kr=37819,Fr=37820,Nr=37821,Fi=36492,Or=36494,Hr=36495,xc=36283,jr=36284,Jr=36285,Yr=36286;var Ni=2300,Xr=2301,Ts=2302,ra=2400,oa=2401,aa=2402;var Tl=3200,_l=3201;var Qc=0,Il=1,EA="",Ue="srgb",Tn="srgb-linear",Bs="linear",Yt="srgb";var WA=7680;var ca=519,Sl=512,Ul=513,bl=514,yc=515,Gl=516,Rl=517,zl=518,Ll=519,la=35044;var ha="300 es",cA=2e3,Oi=2001,fA=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[t]===void 0&&(A[t]=[]),A[t].indexOf(e)===-1&&A[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let A=this._listeners;return A[t]!==void 0&&A[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let A=this._listeners[t.type];if(A!==void 0){t.target=this;let i=A.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fa=1234567,pn=Math.PI/180,Xn=180/Math.PI;function VA(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[A&255]+ge[A>>8&255]+ge[A>>16&255]+ge[A>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function ko(n,t){return(n%t+t)%t}function kl(n,t,e,A,i){return A+(n-t)*(i-A)/(e-t)}function Fl(n,t,e){return n!==t?(e-n)/(t-n):0}function Nn(n,t,e){return(1-e)*n+e*t}function Nl(n,t,e,A){return Nn(n,t,1-Math.exp(-e*A))}function Ol(n,t=1){return t-Math.abs(ko(n,t*2)-t)}function Hl(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jl(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jl(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Yl(n,t){return n+Math.random()*(t-n)}function Xl(n){return n*(.5-Math.random())}function Vl(n){n!==void 0&&(fa=n);let t=fa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zl(n){return n*pn}function Wl(n){return n*Xn}function Kl(n){return(n&n-1)===0&&n!==0}function ql(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $l(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function th(n,t,e,A,i){let s=Math.cos,r=Math.sin,o=s(e/2),a=r(e/2),c=s((t+A)/2),l=r((t+A)/2),f=s((t-A)/2),u=r((t-A)/2),d=s((A-t)/2),p=r((A-t)/2);switch(i){case"XYX":n.set(o*l,a*f,a*u,o*c);break;case"YZY":n.set(a*u,o*l,a*f,o*c);break;case"ZXZ":n.set(a*f,a*u,o*l,o*c);break;case"XZX":n.set(o*l,a*p,a*d,o*c);break;case"YXY":n.set(a*d,o*l,a*p,o*c);break;case"ZYZ":n.set(a*p,a*d,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Tc={DEG2RAD:pn,RAD2DEG:Xn,generateUUID:VA,clamp:ue,euclideanModulo:ko,mapLinear:kl,inverseLerp:Fl,lerp:Nn,damp:Nl,pingpong:Ol,smoothstep:Hl,smootherstep:jl,randInt:Jl,randFloat:Yl,randFloatSpread:Xl,seededRandom:Vl,degToRad:Zl,radToDeg:Wl,isPowerOfTwo:Kl,ceilPowerOfTwo:ql,floorPowerOfTwo:$l,setQuaternionFromProperEuler:th,normalize:me,denormalize:hn},at=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,A=this.y,i=t.elements;return this.x=i[0]*e+i[3]*A+i[6],this.y=i[1]*e+i[4]*A+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(t,Math.min(e,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let A=this.dot(t)/e;return Math.acos(ue(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,A=this.y-t.y;return e*e+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let A=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*A-r*i+t.x,this.y=s*i+r*A+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class n{constructor(t,e,A,i,s,r,o,a,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,A,i,s,r,o,a,c)}set(t,e,A,i,s,r,o,a,c){let l=this.elements;return l[0]=t,l[1]=i,l[2]=o,l[3]=e,l[4]=s,l[5]=a,l[6]=A,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],this}extractBasis(t,e,A){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let A=t.elements,i=e.elements,s=this.elements,r=A[0],o=A[3],a=A[6],c=A[1],l=A[4],f=A[7],u=A[2],d=A[5],p=A[8],P=i[0],g=i[3],h=i[6],M=i[1],C=i[4],B=i[7],G=i[2],Q=i[5],y=i[8];return s[0]=r*P+o*M+a*G,s[3]=r*g+o*C+a*Q,s[6]=r*h+o*B+a*y,s[1]=c*P+l*M+f*G,s[4]=c*g+l*C+f*Q,s[7]=c*h+l*B+f*y,s[2]=u*P+d*M+p*G,s[5]=u*g+d*C+p*Q,s[8]=u*h+d*B+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],A=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],l=t[8];return e*r*l-e*o*c-A*s*l+A*o*a+i*s*c-i*r*a}invert(){let t=this.elements,e=t[0],A=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],l=t[8],f=l*r-o*c,u=o*a-l*s,d=c*s-r*a,p=e*f+A*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/p;return t[0]=f*P,t[1]=(i*c-l*A)*P,t[2]=(o*A-i*r)*P,t[3]=u*P,t[4]=(l*e-i*a)*P,t[5]=(i*s-o*e)*P,t[6]=d*P,t[7]=(A*a-c*e)*P,t[8]=(r*e-A*s)*P,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,A,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(A*a,A*c,-A*(a*r+c*o)+r+t,-i*c,i*a,-i*(-c*r+a*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_s.makeScale(t,e)),this}rotate(t){return this.premultiply(_s.makeRotation(-t)),this}translate(t,e){return this.premultiply(_s.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,A,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,A=t.elements;for(let i=0;i<9;i++)if(e[i]!==A[i])return!1;return!0}fromArray(t,e=0){for(let A=0;A<9;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){let A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_s=new _t;function _c(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Hi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function eh(){let n=Hi("canvas");return n.style.display="block",n}var ua={};function kn(n){n in ua||(ua[n]=!0,console.warn(n))}function Ah(n,t,e){return new Promise(function(A,i){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:A()}}setTimeout(s,e)})}function nh(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ih(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Nt={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Yt&&(n.r=lA(n.r),n.g=lA(n.g),n.b=lA(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Yt&&(n.r=Pn(n.r),n.g=Pn(n.g),n.b=Pn(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===EA?Bs:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function lA(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var da=[.64,.33,.3,.6,.15,.06],ga=[.2126,.7152,.0722],pa=[.3127,.329],Pa=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ma=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Nt.define({[Tn]:{primaries:da,whitePoint:pa,transfer:Bs,toXYZ:Pa,fromXYZ:ma,luminanceCoefficients:ga,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:da,whitePoint:pa,transfer:Yt,toXYZ:Pa,fromXYZ:ma,luminanceCoefficients:ga,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});var KA,Vr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{KA===void 0&&(KA=Hi("canvas")),KA.width=t.width,KA.height=t.height;let A=KA.getContext("2d");t instanceof ImageData?A.putImageData(t,0,0):A.drawImage(t,0,0,t.width,t.height),e=KA}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hi("canvas");e.width=t.width,e.height=t.height;let A=e.getContext("2d");A.drawImage(t,0,0,t.width,t.height);let i=A.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=lA(s[r]/255)*255;return A.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let A=0;A<e.length;A++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[A]=Math.floor(lA(e[A]/255)*255):e[A]=lA(e[A]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sh=0,ji=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=VA(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Is(i[r].image)):s.push(Is(i[r]))}else s=Is(i);A.url=s}return e||(t.images[this.uuid]=A),A}};function Is(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rh=0,be=class n extends fA{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,A=LA,i=LA,s=Ze,r=kA,o=He,a=hA,c=n.DEFAULT_ANISOTROPY,l=EA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=VA(),this.name="",this.source=new ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let A={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),e||(t.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wr:t.x=t.x-Math.floor(t.x);break;case LA:t.x=t.x<0?0:1;break;case vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wr:t.y=t.y-Math.floor(t.y);break;case LA:t.y=t.y<0?0:1;break;case vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=pc;be.DEFAULT_ANISOTROPY=1;var se=class n{constructor(t=0,e=0,A=0,i=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=A,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,A,i){return this.x=t,this.y=e,this.z=A,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,A=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*A+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*A+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*A+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*A+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,A,i,s,a=t.elements,c=a[0],l=a[4],f=a[8],u=a[1],d=a[5],p=a[9],P=a[2],g=a[6],h=a[10];if(Math.abs(l-u)<.01&&Math.abs(f-P)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(f+P)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,B=(d+1)/2,G=(h+1)/2,Q=(l+u)/4,y=(f+P)/4,I=(p+g)/4;return C>B&&C>G?C<.01?(A=0,i=.707106781,s=.707106781):(A=Math.sqrt(C),i=Q/A,s=y/A):B>G?B<.01?(A=.707106781,i=0,s=.707106781):(i=Math.sqrt(B),A=Q/i,s=I/i):G<.01?(A=.707106781,i=.707106781,s=0):(s=Math.sqrt(G),A=y/s,i=I/s),this.set(A,i,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(f-P)*(f-P)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-P)/M,this.z=(u-l)/M,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(t,Math.min(e,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this.z=t.z+(e.z-t.z)*A,this.w=t.w+(e.w-t.w)*A,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zr=class extends fA{constructor(t=1,e=1,A={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let i={width:t,height:e,depth:1};A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},A);let s=new be(i,A.mapping,A.wrapS,A.wrapT,A.magFilter,A.minFilter,A.format,A.type,A.anisotropy,A.colorSpace);s.flipY=!1,s.generateMipmaps=A.generateMipmaps,s.internalFormat=A.internalFormat,this.textures=[];let r=A.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.depthTexture=A.depthTexture,this.samples=A.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,A=1){if(this.width!==t||this.height!==e||this.depth!==A){this.width=t,this.height=e,this.depth=A;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=A;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let A=0,i=t.textures.length;A<i;A++)this.textures[A]=t.textures[A].clone(),this.textures[A].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ji(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},uA=class extends Zr{constructor(t=1,e=1,A={}){super(t,e,A),this.isWebGLRenderTarget=!0}},Ji=class extends be{constructor(t=null,e=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:A,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=LA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends be{constructor(t=null,e=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:A,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=LA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,A=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=A,this._w=i}static slerpFlat(t,e,A,i,s,r,o){let a=A[i+0],c=A[i+1],l=A[i+2],f=A[i+3],u=s[r+0],d=s[r+1],p=s[r+2],P=s[r+3];if(o===0){t[e+0]=a,t[e+1]=c,t[e+2]=l,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=P;return}if(f!==P||a!==u||c!==d||l!==p){let g=1-o,h=a*u+c*d+l*p+f*P,M=h>=0?1:-1,C=1-h*h;if(C>Number.EPSILON){let G=Math.sqrt(C),Q=Math.atan2(G,h*M);g=Math.sin(g*Q)/G,o=Math.sin(o*Q)/G}let B=o*M;if(a=a*g+u*B,c=c*g+d*B,l=l*g+p*B,f=f*g+P*B,g===1-o){let G=1/Math.sqrt(a*a+c*c+l*l+f*f);a*=G,c*=G,l*=G,f*=G}}t[e]=a,t[e+1]=c,t[e+2]=l,t[e+3]=f}static multiplyQuaternionsFlat(t,e,A,i,s,r){let o=A[i],a=A[i+1],c=A[i+2],l=A[i+3],f=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=o*p+l*f+a*d-c*u,t[e+1]=a*p+l*u+c*f-o*d,t[e+2]=c*p+l*d+o*u-a*f,t[e+3]=l*p-o*f-a*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,A,i){return this._x=t,this._y=e,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let A=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,a=Math.sin,c=o(A/2),l=o(i/2),f=o(s/2),u=a(A/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*l*f+c*d*p,this._y=c*d*f-u*l*p,this._z=c*l*p+u*d*f,this._w=c*l*f-u*d*p;break;case"YXZ":this._x=u*l*f+c*d*p,this._y=c*d*f-u*l*p,this._z=c*l*p-u*d*f,this._w=c*l*f+u*d*p;break;case"ZXY":this._x=u*l*f-c*d*p,this._y=c*d*f+u*l*p,this._z=c*l*p+u*d*f,this._w=c*l*f-u*d*p;break;case"ZYX":this._x=u*l*f-c*d*p,this._y=c*d*f+u*l*p,this._z=c*l*p-u*d*f,this._w=c*l*f+u*d*p;break;case"YZX":this._x=u*l*f+c*d*p,this._y=c*d*f+u*l*p,this._z=c*l*p-u*d*f,this._w=c*l*f-u*d*p;break;case"XZY":this._x=u*l*f-c*d*p,this._y=c*d*f-u*l*p,this._z=c*l*p+u*d*f,this._w=c*l*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let A=e/2,i=Math.sin(A);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,A=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],f=e[10],u=A+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-a)*d,this._y=(s-c)*d,this._z=(r-i)*d}else if(A>o&&A>f){let d=2*Math.sqrt(1+A-o-f);this._w=(l-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-A-f);this._w=(s-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+l)/d}else{let d=2*Math.sqrt(1+f-A-o);this._w=(r-i)/d,this._x=(s+c)/d,this._y=(a+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let A=t.dot(e)+1;return A<Number.EPSILON?(A=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=A):(this._x=0,this._y=-t.z,this._z=t.y,this._w=A)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=A),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let A=this.angleTo(t);if(A===0)return this;let i=Math.min(1,e/A);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let A=t._x,i=t._y,s=t._z,r=t._w,o=e._x,a=e._y,c=e._z,l=e._w;return this._x=A*l+r*o+i*c-s*a,this._y=i*l+r*a+s*o-A*c,this._z=s*l+r*c+A*a-i*o,this._w=r*l-A*o-i*a-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let A=this._x,i=this._y,s=this._z,r=this._w,o=r*t._w+A*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=A,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let d=1-e;return this._w=d*r+e*this._w,this._x=d*A+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,o),f=Math.sin((1-e)*l)/c,u=Math.sin(e*l)/c;return this._w=r*f+this._w*u,this._x=A*f+this._x*u,this._y=i*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,A){return this.copy(t).slerp(e,A)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(t=0,e=0,A=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=A}set(t,e,A){return A===void 0&&(A=this.z),this.x=t,this.y=e,this.z=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wa.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,A=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*A+s[6]*i,this.y=s[1]*e+s[4]*A+s[7]*i,this.z=s[2]*e+s[5]*A+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,A=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*A+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*A+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*A+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*A+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,A=this.y,i=this.z,s=t.x,r=t.y,o=t.z,a=t.w,c=2*(r*i-o*A),l=2*(o*e-s*i),f=2*(s*A-r*e);return this.x=e+a*c+r*f-o*l,this.y=A+a*l+o*c-s*f,this.z=i+a*f+s*l-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,A=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*A+s[8]*i,this.y=s[1]*e+s[5]*A+s[9]*i,this.z=s[2]*e+s[6]*A+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(t,Math.min(e,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this.z=t.z+(e.z-t.z)*A,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let A=t.x,i=t.y,s=t.z,r=e.x,o=e.y,a=e.z;return this.x=i*a-s*o,this.y=s*r-A*a,this.z=A*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let A=t.dot(this)/e;return this.copy(t).multiplyScalar(A)}projectOnPlane(t){return Ss.copy(this).projectOnVector(t),this.sub(Ss)}reflect(t){return this.sub(Ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let A=this.dot(t)/e;return Math.acos(ue(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,A=this.y-t.y,i=this.z-t.z;return e*e+A*A+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,A){let i=Math.sin(e)*t;return this.x=i*Math.sin(A),this.y=Math.cos(e)*t,this.z=i*Math.cos(A),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,A){return this.x=t*Math.sin(e),this.y=A,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),A=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=A,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,A=Math.sqrt(1-e*e);return this.x=A*Math.cos(t),this.y=e,this.z=A*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ss=new T,wa=new Je,NA=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e+=3)this.expandByPoint(ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,A=t.count;e<A;e++)this.expandByPoint(ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let A=ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(A),this.max.copy(t).add(A),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let A=t.geometry;if(A!==void 0){let s=A.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ke):ke.fromBufferAttribute(s,r),ke.applyMatrix4(t.matrixWorld),this.expandByPoint(ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oi.copy(t.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),oi.copy(A.boundingBox)),oi.applyMatrix4(t.matrixWorld),this.union(oi)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ke),ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,A;return t.normal.x>0?(e=t.normal.x*this.min.x,A=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,A=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,A+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,A+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,A+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,A+=t.normal.z*this.min.z),e<=-t.constant&&A>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bn),ai.subVectors(this.max,bn),qA.subVectors(t.a,bn),$A.subVectors(t.b,bn),tn.subVectors(t.c,bn),pA.subVectors($A,qA),PA.subVectors(tn,$A),TA.subVectors(qA,tn);let e=[0,-pA.z,pA.y,0,-PA.z,PA.y,0,-TA.z,TA.y,pA.z,0,-pA.x,PA.z,0,-PA.x,TA.z,0,-TA.x,-pA.y,pA.x,0,-PA.y,PA.x,0,-TA.y,TA.x,0];return!Us(e,qA,$A,tn,ai)||(e=[1,0,0,0,1,0,0,0,1],!Us(e,qA,$A,tn,ai))?!1:(ci.crossVectors(pA,PA),e=[ci.x,ci.y,ci.z],Us(e,qA,$A,tn,ai))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(eA[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),eA[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),eA[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),eA[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),eA[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),eA[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),eA[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),eA[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(eA),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},eA=[new T,new T,new T,new T,new T,new T,new T,new T],ke=new T,oi=new NA,qA=new T,$A=new T,tn=new T,pA=new T,PA=new T,TA=new T,bn=new T,ai=new T,ci=new T,_A=new T;function Us(n,t,e,A,i){for(let s=0,r=n.length-3;s<=r;s+=3){_A.fromArray(n,s);let o=i.x*Math.abs(_A.x)+i.y*Math.abs(_A.y)+i.z*Math.abs(_A.z),a=t.dot(_A),c=e.dot(_A),l=A.dot(_A);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>o)return!1}return!0}var oh=new NA,Gn=new T,bs=new T,Dn=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let A=this.center;e!==void 0?A.copy(e):oh.setFromPoints(t).getCenter(A);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,A.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let A=this.center.distanceToSquared(t);return e.copy(t),A>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gn.subVectors(t,this.center);let e=Gn.lengthSq();if(e>this.radius*this.radius){let A=Math.sqrt(e),i=(A-this.radius)*.5;this.center.addScaledVector(Gn,i/A),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gn.copy(t.center).add(bs)),this.expandByPoint(Gn.copy(t.center).sub(bs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},AA=new T,Gs=new T,li=new T,mA=new T,Rs=new T,hi=new T,zs=new T,Mn=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,AA)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let A=e.dot(this.direction);return A<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=AA.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(AA.copy(this.origin).addScaledVector(this.direction,e),AA.distanceToSquared(t))}distanceSqToSegment(t,e,A,i){Gs.copy(t).add(e).multiplyScalar(.5),li.copy(e).sub(t).normalize(),mA.copy(this.origin).sub(Gs);let s=t.distanceTo(e)*.5,r=-this.direction.dot(li),o=mA.dot(this.direction),a=-mA.dot(li),c=mA.lengthSq(),l=Math.abs(1-r*r),f,u,d,p;if(l>0)if(f=r*a-o,u=r*o-a,p=s*l,f>=0)if(u>=-p)if(u<=p){let P=1/l;f*=P,u*=P,d=f*(f+r*u+2*o)+u*(r*f+u+2*a)+c}else u=s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*a)+c;else u=-s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*a)+c;else u<=-p?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-a),s),d=-f*f+u*(u+2*a)+c):u<=p?(f=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+c):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-a),s),d=-f*f+u*(u+2*a)+c);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*a)+c;return A&&A.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Gs).addScaledVector(li,u),d}intersectSphere(t,e){AA.subVectors(t.center,this.origin);let A=AA.dot(this.direction),i=AA.dot(AA)-A*A,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=A-r,a=A+r;return a<0?null:o<0?this.at(a,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(t.normal)+t.constant)/e;return A>=0?A:null}intersectPlane(t,e){let A=this.distanceToPlane(t);return A===null?null:this.at(A,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let A,i,s,r,o,a,c=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(A=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(A=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),l>=0?(s=(t.min.y-u.y)*l,r=(t.max.y-u.y)*l):(s=(t.max.y-u.y)*l,r=(t.min.y-u.y)*l),A>r||s>i||((s>A||isNaN(A))&&(A=s),(r<i||isNaN(i))&&(i=r),f>=0?(o=(t.min.z-u.z)*f,a=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,a=(t.min.z-u.z)*f),A>a||o>i)||((o>A||A!==A)&&(A=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(A>=0?A:i,e)}intersectsBox(t){return this.intersectBox(t,AA)!==null}intersectTriangle(t,e,A,i,s){Rs.subVectors(e,t),hi.subVectors(A,t),zs.crossVectors(Rs,hi);let r=this.direction.dot(zs),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;mA.subVectors(this.origin,t);let a=o*this.direction.dot(hi.crossVectors(mA,hi));if(a<0)return null;let c=o*this.direction.dot(Rs.cross(mA));if(c<0||a+c>r)return null;let l=-o*mA.dot(zs);return l<0?null:this.at(l/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class n{constructor(t,e,A,i,s,r,o,a,c,l,f,u,d,p,P,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,A,i,s,r,o,a,c,l,f,u,d,p,P,g)}set(t,e,A,i,s,r,o,a,c,l,f,u,d,p,P,g){let h=this.elements;return h[0]=t,h[4]=e,h[8]=A,h[12]=i,h[1]=s,h[5]=r,h[9]=o,h[13]=a,h[2]=c,h[6]=l,h[10]=f,h[14]=u,h[3]=d,h[7]=p,h[11]=P,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],e[9]=A[9],e[10]=A[10],e[11]=A[11],e[12]=A[12],e[13]=A[13],e[14]=A[14],e[15]=A[15],this}copyPosition(t){let e=this.elements,A=t.elements;return e[12]=A[12],e[13]=A[13],e[14]=A[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,A){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(t,e,A){return this.set(t.x,e.x,A.x,0,t.y,e.y,A.y,0,t.z,e.z,A.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,A=t.elements,i=1/en.setFromMatrixColumn(t,0).length(),s=1/en.setFromMatrixColumn(t,1).length(),r=1/en.setFromMatrixColumn(t,2).length();return e[0]=A[0]*i,e[1]=A[1]*i,e[2]=A[2]*i,e[3]=0,e[4]=A[4]*s,e[5]=A[5]*s,e[6]=A[6]*s,e[7]=0,e[8]=A[8]*r,e[9]=A[9]*r,e[10]=A[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,A=t.x,i=t.y,s=t.z,r=Math.cos(A),o=Math.sin(A),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=r*l,d=r*f,p=o*l,P=o*f;e[0]=a*l,e[4]=-a*f,e[8]=c,e[1]=d+p*c,e[5]=u-P*c,e[9]=-o*a,e[2]=P-u*c,e[6]=p+d*c,e[10]=r*a}else if(t.order==="YXZ"){let u=a*l,d=a*f,p=c*l,P=c*f;e[0]=u+P*o,e[4]=p*o-d,e[8]=r*c,e[1]=r*f,e[5]=r*l,e[9]=-o,e[2]=d*o-p,e[6]=P+u*o,e[10]=r*a}else if(t.order==="ZXY"){let u=a*l,d=a*f,p=c*l,P=c*f;e[0]=u-P*o,e[4]=-r*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*l,e[9]=P-u*o,e[2]=-r*c,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let u=r*l,d=r*f,p=o*l,P=o*f;e[0]=a*l,e[4]=p*c-d,e[8]=u*c+P,e[1]=a*f,e[5]=P*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*c,p=o*a,P=o*c;e[0]=a*l,e[4]=P-u*f,e[8]=p*f+d,e[1]=f,e[5]=r*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*f+p,e[10]=u-P*f}else if(t.order==="XZY"){let u=r*a,d=r*c,p=o*a,P=o*c;e[0]=a*l,e[4]=-f,e[8]=c*l,e[1]=u*f+P,e[5]=r*l,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*l,e[10]=P*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ah,t,ch)}lookAt(t,e,A){let i=this.elements;return ye.subVectors(t,e),ye.lengthSq()===0&&(ye.z=1),ye.normalize(),wA.crossVectors(A,ye),wA.lengthSq()===0&&(Math.abs(A.z)===1?ye.x+=1e-4:ye.z+=1e-4,ye.normalize(),wA.crossVectors(A,ye)),wA.normalize(),fi.crossVectors(ye,wA),i[0]=wA.x,i[4]=fi.x,i[8]=ye.x,i[1]=wA.y,i[5]=fi.y,i[9]=ye.y,i[2]=wA.z,i[6]=fi.z,i[10]=ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let A=t.elements,i=e.elements,s=this.elements,r=A[0],o=A[4],a=A[8],c=A[12],l=A[1],f=A[5],u=A[9],d=A[13],p=A[2],P=A[6],g=A[10],h=A[14],M=A[3],C=A[7],B=A[11],G=A[15],Q=i[0],y=i[4],I=i[8],E=i[12],m=i[1],x=i[5],L=i[9],R=i[13],O=i[2],J=i[6],N=i[10],q=i[14],j=i[3],nt=i[7],lt=i[11],vt=i[15];return s[0]=r*Q+o*m+a*O+c*j,s[4]=r*y+o*x+a*J+c*nt,s[8]=r*I+o*L+a*N+c*lt,s[12]=r*E+o*R+a*q+c*vt,s[1]=l*Q+f*m+u*O+d*j,s[5]=l*y+f*x+u*J+d*nt,s[9]=l*I+f*L+u*N+d*lt,s[13]=l*E+f*R+u*q+d*vt,s[2]=p*Q+P*m+g*O+h*j,s[6]=p*y+P*x+g*J+h*nt,s[10]=p*I+P*L+g*N+h*lt,s[14]=p*E+P*R+g*q+h*vt,s[3]=M*Q+C*m+B*O+G*j,s[7]=M*y+C*x+B*J+G*nt,s[11]=M*I+C*L+B*N+G*lt,s[15]=M*E+C*R+B*q+G*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],A=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],c=t[13],l=t[2],f=t[6],u=t[10],d=t[14],p=t[3],P=t[7],g=t[11],h=t[15];return p*(+s*a*f-i*c*f-s*o*u+A*c*u+i*o*d-A*a*d)+P*(+e*a*d-e*c*u+s*r*u-i*r*d+i*c*l-s*a*l)+g*(+e*c*f-e*o*d-s*r*f+A*r*d+s*o*l-A*c*l)+h*(-i*o*l-e*a*f+e*o*u+i*r*f-A*r*u+A*a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,A){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=A),this}invert(){let t=this.elements,e=t[0],A=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],c=t[7],l=t[8],f=t[9],u=t[10],d=t[11],p=t[12],P=t[13],g=t[14],h=t[15],M=f*g*c-P*u*c+P*a*d-o*g*d-f*a*h+o*u*h,C=p*u*c-l*g*c-p*a*d+r*g*d+l*a*h-r*u*h,B=l*P*c-p*f*c+p*o*d-r*P*d-l*o*h+r*f*h,G=p*f*a-l*P*a-p*o*u+r*P*u+l*o*g-r*f*g,Q=e*M+A*C+i*B+s*G;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/Q;return t[0]=M*y,t[1]=(P*u*s-f*g*s-P*i*d+A*g*d+f*i*h-A*u*h)*y,t[2]=(o*g*s-P*a*s+P*i*c-A*g*c-o*i*h+A*a*h)*y,t[3]=(f*a*s-o*u*s-f*i*c+A*u*c+o*i*d-A*a*d)*y,t[4]=C*y,t[5]=(l*g*s-p*u*s+p*i*d-e*g*d-l*i*h+e*u*h)*y,t[6]=(p*a*s-r*g*s-p*i*c+e*g*c+r*i*h-e*a*h)*y,t[7]=(r*u*s-l*a*s+l*i*c-e*u*c-r*i*d+e*a*d)*y,t[8]=B*y,t[9]=(p*f*s-l*P*s-p*A*d+e*P*d+l*A*h-e*f*h)*y,t[10]=(r*P*s-p*o*s+p*A*c-e*P*c-r*A*h+e*o*h)*y,t[11]=(l*o*s-r*f*s-l*A*c+e*f*c+r*A*d-e*o*d)*y,t[12]=G*y,t[13]=(l*P*i-p*f*i+p*A*u-e*P*u-l*A*g+e*f*g)*y,t[14]=(p*o*i-r*P*i-p*A*a+e*P*a+r*A*g-e*o*g)*y,t[15]=(r*f*i-l*o*i+l*A*a-e*f*a-r*A*u+e*o*u)*y,this}scale(t){let e=this.elements,A=t.x,i=t.y,s=t.z;return e[0]*=A,e[4]*=i,e[8]*=s,e[1]*=A,e[5]*=i,e[9]*=s,e[2]*=A,e[6]*=i,e[10]*=s,e[3]*=A,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],A=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,A,i))}makeTranslation(t,e,A){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,A,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),A=Math.sin(t);return this.set(1,0,0,0,0,e,-A,0,0,A,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,0,A,0,0,1,0,0,-A,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,0,A,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let A=Math.cos(e),i=Math.sin(e),s=1-A,r=t.x,o=t.y,a=t.z,c=s*r,l=s*o;return this.set(c*r+A,c*o-i*a,c*a+i*o,0,c*o+i*a,l*o+A,l*a-i*r,0,c*a-i*o,l*a+i*r,s*a*a+A,0,0,0,0,1),this}makeScale(t,e,A){return this.set(t,0,0,0,0,e,0,0,0,0,A,0,0,0,0,1),this}makeShear(t,e,A,i,s,r){return this.set(1,A,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,A){let i=this.elements,s=e._x,r=e._y,o=e._z,a=e._w,c=s+s,l=r+r,f=o+o,u=s*c,d=s*l,p=s*f,P=r*l,g=r*f,h=o*f,M=a*c,C=a*l,B=a*f,G=A.x,Q=A.y,y=A.z;return i[0]=(1-(P+h))*G,i[1]=(d+B)*G,i[2]=(p-C)*G,i[3]=0,i[4]=(d-B)*Q,i[5]=(1-(u+h))*Q,i[6]=(g+M)*Q,i[7]=0,i[8]=(p+C)*y,i[9]=(g-M)*y,i[10]=(1-(u+P))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,A){let i=this.elements,s=en.set(i[0],i[1],i[2]).length(),r=en.set(i[4],i[5],i[6]).length(),o=en.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Fe.copy(this);let c=1/s,l=1/r,f=1/o;return Fe.elements[0]*=c,Fe.elements[1]*=c,Fe.elements[2]*=c,Fe.elements[4]*=l,Fe.elements[5]*=l,Fe.elements[6]*=l,Fe.elements[8]*=f,Fe.elements[9]*=f,Fe.elements[10]*=f,e.setFromRotationMatrix(Fe),A.x=s,A.y=r,A.z=o,this}makePerspective(t,e,A,i,s,r,o=cA){let a=this.elements,c=2*s/(e-t),l=2*s/(A-i),f=(e+t)/(e-t),u=(A+i)/(A-i),d,p;if(o===cA)d=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(o===Oi)d=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=c,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=l,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,A,i,s,r,o=cA){let a=this.elements,c=1/(e-t),l=1/(A-i),f=1/(r-s),u=(e+t)*c,d=(A+i)*l,p,P;if(o===cA)p=(r+s)*f,P=-2*f;else if(o===Oi)p=s*f,P=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=P,a[14]=-p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,A=t.elements;for(let i=0;i<16;i++)if(e[i]!==A[i])return!1;return!0}fromArray(t,e=0){for(let A=0;A<16;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){let A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t[e+9]=A[9],t[e+10]=A[10],t[e+11]=A[11],t[e+12]=A[12],t[e+13]=A[13],t[e+14]=A[14],t[e+15]=A[15],t}},en=new T,Fe=new te,ah=new T(0,0,0),ch=new T(1,1,1),wA=new T,fi=new T,ye=new T,va=new te,Ba=new Je,Ke=class n{constructor(t=0,e=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=A,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,A,i=this._order){return this._x=t,this._y=e,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,A=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],l=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,A===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,A){return va.makeRotationFromQuaternion(t),this.setFromRotationMatrix(va,e,A)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ba.setFromEuler(this),this.setFromQuaternion(Ba,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Yi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lh=0,Ea=new T,An=new Je,nA=new te,ui=new T,Rn=new T,hh=new T,fh=new Je,Ca=new T(1,0,0),Da=new T(0,1,0),Ma=new T(0,0,1),xa={type:"added"},uh={type:"removed"},nn={type:"childadded",child:null},Ls={type:"childremoved",child:null},Pe=class n extends fA{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=VA(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new T,e=new Ke,A=new Je,i=new T(1,1,1);function s(){A.setFromEuler(e,!1)}function r(){e.setFromQuaternion(A,void 0,!1)}e._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new _t}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(Ca,t)}rotateY(t){return this.rotateOnAxis(Da,t)}rotateZ(t){return this.rotateOnAxis(Ma,t)}translateOnAxis(t,e){return Ea.copy(t).applyQuaternion(this.quaternion),this.position.add(Ea.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ca,t)}translateY(t){return this.translateOnAxis(Da,t)}translateZ(t){return this.translateOnAxis(Ma,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nA.copy(this.matrixWorld).invert())}lookAt(t,e,A){t.isVector3?ui.copy(t):ui.set(t,e,A);let i=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nA.lookAt(Rn,ui,this.up):nA.lookAt(ui,Rn,this.up),this.quaternion.setFromRotationMatrix(nA),i&&(nA.extractRotation(i.matrixWorld),An.setFromRotationMatrix(nA),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xa),nn.child=t,this.dispatchEvent(nn),nn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nA.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nA.multiply(t.parent.matrixWorld)),t.applyMatrix4(nA),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xa),nn.child=t,this.dispatchEvent(nn),nn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let A=0,i=this.children.length;A<i;A++){let r=this.children[A].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,A=[]){this[t]===e&&A.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,A);return A}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,t,hh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,fh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let A=0,i=e.length;A<i;A++)e[A].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let A=0,i=e.length;A<i;A++)e[A].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let A=0,i=e.length;A<i;A++)e[A].updateMatrixWorld(t)}updateWorldMatrix(t,e){let A=this.parent;if(t===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",A={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let f=a[c];s(t.shapes,f)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),c=r(t.textures),l=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(A.geometries=o),a.length>0&&(A.materials=a),c.length>0&&(A.textures=c),l.length>0&&(A.images=l),f.length>0&&(A.shapes=f),u.length>0&&(A.skeletons=u),d.length>0&&(A.animations=d),p.length>0&&(A.nodes=p)}return A.object=i,A;function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let A=0;A<t.children.length;A++){let i=t.children[A];this.add(i.clone())}return this}};Pe.DEFAULT_UP=new T(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=new T,iA=new T,ks=new T,sA=new T,sn=new T,rn=new T,Qa=new T,Fs=new T,Ns=new T,Os=new T,Hs=new se,js=new se,Js=new se,CA=class n{constructor(t=new T,e=new T,A=new T){this.a=t,this.b=e,this.c=A}static getNormal(t,e,A,i){i.subVectors(A,e),Ne.subVectors(t,e),i.cross(Ne);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,A,i,s){Ne.subVectors(i,e),iA.subVectors(A,e),ks.subVectors(t,e);let r=Ne.dot(Ne),o=Ne.dot(iA),a=Ne.dot(ks),c=iA.dot(iA),l=iA.dot(ks),f=r*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*a-o*l)*u,p=(r*l-o*a)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,A,i){return this.getBarycoord(t,e,A,i,sA)===null?!1:sA.x>=0&&sA.y>=0&&sA.x+sA.y<=1}static getInterpolation(t,e,A,i,s,r,o,a){return this.getBarycoord(t,e,A,i,sA)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,sA.x),a.addScaledVector(r,sA.y),a.addScaledVector(o,sA.z),a)}static getInterpolatedAttribute(t,e,A,i,s,r){return Hs.setScalar(0),js.setScalar(0),Js.setScalar(0),Hs.fromBufferAttribute(t,e),js.fromBufferAttribute(t,A),Js.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Hs,s.x),r.addScaledVector(js,s.y),r.addScaledVector(Js,s.z),r}static isFrontFacing(t,e,A,i){return Ne.subVectors(A,e),iA.subVectors(t,e),Ne.cross(iA).dot(i)<0}set(t,e,A){return this.a.copy(t),this.b.copy(e),this.c.copy(A),this}setFromPointsAndIndices(t,e,A,i){return this.a.copy(t[e]),this.b.copy(t[A]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,A,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,A),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ne.subVectors(this.c,this.b),iA.subVectors(this.a,this.b),Ne.cross(iA).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,A,i,s){return n.getInterpolation(t,this.a,this.b,this.c,e,A,i,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let A=this.a,i=this.b,s=this.c,r,o;sn.subVectors(i,A),rn.subVectors(s,A),Fs.subVectors(t,A);let a=sn.dot(Fs),c=rn.dot(Fs);if(a<=0&&c<=0)return e.copy(A);Ns.subVectors(t,i);let l=sn.dot(Ns),f=rn.dot(Ns);if(l>=0&&f<=l)return e.copy(i);let u=a*f-l*c;if(u<=0&&a>=0&&l<=0)return r=a/(a-l),e.copy(A).addScaledVector(sn,r);Os.subVectors(t,s);let d=sn.dot(Os),p=rn.dot(Os);if(p>=0&&d<=p)return e.copy(s);let P=d*c-a*p;if(P<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(A).addScaledVector(rn,o);let g=l*p-d*f;if(g<=0&&f-l>=0&&d-p>=0)return Qa.subVectors(s,i),o=(f-l)/(f-l+(d-p)),e.copy(i).addScaledVector(Qa,o);let h=1/(g+P+u);return r=P*h,o=u*h,e.copy(A).addScaledVector(sn,r).addScaledVector(rn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vA={h:0,s:0,l:0},di={h:0,s:0,l:0};function Ys(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,A)}set(t,e,A){if(e===void 0&&A===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,A);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Nt.toWorkingColorSpace(this,e),this}setRGB(t,e,A,i=Nt.workingColorSpace){return this.r=t,this.g=e,this.b=A,Nt.toWorkingColorSpace(this,i),this}setHSL(t,e,A,i=Nt.workingColorSpace){if(t=ko(t,1),e=ue(e,0,1),A=ue(A,0,1),e===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+e):A+e-A*e,r=2*A-s;this.r=Ys(r,s,t+1/3),this.g=Ys(r,s,t),this.b=Ys(r,s,t-1/3)}return Nt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ue){function A(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let A=Ic[t.toLowerCase()];return A!==void 0?this.setHex(A,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=lA(t.r),this.g=lA(t.g),this.b=lA(t.b),this}copyLinearToSRGB(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Nt.fromWorkingColorSpace(pe.copy(this),t),Math.round(ue(pe.r*255,0,255))*65536+Math.round(ue(pe.g*255,0,255))*256+Math.round(ue(pe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Nt.workingColorSpace){Nt.fromWorkingColorSpace(pe.copy(this),e);let A=pe.r,i=pe.g,s=pe.b,r=Math.max(A,i,s),o=Math.min(A,i,s),a,c,l=(o+r)/2;if(o===r)a=0,c=0;else{let f=r-o;switch(c=l<=.5?f/(r+o):f/(2-r-o),r){case A:a=(i-s)/f+(i<s?6:0);break;case i:a=(s-A)/f+2;break;case s:a=(A-i)/f+4;break}a/=6}return t.h=a,t.s=c,t.l=l,t}getRGB(t,e=Nt.workingColorSpace){return Nt.fromWorkingColorSpace(pe.copy(this),e),t.r=pe.r,t.g=pe.g,t.b=pe.b,t}getStyle(t=Ue){Nt.fromWorkingColorSpace(pe.copy(this),t);let e=pe.r,A=pe.g,i=pe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(t,e,A){return this.getHSL(vA),this.setHSL(vA.h+t,vA.s+e,vA.l+A)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,A){return this.r=t.r+(e.r-t.r)*A,this.g=t.g+(e.g-t.g)*A,this.b=t.b+(e.b-t.b)*A,this}lerpHSL(t,e){this.getHSL(vA),t.getHSL(di);let A=Nn(vA.h,di.h,e),i=Nn(vA.s,di.s,e),s=Nn(vA.l,di.l,e);return this.setHSL(A,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,A=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*A+s[6]*i,this.g=s[1]*e+s[4]*A+s[7]*i,this.b=s[2]*e+s[5]*A+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new Gt;Gt.NAMES=Ic;var dh=0,QA=class extends fA{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=VA(),this.name="",this.blending=dn,this.side=xA,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ar,this.blendDst=cr,this.blendEquation=RA,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ca,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=WA,this.stencilZFail=WA,this.stencilZPass=WA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let A=t[e];if(A===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[e]=A}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let A={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(t).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(t).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(t).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(t).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(t).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==dn&&(A.blending=this.blending),this.side!==xA&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==ar&&(A.blendSrc=this.blendSrc),this.blendDst!==cr&&(A.blendDst=this.blendDst),this.blendEquation!==RA&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==wn&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ca&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==WA&&(A.stencilFail=this.stencilFail),this.stencilZFail!==WA&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==WA&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,A=null;if(e!==null){let i=e.length;A=new Array(i);for(let s=0;s!==i;++s)A[s]=e[s].clone()}return this.clippingPlanes=A,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xi=class extends QA{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ae=new T,gi=new at,Me=class{constructor(t,e,A=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=A,this.usage=la,this.updateRanges=[],this.gpuType=aA,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,A){t*=this.itemSize,A*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[A+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,A=this.count;e<A;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix3(t),this.setXY(e,gi.x,gi.y);else if(this.itemSize===3)for(let e=0,A=this.count;e<A;e++)ae.fromBufferAttribute(this,e),ae.applyMatrix3(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}applyMatrix4(t){for(let e=0,A=this.count;e<A;e++)ae.fromBufferAttribute(this,e),ae.applyMatrix4(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}applyNormalMatrix(t){for(let e=0,A=this.count;e<A;e++)ae.fromBufferAttribute(this,e),ae.applyNormalMatrix(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}transformDirection(t){for(let e=0,A=this.count;e<A;e++)ae.fromBufferAttribute(this,e),ae.transformDirection(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let A=this.array[t*this.itemSize+e];return this.normalized&&(A=hn(A,this.array)),A}setComponent(t,e,A){return this.normalized&&(A=me(A,this.array)),this.array[t*this.itemSize+e]=A,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,A){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),A=me(A,this.array)),this.array[t+0]=e,this.array[t+1]=A,this}setXYZ(t,e,A,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),A=me(A,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=i,this}setXYZW(t,e,A,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),A=me(A,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==la&&(t.usage=this.usage),t}};var Vi=class extends Me{constructor(t,e,A){super(new Uint16Array(t),e,A)}};var Zi=class extends Me{constructor(t,e,A){super(new Uint32Array(t),e,A)}};var re=class extends Me{constructor(t,e,A){super(new Float32Array(t),e,A)}},gh=0,Se=new te,Xs=new Pe,on=new T,Te=new NA,zn=new NA,fe=new T,Ee=class n extends fA{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=VA(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_c(t)?Zi:Vi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,A=0){this.groups.push({start:t,count:e,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new _t().getNormalMatrix(t);A.applyNormalMatrix(s),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Se.makeRotationFromQuaternion(t),this.applyMatrix4(Se),this}rotateX(t){return Se.makeRotationX(t),this.applyMatrix4(Se),this}rotateY(t){return Se.makeRotationY(t),this.applyMatrix4(Se),this}rotateZ(t){return Se.makeRotationZ(t),this.applyMatrix4(Se),this}translate(t,e,A){return Se.makeTranslation(t,e,A),this.applyMatrix4(Se),this}scale(t,e,A){return Se.makeScale(t,e,A),this.applyMatrix4(Se),this}lookAt(t){return Xs.lookAt(t),Xs.updateMatrix(),this.applyMatrix4(Xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let A=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(A,3))}else{for(let A=0,i=e.count;A<i;A++){let s=t[A];e.setXYZ(A,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new NA);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let A=0,i=e.length;A<i;A++){let s=e[A];Te.setFromBufferAttribute(s),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,Te.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,Te.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(Te.min),this.boundingBox.expandByPoint(Te.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let A=this.boundingSphere.center;if(Te.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];zn.setFromBufferAttribute(o),this.morphTargetsRelative?(fe.addVectors(Te.min,zn.min),Te.expandByPoint(fe),fe.addVectors(Te.max,zn.max),Te.expandByPoint(fe)):(Te.expandByPoint(zn.min),Te.expandByPoint(zn.max))}Te.getCenter(A);let i=0;for(let s=0,r=t.count;s<r;s++)fe.fromBufferAttribute(t,s),i=Math.max(i,A.distanceToSquared(fe));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)fe.fromBufferAttribute(o,c),a&&(on.fromBufferAttribute(t,c),fe.add(on)),i=Math.max(i,A.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*A.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let I=0;I<A.count;I++)o[I]=new T,a[I]=new T;let c=new T,l=new T,f=new T,u=new at,d=new at,p=new at,P=new T,g=new T;function h(I,E,m){c.fromBufferAttribute(A,I),l.fromBufferAttribute(A,E),f.fromBufferAttribute(A,m),u.fromBufferAttribute(s,I),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,m),l.sub(c),f.sub(c),d.sub(u),p.sub(u);let x=1/(d.x*p.y-p.x*d.y);isFinite(x)&&(P.copy(l).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(x),g.copy(f).multiplyScalar(d.x).addScaledVector(l,-p.x).multiplyScalar(x),o[I].add(P),o[E].add(P),o[m].add(P),a[I].add(g),a[E].add(g),a[m].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,E=M.length;I<E;++I){let m=M[I],x=m.start,L=m.count;for(let R=x,O=x+L;R<O;R+=3)h(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let C=new T,B=new T,G=new T,Q=new T;function y(I){G.fromBufferAttribute(i,I),Q.copy(G);let E=o[I];C.copy(E),C.sub(G.multiplyScalar(G.dot(E))).normalize(),B.crossVectors(Q,E);let x=B.dot(a[I])<0?-1:1;r.setXYZW(I,C.x,C.y,C.z,x)}for(let I=0,E=M.length;I<E;++I){let m=M[I],x=m.start,L=m.count;for(let R=x,O=x+L;R<O;R+=3)y(t.getX(R+0)),y(t.getX(R+1)),y(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",A);else for(let u=0,d=A.count;u<d;u++)A.setXYZ(u,0,0,0);let i=new T,s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,f=new T;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),P=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,P),r.fromBufferAttribute(e,g),l.subVectors(r,s),f.subVectors(i,s),l.cross(f),o.fromBufferAttribute(A,p),a.fromBufferAttribute(A,P),c.fromBufferAttribute(A,g),o.add(l),a.add(l),c.add(l),A.setXYZ(p,o.x,o.y,o.z),A.setXYZ(P,a.x,a.y,a.z),A.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),l.subVectors(r,s),f.subVectors(i,s),l.cross(f),A.setXYZ(u+0,l.x,l.y,l.z),A.setXYZ(u+1,l.x,l.y,l.z),A.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,A=t.count;e<A;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(o,a){let c=o.array,l=o.itemSize,f=o.normalized,u=new c.constructor(a.length*l),d=0,p=0;for(let P=0,g=a.length;P<g;P++){o.isInterleavedBufferAttribute?d=a[P]*o.data.stride+o.offset:d=a[P]*l;for(let h=0;h<l;h++)u[p++]=c[d++]}return new Me(u,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,A=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=t(a,A);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let l=0,f=c.length;l<f;l++){let u=c[l],d=t(u,A);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let A=this.attributes;for(let a in A){let c=A[a];t.data.attributes[a]=c.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];l.push(d.toJSON(t.data))}l.length>0&&(i[a]=l,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let A=t.index;A!==null&&this.setIndex(A.clone(e));let i=t.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(e))}let s=t.morphAttributes;for(let c in s){let l=[],f=s[c];for(let u=0,d=f.length;u<d;u++)l.push(f[u].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,l=r.length;c<l;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ya=new te,IA=new Mn,pi=new Dn,Ta=new T,Pi=new T,mi=new T,wi=new T,Vs=new T,vi=new T,_a=new T,Bi=new T,Be=class extends Pe{constructor(t=new Ee,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){let i=e[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let A=this.geometry,i=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){vi.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=o[a],f=s[a];l!==0&&(Vs.fromBufferAttribute(f,t),r?vi.addScaledVector(Vs,l):vi.addScaledVector(Vs.sub(e),l))}e.add(vi)}return e}raycast(t,e){let A=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),pi.copy(A.boundingSphere),pi.applyMatrix4(s),IA.copy(t.ray).recast(t.near),!(pi.containsPoint(IA.origin)===!1&&(IA.intersectSphere(pi,Ta)===null||IA.origin.distanceToSquared(Ta)>(t.far-t.near)**2))&&(ya.copy(s).invert(),IA.copy(t.ray).applyMatrix4(ya),!(A.boundingBox!==null&&IA.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(t,e,IA)))}_computeIntersections(t,e,A){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,P=u.length;p<P;p++){let g=u[p],h=r[g.materialIndex],M=Math.max(g.start,d.start),C=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let B=M,G=C;B<G;B+=3){let Q=o.getX(B),y=o.getX(B+1),I=o.getX(B+2);i=Ei(this,h,t,A,c,l,f,Q,y,I),i&&(i.faceIndex=Math.floor(B/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),P=Math.min(o.count,d.start+d.count);for(let g=p,h=P;g<h;g+=3){let M=o.getX(g),C=o.getX(g+1),B=o.getX(g+2);i=Ei(this,r,t,A,c,l,f,M,C,B),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,P=u.length;p<P;p++){let g=u[p],h=r[g.materialIndex],M=Math.max(g.start,d.start),C=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let B=M,G=C;B<G;B+=3){let Q=B,y=B+1,I=B+2;i=Ei(this,h,t,A,c,l,f,Q,y,I),i&&(i.faceIndex=Math.floor(B/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),P=Math.min(a.count,d.start+d.count);for(let g=p,h=P;g<h;g+=3){let M=g,C=g+1,B=g+2;i=Ei(this,r,t,A,c,l,f,M,C,B),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function ph(n,t,e,A,i,s,r,o){let a;if(t.side===De?a=A.intersectTriangle(r,s,i,!0,o):a=A.intersectTriangle(i,s,r,t.side===xA,o),a===null)return null;Bi.copy(o),Bi.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bi);return c<e.near||c>e.far?null:{distance:c,point:Bi.clone(),object:n}}function Ei(n,t,e,A,i,s,r,o,a,c){n.getVertexPosition(o,Pi),n.getVertexPosition(a,mi),n.getVertexPosition(c,wi);let l=ph(n,t,e,A,Pi,mi,wi,_a);if(l){let f=new T;CA.getBarycoord(_a,Pi,mi,wi,f),i&&(l.uv=CA.getInterpolatedAttribute(i,o,a,c,f,new at)),s&&(l.uv1=CA.getInterpolatedAttribute(s,o,a,c,f,new at)),r&&(l.normal=CA.getInterpolatedAttribute(r,o,a,c,f,new T),l.normal.dot(A.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:a,c,normal:new T,materialIndex:0};CA.getNormal(Pi,mi,wi,u.normal),l.face=u,l.barycoord=f}return l}var OA=class n extends Ee{constructor(t=1,e=1,A=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:A,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],f=[],u=0,d=0;p("z","y","x",-1,-1,A,e,t,r,s,0),p("z","y","x",1,-1,A,e,-t,r,s,1),p("x","z","y",1,1,t,A,e,i,r,2),p("x","z","y",1,-1,t,A,-e,i,r,3),p("x","y","z",1,-1,t,e,A,i,s,4),p("x","y","z",-1,-1,t,e,-A,i,s,5),this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(f,2));function p(P,g,h,M,C,B,G,Q,y,I,E){let m=B/y,x=G/I,L=B/2,R=G/2,O=Q/2,J=y+1,N=I+1,q=0,j=0,nt=new T;for(let lt=0;lt<N;lt++){let vt=lt*x-R;for(let Ut=0;Ut<J;Ut++){let Vt=Ut*m-L;nt[P]=Vt*M,nt[g]=vt*C,nt[h]=O,c.push(nt.x,nt.y,nt.z),nt[P]=0,nt[g]=0,nt[h]=Q>0?1:-1,l.push(nt.x,nt.y,nt.z),f.push(Ut/y),f.push(1-lt/I),q+=1}}for(let lt=0;lt<I;lt++)for(let vt=0;vt<y;vt++){let Ut=u+vt+J*lt,Vt=u+vt+J*(lt+1),X=u+(vt+1)+J*(lt+1),tt=u+(vt+1)+J*lt;a.push(Ut,Vt,tt),a.push(Vt,X,tt),j+=6}o.addGroup(d,j,E),d+=j,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xn(n){let t={};for(let e in n){t[e]={};for(let A in n[e]){let i=n[e][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][A]=null):t[e][A]=i.clone():Array.isArray(i)?t[e][A]=i.slice():t[e][A]=i}}return t}function we(n){let t={};for(let e=0;e<n.length;e++){let A=xn(n[e]);for(let i in A)t[i]=A[i]}return t}function Ph(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Nt.workingColorSpace}var mh={clone:xn,merge:we},wh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends QA{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wh,this.fragmentShader=vh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xn(t.uniforms),this.uniformsGroups=Ph(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(e.extensions=A),e}},Wi=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=cA}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},BA=new T,Ia=new at,Sa=new at,ve=class extends Wi{constructor(t=50,e=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,A){BA.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(BA.x,BA.y).multiplyScalar(-t/BA.z),BA.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(BA.x,BA.y).multiplyScalar(-t/BA.z)}getViewSize(t,e){return this.getViewBounds(t,Ia,Sa),e.subVectors(Sa,Ia)}setViewOffset(t,e,A,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pn*.5*this.fov)/this.zoom,A=2*e,i=this.aspect*A,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/a,e-=r.offsetY*A/c,i*=r.width/a,A*=r.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-A,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},an=-90,cn=1,Kr=class extends Pe{constructor(t,e,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ve(an,cn,t,e);i.layers=this.layers,this.add(i);let s=new ve(an,cn,t,e);s.layers=this.layers,this.add(s);let r=new ve(an,cn,t,e);r.layers=this.layers,this.add(r);let o=new ve(an,cn,t,e);o.layers=this.layers,this.add(o);let a=new ve(an,cn,t,e);a.layers=this.layers,this.add(a);let c=new ve(an,cn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[A,i,s,r,o,a]=e;for(let c of e)this.remove(c);if(t===cA)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Oi)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,c,l]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let P=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,t.setRenderTarget(A,0,i),t.render(e,s),t.setRenderTarget(A,1,i),t.render(e,r),t.setRenderTarget(A,2,i),t.render(e,o),t.setRenderTarget(A,3,i),t.render(e,a),t.setRenderTarget(A,4,i),t.render(e,c),A.texture.generateMipmaps=P,t.setRenderTarget(A,5,i),t.render(e,l),t.setRenderTarget(f,u,d),t.xr.enabled=p,A.texture.needsPMREMUpdate=!0}},Ki=class extends be{constructor(t,e,A,i,s,r,o,a,c,l){t=t!==void 0?t:[],e=e!==void 0?e:vn,super(t,e,A,i,s,r,o,a,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends uA{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let A={width:t,height:t,depth:1},i=[A,A,A,A,A,A];this.texture=new Ki(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new OA(5,5,5),s=new qe({name:"CubemapFromEquirect",uniforms:xn(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:De,blending:DA});s.uniforms.tEquirect.value=e;let r=new Be(i,s),o=e.minFilter;return e.minFilter===kA&&(e.minFilter=Ze),new Kr(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,A,i){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,A,i);t.setRenderTarget(s)}},Zs=new T,Bh=new T,Eh=new _t,Oe=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,A,i){return this.normal.set(t,e,A),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,A){let i=Zs.subVectors(A,e).cross(Bh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let A=t.delta(Zs),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(A,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),A=this.distanceToPoint(t.end);return e<0&&A>0||A<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let A=e||Eh.getNormalMatrix(t),i=this.coplanarPoint(Zs).applyMatrix4(t),s=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},SA=new Dn,Ci=new T,Vn=class{constructor(t=new Oe,e=new Oe,A=new Oe,i=new Oe,s=new Oe,r=new Oe){this.planes=[t,e,A,i,s,r]}set(t,e,A,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(A),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let A=0;A<6;A++)e[A].copy(t.planes[A]);return this}setFromProjectionMatrix(t,e=cA){let A=this.planes,i=t.elements,s=i[0],r=i[1],o=i[2],a=i[3],c=i[4],l=i[5],f=i[6],u=i[7],d=i[8],p=i[9],P=i[10],g=i[11],h=i[12],M=i[13],C=i[14],B=i[15];if(A[0].setComponents(a-s,u-c,g-d,B-h).normalize(),A[1].setComponents(a+s,u+c,g+d,B+h).normalize(),A[2].setComponents(a+r,u+l,g+p,B+M).normalize(),A[3].setComponents(a-r,u-l,g-p,B-M).normalize(),A[4].setComponents(a-o,u-f,g-P,B-C).normalize(),e===cA)A[5].setComponents(a+o,u+f,g+P,B+C).normalize();else if(e===Oi)A[5].setComponents(o,f,P,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),SA.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),SA.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(SA)}intersectsSprite(t){return SA.center.set(0,0,0),SA.radius=.7071067811865476,SA.applyMatrix4(t.matrixWorld),this.intersectsSphere(SA)}intersectsSphere(t){let e=this.planes,A=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(A)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let A=0;A<6;A++){let i=e[A];if(Ci.x=i.normal.x>0?t.max.x:t.min.x,Ci.y=i.normal.y>0?t.max.y:t.min.y,Ci.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ci)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let A=0;A<6;A++)if(e[A].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uc(){let n=null,t=!1,e=null,A=null;function i(s,r){e(s,r),A=n.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(A=n.requestAnimationFrame(i),t=!0)},stop:function(){n.cancelAnimationFrame(A),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Ch(n){let t=new WeakMap;function e(o,a){let c=o.array,l=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(a,u),n.bufferData(a,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,a,c){let l=a.array,f=a.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,l);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],P=f[d];P.start<=p.start+p.count+1?p.count=Math.max(p.count,P.start+P.count-p.start):(++u,f[u]=P)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let P=f[d];n.bufferSubData(c,P.start*l.BYTES_PER_ELEMENT,l,P.start,P.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let a=t.get(o);a&&(n.deleteBuffer(a.buffer),t.delete(o))}function r(o,a){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,a));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(c.buffer,o,a),c.version=o.version}}return{get:i,remove:s,update:r}}var qi=class n extends Ee{constructor(t=1,e=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:A,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(A),a=Math.floor(i),c=o+1,l=a+1,f=t/o,u=e/a,d=[],p=[],P=[],g=[];for(let h=0;h<l;h++){let M=h*u-r;for(let C=0;C<c;C++){let B=C*f-s;p.push(B,-M,0),P.push(0,0,1),g.push(C/o),g.push(1-h/a)}}for(let h=0;h<a;h++)for(let M=0;M<o;M++){let C=M+c*h,B=M+c*(h+1),G=M+1+c*(h+1),Q=M+1+c*h;d.push(C,B,Q),d.push(B,G,Q)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(P,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Dh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mh=`#ifdef USE_ALPHAHASH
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
#endif`,xh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Th=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_h=`#ifdef USE_AOMAP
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
#endif`,Ih=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sh=`#ifdef USE_BATCHING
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
#endif`,Uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zh=`#ifdef USE_IRIDESCENCE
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
#endif`,Lh=`#ifdef USE_BUMPMAP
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
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xh=`#define PI 3.141592653589793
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
} // validated`,Vh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zh=`vec3 transformedNormal = objectNormal;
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
#endif`,Wh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Cf=`struct PhysicalMaterial {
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
}`,Df=`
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bf=`#if defined( USE_POINTS_UV )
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
#endif`,Gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,Vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Au=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,su=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ou=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cu=`float getShadowMask() {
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
}`,lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,fu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uu=`#ifdef USE_SKINNING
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
#endif`,du=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mu=`#ifdef USE_TRANSMISSION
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
#endif`,wu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Du=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mu=`uniform sampler2D t2D;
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
}`,xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_u=`#include <common>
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
}`,Iu=`#if DEPTH_PACKING == 3200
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
}`,Su=`#define DISTANCE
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
}`,Uu=`#define DISTANCE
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
}`,bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`uniform float scale;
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
}`,zu=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,ku=`uniform vec3 diffuse;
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
}`,Fu=`#define LAMBERT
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
}`,Nu=`#define LAMBERT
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
}`,Ou=`#define MATCAP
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
}`,Hu=`#define MATCAP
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
}`,ju=`#define NORMAL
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
}`,Ju=`#define NORMAL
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
}`,Yu=`#define PHONG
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
}`,Xu=`#define PHONG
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
}`,Vu=`#define STANDARD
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
}`,Zu=`#define STANDARD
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
}`,Wu=`#define TOON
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
}`,Ku=`#define TOON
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
}`,qu=`uniform float size;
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
}`,$u=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,ed=`uniform vec3 color;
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
}`,Ad=`uniform float rotation;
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
}`,nd=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Dh,alphahash_pars_fragment:Mh,alphamap_fragment:xh,alphamap_pars_fragment:Qh,alphatest_fragment:yh,alphatest_pars_fragment:Th,aomap_fragment:_h,aomap_pars_fragment:Ih,batching_pars_vertex:Sh,batching_vertex:Uh,begin_vertex:bh,beginnormal_vertex:Gh,bsdfs:Rh,iridescence_fragment:zh,bumpmap_pars_fragment:Lh,clipping_planes_fragment:kh,clipping_planes_pars_fragment:Fh,clipping_planes_pars_vertex:Nh,clipping_planes_vertex:Oh,color_fragment:Hh,color_pars_fragment:jh,color_pars_vertex:Jh,color_vertex:Yh,common:Xh,cube_uv_reflection_fragment:Vh,defaultnormal_vertex:Zh,displacementmap_pars_vertex:Wh,displacementmap_vertex:Kh,emissivemap_fragment:qh,emissivemap_pars_fragment:$h,colorspace_fragment:tf,colorspace_pars_fragment:ef,envmap_fragment:Af,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:Pf,envmap_vertex:of,fog_vertex:af,fog_pars_vertex:cf,fog_fragment:lf,fog_pars_fragment:hf,gradientmap_pars_fragment:ff,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:gf,lights_pars_begin:pf,lights_toon_fragment:mf,lights_toon_pars_fragment:wf,lights_phong_fragment:vf,lights_phong_pars_fragment:Bf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Cf,lights_fragment_begin:Df,lights_fragment_maps:Mf,lights_fragment_end:xf,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:_f,map_fragment:If,map_pars_fragment:Sf,map_particle_fragment:Uf,map_particle_pars_fragment:bf,metalnessmap_fragment:Gf,metalnessmap_pars_fragment:Rf,morphinstance_vertex:zf,morphcolor_vertex:Lf,morphnormal_vertex:kf,morphtarget_pars_vertex:Ff,morphtarget_vertex:Nf,normal_fragment_begin:Of,normal_fragment_maps:Hf,normal_pars_fragment:jf,normal_pars_vertex:Jf,normal_vertex:Yf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:Vf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Kf,opaque_fragment:qf,packing:$f,premultiplied_alpha_fragment:tu,project_vertex:eu,dithering_fragment:Au,dithering_pars_fragment:nu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:su,shadowmap_pars_fragment:ru,shadowmap_pars_vertex:ou,shadowmap_vertex:au,shadowmask_pars_fragment:cu,skinbase_vertex:lu,skinning_pars_vertex:hu,skinning_vertex:fu,skinnormal_vertex:uu,specularmap_fragment:du,specularmap_pars_fragment:gu,tonemapping_fragment:pu,tonemapping_pars_fragment:Pu,transmission_fragment:mu,transmission_pars_fragment:wu,uv_pars_fragment:vu,uv_pars_vertex:Bu,uv_vertex:Eu,worldpos_vertex:Cu,background_vert:Du,background_frag:Mu,backgroundCube_vert:xu,backgroundCube_frag:Qu,cube_vert:yu,cube_frag:Tu,depth_vert:_u,depth_frag:Iu,distanceRGBA_vert:Su,distanceRGBA_frag:Uu,equirect_vert:bu,equirect_frag:Gu,linedashed_vert:Ru,linedashed_frag:zu,meshbasic_vert:Lu,meshbasic_frag:ku,meshlambert_vert:Fu,meshlambert_frag:Nu,meshmatcap_vert:Ou,meshmatcap_frag:Hu,meshnormal_vert:ju,meshnormal_frag:Ju,meshphong_vert:Yu,meshphong_frag:Xu,meshphysical_vert:Vu,meshphysical_frag:Zu,meshtoon_vert:Wu,meshtoon_frag:Ku,points_vert:qu,points_frag:$u,shadow_vert:td,shadow_frag:ed,sprite_vert:Ad,sprite_frag:nd},et={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Ve={basic:{uniforms:we([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:we([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:we([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:we([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:we([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:we([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:we([et.points,et.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:we([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:we([et.common,et.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:we([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:we([et.sprite,et.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:we([et.common,et.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:we([et.lights,et.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Ve.physical={uniforms:we([Ve.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Di={r:0,b:0,g:0},UA=new Ke,id=new te;function sd(n,t,e,A,i,s,r){let o=new Gt(0),a=s===!0?0:1,c,l,f=null,u=0,d=null;function p(M){let C=M.isScene===!0?M.background:null;return C&&C.isTexture&&(C=(M.backgroundBlurriness>0?e:t).get(C)),C}function P(M){let C=!1,B=p(M);B===null?h(o,a):B&&B.isColor&&(h(B,1),C=!0);let G=n.xr.getEnvironmentBlendMode();G==="additive"?A.buffers.color.setClear(0,0,0,1,r):G==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,C){let B=p(C);B&&(B.isCubeTexture||B.mapping===vs)?(l===void 0&&(l=new Be(new OA(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:xn(Ve.backgroundCube.uniforms),vertexShader:Ve.backgroundCube.vertexShader,fragmentShader:Ve.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(G,Q,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),UA.copy(C.backgroundRotation),UA.x*=-1,UA.y*=-1,UA.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(UA.y*=-1,UA.z*=-1),l.material.uniforms.envMap.value=B,l.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(id.makeRotationFromEuler(UA)),l.material.toneMapped=Nt.getTransfer(B.colorSpace)!==Yt,(f!==B||u!==B.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=B,u=B.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):B&&B.isTexture&&(c===void 0&&(c=new Be(new qi(2,2),new qe({name:"BackgroundMaterial",uniforms:xn(Ve.background.uniforms),vertexShader:Ve.background.vertexShader,fragmentShader:Ve.background.fragmentShader,side:xA,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=B,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(B.colorSpace)!==Yt,B.matrixAutoUpdate===!0&&B.updateMatrix(),c.material.uniforms.uvTransform.value.copy(B.matrix),(f!==B||u!==B.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=B,u=B.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,C){M.getRGB(Di,Sc(n)),A.buffers.color.setClear(Di.r,Di.g,Di.b,C,r)}return{getClearColor:function(){return o},setClearColor:function(M,C=1){o.set(M),a=C,h(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,h(o,a)},render:P,addToRenderList:g}}function rd(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=u(null),s=i,r=!1;function o(m,x,L,R,O){let J=!1,N=f(R,L,x);s!==N&&(s=N,c(s.object)),J=d(m,R,L,O),J&&p(m,R,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,B(m,x,L,R),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function a(){return n.createVertexArray()}function c(m){return n.bindVertexArray(m)}function l(m){return n.deleteVertexArray(m)}function f(m,x,L){let R=L.wireframe===!0,O=A[m.id];O===void 0&&(O={},A[m.id]=O);let J=O[x.id];J===void 0&&(J={},O[x.id]=J);let N=J[R];return N===void 0&&(N=u(a()),J[R]=N),N}function u(m){let x=[],L=[],R=[];for(let O=0;O<e;O++)x[O]=0,L[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:L,attributeDivisors:R,object:m,attributes:{},index:null}}function d(m,x,L,R){let O=s.attributes,J=x.attributes,N=0,q=L.getAttributes();for(let j in q)if(q[j].location>=0){let lt=O[j],vt=J[j];if(vt===void 0&&(j==="instanceMatrix"&&m.instanceMatrix&&(vt=m.instanceMatrix),j==="instanceColor"&&m.instanceColor&&(vt=m.instanceColor)),lt===void 0||lt.attribute!==vt||vt&&lt.data!==vt.data)return!0;N++}return s.attributesNum!==N||s.index!==R}function p(m,x,L,R){let O={},J=x.attributes,N=0,q=L.getAttributes();for(let j in q)if(q[j].location>=0){let lt=J[j];lt===void 0&&(j==="instanceMatrix"&&m.instanceMatrix&&(lt=m.instanceMatrix),j==="instanceColor"&&m.instanceColor&&(lt=m.instanceColor));let vt={};vt.attribute=lt,lt&&lt.data&&(vt.data=lt.data),O[j]=vt,N++}s.attributes=O,s.attributesNum=N,s.index=R}function P(){let m=s.newAttributes;for(let x=0,L=m.length;x<L;x++)m[x]=0}function g(m){h(m,0)}function h(m,x){let L=s.newAttributes,R=s.enabledAttributes,O=s.attributeDivisors;L[m]=1,R[m]===0&&(n.enableVertexAttribArray(m),R[m]=1),O[m]!==x&&(n.vertexAttribDivisor(m,x),O[m]=x)}function M(){let m=s.newAttributes,x=s.enabledAttributes;for(let L=0,R=x.length;L<R;L++)x[L]!==m[L]&&(n.disableVertexAttribArray(L),x[L]=0)}function C(m,x,L,R,O,J,N){N===!0?n.vertexAttribIPointer(m,x,L,O,J):n.vertexAttribPointer(m,x,L,R,O,J)}function B(m,x,L,R){P();let O=R.attributes,J=L.getAttributes(),N=x.defaultAttributeValues;for(let q in J){let j=J[q];if(j.location>=0){let nt=O[q];if(nt===void 0&&(q==="instanceMatrix"&&m.instanceMatrix&&(nt=m.instanceMatrix),q==="instanceColor"&&m.instanceColor&&(nt=m.instanceColor)),nt!==void 0){let lt=nt.normalized,vt=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;let Vt=Ut.buffer,X=Ut.type,tt=Ut.bytesPerElement,Pt=X===n.INT||X===n.UNSIGNED_INT||nt.gpuType===Uo;if(nt.isInterleavedBufferAttribute){let it=nt.data,Dt=it.stride,Qt=nt.offset;if(it.isInstancedInterleavedBuffer){for(let bt=0;bt<j.locationSize;bt++)h(j.location+bt,it.meshPerAttribute);m.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let bt=0;bt<j.locationSize;bt++)g(j.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let bt=0;bt<j.locationSize;bt++)C(j.location+bt,vt/j.locationSize,X,lt,Dt*tt,(Qt+vt/j.locationSize*bt)*tt,Pt)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<j.locationSize;it++)h(j.location+it,nt.meshPerAttribute);m.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<j.locationSize;it++)g(j.location+it);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let it=0;it<j.locationSize;it++)C(j.location+it,vt/j.locationSize,X,lt,vt*tt,vt/j.locationSize*it*tt,Pt)}}else if(N!==void 0){let lt=N[q];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(j.location,lt);break;case 3:n.vertexAttrib3fv(j.location,lt);break;case 4:n.vertexAttrib4fv(j.location,lt);break;default:n.vertexAttrib1fv(j.location,lt)}}}}M()}function G(){I();for(let m in A){let x=A[m];for(let L in x){let R=x[L];for(let O in R)l(R[O].object),delete R[O];delete x[L]}delete A[m]}}function Q(m){if(A[m.id]===void 0)return;let x=A[m.id];for(let L in x){let R=x[L];for(let O in R)l(R[O].object),delete R[O];delete x[L]}delete A[m.id]}function y(m){for(let x in A){let L=A[x];if(L[m.id]===void 0)continue;let R=L[m.id];for(let O in R)l(R[O].object),delete R[O];delete L[m.id]}}function I(){E(),r=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:G,releaseStatesOfGeometry:Q,releaseStatesOfProgram:y,initAttributes:P,enableAttribute:g,disableUnusedAttributes:M}}function od(n,t,e){let A;function i(c){A=c}function s(c,l){n.drawArrays(A,c,l),e.update(l,A,1)}function r(c,l,f){f!==0&&(n.drawArraysInstanced(A,c,l,f),e.update(l,A,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,c,0,l,0,f);let d=0;for(let p=0;p<f;p++)d+=l[p];e.update(d,A,1)}function a(c,l,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)r(c[p],l[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(A,c,0,l,0,u,0,f);let p=0;for(let P=0;P<f;P++)p+=l[P]*u[P];e.update(p,A,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=a}function ad(n,t,e,A){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(y){return!(y!==He&&A.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let I=y===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==hA&&A.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==aA&&!I)}function a(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=a(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),B=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=p>0,Q=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:P,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:B,vertexTextures:G,maxSamples:Q}}function cd(n){let t=this,e=null,A=0,i=!1,s=!1,r=new Oe,o=new _t,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||A!==0||i;return i=u,A=f.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=l(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,P=f.clipIntersection,g=f.clipShadows,h=n.get(f);if(!i||p===null||p.length===0||s&&!g)s?l(null):c();else{let M=s?0:A,C=M*4,B=h.clippingState||null;a.value=B,B=l(p,u,C,d);for(let G=0;G!==C;++G)B[G]=e[G];h.clippingState=B,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=A>0),t.numPlanes=A,t.numIntersection=0}function l(f,u,d,p){let P=f!==null?f.length:0,g=null;if(P!==0){if(g=a.value,p!==!0||g===null){let h=d+P*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<h)&&(g=new Float32Array(h));for(let C=0,B=d;C!==P;++C,B+=4)r.copy(f[C]).applyMatrix4(M,o),r.normal.toArray(g,B),g[B+3]=r.constant}a.value=g,a.needsUpdate=!0}return t.numPlanes=P,t.numIntersection=0,g}}function ld(n){let t=new WeakMap;function e(r,o){return o===Pr?r.mapping=vn:o===mr&&(r.mapping=Bn),r}function A(r){if(r&&r.isTexture){let o=r.mapping;if(o===Pr||o===mr)if(t.has(r)){let a=t.get(r).texture;return e(a,r.mapping)}else{let a=r.image;if(a&&a.height>0){let c=new qr(a.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let a=t.get(o);a!==void 0&&(t.delete(o),a.dispose())}function s(){t=new WeakMap}return{get:A,dispose:s}}var $i=class extends Wi{constructor(t=-1,e=1,A=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=A,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,A,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=A-t,r=A+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=l*this.view.offsetY,a=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fn=4,Ua=[.125,.215,.35,.446,.526,.582],zA=20,Ws=new $i,ba=new Gt,Ks=null,qs=0,$s=0,tr=!1,GA=(1+Math.sqrt(5))/2,ln=1/GA,Ga=[new T(-GA,ln,0),new T(GA,ln,0),new T(-ln,0,GA),new T(ln,0,GA),new T(0,GA,-ln),new T(0,GA,ln),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],ts=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,A=.1,i=100){Ks=this._renderer.getRenderTarget(),qs=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,A,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=La(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=za(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ks,qs,$s),this._renderer.xr.enabled=tr,t.scissorTest=!1,Mi(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vn||t.mapping===Bn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ks=this._renderer.getRenderTarget(),qs=this._renderer.getActiveCubeFace(),$s=this._renderer.getActiveMipmapLevel(),tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=e||this._allocateTargets();return this._textureToCubeUV(t,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,A={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Ai,format:He,colorSpace:Tn,depthBuffer:!1},i=Ra(t,e,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ra(t,e,A);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hd(s)),this._blurMaterial=fd(s,t,e)}return i}_compileMaterial(t){let e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,Ws)}_sceneToCubeUV(t,e,A,i){let o=new ve(90,1,e,A),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,u=l.toneMapping;l.getClearColor(ba),l.toneMapping=MA,l.autoClear=!1;let d=new Xi({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),p=new Be(new OA,d),P=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,P=!0):(d.color.copy(ba),P=!0);for(let h=0;h<6;h++){let M=h%3;M===0?(o.up.set(0,a[h],0),o.lookAt(c[h],0,0)):M===1?(o.up.set(0,0,a[h]),o.lookAt(0,c[h],0)):(o.up.set(0,a[h],0),o.lookAt(0,0,c[h]));let C=this._cubeSize;Mi(i,M*C,h>2?C:0,C,C),l.setRenderTarget(i),P&&l.render(p,o),l.render(t,o)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=f,t.background=g}_textureToCubeUV(t,e){let A=this._renderer,i=t.mapping===vn||t.mapping===Bn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=La()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=za());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Be(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let a=this._cubeSize;Mi(e,0,0,3*a,2*a),A.setRenderTarget(e),A.render(r,Ws)}_applyPMREM(t){let e=this._renderer,A=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ga[(i-s-1)%Ga.length];this._blur(t,s-1,s,r,o)}e.autoClear=A}_blur(t,e,A,i,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,A,i,"latitudinal",s),this._halfBlur(r,t,A,A,i,"longitudinal",s)}_halfBlur(t,e,A,i,s,r,o){let a=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,f=new Be(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[A]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zA-1),P=s/p,g=isFinite(s)?1+Math.floor(l*P):zA;g>zA&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zA}`);let h=[],M=0;for(let y=0;y<zA;++y){let I=y/P,E=Math.exp(-I*I/2);h.push(E),y===0?M+=E:y<g&&(M+=2*E)}for(let y=0;y<h.length;y++)h[y]=h[y]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=h,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:C}=this;u.dTheta.value=p,u.mipInt.value=C-A;let B=this._sizeLods[i],G=3*B*(i>C-fn?i-C+fn:0),Q=4*(this._cubeSize-B);Mi(e,G,Q,3*B,2*B),a.setRenderTarget(e),a.render(f,Ws)}};function hd(n){let t=[],e=[],A=[],i=n,s=n-fn+1+Ua.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let a=1/o;r>n-fn?a=Ua[r-n+fn-1]:r===0&&(a=0),A.push(a);let c=1/(o-2),l=-c,f=1+c,u=[l,l,f,l,f,f,l,l,f,f,l,f],d=6,p=6,P=3,g=2,h=1,M=new Float32Array(P*p*d),C=new Float32Array(g*p*d),B=new Float32Array(h*p*d);for(let Q=0;Q<d;Q++){let y=Q%3*2/3-1,I=Q>2?0:-1,E=[y,I,0,y+2/3,I,0,y+2/3,I+1,0,y,I,0,y+2/3,I+1,0,y,I+1,0];M.set(E,P*p*Q),C.set(u,g*p*Q);let m=[Q,Q,Q,Q,Q,Q];B.set(m,h*p*Q)}let G=new Ee;G.setAttribute("position",new Me(M,P)),G.setAttribute("uv",new Me(C,g)),G.setAttribute("faceIndex",new Me(B,h)),t.push(G),i>fn&&i--}return{lodPlanes:t,sizeLods:e,sigmas:A}}function Ra(n,t,e){let A=new uA(n,t,e);return A.texture.mapping=vs,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function Mi(n,t,e,A,i){n.viewport.set(t,e,A,i),n.scissor.set(t,e,A,i)}function fd(n,t,e){let A=new Float32Array(zA),i=new T(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:zA,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:DA,depthTest:!1,depthWrite:!1})}function za(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:DA,depthTest:!1,depthWrite:!1})}function La(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:DA,depthTest:!1,depthWrite:!1})}function Fo(){return`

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
	`}function ud(n){let t=new WeakMap,e=null;function A(o){if(o&&o.isTexture){let a=o.mapping,c=a===Pr||a===mr,l=a===vn||a===Bn;if(c||l){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ts(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||l&&d&&i(d)?(e===null&&(e=new ts(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function i(o){let a=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&a++;return a===c}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:A,dispose:r}}function dd(n){let t={};function e(A){if(t[A]!==void 0)return t[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return t[A]=i,i}return{has:function(A){return e(A)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(A){let i=e(A);return i===null&&kn("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function gd(n,t,e,A){let i={},s=new WeakMap;function r(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let P=u.morphAttributes[p];for(let g=0,h=P.length;g<h;g++)t.remove(P[g])}u.removeEventListener("dispose",r),delete i[u.id];let d=s.get(u);d&&(t.remove(d),s.delete(u)),A.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function a(f){let u=f.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let P=d[p];for(let g=0,h=P.length;g<h;g++)t.update(P[g],n.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,P=0;if(d!==null){let M=d.array;P=d.version;for(let C=0,B=M.length;C<B;C+=3){let G=M[C+0],Q=M[C+1],y=M[C+2];u.push(G,Q,Q,y,y,G)}}else if(p!==void 0){let M=p.array;P=p.version;for(let C=0,B=M.length/3-1;C<B;C+=3){let G=C+0,Q=C+1,y=C+2;u.push(G,Q,Q,y,y,G)}}else return;let g=new(_c(u)?Zi:Vi)(u,1);g.version=P;let h=s.get(f);h&&t.remove(h),s.set(f,g)}function l(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:a,getWireframeAttribute:l}}function pd(n,t,e){let A;function i(u){A=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function a(u,d){n.drawElements(A,d,s,u*r),e.update(d,A,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(A,d,s,u*r,p),e.update(d,A,p))}function l(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,d,0,s,u,0,p);let g=0;for(let h=0;h<p;h++)g+=d[h];e.update(g,A,1)}function f(u,d,p,P){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<u.length;h++)c(u[h]/r,d[h],P[h]);else{g.multiDrawElementsInstancedWEBGL(A,d,0,s,u,0,P,0,p);let h=0;for(let M=0;M<p;M++)h+=d[M]*P[M];e.update(h,A,1)}}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function Pd(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:A}}function md(n,t,e){let A=new WeakMap,i=new se;function s(r,o,a){let c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=l!==void 0?l.length:0,u=A.get(o);if(u===void 0||u.count!==f){let E=function(){y.dispose(),A.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,P=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;d===!0&&(C=1),p===!0&&(C=2),P===!0&&(C=3);let B=o.attributes.position.count*C,G=1;B>t.maxTextureSize&&(G=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);let Q=new Float32Array(B*G*4*f),y=new Ji(Q,B,G,f);y.type=aA,y.needsUpdate=!0;let I=C*4;for(let m=0;m<f;m++){let x=g[m],L=h[m],R=M[m],O=B*G*4*m;for(let J=0;J<x.count;J++){let N=J*I;d===!0&&(i.fromBufferAttribute(x,J),Q[O+N+0]=i.x,Q[O+N+1]=i.y,Q[O+N+2]=i.z,Q[O+N+3]=0),p===!0&&(i.fromBufferAttribute(L,J),Q[O+N+4]=i.x,Q[O+N+5]=i.y,Q[O+N+6]=i.z,Q[O+N+7]=0),P===!0&&(i.fromBufferAttribute(R,J),Q[O+N+8]=i.x,Q[O+N+9]=i.y,Q[O+N+10]=i.z,Q[O+N+11]=R.itemSize===4?i.w:1)}}u={count:f,texture:y,size:new at(B,G)},A.set(o,u),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let d=0;for(let P=0;P<c.length;P++)d+=c[P];let p=o.morphTargetsRelative?1:1-d;a.getUniforms().setValue(n,"morphTargetBaseInfluence",p),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function wd(n,t,e,A){let i=new WeakMap;function s(a){let c=A.render.frame,l=a.geometry,f=t.get(a,l);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),i.get(a)!==c&&(e.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){let u=a.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function r(){i=new WeakMap}function o(a){let c=a.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}var es=class extends be{constructor(t,e,A,i,s,r,o,a,c,l=gn){if(l!==gn&&l!==Cn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");A===void 0&&l===gn&&(A=FA),A===void 0&&l===Cn&&(A=En),super(null,i,s,r,o,a,l,A,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=a!==void 0?a:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bc=new be,ka=new es(1,1),Gc=new Ji,Rc=new Wr,zc=new Ki,Fa=[],Na=[],Oa=new Float32Array(16),Ha=new Float32Array(9),ja=new Float32Array(4);function _n(n,t,e){let A=n[0];if(A<=0||A>0)return n;let i=t*e,s=Fa[i];if(s===void 0&&(s=new Float32Array(i),Fa[i]=s),t!==0){A.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(s,o)}return s}function ce(n,t){if(n.length!==t.length)return!1;for(let e=0,A=n.length;e<A;e++)if(n[e]!==t[e])return!1;return!0}function le(n,t){for(let e=0,A=t.length;e<A;e++)n[e]=t[e]}function Es(n,t){let e=Na[t];e===void 0&&(e=new Int32Array(t),Na[t]=e);for(let A=0;A!==t;++A)e[A]=n.allocateTextureUnit();return e}function vd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;n.uniform2fv(this.addr,t),le(e,t)}}function Ed(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ce(e,t))return;n.uniform3fv(this.addr,t),le(e,t)}}function Cd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;n.uniform4fv(this.addr,t),le(e,t)}}function Dd(n,t){let e=this.cache,A=t.elements;if(A===void 0){if(ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),le(e,t)}else{if(ce(e,A))return;ja.set(A),n.uniformMatrix2fv(this.addr,!1,ja),le(e,A)}}function Md(n,t){let e=this.cache,A=t.elements;if(A===void 0){if(ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),le(e,t)}else{if(ce(e,A))return;Ha.set(A),n.uniformMatrix3fv(this.addr,!1,Ha),le(e,A)}}function xd(n,t){let e=this.cache,A=t.elements;if(A===void 0){if(ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),le(e,t)}else{if(ce(e,A))return;Oa.set(A),n.uniformMatrix4fv(this.addr,!1,Oa),le(e,A)}}function Qd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;n.uniform2iv(this.addr,t),le(e,t)}}function Td(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;n.uniform3iv(this.addr,t),le(e,t)}}function _d(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;n.uniform4iv(this.addr,t),le(e,t)}}function Id(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;n.uniform2uiv(this.addr,t),le(e,t)}}function Ud(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;n.uniform3uiv(this.addr,t),le(e,t)}}function bd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;n.uniform4uiv(this.addr,t),le(e,t)}}function Gd(n,t,e){let A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(ka.compareFunction=yc,s=ka):s=bc,e.setTexture2D(t||s,i)}function Rd(n,t,e){let A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),e.setTexture3D(t||Rc,i)}function zd(n,t,e){let A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),e.setTextureCube(t||zc,i)}function Ld(n,t,e){let A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),e.setTexture2DArray(t||Gc,i)}function kd(n){switch(n){case 5126:return vd;case 35664:return Bd;case 35665:return Ed;case 35666:return Cd;case 35674:return Dd;case 35675:return Md;case 35676:return xd;case 5124:case 35670:return Qd;case 35667:case 35671:return yd;case 35668:case 35672:return Td;case 35669:case 35673:return _d;case 5125:return Id;case 36294:return Sd;case 36295:return Ud;case 36296:return bd;case 35678:case 36198:case 36298:case 36306:case 35682:return Gd;case 35679:case 36299:case 36307:return Rd;case 35680:case 36300:case 36308:case 36293:return zd;case 36289:case 36303:case 36311:case 36292:return Ld}}function Fd(n,t){n.uniform1fv(this.addr,t)}function Nd(n,t){let e=_n(t,this.size,2);n.uniform2fv(this.addr,e)}function Od(n,t){let e=_n(t,this.size,3);n.uniform3fv(this.addr,e)}function Hd(n,t){let e=_n(t,this.size,4);n.uniform4fv(this.addr,e)}function jd(n,t){let e=_n(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jd(n,t){let e=_n(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Yd(n,t){let e=_n(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xd(n,t){n.uniform1iv(this.addr,t)}function Vd(n,t){n.uniform2iv(this.addr,t)}function Zd(n,t){n.uniform3iv(this.addr,t)}function Wd(n,t){n.uniform4iv(this.addr,t)}function Kd(n,t){n.uniform1uiv(this.addr,t)}function qd(n,t){n.uniform2uiv(this.addr,t)}function $d(n,t){n.uniform3uiv(this.addr,t)}function tg(n,t){n.uniform4uiv(this.addr,t)}function eg(n,t,e){let A=this.cache,i=t.length,s=Es(e,i);ce(A,s)||(n.uniform1iv(this.addr,s),le(A,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||bc,s[r])}function Ag(n,t,e){let A=this.cache,i=t.length,s=Es(e,i);ce(A,s)||(n.uniform1iv(this.addr,s),le(A,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Rc,s[r])}function ng(n,t,e){let A=this.cache,i=t.length,s=Es(e,i);ce(A,s)||(n.uniform1iv(this.addr,s),le(A,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||zc,s[r])}function ig(n,t,e){let A=this.cache,i=t.length,s=Es(e,i);ce(A,s)||(n.uniform1iv(this.addr,s),le(A,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Gc,s[r])}function sg(n){switch(n){case 5126:return Fd;case 35664:return Nd;case 35665:return Od;case 35666:return Hd;case 35674:return jd;case 35675:return Jd;case 35676:return Yd;case 5124:case 35670:return Xd;case 35667:case 35671:return Vd;case 35668:case 35672:return Zd;case 35669:case 35673:return Wd;case 5125:return Kd;case 36294:return qd;case 36295:return $d;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var $r=class{constructor(t,e,A){this.id=t,this.addr=A,this.cache=[],this.type=e.type,this.setValue=kd(e.type)}},to=class{constructor(t,e,A){this.id=t,this.addr=A,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}},eo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,A){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],A)}}},er=/(\w+)(\])?(\[|\.)?/g;function Ja(n,t){n.seq.push(t),n.map[t.id]=t}function rg(n,t,e){let A=n.name,i=A.length;for(er.lastIndex=0;;){let s=er.exec(A),r=er.lastIndex,o=s[1],a=s[2]==="]",c=s[3];if(a&&(o=o|0),c===void 0||c==="["&&r+2===i){Ja(e,c===void 0?new $r(o,n,t):new to(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new eo(o),Ja(e,f)),e=f}}}var mn=class{constructor(t,e){this.seq=[],this.map={};let A=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);rg(s,r,this)}}setValue(t,e,A,i){let s=this.map[e];s!==void 0&&s.setValue(t,A,i)}setOptional(t,e,A){let i=e[A];i!==void 0&&this.setValue(t,A,i)}static upload(t,e,A,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=A[o.id];a.needsUpdate!==!1&&o.setValue(t,a.value,i)}}static seqWithValue(t,e){let A=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.id in e&&A.push(r)}return A}};function Ya(n,t,e){let A=n.createShader(t);return n.shaderSource(A,e),n.compileShader(A),A}var og=37297,ag=0;function cg(n,t){let e=n.split(`
`),A=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){let o=r+1;A.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return A.join(`
`)}var Xa=new _t;function lg(n){Nt._getMatrix(Xa,Nt.workingColorSpace,n);let t=`mat3( ${Xa.elements.map(e=>e.toFixed(4))} )`;switch(Nt.getTransfer(n)){case Bs:return[t,"LinearTransferOETF"];case Yt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Va(n,t,e){let A=n.getShaderParameter(t,n.COMPILE_STATUS),i=n.getShaderInfoLog(t).trim();if(A&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+cg(n.getShaderSource(t),r)}else return i}function hg(n,t){let e=lg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fg(n,t){let e;switch(t){case Bl:e="Linear";break;case El:e="Reinhard";break;case Cl:e="Cineon";break;case Dl:e="ACESFilmic";break;case xl:e="AgX";break;case Ql:e="Neutral";break;case Ml:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xi=new T;function ug(){Nt.getLuminanceCoefficients(xi);let n=xi.x.toFixed(4),t=xi.y.toFixed(4),e=xi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fn).join(`
`)}function gg(n){let t=[];for(let e in n){let A=n[e];A!==!1&&t.push("#define "+e+" "+A)}return t.join(`
`)}function pg(n,t){let e={},A=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let s=n.getActiveAttrib(t,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function Fn(n){return n!==""}function Za(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wa(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(n){return n.replace(Pg,wg)}var mg=new Map;function wg(n,t){let e=St[t];if(e===void 0){let A=mg.get(t);if(A!==void 0)e=St[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,A);else throw new Error("Can not resolve #include <"+t+">")}return Ao(e)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ka(n){return n.replace(vg,Bg)}function Bg(n,t,e,A){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qa(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Eg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rA&&(t="SHADOWMAP_TYPE_VSM"),t}function Cg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vn:case Bn:t="ENVMAP_TYPE_CUBE";break;case vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bn:t="ENVMAP_MODE_REFRACTION";break}return t}function Mg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case gc:t="ENVMAP_BLENDING_MULTIPLY";break;case wl:t="ENVMAP_BLENDING_MIX";break;case vl:t="ENVMAP_BLENDING_ADD";break}return t}function xg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,A=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:A,maxMip:e}}function Qg(n,t,e,A){let i=n.getContext(),s=e.defines,r=e.vertexShader,o=e.fragmentShader,a=Eg(e),c=Cg(e),l=Dg(e),f=Mg(e),u=xg(e),d=dg(e),p=gg(s),P=i.createProgram(),g,h,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fn).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fn).join(`
`),h.length>0&&(h+=`
`)):(g=[qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fn).join(`
`),h=[qa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==MA?"#define TONE_MAPPING":"",e.toneMapping!==MA?St.tonemapping_pars_fragment:"",e.toneMapping!==MA?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,hg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fn).join(`
`)),r=Ao(r),r=Za(r,e),r=Wa(r,e),o=Ao(o),o=Za(o,e),o=Wa(o,e),r=Ka(r),o=Ka(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",e.glslVersion===ha?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ha?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=M+g+r,B=M+h+o,G=Ya(i,i.VERTEX_SHADER,C),Q=Ya(i,i.FRAGMENT_SHADER,B);i.attachShader(P,G),i.attachShader(P,Q),e.index0AttributeName!==void 0?i.bindAttribLocation(P,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(P,0,"position"),i.linkProgram(P);function y(x){if(n.debug.checkShaderErrors){let L=i.getProgramInfoLog(P).trim(),R=i.getShaderInfoLog(G).trim(),O=i.getShaderInfoLog(Q).trim(),J=!0,N=!0;if(i.getProgramParameter(P,i.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,P,G,Q);else{let q=Va(i,G,"vertex"),j=Va(i,Q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(P,i.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+L+`
`+q+`
`+j)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(R===""||O==="")&&(N=!1);N&&(x.diagnostics={runnable:J,programLog:L,vertexShader:{log:R,prefix:g},fragmentShader:{log:O,prefix:h}})}i.deleteShader(G),i.deleteShader(Q),I=new mn(i,P),E=pg(i,P)}let I;this.getUniforms=function(){return I===void 0&&y(this),I};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let m=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=i.getProgramParameter(P,og)),m},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(P),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ag++,this.cacheKey=t,this.usedTimes=1,this.program=P,this.vertexShader=G,this.fragmentShader=Q,this}var yg=0,no=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,A=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(A),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let A of e)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,A=e.get(t);return A===void 0&&(A=new Set,e.set(t,A)),A}_getShaderStage(t){let e=this.shaderCache,A=e.get(t);return A===void 0&&(A=new io(t),e.set(t,A)),A}},io=class{constructor(t){this.id=yg++,this.code=t,this.usedTimes=0}};function Tg(n,t,e,A,i,s,r){let o=new Yi,a=new no,c=new Set,l=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,m,x,L,R){let O=L.fog,J=R.geometry,N=E.isMeshStandardMaterial?L.environment:null,q=(E.isMeshStandardMaterial?e:t).get(E.envMap||N),j=q&&q.mapping===vs?q.image.height:null,nt=p[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let lt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=lt!==void 0?lt.length:0,Ut=0;J.morphAttributes.position!==void 0&&(Ut=1),J.morphAttributes.normal!==void 0&&(Ut=2),J.morphAttributes.color!==void 0&&(Ut=3);let Vt,X,tt,Pt;if(nt){let Jt=Ve[nt];Vt=Jt.vertexShader,X=Jt.fragmentShader}else Vt=E.vertexShader,X=E.fragmentShader,a.update(E),tt=a.getVertexShaderID(E),Pt=a.getFragmentShaderID(E);let it=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Qt=R.isInstancedMesh===!0,bt=R.isBatchedMesh===!0,Ae=!!E.map,kt=!!E.matcap,oe=!!q,b=!!E.aoMap,_e=!!E.lightMap,Rt=!!E.bumpMap,zt=!!E.normalMap,Et=!!E.displacementMap,Kt=!!E.emissiveMap,Bt=!!E.metalnessMap,D=!!E.roughnessMap,w=E.anisotropy>0,z=E.clearcoat>0,V=E.dispersion>0,W=E.iridescence>0,Y=E.sheen>0,mt=E.transmission>0,st=w&&!!E.anisotropyMap,ht=z&&!!E.clearcoatMap,Ft=z&&!!E.clearcoatNormalMap,K=z&&!!E.clearcoatRoughnessMap,ft=W&&!!E.iridescenceMap,Ct=W&&!!E.iridescenceThicknessMap,Mt=Y&&!!E.sheenColorMap,ut=Y&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,It=!!E.specularColorMap,Zt=!!E.specularIntensityMap,_=mt&&!!E.transmissionMap,At=mt&&!!E.thicknessMap,H=!!E.gradientMap,Z=!!E.alphaMap,ct=E.alphaTest>0,rt=!!E.alphaHash,yt=!!E.extensions,ie=MA;E.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ie=n.toneMapping);let de={shaderID:nt,shaderType:E.type,shaderName:E.name,vertexShader:Vt,fragmentShader:X,defines:E.defines,customVertexShaderID:tt,customFragmentShaderID:Pt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:bt,batchingColor:bt&&R._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&R.instanceColor!==null,instancingMorph:Qt&&R.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Tn,alphaToCoverage:!!E.alphaToCoverage,map:Ae,matcap:kt,envMap:oe,envMapMode:oe&&q.mapping,envMapCubeUVHeight:j,aoMap:b,lightMap:_e,bumpMap:Rt,normalMap:zt,displacementMap:u&&Et,emissiveMap:Kt,normalMapObjectSpace:zt&&E.normalMapType===Il,normalMapTangentSpace:zt&&E.normalMapType===Qc,metalnessMap:Bt,roughnessMap:D,anisotropy:w,anisotropyMap:st,clearcoat:z,clearcoatMap:ht,clearcoatNormalMap:Ft,clearcoatRoughnessMap:K,dispersion:V,iridescence:W,iridescenceMap:ft,iridescenceThicknessMap:Ct,sheen:Y,sheenColorMap:Mt,sheenRoughnessMap:ut,specularMap:Lt,specularColorMap:It,specularIntensityMap:Zt,transmission:mt,transmissionMap:_,thicknessMap:At,gradientMap:H,opaque:E.transparent===!1&&E.blending===dn&&E.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:rt,combine:E.combine,mapUv:Ae&&P(E.map.channel),aoMapUv:b&&P(E.aoMap.channel),lightMapUv:_e&&P(E.lightMap.channel),bumpMapUv:Rt&&P(E.bumpMap.channel),normalMapUv:zt&&P(E.normalMap.channel),displacementMapUv:Et&&P(E.displacementMap.channel),emissiveMapUv:Kt&&P(E.emissiveMap.channel),metalnessMapUv:Bt&&P(E.metalnessMap.channel),roughnessMapUv:D&&P(E.roughnessMap.channel),anisotropyMapUv:st&&P(E.anisotropyMap.channel),clearcoatMapUv:ht&&P(E.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&P(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&P(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&P(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&P(E.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&P(E.sheenColorMap.channel),sheenRoughnessMapUv:ut&&P(E.sheenRoughnessMap.channel),specularMapUv:Lt&&P(E.specularMap.channel),specularColorMapUv:It&&P(E.specularColorMap.channel),specularIntensityMapUv:Zt&&P(E.specularIntensityMap.channel),transmissionMapUv:_&&P(E.transmissionMap.channel),thicknessMapUv:At&&P(E.thicknessMap.channel),alphaMapUv:Z&&P(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(zt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!J.attributes.uv&&(Ae||Z),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Dt,skinning:R.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ut,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ae&&E.map.isVideoTexture===!0&&Nt.getTransfer(E.map.colorSpace)===Yt,decodeVideoTextureEmissive:Kt&&E.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(E.emissiveMap.colorSpace)===Yt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===oA,flipSided:E.side===De,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:yt&&E.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&E.extensions.multiDraw===!0||bt)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function h(E){let m=[];if(E.shaderID?m.push(E.shaderID):(m.push(E.customVertexShaderID),m.push(E.customFragmentShaderID)),E.defines!==void 0)for(let x in E.defines)m.push(x),m.push(E.defines[x]);return E.isRawShaderMaterial===!1&&(M(m,E),C(m,E),m.push(n.outputColorSpace)),m.push(E.customProgramCacheKey),m.join()}function M(E,m){E.push(m.precision),E.push(m.outputColorSpace),E.push(m.envMapMode),E.push(m.envMapCubeUVHeight),E.push(m.mapUv),E.push(m.alphaMapUv),E.push(m.lightMapUv),E.push(m.aoMapUv),E.push(m.bumpMapUv),E.push(m.normalMapUv),E.push(m.displacementMapUv),E.push(m.emissiveMapUv),E.push(m.metalnessMapUv),E.push(m.roughnessMapUv),E.push(m.anisotropyMapUv),E.push(m.clearcoatMapUv),E.push(m.clearcoatNormalMapUv),E.push(m.clearcoatRoughnessMapUv),E.push(m.iridescenceMapUv),E.push(m.iridescenceThicknessMapUv),E.push(m.sheenColorMapUv),E.push(m.sheenRoughnessMapUv),E.push(m.specularMapUv),E.push(m.specularColorMapUv),E.push(m.specularIntensityMapUv),E.push(m.transmissionMapUv),E.push(m.thicknessMapUv),E.push(m.combine),E.push(m.fogExp2),E.push(m.sizeAttenuation),E.push(m.morphTargetsCount),E.push(m.morphAttributeCount),E.push(m.numDirLights),E.push(m.numPointLights),E.push(m.numSpotLights),E.push(m.numSpotLightMaps),E.push(m.numHemiLights),E.push(m.numRectAreaLights),E.push(m.numDirLightShadows),E.push(m.numPointLightShadows),E.push(m.numSpotLightShadows),E.push(m.numSpotLightShadowsWithMaps),E.push(m.numLightProbes),E.push(m.shadowMapType),E.push(m.toneMapping),E.push(m.numClippingPlanes),E.push(m.numClipIntersection),E.push(m.depthPacking)}function C(E,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reverseDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),E.push(o.mask)}function B(E){let m=p[E.type],x;if(m){let L=Ve[m];x=mh.clone(L.uniforms)}else x=E.uniforms;return x}function G(E,m){let x;for(let L=0,R=l.length;L<R;L++){let O=l[L];if(O.cacheKey===m){x=O,++x.usedTimes;break}}return x===void 0&&(x=new Qg(n,m,E,s),l.push(x)),x}function Q(E){if(--E.usedTimes===0){let m=l.indexOf(E);l[m]=l[l.length-1],l.pop(),E.destroy()}}function y(E){a.remove(E)}function I(){a.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:B,acquireProgram:G,releaseProgram:Q,releaseShaderCache:y,programs:l,dispose:I}}function _g(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function A(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:t,get:e,remove:A,update:i,dispose:s}}function Ig(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $a(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tc(){let n=[],t=0,e=[],A=[],i=[];function s(){t=0,e.length=0,A.length=0,i.length=0}function r(f,u,d,p,P,g){let h=n[t];return h===void 0?(h={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:P,group:g},n[t]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=d,h.groupOrder=p,h.renderOrder=f.renderOrder,h.z=P,h.group=g),t++,h}function o(f,u,d,p,P,g){let h=r(f,u,d,p,P,g);d.transmission>0?A.push(h):d.transparent===!0?i.push(h):e.push(h)}function a(f,u,d,p,P,g){let h=r(f,u,d,p,P,g);d.transmission>0?A.unshift(h):d.transparent===!0?i.unshift(h):e.unshift(h)}function c(f,u){e.length>1&&e.sort(f||Ig),A.length>1&&A.sort(u||$a),i.length>1&&i.sort(u||$a)}function l(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:A,transparent:i,init:s,push:o,unshift:a,finish:l,sort:c}}function Sg(){let n=new WeakMap;function t(A,i){let s=n.get(A),r;return s===void 0?(r=new tc,n.set(A,[r])):i>=s.length?(r=new tc,s.push(r)):r=s[i],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ug(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Gt};break;case"SpotLight":e={position:new T,direction:new T,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new T,halfWidth:new T,halfHeight:new T};break}return n[t.id]=e,e}}}function bg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gg=0;function Rg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zg(n){let t=new Ug,e=bg(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)A.probe.push(new T);let i=new T,s=new te,r=new te;function o(c){let l=0,f=0,u=0;for(let E=0;E<9;E++)A.probe[E].set(0,0,0);let d=0,p=0,P=0,g=0,h=0,M=0,C=0,B=0,G=0,Q=0,y=0;c.sort(Rg);for(let E=0,m=c.length;E<m;E++){let x=c[E],L=x.color,R=x.intensity,O=x.distance,J=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)l+=L.r*R,f+=L.g*R,u+=L.b*R;else if(x.isLightProbe){for(let N=0;N<9;N++)A.probe[N].addScaledVector(x.sh.coefficients[N],R);y++}else if(x.isDirectionalLight){let N=t.get(x);if(N.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let q=x.shadow,j=e.get(x);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,A.directionalShadow[d]=j,A.directionalShadowMap[d]=J,A.directionalShadowMatrix[d]=x.shadow.matrix,M++}A.directional[d]=N,d++}else if(x.isSpotLight){let N=t.get(x);N.position.setFromMatrixPosition(x.matrixWorld),N.color.copy(L).multiplyScalar(R),N.distance=O,N.coneCos=Math.cos(x.angle),N.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),N.decay=x.decay,A.spot[P]=N;let q=x.shadow;if(x.map&&(A.spotLightMap[G]=x.map,G++,q.updateMatrices(x),x.castShadow&&Q++),A.spotLightMatrix[P]=q.matrix,x.castShadow){let j=e.get(x);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,A.spotShadow[P]=j,A.spotShadowMap[P]=J,B++}P++}else if(x.isRectAreaLight){let N=t.get(x);N.color.copy(L).multiplyScalar(R),N.halfWidth.set(x.width*.5,0,0),N.halfHeight.set(0,x.height*.5,0),A.rectArea[g]=N,g++}else if(x.isPointLight){let N=t.get(x);if(N.color.copy(x.color).multiplyScalar(x.intensity),N.distance=x.distance,N.decay=x.decay,x.castShadow){let q=x.shadow,j=e.get(x);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,A.pointShadow[p]=j,A.pointShadowMap[p]=J,A.pointShadowMatrix[p]=x.shadow.matrix,C++}A.point[p]=N,p++}else if(x.isHemisphereLight){let N=t.get(x);N.skyColor.copy(x.color).multiplyScalar(R),N.groundColor.copy(x.groundColor).multiplyScalar(R),A.hemi[h]=N,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=et.LTC_FLOAT_1,A.rectAreaLTC2=et.LTC_FLOAT_2):(A.rectAreaLTC1=et.LTC_HALF_1,A.rectAreaLTC2=et.LTC_HALF_2)),A.ambient[0]=l,A.ambient[1]=f,A.ambient[2]=u;let I=A.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==P||I.rectAreaLength!==g||I.hemiLength!==h||I.numDirectionalShadows!==M||I.numPointShadows!==C||I.numSpotShadows!==B||I.numSpotMaps!==G||I.numLightProbes!==y)&&(A.directional.length=d,A.spot.length=P,A.rectArea.length=g,A.point.length=p,A.hemi.length=h,A.directionalShadow.length=M,A.directionalShadowMap.length=M,A.pointShadow.length=C,A.pointShadowMap.length=C,A.spotShadow.length=B,A.spotShadowMap.length=B,A.directionalShadowMatrix.length=M,A.pointShadowMatrix.length=C,A.spotLightMatrix.length=B+G-Q,A.spotLightMap.length=G,A.numSpotLightShadowsWithMaps=Q,A.numLightProbes=y,I.directionalLength=d,I.pointLength=p,I.spotLength=P,I.rectAreaLength=g,I.hemiLength=h,I.numDirectionalShadows=M,I.numPointShadows=C,I.numSpotShadows=B,I.numSpotMaps=G,I.numLightProbes=y,A.version=Gg++)}function a(c,l){let f=0,u=0,d=0,p=0,P=0,g=l.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){let C=c[h];if(C.isDirectionalLight){let B=A.directional[f];B.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(i),B.direction.transformDirection(g),f++}else if(C.isSpotLight){let B=A.spot[d];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),B.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(i),B.direction.transformDirection(g),d++}else if(C.isRectAreaLight){let B=A.rectArea[p];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),r.identity(),s.copy(C.matrixWorld),s.premultiply(g),r.extractRotation(s),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(r),B.halfHeight.applyMatrix4(r),p++}else if(C.isPointLight){let B=A.point[u];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),u++}else if(C.isHemisphereLight){let B=A.hemi[P];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),P++}}}return{setup:o,setupView:a,state:A}}function ec(n){let t=new zg(n),e=[],A=[];function i(l){c.camera=l,e.length=0,A.length=0}function s(l){e.push(l)}function r(l){A.push(l)}function o(){t.setup(e)}function a(l){t.setupView(e,l)}let c={lightsArray:e,shadowsArray:A,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:a,pushLight:s,pushShadow:r}}function Lg(n){let t=new WeakMap;function e(i,s=0){let r=t.get(i),o;return r===void 0?(o=new ec(n),t.set(i,[o])):s>=r.length?(o=new ec(n),r.push(o)):o=r[s],o}function A(){t=new WeakMap}return{get:e,dispose:A}}var so=class extends QA{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends QA{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`;function Ng(n,t,e){let A=new Vn,i=new at,s=new at,r=new se,o=new so({depthPacking:_l}),a=new ro,c={},l=e.maxTextureSize,f={[xA]:De,[De]:xA,[oA]:oA},u=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:kg,fragmentShader:Fg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new Be(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let h=this.type;this.render=function(Q,y,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||Q.length===0)return;let E=n.getRenderTarget(),m=n.getActiveCubeFace(),x=n.getActiveMipmapLevel(),L=n.state;L.setBlending(DA),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=h!==rA&&this.type===rA,O=h===rA&&this.type!==rA;for(let J=0,N=Q.length;J<N;J++){let q=Q[J],j=q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);let nt=j.getFrameExtents();if(i.multiply(nt),s.copy(j.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/nt.x),i.x=s.x*nt.x,j.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/nt.y),i.y=s.y*nt.y,j.mapSize.y=s.y)),j.map===null||R===!0||O===!0){let vt=this.type!==rA?{minFilter:je,magFilter:je}:{};j.map!==null&&j.map.dispose(),j.map=new uA(i.x,i.y,vt),j.map.texture.name=q.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let lt=j.getViewportCount();for(let vt=0;vt<lt;vt++){let Ut=j.getViewport(vt);r.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),L.viewport(r),j.updateMatrices(q,vt),A=j.getFrustum(),B(y,I,j.camera,q,this.type)}j.isPointLightShadow!==!0&&this.type===rA&&M(j,I),j.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(E,m,x)};function M(Q,y){let I=t.update(P);u.defines.VSM_SAMPLES!==Q.blurSamples&&(u.defines.VSM_SAMPLES=Q.blurSamples,d.defines.VSM_SAMPLES=Q.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),Q.mapPass===null&&(Q.mapPass=new uA(i.x,i.y)),u.uniforms.shadow_pass.value=Q.map.texture,u.uniforms.resolution.value=Q.mapSize,u.uniforms.radius.value=Q.radius,n.setRenderTarget(Q.mapPass),n.clear(),n.renderBufferDirect(y,null,I,u,P,null),d.uniforms.shadow_pass.value=Q.mapPass.texture,d.uniforms.resolution.value=Q.mapSize,d.uniforms.radius.value=Q.radius,n.setRenderTarget(Q.map),n.clear(),n.renderBufferDirect(y,null,I,d,P,null)}function C(Q,y,I,E){let m=null,x=I.isPointLight===!0?Q.customDistanceMaterial:Q.customDepthMaterial;if(x!==void 0)m=x;else if(m=I.isPointLight===!0?a:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let L=m.uuid,R=y.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let J=O[R];J===void 0&&(J=m.clone(),O[R]=J,y.addEventListener("dispose",G)),m=J}if(m.visible=y.visible,m.wireframe=y.wireframe,E===rA?m.side=y.shadowSide!==null?y.shadowSide:y.side:m.side=y.shadowSide!==null?y.shadowSide:f[y.side],m.alphaMap=y.alphaMap,m.alphaTest=y.alphaTest,m.map=y.map,m.clipShadows=y.clipShadows,m.clippingPlanes=y.clippingPlanes,m.clipIntersection=y.clipIntersection,m.displacementMap=y.displacementMap,m.displacementScale=y.displacementScale,m.displacementBias=y.displacementBias,m.wireframeLinewidth=y.wireframeLinewidth,m.linewidth=y.linewidth,I.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let L=n.properties.get(m);L.light=I}return m}function B(Q,y,I,E,m){if(Q.visible===!1)return;if(Q.layers.test(y.layers)&&(Q.isMesh||Q.isLine||Q.isPoints)&&(Q.castShadow||Q.receiveShadow&&m===rA)&&(!Q.frustumCulled||A.intersectsObject(Q))){Q.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,Q.matrixWorld);let R=t.update(Q),O=Q.material;if(Array.isArray(O)){let J=R.groups;for(let N=0,q=J.length;N<q;N++){let j=J[N],nt=O[j.materialIndex];if(nt&&nt.visible){let lt=C(Q,nt,E,m);Q.onBeforeShadow(n,Q,y,I,R,lt,j),n.renderBufferDirect(I,null,R,lt,Q,j),Q.onAfterShadow(n,Q,y,I,R,lt,j)}}}else if(O.visible){let J=C(Q,O,E,m);Q.onBeforeShadow(n,Q,y,I,R,J,null),n.renderBufferDirect(I,null,R,J,Q,null),Q.onAfterShadow(n,Q,y,I,R,J,null)}}let L=Q.children;for(let R=0,O=L.length;R<O;R++)B(L[R],y,I,E,m)}function G(Q){Q.target.removeEventListener("dispose",G);for(let I in c){let E=c[I],m=Q.target.uuid;m in E&&(E[m].dispose(),delete E[m])}}}var Og={[lr]:hr,[fr]:gr,[ur]:pr,[wn]:dr,[hr]:lr,[gr]:fr,[pr]:ur,[dr]:wn};function Hg(n,t){function e(){let _=!1,At=new se,H=null,Z=new se(0,0,0,0);return{setMask:function(ct){H!==ct&&!_&&(n.colorMask(ct,ct,ct,ct),H=ct)},setLocked:function(ct){_=ct},setClear:function(ct,rt,yt,ie,de){de===!0&&(ct*=ie,rt*=ie,yt*=ie),At.set(ct,rt,yt,ie),Z.equals(At)===!1&&(n.clearColor(ct,rt,yt,ie),Z.copy(At))},reset:function(){_=!1,H=null,Z.set(-1,0,0,0)}}}function A(){let _=!1,At=!1,H=null,Z=null,ct=null;return{setReversed:function(rt){if(At!==rt){let yt=t.get("EXT_clip_control");At?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT);let ie=ct;ct=null,this.setClear(ie)}At=rt},getReversed:function(){return At},setTest:function(rt){rt?it(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(rt){H!==rt&&!_&&(n.depthMask(rt),H=rt)},setFunc:function(rt){if(At&&(rt=Og[rt]),Z!==rt){switch(rt){case lr:n.depthFunc(n.NEVER);break;case hr:n.depthFunc(n.ALWAYS);break;case fr:n.depthFunc(n.LESS);break;case wn:n.depthFunc(n.LEQUAL);break;case ur:n.depthFunc(n.EQUAL);break;case dr:n.depthFunc(n.GEQUAL);break;case gr:n.depthFunc(n.GREATER);break;case pr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=rt}},setLocked:function(rt){_=rt},setClear:function(rt){ct!==rt&&(At&&(rt=1-rt),n.clearDepth(rt),ct=rt)},reset:function(){_=!1,H=null,Z=null,ct=null,At=!1}}}function i(){let _=!1,At=null,H=null,Z=null,ct=null,rt=null,yt=null,ie=null,de=null;return{setTest:function(Jt){_||(Jt?it(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Jt){At!==Jt&&!_&&(n.stencilMask(Jt),At=Jt)},setFunc:function(Jt,ze,$e){(H!==Jt||Z!==ze||ct!==$e)&&(n.stencilFunc(Jt,ze,$e),H=Jt,Z=ze,ct=$e)},setOp:function(Jt,ze,$e){(rt!==Jt||yt!==ze||ie!==$e)&&(n.stencilOp(Jt,ze,$e),rt=Jt,yt=ze,ie=$e)},setLocked:function(Jt){_=Jt},setClear:function(Jt){de!==Jt&&(n.clearStencil(Jt),de=Jt)},reset:function(){_=!1,At=null,H=null,Z=null,ct=null,rt=null,yt=null,ie=null,de=null}}}let s=new e,r=new A,o=new i,a=new WeakMap,c=new WeakMap,l={},f={},u=new WeakMap,d=[],p=null,P=!1,g=null,h=null,M=null,C=null,B=null,G=null,Q=null,y=new Gt(0,0,0),I=0,E=!1,m=null,x=null,L=null,R=null,O=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(j)[1]),N=q>=1):j.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),N=q>=2);let nt=null,lt={},vt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),Vt=new se().fromArray(vt),X=new se().fromArray(Ut);function tt(_,At,H,Z){let ct=new Uint8Array(4),rt=n.createTexture();n.bindTexture(_,rt),n.texParameteri(_,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(_,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<H;yt++)_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(At+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return rt}let Pt={};Pt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),it(n.DEPTH_TEST),r.setFunc(wn),Rt(!1),zt(Aa),it(n.CULL_FACE),b(DA);function it(_){l[_]!==!0&&(n.enable(_),l[_]=!0)}function Dt(_){l[_]!==!1&&(n.disable(_),l[_]=!1)}function Qt(_,At){return f[_]!==At?(n.bindFramebuffer(_,At),f[_]=At,_===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=At),_===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=At),!0):!1}function bt(_,At){let H=d,Z=!1;if(_){H=u.get(At),H===void 0&&(H=[],u.set(At,H));let ct=_.textures;if(H.length!==ct.length||H[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,yt=ct.length;rt<yt;rt++)H[rt]=n.COLOR_ATTACHMENT0+rt;H.length=ct.length,Z=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,Z=!0);Z&&n.drawBuffers(H)}function Ae(_){return p!==_?(n.useProgram(_),p=_,!0):!1}let kt={[RA]:n.FUNC_ADD,[Al]:n.FUNC_SUBTRACT,[nl]:n.FUNC_REVERSE_SUBTRACT};kt[il]=n.MIN,kt[sl]=n.MAX;let oe={[rl]:n.ZERO,[ol]:n.ONE,[al]:n.SRC_COLOR,[ar]:n.SRC_ALPHA,[dl]:n.SRC_ALPHA_SATURATE,[fl]:n.DST_COLOR,[ll]:n.DST_ALPHA,[cl]:n.ONE_MINUS_SRC_COLOR,[cr]:n.ONE_MINUS_SRC_ALPHA,[ul]:n.ONE_MINUS_DST_COLOR,[hl]:n.ONE_MINUS_DST_ALPHA,[gl]:n.CONSTANT_COLOR,[pl]:n.ONE_MINUS_CONSTANT_COLOR,[Pl]:n.CONSTANT_ALPHA,[ml]:n.ONE_MINUS_CONSTANT_ALPHA};function b(_,At,H,Z,ct,rt,yt,ie,de,Jt){if(_===DA){P===!0&&(Dt(n.BLEND),P=!1);return}if(P===!1&&(it(n.BLEND),P=!0),_!==el){if(_!==g||Jt!==E){if((h!==RA||B!==RA)&&(n.blendEquation(n.FUNC_ADD),h=RA,B=RA),Jt)switch(_){case dn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case na:n.blendFunc(n.ONE,n.ONE);break;case ia:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sa:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}else switch(_){case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case na:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ia:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sa:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",_);break}M=null,C=null,G=null,Q=null,y.set(0,0,0),I=0,g=_,E=Jt}return}ct=ct||At,rt=rt||H,yt=yt||Z,(At!==h||ct!==B)&&(n.blendEquationSeparate(kt[At],kt[ct]),h=At,B=ct),(H!==M||Z!==C||rt!==G||yt!==Q)&&(n.blendFuncSeparate(oe[H],oe[Z],oe[rt],oe[yt]),M=H,C=Z,G=rt,Q=yt),(ie.equals(y)===!1||de!==I)&&(n.blendColor(ie.r,ie.g,ie.b,de),y.copy(ie),I=de),g=_,E=!1}function _e(_,At){_.side===oA?Dt(n.CULL_FACE):it(n.CULL_FACE);let H=_.side===De;At&&(H=!H),Rt(H),_.blending===dn&&_.transparent===!1?b(DA):b(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),r.setFunc(_.depthFunc),r.setTest(_.depthTest),r.setMask(_.depthWrite),s.setMask(_.colorWrite);let Z=_.stencilWrite;o.setTest(Z),Z&&(o.setMask(_.stencilWriteMask),o.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),o.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Kt(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(_){m!==_&&(_?n.frontFace(n.CW):n.frontFace(n.CCW),m=_)}function zt(_){_!==qc?(it(n.CULL_FACE),_!==x&&(_===Aa?n.cullFace(n.BACK):_===$c?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),x=_}function Et(_){_!==L&&(N&&n.lineWidth(_),L=_)}function Kt(_,At,H){_?(it(n.POLYGON_OFFSET_FILL),(R!==At||O!==H)&&(n.polygonOffset(At,H),R=At,O=H)):Dt(n.POLYGON_OFFSET_FILL)}function Bt(_){_?it(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function D(_){_===void 0&&(_=n.TEXTURE0+J-1),nt!==_&&(n.activeTexture(_),nt=_)}function w(_,At,H){H===void 0&&(nt===null?H=n.TEXTURE0+J-1:H=nt);let Z=lt[H];Z===void 0&&(Z={type:void 0,texture:void 0},lt[H]=Z),(Z.type!==_||Z.texture!==At)&&(nt!==H&&(n.activeTexture(H),nt=H),n.bindTexture(_,At||Pt[_]),Z.type=_,Z.texture=At)}function z(){let _=lt[nt];_!==void 0&&_.type!==void 0&&(n.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function V(){try{n.compressedTexImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function W(){try{n.compressedTexImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function mt(){try{n.texSubImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function st(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ft(){try{n.texStorage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function K(){try{n.texStorage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(_){console.error("THREE.WebGLState:",_)}}function Mt(_){Vt.equals(_)===!1&&(n.scissor(_.x,_.y,_.z,_.w),Vt.copy(_))}function ut(_){X.equals(_)===!1&&(n.viewport(_.x,_.y,_.z,_.w),X.copy(_))}function Lt(_,At){let H=c.get(At);H===void 0&&(H=new WeakMap,c.set(At,H));let Z=H.get(_);Z===void 0&&(Z=n.getUniformBlockIndex(At,_.name),H.set(_,Z))}function It(_,At){let Z=c.get(At).get(_);a.get(At)!==Z&&(n.uniformBlockBinding(At,Z,_.__bindingPointIndex),a.set(At,Z))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},nt=null,lt={},f={},u=new WeakMap,d=[],p=null,P=!1,g=null,h=null,M=null,C=null,B=null,G=null,Q=null,y=new Gt(0,0,0),I=0,E=!1,m=null,x=null,L=null,R=null,O=null,Vt.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:it,disable:Dt,bindFramebuffer:Qt,drawBuffers:bt,useProgram:Ae,setBlending:b,setMaterial:_e,setFlipSided:Rt,setCullFace:zt,setLineWidth:Et,setPolygonOffset:Kt,setScissorTest:Bt,activeTexture:D,bindTexture:w,unbindTexture:z,compressedTexImage2D:V,compressedTexImage3D:W,texImage2D:ft,texImage3D:Ct,updateUBOMapping:Lt,uniformBlockBinding:It,texStorage2D:Ft,texStorage3D:K,texSubImage2D:Y,texSubImage3D:mt,compressedTexSubImage2D:st,compressedTexSubImage3D:ht,scissor:Mt,viewport:ut,reset:Zt}}function Ac(n,t,e,A){let i=jg(A);switch(e){case vc:return n*t;case Ec:return n*t;case Cc:return n*t*2;case Dc:return n*t/i.components*i.byteLength;case Ro:return n*t/i.components*i.byteLength;case Mc:return n*t*2/i.components*i.byteLength;case zo:return n*t*2/i.components*i.byteLength;case Bc:return n*t*3/i.components*i.byteLength;case He:return n*t*4/i.components*i.byteLength;case Lo:return n*t*4/i.components*i.byteLength;case Ri:case zi:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Li:case ki:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Er:case Dr:return Math.max(n,16)*Math.max(t,8)/4;case Br:case Cr:return Math.max(n,8)*Math.max(t,8)/2;case Mr:case xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _r:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sr:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case br:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rr:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zr:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kr:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fr:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nr:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fi:case Or:case Hr:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xc:case jr:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jr:case Yr:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(n){switch(n){case hA:case Pc:return{byteLength:1,components:1};case Yn:case mc:case Ai:return{byteLength:2,components:1};case bo:case Go:return{byteLength:2,components:4};case FA:case Uo:case aA:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Jg(n,t,e,A,i,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,l=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,w){return d?new OffscreenCanvas(D,w):Hi("canvas")}function P(D,w,z){let V=1,W=Bt(D);if((W.width>z||W.height>z)&&(V=z/Math.max(W.width,W.height)),V<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Y=Math.floor(V*W.width),mt=Math.floor(V*W.height);f===void 0&&(f=p(Y,mt));let st=w?p(Y,mt):f;return st.width=Y,st.height=mt,st.getContext("2d").drawImage(D,0,0,Y,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+Y+"x"+mt+")."),st}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),D;return D}function g(D){return D.generateMipmaps}function h(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(D,w,z,V,W=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Y=w;if(w===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),w===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),w===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),w===n.RGBA){let mt=W?Bs:Nt.getTransfer(V);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=mt===Yt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function B(D,w){let z;return D?w===null||w===FA||w===En?z=n.DEPTH24_STENCIL8:w===aA?z=n.DEPTH32F_STENCIL8:w===Yn&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===FA||w===En?z=n.DEPTH_COMPONENT24:w===aA?z=n.DEPTH_COMPONENT32F:w===Yn&&(z=n.DEPTH_COMPONENT16),z}function G(D,w){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==je&&D.minFilter!==Ze?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function Q(D){let w=D.target;w.removeEventListener("dispose",Q),I(w),w.isVideoTexture&&l.delete(w)}function y(D){let w=D.target;w.removeEventListener("dispose",y),m(w)}function I(D){let w=A.get(D);if(w.__webglInit===void 0)return;let z=D.source,V=u.get(z);if(V){let W=V[w.__cacheKey];W.usedTimes--,W.usedTimes===0&&E(D),Object.keys(V).length===0&&u.delete(z)}A.remove(D)}function E(D){let w=A.get(D);n.deleteTexture(w.__webglTexture);let z=D.source,V=u.get(z);delete V[w.__cacheKey],r.memory.textures--}function m(D){let w=A.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),A.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(w.__webglFramebuffer[V]))for(let W=0;W<w.__webglFramebuffer[V].length;W++)n.deleteFramebuffer(w.__webglFramebuffer[V][W]);else n.deleteFramebuffer(w.__webglFramebuffer[V]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[V])}else{if(Array.isArray(w.__webglFramebuffer))for(let V=0;V<w.__webglFramebuffer.length;V++)n.deleteFramebuffer(w.__webglFramebuffer[V]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let V=0;V<w.__webglColorRenderbuffer.length;V++)w.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[V]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=D.textures;for(let V=0,W=z.length;V<W;V++){let Y=A.get(z[V]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),r.memory.textures--),A.remove(z[V])}A.remove(D)}let x=0;function L(){x=0}function R(){let D=x;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),x+=1,D}function O(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function J(D,w){let z=A.get(D);if(D.isVideoTexture&&Et(D),D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){let V=D.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,D,w);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function N(D,w){let z=A.get(D);if(D.version>0&&z.__version!==D.version){X(z,D,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function q(D,w){let z=A.get(D);if(D.version>0&&z.__version!==D.version){X(z,D,w);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function j(D,w){let z=A.get(D);if(D.version>0&&z.__version!==D.version){tt(z,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}let nt={[wr]:n.REPEAT,[LA]:n.CLAMP_TO_EDGE,[vr]:n.MIRRORED_REPEAT},lt={[je]:n.NEAREST,[yl]:n.NEAREST_MIPMAP_NEAREST,[ri]:n.NEAREST_MIPMAP_LINEAR,[Ze]:n.LINEAR,[ys]:n.LINEAR_MIPMAP_NEAREST,[kA]:n.LINEAR_MIPMAP_LINEAR},vt={[Sl]:n.NEVER,[Ll]:n.ALWAYS,[Ul]:n.LESS,[yc]:n.LEQUAL,[bl]:n.EQUAL,[zl]:n.GEQUAL,[Gl]:n.GREATER,[Rl]:n.NOTEQUAL};function Ut(D,w){if(w.type===aA&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ze||w.magFilter===ys||w.magFilter===ri||w.magFilter===kA||w.minFilter===Ze||w.minFilter===ys||w.minFilter===ri||w.minFilter===kA)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,nt[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,nt[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,nt[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,lt[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===je||w.minFilter!==ri&&w.minFilter!==kA||w.type===aA&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||A.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),A.get(w).__currentAnisotropy=w.anisotropy}}}function Vt(D,w){let z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",Q));let V=w.source,W=u.get(V);W===void 0&&(W={},u.set(V,W));let Y=O(w);if(Y!==D.__cacheKey){W[Y]===void 0&&(W[Y]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),W[Y].usedTimes++;let mt=W[D.__cacheKey];mt!==void 0&&(W[D.__cacheKey].usedTimes--,mt.usedTimes===0&&E(w)),D.__cacheKey=Y,D.__webglTexture=W[Y].texture}return z}function X(D,w,z){let V=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(V=n.TEXTURE_3D);let W=Vt(D,w),Y=w.source;e.bindTexture(V,D.__webglTexture,n.TEXTURE0+z);let mt=A.get(Y);if(Y.version!==mt.__version||W===!0){e.activeTexture(n.TEXTURE0+z);let st=Nt.getPrimaries(Nt.workingColorSpace),ht=w.colorSpace===EA?null:Nt.getPrimaries(w.colorSpace),Ft=w.colorSpace===EA||st===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let K=P(w.image,!1,i.maxTextureSize);K=Kt(w,K);let ft=s.convert(w.format,w.colorSpace),Ct=s.convert(w.type),Mt=C(w.internalFormat,ft,Ct,w.colorSpace,w.isVideoTexture);Ut(V,w);let ut,Lt=w.mipmaps,It=w.isVideoTexture!==!0,Zt=mt.__version===void 0||W===!0,_=Y.dataReady,At=G(w,K);if(w.isDepthTexture)Mt=B(w.format===Cn,w.type),Zt&&(It?e.texStorage2D(n.TEXTURE_2D,1,Mt,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,Mt,K.width,K.height,0,ft,Ct,null));else if(w.isDataTexture)if(Lt.length>0){It&&Zt&&e.texStorage2D(n.TEXTURE_2D,At,Mt,Lt[0].width,Lt[0].height);for(let H=0,Z=Lt.length;H<Z;H++)ut=Lt[H],It?_&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,ut.width,ut.height,ft,Ct,ut.data):e.texImage2D(n.TEXTURE_2D,H,Mt,ut.width,ut.height,0,ft,Ct,ut.data);w.generateMipmaps=!1}else It?(Zt&&e.texStorage2D(n.TEXTURE_2D,At,Mt,K.width,K.height),_&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K.width,K.height,ft,Ct,K.data)):e.texImage2D(n.TEXTURE_2D,0,Mt,K.width,K.height,0,ft,Ct,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){It&&Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Mt,Lt[0].width,Lt[0].height,K.depth);for(let H=0,Z=Lt.length;H<Z;H++)if(ut=Lt[H],w.format!==He)if(ft!==null)if(It){if(_)if(w.layerUpdates.size>0){let ct=Ac(ut.width,ut.height,w.format,w.type);for(let rt of w.layerUpdates){let yt=ut.data.subarray(rt*ct/ut.data.BYTES_PER_ELEMENT,(rt+1)*ct/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,rt,ut.width,ut.height,1,ft,yt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,ut.width,ut.height,K.depth,ft,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,Mt,ut.width,ut.height,K.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?_&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,ut.width,ut.height,K.depth,ft,Ct,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,H,Mt,ut.width,ut.height,K.depth,0,ft,Ct,ut.data)}else{It&&Zt&&e.texStorage2D(n.TEXTURE_2D,At,Mt,Lt[0].width,Lt[0].height);for(let H=0,Z=Lt.length;H<Z;H++)ut=Lt[H],w.format!==He?ft!==null?It?_&&e.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,H,Mt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?_&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,ut.width,ut.height,ft,Ct,ut.data):e.texImage2D(n.TEXTURE_2D,H,Mt,ut.width,ut.height,0,ft,Ct,ut.data)}else if(w.isDataArrayTexture)if(It){if(Zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Mt,K.width,K.height,K.depth),_)if(w.layerUpdates.size>0){let H=Ac(K.width,K.height,w.format,w.type);for(let Z of w.layerUpdates){let ct=K.data.subarray(Z*H/K.data.BYTES_PER_ELEMENT,(Z+1)*H/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,K.width,K.height,1,ft,Ct,ct)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,Ct,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,K.width,K.height,K.depth,0,ft,Ct,K.data);else if(w.isData3DTexture)It?(Zt&&e.texStorage3D(n.TEXTURE_3D,At,Mt,K.width,K.height,K.depth),_&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,Ct,K.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,K.width,K.height,K.depth,0,ft,Ct,K.data);else if(w.isFramebufferTexture){if(Zt)if(It)e.texStorage2D(n.TEXTURE_2D,At,Mt,K.width,K.height);else{let H=K.width,Z=K.height;for(let ct=0;ct<At;ct++)e.texImage2D(n.TEXTURE_2D,ct,Mt,H,Z,0,ft,Ct,null),H>>=1,Z>>=1}}else if(Lt.length>0){if(It&&Zt){let H=Bt(Lt[0]);e.texStorage2D(n.TEXTURE_2D,At,Mt,H.width,H.height)}for(let H=0,Z=Lt.length;H<Z;H++)ut=Lt[H],It?_&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,ft,Ct,ut):e.texImage2D(n.TEXTURE_2D,H,Mt,ft,Ct,ut);w.generateMipmaps=!1}else if(It){if(Zt){let H=Bt(K);e.texStorage2D(n.TEXTURE_2D,At,Mt,H.width,H.height)}_&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Ct,K)}else e.texImage2D(n.TEXTURE_2D,0,Mt,ft,Ct,K);g(w)&&h(V),mt.__version=Y.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function tt(D,w,z){if(w.image.length!==6)return;let V=Vt(D,w),W=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+z);let Y=A.get(W);if(W.version!==Y.__version||V===!0){e.activeTexture(n.TEXTURE0+z);let mt=Nt.getPrimaries(Nt.workingColorSpace),st=w.colorSpace===EA?null:Nt.getPrimaries(w.colorSpace),ht=w.colorSpace===EA||mt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ft=w.isCompressedTexture||w.image[0].isCompressedTexture,K=w.image[0]&&w.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!Ft&&!K?ft[Z]=P(w.image[Z],!0,i.maxCubemapSize):ft[Z]=K?w.image[Z].image:w.image[Z],ft[Z]=Kt(w,ft[Z]);let Ct=ft[0],Mt=s.convert(w.format,w.colorSpace),ut=s.convert(w.type),Lt=C(w.internalFormat,Mt,ut,w.colorSpace),It=w.isVideoTexture!==!0,Zt=Y.__version===void 0||V===!0,_=W.dataReady,At=G(w,Ct);Ut(n.TEXTURE_CUBE_MAP,w);let H;if(Ft){It&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Lt,Ct.width,Ct.height);for(let Z=0;Z<6;Z++){H=ft[Z].mipmaps;for(let ct=0;ct<H.length;ct++){let rt=H[ct];w.format!==He?Mt!==null?It?_&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,rt.width,rt.height,Mt,rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Lt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?_&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,rt.width,rt.height,Mt,ut,rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Lt,rt.width,rt.height,0,Mt,ut,rt.data)}}}else{if(H=w.mipmaps,It&&Zt){H.length>0&&At++;let Z=Bt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Lt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(K){It?_&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Mt,ut,ft[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Lt,ft[Z].width,ft[Z].height,0,Mt,ut,ft[Z].data);for(let ct=0;ct<H.length;ct++){let yt=H[ct].image[Z].image;It?_&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,yt.width,yt.height,Mt,ut,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Lt,yt.width,yt.height,0,Mt,ut,yt.data)}}else{It?_&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Mt,ut,ft[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Lt,Mt,ut,ft[Z]);for(let ct=0;ct<H.length;ct++){let rt=H[ct];It?_&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Mt,ut,rt.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Lt,Mt,ut,rt.image[Z])}}}g(w)&&h(n.TEXTURE_CUBE_MAP),Y.__version=W.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Pt(D,w,z,V,W,Y){let mt=s.convert(z.format,z.colorSpace),st=s.convert(z.type),ht=C(z.internalFormat,mt,st,z.colorSpace),Ft=A.get(w),K=A.get(z);if(K.__renderTarget=w,!Ft.__hasExternalTextures){let ft=Math.max(1,w.width>>Y),Ct=Math.max(1,w.height>>Y);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?e.texImage3D(W,Y,ht,ft,Ct,w.depth,0,mt,st,null):e.texImage2D(W,Y,ht,ft,Ct,0,mt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),zt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,W,K.__webglTexture,0,Rt(w)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,W,K.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(D,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){let V=w.depthTexture,W=V&&V.isDepthTexture?V.type:null,Y=B(w.stencilBuffer,W),mt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=Rt(w);zt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Y,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Y,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Y,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,D)}else{let V=w.textures;for(let W=0;W<V.length;W++){let Y=V[W],mt=s.convert(Y.format,Y.colorSpace),st=s.convert(Y.type),ht=C(Y.internalFormat,mt,st,Y.colorSpace),Ft=Rt(w);z&&zt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,ht,w.width,w.height):zt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,ht,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ht,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=A.get(w.depthTexture);V.__renderTarget=w,(!V.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J(w.depthTexture,0);let W=V.__webglTexture,Y=Rt(w);if(w.depthTexture.format===gn)zt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(w.depthTexture.format===Cn)zt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Qt(D){let w=A.get(D),z=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let V=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),V){let W=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,V.removeEventListener("dispose",W)};V.addEventListener("dispose",W),w.__depthDisposeCallback=W}w.__boundDepthTexture=V}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Dt(w.__webglFramebuffer,D)}else if(z){w.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[V]),w.__webglDepthbuffer[V]===void 0)w.__webglDepthbuffer[V]=n.createRenderbuffer(),it(w.__webglDepthbuffer[V],D,!1);else{let W=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),it(w.__webglDepthbuffer,D,!1);else{let V=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,W)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(D,w,z){let V=A.get(D);w!==void 0&&Pt(V.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Qt(D)}function Ae(D){let w=D.texture,z=A.get(D),V=A.get(w);D.addEventListener("dispose",y);let W=D.textures,Y=D.isWebGLCubeRenderTarget===!0,mt=W.length>1;if(mt||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=w.version,r.memory.textures++),Y){z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[st]=[];for(let ht=0;ht<w.mipmaps.length;ht++)z.__webglFramebuffer[st][ht]=n.createFramebuffer()}else z.__webglFramebuffer[st]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let st=0;st<w.mipmaps.length;st++)z.__webglFramebuffer[st]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(mt)for(let st=0,ht=W.length;st<ht;st++){let Ft=A.get(W[st]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&zt(D)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let st=0;st<W.length;st++){let ht=W[st];z.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[st]);let Ft=s.convert(ht.format,ht.colorSpace),K=s.convert(ht.type),ft=C(ht.internalFormat,Ft,K,ht.colorSpace,D.isXRRenderTarget===!0),Ct=Rt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,ft,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,z.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),it(z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,w);for(let st=0;st<6;st++)if(w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)Pt(z.__webglFramebuffer[st][ht],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht);else Pt(z.__webglFramebuffer[st],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(w)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let st=0,ht=W.length;st<ht;st++){let Ft=W[st],K=A.get(Ft);e.bindTexture(n.TEXTURE_2D,K.__webglTexture),Ut(n.TEXTURE_2D,Ft),Pt(z.__webglFramebuffer,D,Ft,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,0),g(Ft)&&h(n.TEXTURE_2D)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,V.__webglTexture),Ut(st,w),w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)Pt(z.__webglFramebuffer[ht],D,w,n.COLOR_ATTACHMENT0,st,ht);else Pt(z.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,st,0);g(w)&&h(st),e.unbindTexture()}D.depthBuffer&&Qt(D)}function kt(D){let w=D.textures;for(let z=0,V=w.length;z<V;z++){let W=w[z];if(g(W)){let Y=M(D),mt=A.get(W).__webglTexture;e.bindTexture(Y,mt),h(Y),e.unbindTexture()}}}let oe=[],b=[];function _e(D){if(D.samples>0){if(zt(D)===!1){let w=D.textures,z=D.width,V=D.height,W=n.COLOR_BUFFER_BIT,Y=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=A.get(D),st=w.length>1;if(st)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let Ft=A.get(w[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,z,V,0,0,z,V,W,n.NEAREST),a===!0&&(oe.length=0,b.length=0,oe.push(n.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.resolveDepthBuffer===!1&&(oe.push(Y),b.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,b)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let Ft=A.get(w[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&a){let w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Rt(D){return Math.min(i.maxSamples,D.samples)}function zt(D){let w=A.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Et(D){let w=r.render.frame;l.get(D)!==w&&(l.set(D,w),D.update())}function Kt(D,w){let z=D.colorSpace,V=D.format,W=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||z!==Tn&&z!==EA&&(Nt.getTransfer(z)===Yt?(V!==He||W!==hA)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=L,this.setTexture2D=J,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=j,this.rebindTextures=bt,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=zt}function Yg(n,t){function e(A,i=EA){let s,r=Nt.getTransfer(i);if(A===hA)return n.UNSIGNED_BYTE;if(A===bo)return n.UNSIGNED_SHORT_4_4_4_4;if(A===Go)return n.UNSIGNED_SHORT_5_5_5_1;if(A===wc)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===Pc)return n.BYTE;if(A===mc)return n.SHORT;if(A===Yn)return n.UNSIGNED_SHORT;if(A===Uo)return n.INT;if(A===FA)return n.UNSIGNED_INT;if(A===aA)return n.FLOAT;if(A===Ai)return n.HALF_FLOAT;if(A===vc)return n.ALPHA;if(A===Bc)return n.RGB;if(A===He)return n.RGBA;if(A===Ec)return n.LUMINANCE;if(A===Cc)return n.LUMINANCE_ALPHA;if(A===gn)return n.DEPTH_COMPONENT;if(A===Cn)return n.DEPTH_STENCIL;if(A===Dc)return n.RED;if(A===Ro)return n.RED_INTEGER;if(A===Mc)return n.RG;if(A===zo)return n.RG_INTEGER;if(A===Lo)return n.RGBA_INTEGER;if(A===Ri||A===zi||A===Li||A===ki)if(r===Yt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===Ri)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===zi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===Li)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===ki)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===Ri)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===zi)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===Li)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===ki)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Br||A===Er||A===Cr||A===Dr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===Br)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Er)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Cr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===Dr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===Mr||A===xr||A===Qr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(A===Mr||A===xr)return r===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===Qr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===yr||A===Tr||A===_r||A===Ir||A===Sr||A===Ur||A===br||A===Gr||A===Rr||A===zr||A===Lr||A===kr||A===Fr||A===Nr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(A===yr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Tr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===_r)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===Ir)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===Sr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===Ur)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===br)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===Gr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===Rr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===zr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===Lr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===kr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===Fr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===Nr)return r===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===Fi||A===Or||A===Hr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(A===Fi)return r===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===Or)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===Hr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===xc||A===jr||A===Jr||A===Yr)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(A===Fi)return s.COMPRESSED_RED_RGTC1_EXT;if(A===jr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===Jr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===Yr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===En?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:e}}var oo=class extends ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},We=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let A of t.hand.values())this._getHandJoint(e,A)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,A){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let P of t.hand.values()){let g=e.getJointPose(P,A),h=this._getHandJoint(c,P);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let l=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=l.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,A),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,A),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let A=new We;A.matrixAutoUpdate=!1,A.visible=!1,t.joints[e.jointName]=A,t.add(A)}return t.joints[e.jointName]}},Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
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

}`,ao=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,A){if(this.texture===null){let i=new be,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=A.depthNear||e.depthFar!=A.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,A=new qe({vertexShader:Vg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new qi(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},co=class extends fA{constructor(t,e){super();let A=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,l=null,f=null,u=null,d=null,p=null,P=new ao,g=e.getContextAttributes(),h=null,M=null,C=[],B=[],G=new at,Q=null,y=new ve;y.viewport=new se;let I=new ve;I.viewport=new se;let E=[y,I],m=new oo,x=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=C[X];return tt===void 0&&(tt=new On,C[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=C[X];return tt===void 0&&(tt=new On,C[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=C[X];return tt===void 0&&(tt=new On,C[X]=tt),tt.getHandSpace()};function R(X){let tt=B.indexOf(X.inputSource);if(tt===-1)return;let Pt=C[tt];Pt!==void 0&&(Pt.update(X.inputSource,X.frame,c||r),Pt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",J);for(let X=0;X<C.length;X++){let tt=B[X];tt!==null&&(B[X]=null,C[X].disconnect(tt))}x=null,L=null,P.reset(),t.setRenderTarget(h),d=null,u=null,f=null,i=null,M=null,Vt.stop(),A.isPresenting=!1,t.setPixelRatio(Q),t.setSize(G.width,G.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(h=t.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",O),i.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),Q=t.getPixelRatio(),t.getSize(G),i.renderState.layers===void 0){let tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new uA(d.framebufferWidth,d.framebufferHeight,{format:He,type:hA,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,Pt=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Cn:gn,Pt=g.stencil?En:FA);let Dt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(Dt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new uA(u.textureWidth,u.textureHeight,{format:He,type:hA,depthTexture:new es(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),Vt.setContext(i),Vt.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return P.getDepthTexture()};function J(X){for(let tt=0;tt<X.removed.length;tt++){let Pt=X.removed[tt],it=B.indexOf(Pt);it>=0&&(B[it]=null,C[it].disconnect(Pt))}for(let tt=0;tt<X.added.length;tt++){let Pt=X.added[tt],it=B.indexOf(Pt);if(it===-1){for(let Qt=0;Qt<C.length;Qt++)if(Qt>=B.length){B.push(Pt),it=Qt;break}else if(B[Qt]===null){B[Qt]=Pt,it=Qt;break}if(it===-1)break}let Dt=C[it];Dt&&Dt.connect(Pt)}}let N=new T,q=new T;function j(X,tt,Pt){N.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(Pt.matrixWorld);let it=N.distanceTo(q),Dt=tt.projectionMatrix.elements,Qt=Pt.projectionMatrix.elements,bt=Dt[14]/(Dt[10]-1),Ae=Dt[14]/(Dt[10]+1),kt=(Dt[9]+1)/Dt[5],oe=(Dt[9]-1)/Dt[5],b=(Dt[8]-1)/Dt[0],_e=(Qt[8]+1)/Qt[0],Rt=bt*b,zt=bt*_e,Et=it/(-b+_e),Kt=Et*-b;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Kt),X.translateZ(Et),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Dt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Bt=bt+Et,D=Ae+Et,w=Rt-Kt,z=zt+(it-Kt),V=kt*Ae/D*Bt,W=oe*Ae/D*Bt;X.projectionMatrix.makePerspective(w,z,V,W,Bt,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function nt(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let tt=X.near,Pt=X.far;P.texture!==null&&(P.depthNear>0&&(tt=P.depthNear),P.depthFar>0&&(Pt=P.depthFar)),m.near=I.near=y.near=tt,m.far=I.far=y.far=Pt,(x!==m.near||L!==m.far)&&(i.updateRenderState({depthNear:m.near,depthFar:m.far}),x=m.near,L=m.far),y.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,m.layers.mask=y.layers.mask|I.layers.mask;let it=X.parent,Dt=m.cameras;nt(m,it);for(let Qt=0;Qt<Dt.length;Qt++)nt(Dt[Qt],it);Dt.length===2?j(m,y,I):m.projectionMatrix.copy(y.projectionMatrix),lt(X,m,it)};function lt(X,tt,Pt){Pt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(Pt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xn*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(u===null&&d===null))return a},this.setFoveation=function(X){a=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return P.texture!==null},this.getDepthSensingMesh=function(){return P.getMesh(m)};let vt=null;function Ut(X,tt){if(l=tt.getViewerPose(c||r),p=tt,l!==null){let Pt=l.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let it=!1;Pt.length!==m.cameras.length&&(m.cameras.length=0,it=!0);for(let Qt=0;Qt<Pt.length;Qt++){let bt=Pt[Qt],Ae=null;if(d!==null)Ae=d.getViewport(bt);else{let oe=f.getViewSubImage(u,bt);Ae=oe.viewport,Qt===0&&(t.setRenderTargetTextures(M,oe.colorTexture,u.ignoreDepthValues?void 0:oe.depthStencilTexture),t.setRenderTarget(M))}let kt=E[Qt];kt===void 0&&(kt=new ve,kt.layers.enable(Qt),kt.viewport=new se,E[Qt]=kt),kt.matrix.fromArray(bt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(bt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Qt===0&&(m.matrix.copy(kt.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),it===!0&&m.cameras.push(kt)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Qt=f.getDepthInformation(Pt[0]);Qt&&Qt.isValid&&Qt.texture&&P.init(t,Qt,i.renderState)}}for(let Pt=0;Pt<C.length;Pt++){let it=B[Pt],Dt=C[Pt];it!==null&&Dt!==void 0&&Dt.update(it,tt,c||r)}vt&&vt(X,tt),tt.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:tt}),p=null}let Vt=new Uc;Vt.setAnimationLoop(Ut),this.setAnimationLoop=function(X){vt=X},this.dispose=function(){}}},bA=new Ke,Wg=new te;function Kg(n,t){function e(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function A(g,h){h.color.getRGB(g.fogColor.value,Sc(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function i(g,h,M,C,B){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),f(g,h)):h.isMeshPhongMaterial?(s(g,h),l(g,h)):h.isMeshStandardMaterial?(s(g,h),u(g,h),h.isMeshPhysicalMaterial&&d(g,h,B)):h.isMeshMatcapMaterial?(s(g,h),p(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),P(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?a(g,h,M,C):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,e(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===De&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,e(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===De&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,e(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,e(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let M=t.get(h),C=M.envMap,B=M.envMapRotation;C&&(g.envMap.value=C,bA.copy(B),bA.x*=-1,bA.y*=-1,bA.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(bA.y*=-1,bA.z*=-1),g.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(bA)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function a(g,h,M,C){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*M,g.scale.value=C*.5,h.map&&(g.map.value=h.map,e(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function l(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,M){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===De&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,h){h.matcap&&(g.matcap.value=h.matcap)}function P(g,h){let M=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function qg(n,t,e,A){let i={},s={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(M,C){let B=C.program;A.uniformBlockBinding(M,B)}function c(M,C){let B=i[M.id];B===void 0&&(p(M),B=l(M),i[M.id]=B,M.addEventListener("dispose",g));let G=C.program;A.updateUBOMapping(M,G);let Q=t.render.frame;s[M.id]!==Q&&(u(M),s[M.id]=Q)}function l(M){let C=f();M.__bindingPointIndex=C;let B=n.createBuffer(),G=M.__size,Q=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,B),n.bufferData(n.UNIFORM_BUFFER,G,Q),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,B),B}function f(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let C=i[M.id],B=M.uniforms,G=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let Q=0,y=B.length;Q<y;Q++){let I=Array.isArray(B[Q])?B[Q]:[B[Q]];for(let E=0,m=I.length;E<m;E++){let x=I[E];if(d(x,Q,E,G)===!0){let L=x.__offset,R=Array.isArray(x.value)?x.value:[x.value],O=0;for(let J=0;J<R.length;J++){let N=R[J],q=P(N);typeof N=="number"||typeof N=="boolean"?(x.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,L+O,x.__data)):N.isMatrix3?(x.__data[0]=N.elements[0],x.__data[1]=N.elements[1],x.__data[2]=N.elements[2],x.__data[3]=0,x.__data[4]=N.elements[3],x.__data[5]=N.elements[4],x.__data[6]=N.elements[5],x.__data[7]=0,x.__data[8]=N.elements[6],x.__data[9]=N.elements[7],x.__data[10]=N.elements[8],x.__data[11]=0):(N.toArray(x.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,x.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,C,B,G){let Q=M.value,y=C+"_"+B;if(G[y]===void 0)return typeof Q=="number"||typeof Q=="boolean"?G[y]=Q:G[y]=Q.clone(),!0;{let I=G[y];if(typeof Q=="number"||typeof Q=="boolean"){if(I!==Q)return G[y]=Q,!0}else if(I.equals(Q)===!1)return I.copy(Q),!0}return!1}function p(M){let C=M.uniforms,B=0,G=16;for(let y=0,I=C.length;y<I;y++){let E=Array.isArray(C[y])?C[y]:[C[y]];for(let m=0,x=E.length;m<x;m++){let L=E[m],R=Array.isArray(L.value)?L.value:[L.value];for(let O=0,J=R.length;O<J;O++){let N=R[O],q=P(N),j=B%G,nt=j%q.boundary,lt=j+nt;B+=nt,lt!==0&&G-lt<q.storage&&(B+=G-lt),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=B,B+=q.storage}}}let Q=B%G;return Q>0&&(B+=G-Q),M.__size=B,M.__cache={},this}function P(M){let C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=48,C.storage=48):M.isMatrix4?(C.boundary=64,C.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),C}function g(M){let C=M.target;C.removeEventListener("dispose",g);let B=r.indexOf(C.__bindingPointIndex);r.splice(B,1),n.deleteBuffer(i[C.id]),delete i[C.id],delete s[C.id]}function h(){for(let M in i)n.deleteBuffer(i[M]);r=[],i={},s={}}return{bind:a,update:c,dispose:h}}var As=class{constructor(t={}){let{canvas:e=eh(),context:A=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=A.getContextAttributes().alpha}else d=r;let p=new Uint32Array(4),P=new Int32Array(4),g=null,h=null,M=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=MA,this.toneMappingExposure=1;let B=this,G=!1,Q=0,y=0,I=null,E=-1,m=null,x=new se,L=new se,R=null,O=new Gt(0),J=0,N=e.width,q=e.height,j=1,nt=null,lt=null,vt=new se(0,0,N,q),Ut=new se(0,0,N,q),Vt=!1,X=new Vn,tt=!1,Pt=!1,it=new te,Dt=new te,Qt=new T,bt=new se,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function oe(){return I===null?j:1}let b=A;function _e(v,S){return e.getContext(v,S)}try{let v={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${So}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",rt,!1),b===null){let S="webgl2";if(b=_e(S,v),b===null)throw _e(S)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Rt,zt,Et,Kt,Bt,D,w,z,V,W,Y,mt,st,ht,Ft,K,ft,Ct,Mt,ut,Lt,It,Zt,_;function At(){Rt=new dd(b),Rt.init(),It=new Yg(b,Rt),zt=new ad(b,Rt,t,It),Et=new Hg(b,Rt),zt.reverseDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),Kt=new Pd(b),Bt=new _g,D=new Jg(b,Rt,Et,Bt,zt,It,Kt),w=new ld(B),z=new ud(B),V=new Ch(b),Zt=new rd(b,V),W=new gd(b,V,Kt,Zt),Y=new wd(b,W,V,Kt),Mt=new md(b,zt,D),K=new cd(Bt),mt=new Tg(B,w,z,Rt,zt,Zt,K),st=new Kg(B,Bt),ht=new Sg,Ft=new Lg(Rt),Ct=new sd(B,w,z,Et,Y,d,a),ft=new Ng(B,Y,zt),_=new qg(b,Kt,zt,Et),ut=new od(b,Rt,Kt),Lt=new pd(b,Rt,Kt),Kt.programs=mt.programs,B.capabilities=zt,B.extensions=Rt,B.properties=Bt,B.renderLists=ht,B.shadowMap=ft,B.state=Et,B.info=Kt}At();let H=new co(B,b);this.xr=H,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let v=Rt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Rt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(v){v!==void 0&&(j=v,this.setSize(N,q,!1))},this.getSize=function(v){return v.set(N,q)},this.setSize=function(v,S,k=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=v,q=S,e.width=Math.floor(v*j),e.height=Math.floor(S*j),k===!0&&(e.style.width=v+"px",e.style.height=S+"px"),this.setViewport(0,0,v,S)},this.getDrawingBufferSize=function(v){return v.set(N*j,q*j).floor()},this.setDrawingBufferSize=function(v,S,k){N=v,q=S,j=k,e.width=Math.floor(v*k),e.height=Math.floor(S*k),this.setViewport(0,0,v,S)},this.getCurrentViewport=function(v){return v.copy(x)},this.getViewport=function(v){return v.copy(vt)},this.setViewport=function(v,S,k,F){v.isVector4?vt.set(v.x,v.y,v.z,v.w):vt.set(v,S,k,F),Et.viewport(x.copy(vt).multiplyScalar(j).round())},this.getScissor=function(v){return v.copy(Ut)},this.setScissor=function(v,S,k,F){v.isVector4?Ut.set(v.x,v.y,v.z,v.w):Ut.set(v,S,k,F),Et.scissor(L.copy(Ut).multiplyScalar(j).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(v){Et.setScissorTest(Vt=v)},this.setOpaqueSort=function(v){nt=v},this.setTransparentSort=function(v){lt=v},this.getClearColor=function(v){return v.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(v=!0,S=!0,k=!0){let F=0;if(v){let U=!1;if(I!==null){let $=I.texture.format;U=$===Lo||$===zo||$===Ro}if(U){let $=I.texture.type,ot=$===hA||$===FA||$===Yn||$===En||$===bo||$===Go,dt=Ct.getClearColor(),gt=Ct.getClearAlpha(),xt=dt.r,Tt=dt.g,pt=dt.b;ot?(p[0]=xt,p[1]=Tt,p[2]=pt,p[3]=gt,b.clearBufferuiv(b.COLOR,0,p)):(P[0]=xt,P[1]=Tt,P[2]=pt,P[3]=gt,b.clearBufferiv(b.COLOR,0,P))}else F|=b.COLOR_BUFFER_BIT}S&&(F|=b.DEPTH_BUFFER_BIT),k&&(F|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),ht.dispose(),Ft.dispose(),Bt.dispose(),w.dispose(),z.dispose(),Y.dispose(),Zt.dispose(),_.dispose(),mt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Vo),H.removeEventListener("sessionend",Zo),yA.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let v=Kt.autoReset,S=ft.enabled,k=ft.autoUpdate,F=ft.needsUpdate,U=ft.type;At(),Kt.autoReset=v,ft.enabled=S,ft.autoUpdate=k,ft.needsUpdate=F,ft.type=U}function rt(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function yt(v){let S=v.target;S.removeEventListener("dispose",yt),ie(S)}function ie(v){de(v),Bt.remove(v)}function de(v){let S=Bt.get(v).programs;S!==void 0&&(S.forEach(function(k){mt.releaseProgram(k)}),v.isShaderMaterial&&mt.releaseShaderCache(v))}this.renderBufferDirect=function(v,S,k,F,U,$){S===null&&(S=Ae);let ot=U.isMesh&&U.matrixWorld.determinant()<0,dt=Zc(v,S,k,F,U);Et.setMaterial(F,ot);let gt=k.index,xt=1;if(F.wireframe===!0){if(gt=W.getWireframeAttribute(k),gt===void 0)return;xt=2}let Tt=k.drawRange,pt=k.attributes.position,Ot=Tt.start*xt,Wt=(Tt.start+Tt.count)*xt;$!==null&&(Ot=Math.max(Ot,$.start*xt),Wt=Math.min(Wt,($.start+$.count)*xt)),gt!==null?(Ot=Math.max(Ot,0),Wt=Math.min(Wt,gt.count)):pt!=null&&(Ot=Math.max(Ot,0),Wt=Math.min(Wt,pt.count));let qt=Wt-Ot;if(qt<0||qt===1/0)return;Zt.setup(U,F,dt,k,gt);let Ce,Ht=ut;if(gt!==null&&(Ce=V.get(gt),Ht=Lt,Ht.setIndex(Ce)),U.isMesh)F.wireframe===!0?(Et.setLineWidth(F.wireframeLinewidth*oe()),Ht.setMode(b.LINES)):Ht.setMode(b.TRIANGLES);else if(U.isLine){let wt=F.linewidth;wt===void 0&&(wt=1),Et.setLineWidth(wt*oe()),U.isLineSegments?Ht.setMode(b.LINES):U.isLineLoop?Ht.setMode(b.LINE_LOOP):Ht.setMode(b.LINE_STRIP)}else U.isPoints?Ht.setMode(b.POINTS):U.isSprite&&Ht.setMode(b.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ht.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,tA=U._multiDrawCounts,jt=U._multiDrawCount,Le=gt?V.get(gt).bytesPerElement:1,ZA=Bt.get(F).currentProgram.getUniforms();for(let Qe=0;Qe<jt;Qe++)ZA.setValue(b,"_gl_DrawID",Qe),Ht.render(wt[Qe]/Le,tA[Qe])}else if(U.isInstancedMesh)Ht.renderInstances(Ot,qt,U.count);else if(k.isInstancedBufferGeometry){let wt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,tA=Math.min(k.instanceCount,wt);Ht.renderInstances(Ot,qt,tA)}else Ht.render(Ot,qt)};function Jt(v,S,k){v.transparent===!0&&v.side===oA&&v.forceSinglePass===!1?(v.side=De,v.needsUpdate=!0,si(v,S,k),v.side=xA,v.needsUpdate=!0,si(v,S,k),v.side=oA):si(v,S,k)}this.compile=function(v,S,k=null){k===null&&(k=v),h=Ft.get(k),h.init(S),C.push(h),k.traverseVisible(function(U){U.isLight&&U.layers.test(S.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),v!==k&&v.traverseVisible(function(U){U.isLight&&U.layers.test(S.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),h.setupLights();let F=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let $=U.material;if($)if(Array.isArray($))for(let ot=0;ot<$.length;ot++){let dt=$[ot];Jt(dt,k,U),F.add(dt)}else Jt($,k,U),F.add($)}),C.pop(),h=null,F},this.compileAsync=function(v,S,k=null){let F=this.compile(v,S,k);return new Promise(U=>{function $(){if(F.forEach(function(ot){Bt.get(ot).currentProgram.isReady()&&F.delete(ot)}),F.size===0){U(v);return}setTimeout($,10)}Rt.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let ze=null;function $e(v){ze&&ze(v)}function Vo(){yA.stop()}function Zo(){yA.start()}let yA=new Uc;yA.setAnimationLoop($e),typeof self<"u"&&yA.setContext(self),this.setAnimationLoop=function(v){ze=v,H.setAnimationLoop(v),v===null?yA.stop():yA.start()},H.addEventListener("sessionstart",Vo),H.addEventListener("sessionend",Zo),this.render=function(v,S){if(S!==void 0&&S.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(S),S=H.getCamera()),v.isScene===!0&&v.onBeforeRender(B,v,S,I),h=Ft.get(v,C.length),h.init(S),C.push(h),Dt.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),X.setFromProjectionMatrix(Dt),Pt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,Pt),g=ht.get(v,M.length),g.init(),M.push(g),H.enabled===!0&&H.isPresenting===!0){let $=B.xr.getDepthSensingMesh();$!==null&&Qs($,S,-1/0,B.sortObjects)}Qs(v,S,0,B.sortObjects),g.finish(),B.sortObjects===!0&&g.sort(nt,lt),kt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,kt&&Ct.addToRenderList(g,v),this.info.render.frame++,tt===!0&&K.beginShadows();let k=h.state.shadowsArray;ft.render(k,v,S),tt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=g.opaque,U=g.transmissive;if(h.setupLights(),S.isArrayCamera){let $=S.cameras;if(U.length>0)for(let ot=0,dt=$.length;ot<dt;ot++){let gt=$[ot];Ko(F,U,v,gt)}kt&&Ct.render(v);for(let ot=0,dt=$.length;ot<dt;ot++){let gt=$[ot];Wo(g,v,gt,gt.viewport)}}else U.length>0&&Ko(F,U,v,S),kt&&Ct.render(v),Wo(g,v,S);I!==null&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),v.isScene===!0&&v.onAfterRender(B,v,S),Zt.resetDefaultState(),E=-1,m=null,C.pop(),C.length>0?(h=C[C.length-1],tt===!0&&K.setGlobalState(B.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Qs(v,S,k,F){if(v.visible===!1)return;if(v.layers.test(S.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(S);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||X.intersectsSprite(v)){F&&bt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Dt);let ot=Y.update(v),dt=v.material;dt.visible&&g.push(v,ot,dt,k,bt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||X.intersectsObject(v))){let ot=Y.update(v),dt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),bt.copy(v.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),bt.copy(ot.boundingSphere.center)),bt.applyMatrix4(v.matrixWorld).applyMatrix4(Dt)),Array.isArray(dt)){let gt=ot.groups;for(let xt=0,Tt=gt.length;xt<Tt;xt++){let pt=gt[xt],Ot=dt[pt.materialIndex];Ot&&Ot.visible&&g.push(v,ot,Ot,k,bt.z,pt)}}else dt.visible&&g.push(v,ot,dt,k,bt.z,null)}}let $=v.children;for(let ot=0,dt=$.length;ot<dt;ot++)Qs($[ot],S,k,F)}function Wo(v,S,k,F){let U=v.opaque,$=v.transmissive,ot=v.transparent;h.setupLightsView(k),tt===!0&&K.setGlobalState(B.clippingPlanes,k),F&&Et.viewport(x.copy(F)),U.length>0&&ii(U,S,k),$.length>0&&ii($,S,k),ot.length>0&&ii(ot,S,k),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ko(v,S,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[F.id]===void 0&&(h.state.transmissionRenderTarget[F.id]=new uA(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?Ai:hA,minFilter:kA,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Nt.workingColorSpace}));let $=h.state.transmissionRenderTarget[F.id],ot=F.viewport||x;$.setSize(ot.z,ot.w);let dt=B.getRenderTarget();B.setRenderTarget($),B.getClearColor(O),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),kt&&Ct.render(k);let gt=B.toneMapping;B.toneMapping=MA;let xt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),h.setupLightsView(F),tt===!0&&K.setGlobalState(B.clippingPlanes,F),ii(v,k,F),D.updateMultisampleRenderTarget($),D.updateRenderTargetMipmap($),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let pt=0,Ot=S.length;pt<Ot;pt++){let Wt=S[pt],qt=Wt.object,Ce=Wt.geometry,Ht=Wt.material,wt=Wt.group;if(Ht.side===oA&&qt.layers.test(F.layers)){let tA=Ht.side;Ht.side=De,Ht.needsUpdate=!0,qo(qt,k,F,Ce,Ht,wt),Ht.side=tA,Ht.needsUpdate=!0,Tt=!0}}Tt===!0&&(D.updateMultisampleRenderTarget($),D.updateRenderTargetMipmap($))}B.setRenderTarget(dt),B.setClearColor(O,J),xt!==void 0&&(F.viewport=xt),B.toneMapping=gt}function ii(v,S,k){let F=S.isScene===!0?S.overrideMaterial:null;for(let U=0,$=v.length;U<$;U++){let ot=v[U],dt=ot.object,gt=ot.geometry,xt=F===null?ot.material:F,Tt=ot.group;dt.layers.test(k.layers)&&qo(dt,S,k,gt,xt,Tt)}}function qo(v,S,k,F,U,$){v.onBeforeRender(B,S,k,F,U,$),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(B,S,k,F,v,$),U.transparent===!0&&U.side===oA&&U.forceSinglePass===!1?(U.side=De,U.needsUpdate=!0,B.renderBufferDirect(k,S,F,U,v,$),U.side=xA,U.needsUpdate=!0,B.renderBufferDirect(k,S,F,U,v,$),U.side=oA):B.renderBufferDirect(k,S,F,U,v,$),v.onAfterRender(B,S,k,F,U,$)}function si(v,S,k){S.isScene!==!0&&(S=Ae);let F=Bt.get(v),U=h.state.lights,$=h.state.shadowsArray,ot=U.state.version,dt=mt.getParameters(v,U.state,$,S,k),gt=mt.getProgramCacheKey(dt),xt=F.programs;F.environment=v.isMeshStandardMaterial?S.environment:null,F.fog=S.fog,F.envMap=(v.isMeshStandardMaterial?z:w).get(v.envMap||F.environment),F.envMapRotation=F.environment!==null&&v.envMap===null?S.environmentRotation:v.envMapRotation,xt===void 0&&(v.addEventListener("dispose",yt),xt=new Map,F.programs=xt);let Tt=xt.get(gt);if(Tt!==void 0){if(F.currentProgram===Tt&&F.lightsStateVersion===ot)return ta(v,dt),Tt}else dt.uniforms=mt.getUniforms(v),v.onBeforeCompile(dt,B),Tt=mt.acquireProgram(dt,gt),xt.set(gt,Tt),F.uniforms=dt.uniforms;let pt=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(pt.clippingPlanes=K.uniform),ta(v,dt),F.needsLights=Kc(v),F.lightsStateVersion=ot,F.needsLights&&(pt.ambientLightColor.value=U.state.ambient,pt.lightProbe.value=U.state.probe,pt.directionalLights.value=U.state.directional,pt.directionalLightShadows.value=U.state.directionalShadow,pt.spotLights.value=U.state.spot,pt.spotLightShadows.value=U.state.spotShadow,pt.rectAreaLights.value=U.state.rectArea,pt.ltc_1.value=U.state.rectAreaLTC1,pt.ltc_2.value=U.state.rectAreaLTC2,pt.pointLights.value=U.state.point,pt.pointLightShadows.value=U.state.pointShadow,pt.hemisphereLights.value=U.state.hemi,pt.directionalShadowMap.value=U.state.directionalShadowMap,pt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,pt.spotShadowMap.value=U.state.spotShadowMap,pt.spotLightMatrix.value=U.state.spotLightMatrix,pt.spotLightMap.value=U.state.spotLightMap,pt.pointShadowMap.value=U.state.pointShadowMap,pt.pointShadowMatrix.value=U.state.pointShadowMatrix),F.currentProgram=Tt,F.uniformsList=null,Tt}function $o(v){if(v.uniformsList===null){let S=v.currentProgram.getUniforms();v.uniformsList=mn.seqWithValue(S.seq,v.uniforms)}return v.uniformsList}function ta(v,S){let k=Bt.get(v);k.outputColorSpace=S.outputColorSpace,k.batching=S.batching,k.batchingColor=S.batchingColor,k.instancing=S.instancing,k.instancingColor=S.instancingColor,k.instancingMorph=S.instancingMorph,k.skinning=S.skinning,k.morphTargets=S.morphTargets,k.morphNormals=S.morphNormals,k.morphColors=S.morphColors,k.morphTargetsCount=S.morphTargetsCount,k.numClippingPlanes=S.numClippingPlanes,k.numIntersection=S.numClipIntersection,k.vertexAlphas=S.vertexAlphas,k.vertexTangents=S.vertexTangents,k.toneMapping=S.toneMapping}function Zc(v,S,k,F,U){S.isScene!==!0&&(S=Ae),D.resetTextureUnits();let $=S.fog,ot=F.isMeshStandardMaterial?S.environment:null,dt=I===null?B.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Tn,gt=(F.isMeshStandardMaterial?z:w).get(F.envMap||ot),xt=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Tt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),pt=!!k.morphAttributes.position,Ot=!!k.morphAttributes.normal,Wt=!!k.morphAttributes.color,qt=MA;F.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(qt=B.toneMapping);let Ce=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ht=Ce!==void 0?Ce.length:0,wt=Bt.get(F),tA=h.state.lights;if(tt===!0&&(Pt===!0||v!==m)){let Ie=v===m&&F.id===E;K.setState(F,v,Ie)}let jt=!1;F.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==tA.state.version||wt.outputColorSpace!==dt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==gt||F.fog===!0&&wt.fog!==$||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==K.numPlanes||wt.numIntersection!==K.numIntersection)||wt.vertexAlphas!==xt||wt.vertexTangents!==Tt||wt.morphTargets!==pt||wt.morphNormals!==Ot||wt.morphColors!==Wt||wt.toneMapping!==qt||wt.morphTargetsCount!==Ht)&&(jt=!0):(jt=!0,wt.__version=F.version);let Le=wt.currentProgram;jt===!0&&(Le=si(F,S,U));let ZA=!1,Qe=!1,Sn=!1,$t=Le.getUniforms(),Xe=wt.uniforms;if(Et.useProgram(Le.program)&&(ZA=!0,Qe=!0,Sn=!0),F.id!==E&&(E=F.id,Qe=!0),ZA||m!==v){Et.buffers.depth.getReversed()?(it.copy(v.projectionMatrix),nh(it),ih(it),$t.setValue(b,"projectionMatrix",it)):$t.setValue(b,"projectionMatrix",v.projectionMatrix),$t.setValue(b,"viewMatrix",v.matrixWorldInverse);let dA=$t.map.cameraPosition;dA!==void 0&&dA.setValue(b,Qt.setFromMatrixPosition(v.matrixWorld)),zt.logarithmicDepthBuffer&&$t.setValue(b,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&$t.setValue(b,"isOrthographic",v.isOrthographicCamera===!0),m!==v&&(m=v,Qe=!0,Sn=!0)}if(U.isSkinnedMesh){$t.setOptional(b,U,"bindMatrix"),$t.setOptional(b,U,"bindMatrixInverse");let Ie=U.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),$t.setValue(b,"boneTexture",Ie.boneTexture,D))}U.isBatchedMesh&&($t.setOptional(b,U,"batchingTexture"),$t.setValue(b,"batchingTexture",U._matricesTexture,D),$t.setOptional(b,U,"batchingIdTexture"),$t.setValue(b,"batchingIdTexture",U._indirectTexture,D),$t.setOptional(b,U,"batchingColorTexture"),U._colorsTexture!==null&&$t.setValue(b,"batchingColorTexture",U._colorsTexture,D));let Un=k.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Mt.update(U,k,Le),(Qe||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,$t.setValue(b,"receiveShadow",U.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Xe.envMap.value=gt,Xe.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&S.environment!==null&&(Xe.envMapIntensity.value=S.environmentIntensity),Qe&&($t.setValue(b,"toneMappingExposure",B.toneMappingExposure),wt.needsLights&&Wc(Xe,Sn),$&&F.fog===!0&&st.refreshFogUniforms(Xe,$),st.refreshMaterialUniforms(Xe,F,j,q,h.state.transmissionRenderTarget[v.id]),mn.upload(b,$o(wt),Xe,D)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(mn.upload(b,$o(wt),Xe,D),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&$t.setValue(b,"center",U.center),$t.setValue(b,"modelViewMatrix",U.modelViewMatrix),$t.setValue(b,"normalMatrix",U.normalMatrix),$t.setValue(b,"modelMatrix",U.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Ie=F.uniformsGroups;for(let dA=0,gA=Ie.length;dA<gA;dA++){let ea=Ie[dA];_.update(ea,Le),_.bind(ea,Le)}}return Le}function Wc(v,S){v.ambientLightColor.needsUpdate=S,v.lightProbe.needsUpdate=S,v.directionalLights.needsUpdate=S,v.directionalLightShadows.needsUpdate=S,v.pointLights.needsUpdate=S,v.pointLightShadows.needsUpdate=S,v.spotLights.needsUpdate=S,v.spotLightShadows.needsUpdate=S,v.rectAreaLights.needsUpdate=S,v.hemisphereLights.needsUpdate=S}function Kc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(v,S,k){Bt.get(v.texture).__webglTexture=S,Bt.get(v.depthTexture).__webglTexture=k;let F=Bt.get(v);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=k===void 0,F.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,S){let k=Bt.get(v);k.__webglFramebuffer=S,k.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(v,S=0,k=0){I=v,Q=S,y=k;let F=!0,U=null,$=!1,ot=!1;if(v){let gt=Bt.get(v);if(gt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(b.FRAMEBUFFER,null),F=!1;else if(gt.__webglFramebuffer===void 0)D.setupRenderTarget(v);else if(gt.__hasExternalTextures)D.rebindTextures(v,Bt.get(v.texture).__webglTexture,Bt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let pt=v.depthTexture;if(gt.__boundDepthTexture!==pt){if(pt!==null&&Bt.has(pt)&&(v.width!==pt.image.width||v.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ot=!0);let Tt=Bt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[S])?U=Tt[S][k]:U=Tt[S],$=!0):v.samples>0&&D.useMultisampledRTT(v)===!1?U=Bt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?U=Tt[k]:U=Tt,x.copy(v.viewport),L.copy(v.scissor),R=v.scissorTest}else x.copy(vt).multiplyScalar(j).floor(),L.copy(Ut).multiplyScalar(j).floor(),R=Vt;if(Et.bindFramebuffer(b.FRAMEBUFFER,U)&&F&&Et.drawBuffers(v,U),Et.viewport(x),Et.scissor(L),Et.setScissorTest(R),$){let gt=Bt.get(v.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+S,gt.__webglTexture,k)}else if(ot){let gt=Bt.get(v.texture),xt=S||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,gt.__webglTexture,k||0,xt)}E=-1},this.readRenderTargetPixels=function(v,S,k,F,U,$,ot){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){Et.bindFramebuffer(b.FRAMEBUFFER,dt);try{let gt=v.texture,xt=gt.format,Tt=gt.type;if(!zt.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}S>=0&&S<=v.width-F&&k>=0&&k<=v.height-U&&b.readPixels(S,k,F,U,It.convert(xt),It.convert(Tt),$)}finally{let gt=I!==null?Bt.get(I).__webglFramebuffer:null;Et.bindFramebuffer(b.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(v,S,k,F,U,$,ot){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){let gt=v.texture,xt=gt.format,Tt=gt.type;if(!zt.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(S>=0&&S<=v.width-F&&k>=0&&k<=v.height-U){Et.bindFramebuffer(b.FRAMEBUFFER,dt);let pt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,pt),b.bufferData(b.PIXEL_PACK_BUFFER,$.byteLength,b.STREAM_READ),b.readPixels(S,k,F,U,It.convert(xt),It.convert(Tt),0);let Ot=I!==null?Bt.get(I).__webglFramebuffer:null;Et.bindFramebuffer(b.FRAMEBUFFER,Ot);let Wt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Ah(b,Wt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,pt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,$),b.deleteBuffer(pt),b.deleteSync(Wt),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,S=null,k=0){v.isTexture!==!0&&(kn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),S=arguments[0]||null,v=arguments[1]);let F=Math.pow(2,-k),U=Math.floor(v.image.width*F),$=Math.floor(v.image.height*F),ot=S!==null?S.x:0,dt=S!==null?S.y:0;D.setTexture2D(v,0),b.copyTexSubImage2D(b.TEXTURE_2D,k,0,0,ot,dt,U,$),Et.unbindTexture()},this.copyTextureToTexture=function(v,S,k=null,F=null,U=0){v.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,v=arguments[1],S=arguments[2],U=arguments[3]||0,k=null);let $,ot,dt,gt,xt,Tt,pt,Ot,Wt,qt=v.isCompressedTexture?v.mipmaps[U]:v.image;k!==null?($=k.max.x-k.min.x,ot=k.max.y-k.min.y,dt=k.isBox3?k.max.z-k.min.z:1,gt=k.min.x,xt=k.min.y,Tt=k.isBox3?k.min.z:0):($=qt.width,ot=qt.height,dt=qt.depth||1,gt=0,xt=0,Tt=0),F!==null?(pt=F.x,Ot=F.y,Wt=F.z):(pt=0,Ot=0,Wt=0);let Ce=It.convert(S.format),Ht=It.convert(S.type),wt;S.isData3DTexture?(D.setTexture3D(S,0),wt=b.TEXTURE_3D):S.isDataArrayTexture||S.isCompressedArrayTexture?(D.setTexture2DArray(S,0),wt=b.TEXTURE_2D_ARRAY):(D.setTexture2D(S,0),wt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,S.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,S.unpackAlignment);let tA=b.getParameter(b.UNPACK_ROW_LENGTH),jt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Le=b.getParameter(b.UNPACK_SKIP_PIXELS),ZA=b.getParameter(b.UNPACK_SKIP_ROWS),Qe=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,qt.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,qt.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,gt),b.pixelStorei(b.UNPACK_SKIP_ROWS,xt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Tt);let Sn=v.isDataArrayTexture||v.isData3DTexture,$t=S.isDataArrayTexture||S.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let Xe=Bt.get(v),Un=Bt.get(S),Ie=Bt.get(Xe.__renderTarget),dA=Bt.get(Un.__renderTarget);Et.bindFramebuffer(b.READ_FRAMEBUFFER,Ie.__webglFramebuffer),Et.bindFramebuffer(b.DRAW_FRAMEBUFFER,dA.__webglFramebuffer);for(let gA=0;gA<dt;gA++)Sn&&b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Bt.get(v).__webglTexture,U,Tt+gA),v.isDepthTexture?($t&&b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Bt.get(S).__webglTexture,U,Wt+gA),b.blitFramebuffer(gt,xt,$,ot,pt,Ot,$,ot,b.DEPTH_BUFFER_BIT,b.NEAREST)):$t?b.copyTexSubImage3D(wt,U,pt,Ot,Wt+gA,gt,xt,$,ot):b.copyTexSubImage2D(wt,U,pt,Ot,Wt+gA,gt,xt,$,ot);Et.bindFramebuffer(b.READ_FRAMEBUFFER,null),Et.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else $t?v.isDataTexture||v.isData3DTexture?b.texSubImage3D(wt,U,pt,Ot,Wt,$,ot,dt,Ce,Ht,qt.data):S.isCompressedArrayTexture?b.compressedTexSubImage3D(wt,U,pt,Ot,Wt,$,ot,dt,Ce,qt.data):b.texSubImage3D(wt,U,pt,Ot,Wt,$,ot,dt,Ce,Ht,qt):v.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,U,pt,Ot,$,ot,Ce,Ht,qt.data):v.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,U,pt,Ot,qt.width,qt.height,Ce,qt.data):b.texSubImage2D(b.TEXTURE_2D,U,pt,Ot,$,ot,Ce,Ht,qt);b.pixelStorei(b.UNPACK_ROW_LENGTH,tA),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,jt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Le),b.pixelStorei(b.UNPACK_SKIP_ROWS,ZA),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Qe),U===0&&S.generateMipmaps&&b.generateMipmap(wt),Et.unbindTexture()},this.copyTextureToTexture3D=function(v,S,k=null,F=null,U=0){return v.isTexture!==!0&&(kn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,F=arguments[1]||null,v=arguments[2],S=arguments[3],U=arguments[4]||0),kn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,S,k,F,U)},this.initRenderTarget=function(v){Bt.get(v).__webglFramebuffer===void 0&&D.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?D.setTextureCube(v,0):v.isData3DTexture?D.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?D.setTexture2DArray(v,0):D.setTexture2D(v,0),Et.unbindTexture()},this.resetState=function(){Q=0,y=0,I=null,Et.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cA}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Nt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Nt._getUnpackColorSpace()}};var ns=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Zn=class extends QA{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},is=new T,ss=new T,nc=new te,Ln=new Mn,Qi=new Dn,Ar=new T,ic=new T,lo=class extends Pe{constructor(t=new Ee,e=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,A=[0];for(let i=1,s=e.count;i<s;i++)is.fromBufferAttribute(e,i-1),ss.fromBufferAttribute(e,i),A[i]=A[i-1],A[i]+=is.distanceTo(ss);t.setAttribute("lineDistance",new re(A,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let A=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),Qi.copy(A.boundingSphere),Qi.applyMatrix4(i),Qi.radius+=s,t.ray.intersectsSphere(Qi)===!1)return;nc.copy(i).invert(),Ln.copy(t.ray).applyMatrix4(nc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=this.isLineSegments?2:1,l=A.index,u=A.attributes.position;if(l!==null){let d=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let P=d,g=p-1;P<g;P+=c){let h=l.getX(P),M=l.getX(P+1),C=yi(this,t,Ln,a,h,M);C&&e.push(C)}if(this.isLineLoop){let P=l.getX(p-1),g=l.getX(d),h=yi(this,t,Ln,a,P,g);h&&e.push(h)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let P=d,g=p-1;P<g;P+=c){let h=yi(this,t,Ln,a,P,P+1);h&&e.push(h)}if(this.isLineLoop){let P=yi(this,t,Ln,a,p-1,d);P&&e.push(P)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){let i=e[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function yi(n,t,e,A,i,s){let r=n.geometry.attributes.position;if(is.fromBufferAttribute(r,i),ss.fromBufferAttribute(r,s),e.distanceSqToSegment(is,ss,Ar,ic)>A)return;Ar.applyMatrix4(n.matrixWorld);let a=t.ray.origin.distanceTo(Ar);if(!(a<t.near||a>t.far))return{distance:a,point:ic.clone().applyMatrix4(n.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:n}}var sc=new T,rc=new T,rs=class extends lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,A=[];for(let i=0,s=e.count;i<s;i+=2)sc.fromBufferAttribute(e,i),rc.fromBufferAttribute(e,i+1),A[i]=i===0?0:A[i-1],A[i+1]=A[i]+sc.distanceTo(rc);t.setAttribute("lineDistance",new re(A,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ge=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let A=this.getUtoTmapping(t);return this.getPoint(A,e)}getPoints(t=5){let e=[];for(let A=0;A<=t;A++)e.push(this.getPoint(A/t));return e}getSpacedPoints(t=5){let e=[];for(let A=0;A<=t;A++)e.push(this.getPointAt(A/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],A,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)A=this.getPoint(r/t),s+=A.distanceTo(i),e.push(s),i=A;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let A=this.getLengths(),i=0,s=A.length,r;e?r=e:r=t*A[s-1];let o=0,a=s-1,c;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),c=A[i]-r,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,A[i]===r)return i/(s-1);let l=A[i],u=A[i+1]-l,d=(r-l)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new at:new T);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let A=this.getUtoTmapping(t);return this.getTangent(A,e)}computeFrenetFrames(t,e){let A=new T,i=[],s=[],r=[],o=new T,a=new te;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new T)}s[0]=new T,r[0]=new T;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);l<=c&&(c=l,A.set(1,0,0)),f<=c&&(c=f,A.set(0,1,0)),u<=c&&A.set(0,0,1),o.crossVectors(i[0],A).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ue(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wn=class extends Ge{constructor(t=0,e=0,A=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=A,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new at){let A=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=a-this.aX,d=c-this.aY;a=u*l-d*f+this.aX,c=u*f+d*l+this.aY}return A.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ho=class extends Wn{constructor(t,e,A,i,s,r){super(t,e,A,A,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function No(){let n=0,t=0,e=0,A=0;function i(s,r,o,a){n=s,t=o,e=-3*s+3*r-2*o-a,A=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,c){i(r,o,c*(o-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,c,l,f){let u=(r-s)/c-(o-s)/(c+l)+(o-r)/l,d=(o-r)/l-(a-r)/(l+f)+(a-o)/f;u*=l,d*=l,i(r,o,u,d)},calc:function(s){let r=s*s,o=r*s;return n+t*s+e*r+A*o}}}var Ti=new T,nr=new No,ir=new No,sr=new No,fo=class extends Ge{constructor(t=[],e=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=A,this.tension=i}getPoint(t,e=new T){let A=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,l;this.closed||o>0?c=i[(o-1)%s]:(Ti.subVectors(i[0],i[1]).add(i[0]),c=Ti);let f=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?l=i[(o+2)%s]:(Ti.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Ti),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),P=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(l),d);P<1e-4&&(P=1),p<1e-4&&(p=P),g<1e-4&&(g=P),nr.initNonuniformCatmullRom(c.x,f.x,u.x,l.x,p,P,g),ir.initNonuniformCatmullRom(c.y,f.y,u.y,l.y,p,P,g),sr.initNonuniformCatmullRom(c.z,f.z,u.z,l.z,p,P,g)}else this.curveType==="catmullrom"&&(nr.initCatmullRom(c.x,f.x,u.x,l.x,this.tension),ir.initCatmullRom(c.y,f.y,u.y,l.y,this.tension),sr.initCatmullRom(c.z,f.z,u.z,l.z,this.tension));return A.set(nr.calc(a),ir.calc(a),sr.calc(a)),A}copy(t){super.copy(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,A=this.points.length;e<A;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){let i=t.points[e];this.points.push(new T().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function oc(n,t,e,A,i){let s=(A-t)*.5,r=(i-e)*.5,o=n*n,a=n*o;return(2*e-2*A+s+r)*a+(-3*e+3*A-2*s-r)*o+s*n+e}function $g(n,t){let e=1-n;return e*e*t}function tp(n,t){return 2*(1-n)*n*t}function ep(n,t){return n*n*t}function Hn(n,t,e,A){return $g(n,t)+tp(n,e)+ep(n,A)}function Ap(n,t){let e=1-n;return e*e*e*t}function np(n,t){let e=1-n;return 3*e*e*n*t}function ip(n,t){return 3*(1-n)*n*n*t}function sp(n,t){return n*n*n*t}function jn(n,t,e,A,i){return Ap(n,t)+np(n,e)+ip(n,A)+sp(n,i)}var os=class extends Ge{constructor(t=new at,e=new at,A=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=A,this.v3=i}getPoint(t,e=new at){let A=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(jn(t,i.x,s.x,r.x,o.x),jn(t,i.y,s.y,r.y,o.y)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Ge{constructor(t=new T,e=new T,A=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=A,this.v3=i}getPoint(t,e=new T){let A=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return A.set(jn(t,i.x,s.x,r.x,o.x),jn(t,i.y,s.y,r.y,o.y),jn(t,i.z,s.z,r.z,o.z)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},as=class extends Ge{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let A=e;return t===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(t).add(this.v1)),A}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Ge{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let A=e;return t===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(t).add(this.v1)),A}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cs=class extends Ge{constructor(t=new at,e=new at,A=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=A}getPoint(t,e=new at){let A=e,i=this.v0,s=this.v1,r=this.v2;return A.set(Hn(t,i.x,s.x,r.x),Hn(t,i.y,s.y,r.y)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Ge{constructor(t=new T,e=new T,A=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=A}getPoint(t,e=new T){let A=e,i=this.v0,s=this.v1,r=this.v2;return A.set(Hn(t,i.x,s.x,r.x),Hn(t,i.y,s.y,r.y),Hn(t,i.z,s.z,r.z)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ls=class extends Ge{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let A=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return A.set(oc(o,a.x,c.x,l.x,f.x),oc(o,a.y,c.y,l.y,f.y)),A}copy(t){super.copy(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,A=this.points.length;e<A;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:fo,CubicBezierCurve:os,CubicBezierCurve3:uo,EllipseCurve:Wn,LineCurve:as,LineCurve3:go,QuadraticBezierCurve:cs,QuadraticBezierCurve3:po,SplineCurve:ls}),Po=class extends Ge{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let A=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[A](e,t))}return this}getPoint(t,e){let A=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=A){let r=i[s]-A,o=this.curves[s],a=o.getLength(),c=a===0?0:1-r/a;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let A=0,i=this.curves.length;A<i;A++)e+=this.curves[A].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let A=0;A<=t;A++)e.push(this.getPoint(A/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],A;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let c=0;c<a.length;c++){let l=a[c];A&&A.equals(l)||(e.push(l),A=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,A=t.curves.length;e<A;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,A=this.curves.length;e<A;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,A=t.curves.length;e<A;e++){let i=t.curves[e];this.curves.push(new ac[i.type]().fromJSON(i))}return this}},hs=class extends Po{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,A=t.length;e<A;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let A=new as(this.currentPoint.clone(),new at(t,e));return this.curves.push(A),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,A,i){let s=new cs(this.currentPoint.clone(),new at(t,e),new at(A,i));return this.curves.push(s),this.currentPoint.set(A,i),this}bezierCurveTo(t,e,A,i,s,r){let o=new os(this.currentPoint.clone(),new at(t,e),new at(A,i),new at(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),A=new ls(e);return this.curves.push(A),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,A,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,A,i,s,r),this}absarc(t,e,A,i,s,r){return this.absellipse(t,e,A,A,i,s,r),this}ellipse(t,e,A,i,s,r,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,A,i,s,r,o,a),this}absellipse(t,e,A,i,s,r,o,a){let c=new Wn(t,e,A,i,s,r,o,a);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Qn=class n extends Ee{constructor(t=1,e=1,A=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:A,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],f=[],u=[],d=[],p=0,P=[],g=A/2,h=0;M(),r===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(l),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function M(){let B=new T,G=new T,Q=0,y=(e-t)/A;for(let I=0;I<=s;I++){let E=[],m=I/s,x=m*(e-t)+t;for(let L=0;L<=i;L++){let R=L/i,O=R*a+o,J=Math.sin(O),N=Math.cos(O);G.x=x*J,G.y=-m*A+g,G.z=x*N,f.push(G.x,G.y,G.z),B.set(J,y,N).normalize(),u.push(B.x,B.y,B.z),d.push(R,1-m),E.push(p++)}P.push(E)}for(let I=0;I<i;I++)for(let E=0;E<s;E++){let m=P[E][I],x=P[E+1][I],L=P[E+1][I+1],R=P[E][I+1];(t>0||E!==0)&&(l.push(m,x,R),Q+=3),(e>0||E!==s-1)&&(l.push(x,L,R),Q+=3)}c.addGroup(h,Q,0),h+=Q}function C(B){let G=p,Q=new at,y=new T,I=0,E=B===!0?t:e,m=B===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,g*m,0),u.push(0,m,0),d.push(.5,.5),p++;let x=p;for(let L=0;L<=i;L++){let O=L/i*a+o,J=Math.cos(O),N=Math.sin(O);y.x=E*N,y.y=g*m,y.z=E*J,f.push(y.x,y.y,y.z),u.push(0,m,0),Q.x=J*.5+.5,Q.y=N*.5*m+.5,d.push(Q.x,Q.y),p++}for(let L=0;L<i;L++){let R=G+L,O=x+L;B===!0?l.push(O,O+1,R):l.push(O+1,O,R),I+=3}c.addGroup(h,I,B===!0?1:2),h+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _i=new T,Ii=new T,rr=new T,Si=new CA,fs=class extends Ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(pn*e),r=t.getIndex(),o=t.getAttribute("position"),a=r?r.count:o.count,c=[0,0,0],l=["a","b","c"],f=new Array(3),u={},d=[];for(let p=0;p<a;p+=3){r?(c[0]=r.getX(p),c[1]=r.getX(p+1),c[2]=r.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:P,b:g,c:h}=Si;if(P.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),h.fromBufferAttribute(o,c[2]),Si.getNormal(rr),f[0]=`${Math.round(P.x*i)},${Math.round(P.y*i)},${Math.round(P.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(h.x*i)},${Math.round(h.y*i)},${Math.round(h.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let C=(M+1)%3,B=f[M],G=f[C],Q=Si[l[M]],y=Si[l[C]],I=`${B}_${G}`,E=`${G}_${B}`;E in u&&u[E]?(rr.dot(u[E].normal)<=s&&(d.push(Q.x,Q.y,Q.z),d.push(y.x,y.y,y.z)),u[E]=null):I in u||(u[I]={index0:c[M],index1:c[C],normal:rr.clone()})}}for(let p in u)if(u[p]){let{index0:P,index1:g}=u[p];_i.fromBufferAttribute(o,P),Ii.fromBufferAttribute(o,g),d.push(_i.x,_i.y,_i.z),d.push(Ii.x,Ii.y,Ii.z)}this.setAttribute("position",new re(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Kn=class extends hs{constructor(t){super(t),this.uuid=VA(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let A=0,i=this.holes.length;A<i;A++)e[A]=this.holes[A].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,A=t.holes.length;e<A;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,A=this.holes.length;e<A;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,A=t.holes.length;e<A;e++){let i=t.holes[e];this.holes.push(new hs().fromJSON(i))}return this}},rp={triangulate:function(n,t,e=2){let A=t&&t.length,i=A?t[0]*e:n.length,s=Lc(n,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,c,l,f,u,d;if(A&&(s=hp(n,t,s,e)),n.length>80*e){o=c=n[0],a=l=n[1];for(let p=e;p<i;p+=e)f=n[p],u=n[p+1],f<o&&(o=f),u<a&&(a=u),f>c&&(c=f),u>l&&(l=u);d=Math.max(c-o,l-a),d=d!==0?32767/d:0}return qn(s,r,e,o,a,d,0),r}};function Lc(n,t,e,A,i){let s,r;if(i===Ep(n,t,e,A)>0)for(s=t;s<e;s+=A)r=cc(s,n[s],n[s+1],r);else for(s=e-A;s>=t;s-=A)r=cc(s,n[s],n[s+1],r);return r&&Cs(r,r.next)&&(ti(r),r=r.next),r}function HA(n,t){if(!n)return n;t||(t=n);let e=n,A;do if(A=!1,!e.steiner&&(Cs(e,e.next)||ne(e.prev,e,e.next)===0)){if(ti(e),e=t=e.prev,e===e.next)break;A=!0}else e=e.next;while(A||e!==t);return t}function qn(n,t,e,A,i,s,r){if(!n)return;!r&&s&&pp(n,A,i,s);let o=n,a,c;for(;n.prev!==n.next;){if(a=n.prev,c=n.next,s?ap(n,A,i,s):op(n)){t.push(a.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ti(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=cp(HA(n),t,e),qn(n,t,e,A,i,s,2)):r===2&&lp(n,t,e,A,i,s):qn(HA(n),t,e,A,i,s,1);break}}}function op(n){let t=n.prev,e=n,A=n.next;if(ne(t,e,A)>=0)return!1;let i=t.x,s=e.x,r=A.x,o=t.y,a=e.y,c=A.y,l=i<s?i<r?i:r:s<r?s:r,f=o<a?o<c?o:c:a<c?a:c,u=i>s?i>r?i:r:s>r?s:r,d=o>a?o>c?o:c:a>c?a:c,p=A.next;for(;p!==t;){if(p.x>=l&&p.x<=u&&p.y>=f&&p.y<=d&&un(i,o,s,a,r,c,p.x,p.y)&&ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ap(n,t,e,A){let i=n.prev,s=n,r=n.next;if(ne(i,s,r)>=0)return!1;let o=i.x,a=s.x,c=r.x,l=i.y,f=s.y,u=r.y,d=o<a?o<c?o:c:a<c?a:c,p=l<f?l<u?l:u:f<u?f:u,P=o>a?o>c?o:c:a>c?a:c,g=l>f?l>u?l:u:f>u?f:u,h=mo(d,p,t,e,A),M=mo(P,g,t,e,A),C=n.prevZ,B=n.nextZ;for(;C&&C.z>=h&&B&&B.z<=M;){if(C.x>=d&&C.x<=P&&C.y>=p&&C.y<=g&&C!==i&&C!==r&&un(o,l,a,f,c,u,C.x,C.y)&&ne(C.prev,C,C.next)>=0||(C=C.prevZ,B.x>=d&&B.x<=P&&B.y>=p&&B.y<=g&&B!==i&&B!==r&&un(o,l,a,f,c,u,B.x,B.y)&&ne(B.prev,B,B.next)>=0))return!1;B=B.nextZ}for(;C&&C.z>=h;){if(C.x>=d&&C.x<=P&&C.y>=p&&C.y<=g&&C!==i&&C!==r&&un(o,l,a,f,c,u,C.x,C.y)&&ne(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;B&&B.z<=M;){if(B.x>=d&&B.x<=P&&B.y>=p&&B.y<=g&&B!==i&&B!==r&&un(o,l,a,f,c,u,B.x,B.y)&&ne(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function cp(n,t,e){let A=n;do{let i=A.prev,s=A.next.next;!Cs(i,s)&&kc(i,A,A.next,s)&&$n(i,s)&&$n(s,i)&&(t.push(i.i/e|0),t.push(A.i/e|0),t.push(s.i/e|0),ti(A),ti(A.next),A=n=s),A=A.next}while(A!==n);return HA(A)}function lp(n,t,e,A,i,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&wp(r,o)){let a=Fc(r,o);r=HA(r,r.next),a=HA(a,a.next),qn(r,t,e,A,i,s,0),qn(a,t,e,A,i,s,0);return}o=o.next}r=r.next}while(r!==n)}function hp(n,t,e,A){let i=[],s,r,o,a,c;for(s=0,r=t.length;s<r;s++)o=t[s]*A,a=s<r-1?t[s+1]*A:n.length,c=Lc(n,o,a,A,!1),c===c.next&&(c.steiner=!0),i.push(mp(c));for(i.sort(fp),s=0;s<i.length;s++)e=up(i[s],e);return e}function fp(n,t){return n.x-t.x}function up(n,t){let e=dp(n,t);if(!e)return t;let A=Fc(e,n);return HA(A,A.next),HA(e,e.next)}function dp(n,t){let e=t,A=-1/0,i,s=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>A&&(A=u,i=e.x<e.next.x?e:e.next,u===s))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,a=i.x,c=i.y,l=1/0,f;e=i;do s>=e.x&&e.x>=a&&s!==e.x&&un(r<c?s:A,r,a,c,r<c?A:s,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(s-e.x),$n(e,n)&&(f<l||f===l&&(e.x>i.x||e.x===i.x&&gp(i,e)))&&(i=e,l=f)),e=e.next;while(e!==o);return i}function gp(n,t){return ne(n.prev,n,t.prev)<0&&ne(t.next,n,n.next)<0}function pp(n,t,e,A){let i=n;do i.z===0&&(i.z=mo(i.x,i.y,t,e,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Pp(i)}function Pp(n){let t,e,A,i,s,r,o,a,c=1;do{for(e=n,n=null,s=null,r=0;e;){for(r++,A=e,o=0,t=0;t<c&&(o++,A=A.nextZ,!!A);t++);for(a=c;o>0||a>0&&A;)o!==0&&(a===0||!A||e.z<=A.z)?(i=e,e=e.nextZ,o--):(i=A,A=A.nextZ,a--),s?s.nextZ=i:n=i,i.prevZ=s,s=i;e=A}s.nextZ=null,c*=2}while(r>1);return n}function mo(n,t,e,A,i){return n=(n-e)*i|0,t=(t-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function mp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function un(n,t,e,A,i,s,r,o){return(i-r)*(t-o)>=(n-r)*(s-o)&&(n-r)*(A-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(i-r)*(A-o)}function wp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vp(n,t)&&($n(n,t)&&$n(t,n)&&Bp(n,t)&&(ne(n.prev,n,t.prev)||ne(n,t.prev,t))||Cs(n,t)&&ne(n.prev,n,n.next)>0&&ne(t.prev,t,t.next)>0)}function ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Cs(n,t){return n.x===t.x&&n.y===t.y}function kc(n,t,e,A){let i=bi(ne(n,t,e)),s=bi(ne(n,t,A)),r=bi(ne(e,A,n)),o=bi(ne(e,A,t));return!!(i!==s&&r!==o||i===0&&Ui(n,e,t)||s===0&&Ui(n,A,t)||r===0&&Ui(e,n,A)||o===0&&Ui(e,t,A))}function Ui(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function bi(n){return n>0?1:n<0?-1:0}function vp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kc(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $n(n,t){return ne(n.prev,n,n.next)<0?ne(n,t,n.next)>=0&&ne(n,n.prev,t)>=0:ne(n,t,n.prev)<0||ne(n,n.next,t)<0}function Bp(n,t){let e=n,A=!1,i=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(A=!A),e=e.next;while(e!==n);return A}function Fc(n,t){let e=new wo(n.i,n.x,n.y),A=new wo(t.i,t.x,t.y),i=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=i,i.prev=e,A.next=e,e.prev=A,s.next=A,A.prev=s,A}function cc(n,t,e,A){let i=new wo(n,t,e);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function ti(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wo(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ep(n,t,e,A){let i=0;for(let s=t,r=e-A;s<e;s+=A)i+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return i}var Jn=class n{static area(t){let e=t.length,A=0;for(let i=e-1,s=0;s<e;i=s++)A+=t[i].x*t[s].y-t[s].x*t[i].y;return A*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let A=[],i=[],s=[];lc(t),hc(A,t);let r=t.length;e.forEach(lc);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,hc(A,e[a]);let o=rp.triangulate(A,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function lc(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var us=class n extends Ee{constructor(t=new Kn([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let A=[],i=[],s=[],r=[],o=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(o,a,l),o+=a,a=0;this.setIndex(A),this.setAttribute("position",new re(i,3)),this.setAttribute("normal",new re(s,3)),this.setAttribute("uv",new re(r,2));function c(l){let f=i.length/3,u=l.extractPoints(e),d=u.shape,p=u.holes;Jn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,h=p.length;g<h;g++){let M=p[g];Jn.isClockWise(M)===!0&&(p[g]=M.reverse())}let P=Jn.triangulateShape(d,p);for(let g=0,h=p.length;g<h;g++){let M=p[g];d=d.concat(M)}for(let g=0,h=d.length;g<h;g++){let M=d[g];i.push(M.x,M.y,0),s.push(0,0,1),r.push(M.x,M.y)}for(let g=0,h=P.length;g<h;g++){let M=P[g],C=M[0]+f,B=M[1]+f,G=M[2]+f;A.push(C,B,G),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cp(e,t)}static fromJSON(t,e){let A=[];for(let i=0,s=t.shapes.length;i<s;i++){let r=e[t.shapes[i]];A.push(r)}return new n(A,t.curveSegments)}};function Cp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,A=n.length;e<A;e++){let i=n[e];t.shapes.push(i.uuid)}else t.shapes.push(n.uuid);return t}var ds=class extends QA{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Gi(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yn=class{constructor(t,e,A,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(A),this.sampleValues=e,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,A=this._cachedIndex,i=e[A],s=e[A-1];A:{t:{let r;e:{n:if(!(t<i)){for(let o=A+2;;){if(i===void 0){if(t<s)break n;return A=e.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=i,i=e[++A],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(A=2,s=o);for(let a=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===a)break;if(i=s,s=e[--A-1],t>=s)break t}r=A,A=0;break e}break A}for(;A<r;){let o=A+r>>>1;t<e[o]?r=o:A=o+1}if(i=e[A],s=e[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=e.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,i)}return this.interpolate_(A,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,A=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=A[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends yn{constructor(t,e,A,i){super(t,e,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ra,endingEnd:ra}}intervalChanged_(t,e,A){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case oa:s=t,o=2*e-A;break;case aa:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=A}if(a===void 0)switch(this.getSettings_().endingEnd){case oa:r=t,a=2*A-e;break;case aa:r=1,a=A+i[1]-i[0];break;default:r=t-1,a=e}let c=(A-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(a-A),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(t,e,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,l=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(A-e)/(i-e),P=p*p,g=P*p,h=-u*g+2*u*P-u*p,M=(1+u)*g+(-1.5-2*u)*P+(-.5+u)*p+1,C=(-1-d)*g+(1.5+d)*P+.5*p,B=d*g-d*P;for(let G=0;G!==o;++G)s[G]=h*r[l+G]+M*r[c+G]+C*r[a+G]+B*r[f+G];return s}},Bo=class extends yn{constructor(t,e,A,i){super(t,e,A,i)}interpolate_(t,e,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,c=a-o,l=(A-e)/(i-e),f=1-l;for(let u=0;u!==o;++u)s[u]=r[c+u]*f+r[a+u]*l;return s}},Eo=class extends yn{constructor(t,e,A,i){super(t,e,A,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ye=class{constructor(t,e,A,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gi(e,this.TimeBufferType),this.values=Gi(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,A;if(e.toJSON!==this.toJSON)A=e.toJSON(t);else{A={name:t.name,times:Gi(t.times,Array),values:Gi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(A.interpolation=i)}return A.type=t.ValueTypeName,A}InterpolantFactoryMethodDiscrete(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ni:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case Ts:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ni;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Ts}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let A=0,i=e.length;A!==i;++A)e[A]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let A=0,i=e.length;A!==i;++A)e[A]*=t}return this}trim(t,e){let A=this.times,i=A.length,s=0,r=i-1;for(;s!==i&&A[s]<t;)++s;for(;r!==-1&&A[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let A=this.times,i=this.values,s=A.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let a=A[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0&&Dp(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===Ts,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(i)a=!0;else{let f=o*A,u=f-A,d=f+A;for(let p=0;p!==A;++p){let P=e[f+p];if(P!==e[u+p]||P!==e[d+p]){a=!0;break}}}if(a){if(o!==r){t[r]=t[o];let f=o*A,u=r*A;for(let d=0;d!==A;++d)e[u+d]=e[f+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*A,a=r*A,c=0;c!==A;++c)e[a+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*A)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),A=this.constructor,i=new A(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Xr;var jA=class extends Ye{constructor(t,e,A){super(t,e,A)}};jA.prototype.ValueTypeName="bool";jA.prototype.ValueBufferType=Array;jA.prototype.DefaultInterpolation=Ni;jA.prototype.InterpolantFactoryMethodLinear=void 0;jA.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Ye{};Co.prototype.ValueTypeName="color";var Do=class extends Ye{};Do.prototype.ValueTypeName="number";var Mo=class extends yn{constructor(t,e,A,i){super(t,e,A,i)}interpolate_(t,e,A,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(A-e)/(i-e),c=t*o;for(let l=c+o;c!==l;c+=4)Je.slerpFlat(s,0,r,c-o,r,c,a);return s}},gs=class extends Ye{InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var JA=class extends Ye{constructor(t,e,A){super(t,e,A)}};JA.prototype.ValueTypeName="string";JA.prototype.ValueBufferType=Array;JA.prototype.DefaultInterpolation=Ni;JA.prototype.InterpolantFactoryMethodLinear=void 0;JA.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Ye{};xo.prototype.ValueTypeName="vector";var Qo=class{constructor(t,e,A){let i=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=A,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,f){return c.push(l,f),this},this.removeHandler=function(l){let f=c.indexOf(l);return f!==-1&&c.splice(f,2),this},this.getHandler=function(l){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null}}},Mp=new Qo,yo=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let A=this;return new Promise(function(i,s){A.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ps=class extends ps{constructor(t,e,A){super(t,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},or=new te,fc=new T,uc=new T,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,A=this.matrix;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),or.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(or),A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(or)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _o=class extends To{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ps{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new _o}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oo="\\[\\]\\.:\\/",xp=new RegExp("["+Oo+"]","g"),Ho="[^"+Oo+"]",Qp="[^"+Oo.replace("\\.","")+"]",yp=/((?:WC+[\/:])*)/.source.replace("WC",Ho),Tp=/(WCOD+)?/.source.replace("WCOD",Qp),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ho),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ho),Sp=new RegExp("^"+yp+Tp+_p+Ip+"$"),Up=["material","materials","bones","map"],Io=class{constructor(t,e,A){let i=A||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(t,e)}setValue(t,e){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=A.length;i!==s;++i)A[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,A=t.length;e!==A;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,A=t.length;e!==A;++e)t[e].unbind()}},ee=class n{constructor(t,e,A){this.path=e,this.parsedPath=A||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,A){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,A):new n(t,e,A)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(t){let e=Sp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let A={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=A.nodeName.substring(i+1);Up.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return A}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let A=t.skeleton.getBoneByName(e);if(A!==void 0)return A}if(t.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=A(o.children);if(a)return a}return null},i=A(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)t[e++]=A[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let A=this.resolvedProperty;for(let i=0,s=A.length;i!==s;++i)A[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,A=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let c=e.objectIndex;switch(A){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[A]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=Io;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wp=new Float32Array(1);var ei=class{constructor(t=1,e=0,A=0){return this.radius=t,this.phi=e,this.theta=A,this}set(t,e,A){return this.radius=t,this.phi=e,this.theta=A,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,A){return this.radius=Math.sqrt(t*t+e*e+A*A),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,A),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ws=class extends fA{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);var Nc={type:"change"},Jo={type:"start"},Hc={type:"end"},Ds=new Mn,Oc=new Oe,Gp=Math.cos(70*Tc.DEG2RAD),he=new T,xe=2*Math.PI,Xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jo=1e-6,Ms=class extends ws{constructor(t,e=null){super(t,e),this.state=Xt.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:YA.ROTATE,MIDDLE:YA.DOLLY,RIGHT:YA.PAN},this.touches={ONE:XA.ROTATE,TWO:XA.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Je,this._lastTargetPosition=new T,this._quat=new Je().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ei,this._sphericalDelta=new ei,this._scale=1,this._panOffset=new T,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new T,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zp.bind(this),this._onPointerDown=Rp.bind(this),this._onPointerUp=Lp.bind(this),this._onContextMenu=Jp.bind(this),this._onMouseWheel=Np.bind(this),this._onKeyDown=Op.bind(this),this._onTouchStart=Hp.bind(this),this._onTouchMove=jp.bind(this),this._onMouseDown=kp.bind(this),this._onMouseMove=Fp.bind(this),this._interceptControlDown=Yp.bind(this),this._interceptControlUp=Xp.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nc),this.update(),this.state=Xt.NONE}update(t=null){let e=this.object.position;he.copy(e).sub(this.target),he.applyQuaternion(this._quat),this._spherical.setFromVector3(he),this.autoRotate&&this.state===Xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let A=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(A)&&isFinite(i)&&(A<-Math.PI?A+=xe:A>Math.PI&&(A-=xe),i<-Math.PI?i+=xe:i>Math.PI&&(i-=xe),A<=i?this._spherical.theta=Math.max(A,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(A+i)/2?Math.max(A,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(he.setFromSpherical(this._spherical),he.applyQuaternion(this._quatInverse),e.copy(this.target).add(he),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=he.length();r=this._clampDistance(o*this._scale);let a=o-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),s=!!a}else if(this.object.isOrthographicCamera){let o=new T(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=a!==this.object.zoom;let c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=he.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ds.origin.copy(this.object.position),Ds.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ds.direction))<Gp?this.object.lookAt(this.target):(Oc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ds.intersectPlane(Oc,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jo||this._lastTargetPosition.distanceToSquared(this.target)>jo?(this.dispatchEvent(Nc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xe/60*this.autoRotateSpeed*t:xe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){he.setFromMatrixColumn(e,0),he.multiplyScalar(-t),this._panOffset.add(he)}_panUp(t,e){this.screenSpacePanning===!0?he.setFromMatrixColumn(e,1):(he.setFromMatrixColumn(e,0),he.crossVectors(this.object.up,he)),he.multiplyScalar(t),this._panOffset.add(he)}_pan(t,e){let A=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;he.copy(i).sub(this.target);let s=he.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/A.clientHeight,this.object.matrix),this._panUp(2*e*s/A.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/A.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/A.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let A=this.domElement.getBoundingClientRect(),i=t-A.left,s=e-A.top,r=A.width,o=A.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),A=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(A,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),A=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(A,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),A=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(A*A+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let A=this._getSecondPointerPosition(t),i=.5*(t.pageX+A.x),s=.5*(t.pageY+A.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),A=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(A,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),A=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(A*A+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new at,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,A={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:A.deltaY*=16;break;case 2:A.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(A.deltaY*=10),A}};function Rp(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function zp(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Lp(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hc),this.state=Xt.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function kp(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case YA.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Xt.DOLLY;break;case YA.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Xt.ROTATE}break;case YA.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Xt.PAN}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Jo)}function Fp(n){switch(this.state){case Xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Np(n){this.enabled===!1||this.enableZoom===!1||this.state!==Xt.NONE||(n.preventDefault(),this.dispatchEvent(Jo),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Hc))}function Op(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Hp(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case XA.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Xt.TOUCH_ROTATE;break;case XA.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Xt.TOUCH_PAN;break;default:this.state=Xt.NONE}break;case 2:switch(this.touches.TWO){case XA.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Xt.TOUCH_DOLLY_PAN;break;case XA.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Xt.TOUCH_DOLLY_ROTATE;break;default:this.state=Xt.NONE}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Jo)}function jp(n){switch(this._trackPointer(n),this.state){case Xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Xt.NONE}}function Jp(n){this.enabled!==!1&&n.preventDefault()}function Yp(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xp(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yo(n,t=Math.PI/3){let e=Math.cos(t),A=(1+1e-10)*100,i=[new T,new T,new T],s=new T,r=new T,o=new T,a=new T;function c(P){let g=~~(P.x*A),h=~~(P.y*A),M=~~(P.z*A);return`${g},${h},${M}`}let l=n.index?n.toNonIndexed():n,f=l.attributes.position,u={};for(let P=0,g=f.count/3;P<g;P++){let h=3*P,M=i[0].fromBufferAttribute(f,h+0),C=i[1].fromBufferAttribute(f,h+1),B=i[2].fromBufferAttribute(f,h+2);s.subVectors(B,C),r.subVectors(M,C);let G=new T().crossVectors(s,r).normalize();for(let Q=0;Q<3;Q++){let y=i[Q],I=c(y);I in u||(u[I]=[]),u[I].push(G)}}let d=new Float32Array(f.count*3),p=new Me(d,3,!1);for(let P=0,g=f.count/3;P<g;P++){let h=3*P,M=i[0].fromBufferAttribute(f,h+0),C=i[1].fromBufferAttribute(f,h+1),B=i[2].fromBufferAttribute(f,h+2);s.subVectors(B,C),r.subVectors(M,C),o.crossVectors(s,r).normalize();for(let G=0;G<3;G++){let Q=i[G],y=c(Q),I=u[y];a.set(0,0,0);for(let E=0,m=I.length;E<m;E++){let x=I[E];o.dot(x)>e&&a.add(x)}a.normalize(),p.setXYZ(h+G,a.x,a.y,a.z)}}return l.setAttribute("normal",p),l}var ni=new T;function Re(n,t,e,A,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),a=Math.PI/4;ni.copy(t),ni[A]=0,ni.normalize();let c=.5*r/(r+o),l=1-ni.angleTo(n)/a;return Math.sign(ni[e])===1?l*c:o/(r+o)+c+c*(1-l)}var xs=class extends OA{constructor(t=1,e=1,A=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,A/2,s),super(1,1,1,i,i,i),i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new T,a=new T,c=new T(t,e,A).divideScalar(2).subScalar(s),l=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=l.length/6,p=new T,P=.5/i;for(let g=0,h=0;g<l.length;g+=3,h+=2)switch(o.fromArray(l,g),a.copy(o),a.x-=Math.sign(a.x)*P,a.y-=Math.sign(a.y)*P,a.z-=Math.sign(a.z)*P,a.normalize(),l[g+0]=c.x*Math.sign(o.x)+a.x*s,l[g+1]=c.y*Math.sign(o.y)+a.y*s,l[g+2]=c.z*Math.sign(o.z)+a.z*s,f[g+0]=a.x,f[g+1]=a.y,f[g+2]=a.z,Math.floor(g/d)){case 0:p.set(1,0,0),u[h+0]=Re(p,a,"z","y",s,A),u[h+1]=1-Re(p,a,"y","z",s,e);break;case 1:p.set(-1,0,0),u[h+0]=1-Re(p,a,"z","y",s,A),u[h+1]=1-Re(p,a,"y","z",s,e);break;case 2:p.set(0,1,0),u[h+0]=1-Re(p,a,"x","z",s,t),u[h+1]=Re(p,a,"z","x",s,A);break;case 3:p.set(0,-1,0),u[h+0]=1-Re(p,a,"x","z",s,t),u[h+1]=1-Re(p,a,"z","x",s,A);break;case 4:p.set(0,0,1),u[h+0]=1-Re(p,a,"x","y",s,t),u[h+1]=1-Re(p,a,"y","x",s,e);break;case 5:p.set(0,0,-1),u[h+0]=Re(p,a,"x","y",s,t),u[h+1]=1-Re(p,a,"y","x",s,e);break}}};var jc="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OAfgApABOAdEA84BOAdsDc4BOAdEA4IDOAfgAjoEOAdsDYIDOAfgAjoEOAeg8GAJOAdsDYIDOAdsDc4BOAdsDYIDOAfoDpABOAfgApABOAdsDc4BOAfoDpABOAfoDpABOAdsDYIDOAfoDmAJOAdsDYIDOAeg8GAJOAfoDmAJyPig8JABCPr08ZAByPj08ZAByPj8/5ABCPr8/5AByPhQAZABCPr8/5ABiPxQAZAByPhQAZABCPr08ZABiPxQAZABCPr8/5AByPjgApABiPzgApAByPjoDpABiPzgApABeANQAZAByPjoDpABiPxQAZABeANQAZABiPzgApABCPr08ZABeANQAZABiPxQAZABeANQAZABeAPgApAByPjoDpABCPr08ZAB+AX08ZABeANQAZAByPig8JAB+AX08ZABCPr08ZAB+AX08ZAB+AX8/5ABeANQAZAByPig8JABOAeg8JAB+AX08ZABOAeg8JABOAf08ZAB+AX08ZAB+AX8/5ABOAf8/5ABeANQAZABOAf8/5ABOAdQAZABeANQAZABeAPgApABOAfgApAByPjoDpABOAfgApABOAfoDpAByPjoDpAByPig8JAByPj08ZAByPig8GAJyPj08ZAByPj08UgDyPig8GAJyPj08UgDyPj8/0gDyPig8GAJyPj8/5AByPhQAZAByPj8/0gDyPhQAZAByPhQAToEyPj8/0gDyPj8/0gDyPhQAToEyPig8GAJyPhQAToEyPjgAjoEyPig8GAJyPjgApAByPhEA84ByPjgAjoEyPhEA84ByPhEA4IDyPjgAjoEyPjgApAByPhsDc4ByPhEA84ByPhEA4IDyPhsDYIDyPjgAjoEyPjgAjoEyPhsDYIDyPig8GAJyPhsDc4ByPjoDpAByPhsDYIDyPjgApAByPjoDpAByPhsDc4ByPjoDpAByPjoDmAJyPhsDYIDyPhsDYIDyPjoDmAJyPig8GAJyPj08ZABCPr08ZABCPr08UgDyPj08ZABCPr08UgDyPj08UgDyPj8/0gDCPr08UgDCPr8/0gDyPj8/0gDyPj08UgDCPr08UgDyPj8/5ABCPr8/0gDCPr8/5AByPj8/5AByPj8/0gDCPr8/0gD+AX08UgDOAf8/0gD+AX8/0gD+AX08UgDOAf08UgDOAf8/0gD+AX08UgD+AX08ZABOAf08ZAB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LvjP77gAavie77gAN/il7+MAN/il7+MA//fX7+MALvjP77gA9/cG8LgALvjP77gA//fX7+MA//fX7+MAzfcP8OMA9/cG8LgAxvdC8LgA9/cG8LgAzfcP8OMAzfcP8OMAoPdL8OMAxvdC8LgAnPeD8LgAxvdC8LgAoPdL8OMAoPdL8OMAefeL8OMAnPeD8LgAeffH8LgAnPeD8LgAefeL8OMAefeL8OMAWffP8OMAeffH8LgAXfcQ8bgAeffH8LgAWffP8OMAWffP8OMAQPcW8eMAXfcQ8bgASfda8bgAXfcQ8bgAQPcW8eMAQPcW8eMALvdf8eMASfda8bgAPfen8bgASfda8bgALvdf8eMALvdf8eMAI/ep8eMAPfen8bgAOff08bgAPfen8bgAI/ep8eMAI/ep8eMAH/f08eMAOff08bgA8/kz75IAHPoy75IAHPoR77gAHPoR77gAz/kV77gA8/kz75IAofk875IA8/kz75IAz/kV77gAz/kV77gAgvkh77gAofk875IAUflP75IAofk875IAgvkh77gAgvkh77gAOPk177gAUflP75IABPlr75IAUflP75IAOPk177gAOPk177gA7/hR77gABPlr75IAu/iQ75IABPlr75IA7/hR77gA7/hR77gAq/h077gAu/iQ75IAq/h077gAavie77gAu/iQ75IAdvi975IAu/iQ75IAavie77gAavie77gALvjP77gAdvi975IAN/jy75IAdvi975IALvjP77gALvjP77gA9/cG8LgAN/jy75IA//cu8JIAN/jy75IA9/cG8LgA9/cG8LgAxvdC8LgA//cu8JIAzvdw8JIA//cu8JIAxvdC8LgAxvdC8LgAnPeD8LgAzvdw8JIApfe38JIAzvdw8JIAnPeD8LgAnPeD8LgAeffH8LgApfe38JIAhPcC8ZIApfe38JIAeffH8LgAeffH8LgAXfcQ8bgAhPcC8ZIAbfdR8ZIAhPcC8ZIAXfcQ8bgAXfcQ8bgASfda8bgAbfdR8ZIAX/ei8ZIAbfdR8ZIASfda8bgASfda8bgAPfen8bgAX/ei8ZIAWvf08ZIAX/ei8ZIAPfen8bgAPfen8bgAOff08bgAWvf08ZIADQYz75IA5AUy75IA5AWJ7zsA5AWJ7zsAHQaM7zsADQYz75IAXwY875IADQYz75IAHQaM7zsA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0AIk7+IGFAMk778G0gIL7+YGFgML78IG0gIL7+YGFAMk778GFAMk778GTgMk744GFgML78IGUQML75EGFgML78IGTgMk744GTgMk744GfwMk71QGUQML75EGggML71YGUQML75EGfwMk71QGfwMk71QGogMk7xAGggML71YGpgML7xIGggML71YGogMk7xAGogMk7xAGuQMk78gFpgML7xIGvAML78gFpgML7xIGuQMk78gFuQMk78gFwAMk73wFvAML78gFxAML73wFvAML78gFwAMk73wFPAIL7wQHiAIL7/wGPAL17g8HiwL17ggHPAL17g8HiAIL7/wGiAIL7/wG0gIL7+YGiwL17ggH1gL17vEGiwL17ggH0gIL7+YG0gIL7+YGFgML78IG1gL17vEGHAP17ssG1gL17vEGFgML78IGFgML78IGUQML75EGHAP17ssGWQP17pkGHAP17ssGUQML75EGUQML75EGggML71YGWQP17pkGiwP17lwGWQP17pkGggML71YGggML71YGpgML7xIGiwP17lwGsQP17hYGiwP17lwGpgML7xIGpgML7xIGvAML78gFsQP17hYGyAP17ssFsQP17hYGvAML78gFvAML78gFxAML73wFyAP17ssFzwP17nwFyAP17ssFxAML73wFhQLj7hsHPALj7iEHPAL17g8HPAL17g8HiwL17ggHhQLj7hsHzALj7ggHhQLj7hsHiwL17ggHiwL17ggH1gL17vEGzALj7ggHDgPj7ukGzALj7ggH1gL17vEG1gL17vEGHAP17ssGDgPj7ukGSwPj7r4GDgPj7ukGHAP17ssGHAP17ssGWQP17pkGSwPj7r4GfgPj7osGSwPj7r4GWQP17pkGWQP17pkGiwP17lwGfgPj7osGqQPj7k4GfgPj7osGiwP17lwGiwP17lwGsQP17hYGqQPj7k4GyAPj7gwGqQPj7k4GsQP17hYGsQP17hYGyAP17ssFyAPj7gwG2wPj7sUFyAPj7gwGyAP17ssFyAP17ssFzwP17nwF2wPj7sUF4QPj7nwF2wPj7sUFzwP17nwFPALj7iEHhQLj7hsHPALY7jcHiQLY7jEHPALY7jcHhQLj7hsHhQLj7hsHzALj7ggHiQLY7jEH1ALY7h0HiQLY7jEHzALj7ggHzALj7ggHDgPj7ukG1ALY7h0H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HAP17ikEWQP17lsEFgML7zIEUQML72MEFgML7zIEWQP17lsEWQP17lsEiwP17pgEUQML72MEggML754EUQML72MEiwP17pgEiwP17pgEsQP17t4EggML754EpgML7+IEggML754EsQP17t4EsQP17t4EyAP17ikFpgML7+IEvAML7ywFpgML7+IEyAP17ikFyAP17ikFzwP17ngFvAML7ywFxAML73gFvAML7ywFzwP17ngFPAIL7/ADiAIL7/gDPAIk7/QDiAIk7/sDPAIk7/QDiAIL7/gDiAIL7/gD0gIL7w4EiAIk7/sD0AIk7xIEiAIk7/sD0gIL7w4E0gIL7w4EFgML7zIE0AIk7xIEFAMk7zUE0AIk7xIEFgML7zIEFgML7zIEUQML72MEFAMk7zUETgMk72YEFAMk7zUEUQML72MEUQML72MEggML754ETgMk72YEfwMk76AETgMk72YEggML754EggML754EpgML7+IEfwMk76AEogMk7+QEfwMk76AEpgML7+IEpgML7+IEvAML7ywFogMk7+QEuQMk7ywFogMk7+QEvAML7ywFvAML7ywFxAML73gFuQMk7ywFwAMk73gFuQMk7ywFxAML73gFPALU7qQDPALY7r0DxP3U7qQDPALY7r0DxP3Y7r0DxP3U7qQDPALY7r0DPALj7tMDxP3Y7r0DPALj7tMDxP3j7tMDxP3Y7r0DPALj7tMDPAL17uUDxP3j7tMDPAL17uUDxP317uUDxP3j7tMDPAL17uUDPAIL7/ADxP317uUDPAIL7/ADxP0L7/ADxP317uUDPAIL7/ADPAIk7/QDxP0L7/ADPAIk7/QDxP0k7/QDxP0L7/AD/PacBawIxPecBWAJxPecBawI/PacBawI/PacBWAJxPecBWAJ/PYUC6wIxPcUC6wIxPcUC2AJ/PYUC6wIxPcUC2AJ/PYUC2AJxPcUC6wIxPecBawIxPecBWAJxPcUC6wIxPecBWAJxPcUC2AJxPcUC6wI/PacBawIxPecBawIxPcUC6wI/PYUC6wI/PacBawIPAgUC6wIPAicBWAJPAicBawIPAgUC6wIPAgUC2AJPAicBWAJPAicBWAJBAmcBawIPAicBawIPAicBWAJBAmcBWAJBAmcBawIPAgUC2AJPAgUC6wIBAkUC6wIPAgUC2AJBAkUC6wIBAkUC2AJBAmcBawIPAgUC6wIPAicBawIBAmcBawIBAkUC6wIPAgUC6wI",Jc="Twj08VUBpggMDv4ATwgMDlUBTwj08VUBpgj08f4ApggMDv4Apgj08f4Axwj08dgApggMDv4Axwj08dgAxwgMDtgApggMDv4Axwj08dgA4Qj08a0AxwgMDtgA4Qj08a0A4QgMDq0AxwgMDtgA4Qj08a0A9Aj08X4A4QgMDq0A9Aj08X4A9AgMDn4A4QgMDq0A9Aj08X4AAAn08U4A9AgMDn4AAAn08U4AAAkMDk4A9AgMDn4AAAn08U4ABAn08RsAAAkMDk4ABAn08RsABAkMDhsAAAkMDk4ADQbNEP4A5AXOEP4A5AV3EFUB5AV3EFUBHQZ0EFUBDQbNEP4AXwbEEP4ADQbNEP4AHQZ0EFUBHQZ0EFUBaAZoEFUBXwbEEP4ArwaxEP4AXwbEEP4AaAZoEFUBaAZoEFUBsgZTEFUBrwaxEP4A/AaVEP4ArwaxEP4AsgZTEFUBsgZTEFUB+AY2EFUB/AaVEP4ARQdwEP4A/AaVEP4A+AY2EFUB+AY2EFUBOgcQEFUBRQdwEP4AigdDEP4ARQdwEP4AOgcQEFUBOgcQEFUBdgfiD1UBigdDEP4AyQcOEP4AigdDEP4AdgfiD1UBdgfiD1UBrQetD1UByQcOEP4AAQjSD/4AyQcOEP4ArQetD1UBrQetD1UB3QdxD1UBAQjSD/4AMgiQD/4AAQjSD/4A3QdxD1UB3QdxD1UBBQgxD1UBMgiQD/4AWwhJD/4AMgiQD/4ABQgxD1UBBQgxD1UBJQjrDlUBWwhJD/4AfAj+Dv4AWwhJD/4AJQjrDlUBJQjrDlUBPAijDlUBfAj+Dv4AkwivDv4AfAj+Dv4APAijDlUBPAijDlUBSghYDlUBkwivDv4AoQheDv4AkwivDv4ASghYDlUBSghYDlUBTwgMDlUBoQheDv4ApggMDv4AoQheDv4ATwgMDlUB5AXOEP4ADQbNEP4A5AXvENgAMQbrENgA5AXvENgADQbNEP4ADQbNEP4AXwbEEP4AMQbrENgAfgbfENgAMQbrENgAXwbEEP4AXwbEEP4ArwaxEP4AfgbfENgAyAbLENgAfgbfENgArwaxEP4ArwaxEP4A/AaVEP4AyAbLENgAEQevENgAyAbLENgA/AaVEP4A/AaVEP4ARQdwEP4AEQevENgAVQeMENgAEQevENgARQdwEP4AlgdiENgAVQeMENgARQdwEP4ARQdwEP4AigdDEP4AlgdiENgA0gcxENgAlgdiENgAigdDEP4AigdDEP4AyQcOEP4A0gcxENgACQj6D9gA0gcxENgAyQcOEP4AyQcOEP4AAQjSD/4ACQj6D9gAOgi+D9gACQj6D9gAAQjSD/4AAQjSD/4AMgiQD/4AOgi+D9gAZAh9D9gAOgi+D9gAMgiQD/4AMgiQD/4AWwhJD/4AZAh9D9gAhwg5D9gAZAh9D9gAWwhJD/4AWwhJD/4AfAj+Dv4Ahwg5D9gAowjwDtgAhwg5D9gAfAj+Dv4AfAj+Dv4AkwivDv4AowjwDtgAtwimDtgAowjwDtgAkwivDv4AkwivDv4AoQheDv4AtwimDtgAwwhZDtgAtwimDtgAoQheDv4AoQheDv4ApggMDv4AwwhZDtgAxwgMDtgAwwhZDtgApggMDv4ALwYFEa0A5AUJEa0A5AXvENgA5AXvENgAMQbrENgALwYFEa0AeQb6EK0ALwYFEa0AMQbrENgAMQbrENgAfgbfENgAeQb6EK0AwgboEK0AeQb6EK0AfgbfENgAfgbfENgAyAbLENgAwgboEK0ACQfPEK0AwgboEK0AyAbLENgAyAbLENgAEQevENgACQfPEK0ATQevEK0ACQfPEK0AEQevENgAEQevENgAVQeMENgATQevEK0AjQeIEK0ATQevEK0AVQeMENgAVQeMENgAlgdiENgAjQeIEK0AyQdbEK0AjQeIEK0AlgdiENgAlgdiENgA0gcxENgAyQdbEK0AAQgpEK0AyQdbEK0A0gcxENgA0gcxENgACQj6D9gAAQgpEK0AMwjxD60AAQgpEK0ACQj6D9gACQj6D9gAOgi+D9gAMwjxD60AYAi1D60AMwjxD60AOgi+D9gAOgi+D9gAZAh9D9gAYAi1D60Ahwh1D60AYAi1D60AZAh9D9gAZAh9D9gAhwg5D9gAhwh1D60ApwgxD60Ahwh1D60Ahwg5D9gAhwg5D9gAowjwDtgApwgxD60AwAjqDq0ApwgxD60AowjwDtgAowjwDtgAtwimDtgAwAjqDq0A0gihDq0AwAjqDq0AtwimDtgAtwimDtgAwwhZDtgA0gihDq0A3QhXDq0A0gihDq0AwwhZDtgAwwhZDtgAxwgMDtgA3QhXDq0A4QgMDq0A3QhXDq0AxwgMDtgA5AUJEa0ALwYFEa0A5AUcEX4AMQYZEX4A5AUcEX4ALwYFEa0ALwYFEa0AeQb6EK0AMQYZEX4AfQYNEX4AMQYZEX4AeQb6EK0AeQb6EK0AwgboEK0AfQYNEX4AyAb7EH4AfQYNEX4AwgboEK0AwgboEK0ACQfPEK0AyAb7EH4AEAfhEH4AyAb7EH4ACQfPEK0ACQfPEK0ATQevEK0AEAfhEH4AVgfAEH4AEAfhEH4ATQevEK0ATQevEK0AjQeIEK0AVgfAEH4AmAeYEH4AVgfAEH4AjQeIEK0AjQeIEK0AyQdbEK0AmAeYEH4A1gdqEH4AmAeYEH4AyQdbEK0AyQdbEK0AAQgpEK0A1gdqEH4ADwg3EH4A1gdqEH4AAQgpEK0AAQgpEK0AMwjxD60ADwg3EH4AQgj+D34ADwg3EH4AMwjxD60AMwjxD60AYAi1D60AQgj+D34AcAjAD34AQgj+D34AYAi1D60AYAi1D60Ahwh1D60AcAjAD34AmAh+D34AcAjAD34Ahwh1D60Ahwh1D60ApwgxD60AmAh+D34AuQg4D34AmAh+D34ApwgxD60ApwgxD60AwAjqDq0AuQg4D34A0wjwDn4AuQg4D34AwAjqDq0AwAjqDq0A0gihDq0A0wjwDn4A5QilDn4A0wjwDn4A0gihDq0A0gihDq0A3QhXDq0A5QilDn4A8QhZDn4A5QilDn4A3QhXDq0A3QhXDq0A4QgMDq0A8QhZDn4A9AgMDn4A8QhZDn4A4QgMDq0A5AUcEX4AMQYZEX4A5AUoEU4AMgYkEU4A5AUoEU4AMQYZEX4AMQYZEX4AfQYNEX4AMgYkEU4AfwYZEU4AMgYkEU4AfQYNEX4AfQYNEX4AyAb7EH4AfwYZEU4AywYGEU4AfwYZEU4AyAb7EH4AyAb7EH4AEAfhEH4AywYGEU4AFQfrEE4AywYGEU4AEAfhEH4AEAfhEH4AVgfAEH4AFQfrEE4AWwfKEE4AFQfrEE4AVgfAEH4AVgfAEH4AmAeYEH4AWwfKEE4AngeiEE4AWwfKEE4AmAeYEH4AmAeYEH4A1gdqEH4AngeiEE4A3QdzEE4AngeiEE4A1gdqEH4A1gdqEH4ADwg3EH4A3QdzEE4AFwg/EE4A3QdzEE4ADwg3EH4ADwg3EH4AQgj+D34AFwg/EE4ASwgFEE4AFwg/EE4AQgj+D34AQgj+D34AcAjAD34ASwgFEE4AegjGD04ASwgFEE4AcAjAD34AcAjAD34AmAh+D34AegjGD04AogiDD04AegjGD04AmAh+D34AmAh+D34AuQg4D34AogiDD04Awwg9D04AogiDD04AuQg4D34AuQg4D34A0wjwDn4Awwg9D04A3gjzDk4Awwg9D04A0wjwDn4A0wjwDn4A5QilDn4A3gjzDk4A8QinDk4A3gjzDk4A5QilDn4A5QilDn4A8QhZDn4A8QinDk4A/AhaDk4A8QinDk4A8QhZDn4A8QhZDn4A9AgMDn4A/AhaDk4AAAkMDk4A/AhaDk4A9AgMDn4AIAYqERsA5AUsERsA5AUoEU4A5AUoEU4AMgYkEU4AIAYqERsAbwYgERsAIAYqERsAMgYkEU4AMgYkEU4AfwYZEU4AbwYgERsAvQYOERsAbwYgERsAfwYZEU4AfwYZEU4AywYGEU4AvQYOERsACAf1EBsAvQYOERsAywYGEU4AywYGEU4AFQfrEE4ACAf1EBsAUQfUEBsACAf1EBsAFQfrEE4AFQfrEE4AWwfKEE4AUQfUEBsAlgesEBsAUQfUEBsAWwfKEE4AWwfKEE4AngeiEE4AlgesEBsA1wd9EBsAlgesEBsAngeiEE4AngeiEE4A3QdzEE4A1wd9EBsAEwhJEBsA1wd9EBsA3QdzEE4A3QdzEE4AFwg/EE4AEwhJEBsASQgOEBsAEwhJEBsAFwg/EE4AFwg/EE4ASwgFEE4ASQgOEBsAeQjPDxsASQgOEBsASwgFEE4ASwgFEE4AegjGD04AeQjPDxsAowiLDxsAeQjPDxsAegjGD04AegjGD04AogiDD04AowiLDxsAxQhDDxsAowiLDxsAogiDD04AogiDD04Awwg9D04AxQhDDxsA4Aj4DhsAxQhDDxsAwwg9D04Awwg9D04A3gjzDk4A4Aj4DhsA9AirDhsA4Aj4DhsA3gjzDk4A3gjzDk4A8QinDk4A9AirDhsAAAlcDhsA9AirDhsA8QinDk4A8QinDk4A/AhaDk4AAAlcDhsABAkMDhsAAAlcDhsA/AhaDk4A/AhaDk4AAAkMDk4ABAkMDhsA5AXOEP4AHPp3EFUB5AV3EFUB5AXOEP4AHPrOEP4AHPp3EFUB5AXOEP4A5AXvENgAHPrOEP4A5AXvENgAHPrvENgAHPrOEP4A5AXvENgA5AUJEa0AHPrvENgA5AUJEa0AHPoJEa0AHPrvENgA5AUJEa0A5AUcEX4AHPoJEa0A5AUcEX4AHPocEX4AHPoJEa0A5AUcEX4A5AUoEU4AHPocEX4A5AUoEU4AHPooEU4AHPocEX4A5AUoEU4A5AUsERsAHPooEU4A5AUsERsAHPosERsAHPooEU4ACfp2EFUBHPp3EFUBHPrOEP4AHPrOEP4A8/nNEP4ACfp2EFUBvflvEFUBCfp2EFUB8/nNEP4A8/nNEP4AofnEEP4AvflvEFUBc/lfEFUBvflvEFUBofnEEP4AofnEEP4AUfmxEP4Ac/lfEFUBK/lGEFUBc/lfEFUBUfmxEP4AUfmxEP4ABPmVEP4AK/lGEFUB5/gkEFUBK/lGEFUBBPmVEP4ABPmVEP4Au/hwEP4A5/gkEFUBu/hwEP4AdvhDEP4A5/gkEFUBp/j6D1UB5/gkEFUBdvhDEP4AdvhDEP4AN/gOEP4Ap/j6D1UBbfjID1UBp/j6D1UBN/gOEP4AN/gOEP4A//fSD/4AbfjID1UBOviQD1UBbfjID1UB//fSD/4A//fSD/4AzveQD/4AOviQD1UBDvhSD1UBOviQD1UBzveQD/4AzveQD/4ApfdJD/4ADvhSD1UB6vcPD1UBDvhSD1UBpfdJD/4ApfdJD/4AhPf+Dv4A6vcPD1UBz/fIDlUB6vcPD1UBhPf+Dv4AhPf+Dv4AbfevDv4Az/fIDlUBvPd+DlUBz/fIDlUBbfevDv4AbfevDv4AX/deDv4AvPd+DlUBs/cyDlUBvPd+DlUBX/deDv4AX/deDv4AWvcMDv4As/cyDlUBsfcMDlUBs/cyDlUBWvcMDv4AHPosERsACPosERsAHPooEU4AzvkkEU4AHPooEU4ACPosERsACPosERsAufkmERsAzvkkEU4AgfkZEU4AzvkkEU4AufkmERsAufkmERsAavkYERsAgfkZEU4ANfkGEU4AgfkZEU4AavkYERsAavkYERsAHfkCERsANfkGEU4A6/jrEE4ANfkGEU4AHfkCERsAHfkCERsA0/jlEBsA6/jrEE4ApfjKEE4A6/jrEE4A0/jlEBsA0/jlEBsAjPjBEBsApfjKEE4AYviiEE4ApfjKEE4AjPjBEBsAjPjBEBsASfiWEBsAYviiEE4AI/hzEE4AYviiEE4ASfiWEBsASfiWEBsAC/hkEBsAI/hzEE4A6fc/EE4AI/hzEE4AC/hkEBsAC/hkEBsA0vcsEBsA6fc/EE4AtfcFEE4A6fc/EE4A0vcsEBsA0vcsEBsAnvfvDxsAtfcFEE4AhvfGD04AtfcFEE4AnvfvDxsAnvfvDxsAcfetDxsAhvfGD04AXveDD04AhvfGD04AcfetDxsAcfetDxsAS/dnDxsAXveDD04APfc9D04AXveDD04AS/dnDxsAS/dnDxsALPceDxsAPfc9D04AIvfzDk4APfc9D04ALPceDxsALPceDxsAFffRDhsAIvfzDk4AD/enDk4AIvfzDk4AFffRDhsAFffRDhsABfeDDhsAD/enDk4ABPdaDk4AD/enDk4ABfeDDhsABfeDDhsA/fY0DhsABPdaDk4AAPcMDk4ABPdaDk4A/fY0DhsA/fY0DhsA/PYMDhsAAPcMDk4AHPooEU4AzvkkEU4AHPocEX4Az/kZEX4AHPocEX4AzvkkEU4AzvkkEU4AgfkZEU4Az/kZEX4Ag/kNEX4Az/kZEX4AgfkZEU4AgfkZEU4ANfkGEU4Ag/kNEX4AOPn7EH4Ag/kNEX4ANfkGEU4ANfkGEU4A6/jrEE4AOPn7EH4A8PjhEH4AOPn7EH4A6/jrEE4A6/jrEE4ApfjKEE4A8PjhEH4AqvjAEH4A8PjhEH4ApfjKEE4ApfjKEE4AYviiEE4AqvjAEH4AaPiYEH4AqvjAEH4AYviiEE4AYviiEE4AI/hzEE4AaPiYEH4AKvhqEH4AaPiYEH4AI/hzEE4AI/hzEE4A6fc/EE4AKvhqEH4A8fc3EH4AKvhqEH4A6fc/EE4A6fc/EE4AtfcFEE4A8fc3EH4Avvf+D34A8fc3EH4AtfcFEE4AtfcFEE4AhvfGD04Avvf+D34AkPfAD34Avvf+D34AhvfGD04AhvfGD04AXveDD04AkPfAD34AaPd+D34AkPfAD34AXveDD04AXveDD04APfc9D04AaPd+D34AR/c4D34AaPd+D34APfc9D04APfc9D04AIvfzDk4AR/c4D34ALffwDn4AR/c4D34AIvfzDk4AIvfzDk4AD/enDk4ALffwDn4AG/elDn4ALffwDn4AD/enDk4AD/enDk4ABPdaDk4AG/elDn4AD/dZDn4AG/elDn4ABPdaDk4ABPdaDk4AAPcMDk4AD/dZDn4ADPcMDn4AD/dZDn4AAPcMDk4AHPocEX4Az/kZEX4AHPoJEa0A0fkFEa0AHPoJEa0Az/kZEX4Az/kZEX4Ag/kNEX4A0fkFEa0Ah/n6EK0A0fkFEa0Ag/kNEX4Ag/kNEX4AOPn7EH4Ah/n6EK0APvnoEK0Ah/n6EK0AOPn7EH4AOPn7EH4A8PjhEH4APvnoEK0A9/jPEK0APvnoEK0A8PjhEH4A8PjhEH4AqvjAEH4A9/jPEK0As/ivEK0A9/jPEK0AqvjAEH4AqvjAEH4AaPiYEH4As/ivEK0Ac/iIEK0As/ivEK0AaPiYEH4AaPiYEH4AKvhqEH4Ac/iIEK0AN/hbEK0Ac/iIEK0AKvhqEH4AKvhqEH4A8fc3EH4AN/hbEK0A//cpEK0AN/hbEK0A8fc3EH4A8fc3EH4Avvf+D34A//cpEK0AzffxD60A//cpEK0Avvf+D34Avvf+D34AkPfAD34AzffxD60AoPe1D60AzffxD60AkPfAD34AkPfAD34AaPd+D34AoPe1D60Aefd1D60AoPe1D60AaPd+D34AaPd+D34AR/c4D34Aefd1D60AWfcxD60Aefd1D60AR/c4D34AR/c4D34ALffwDn4AWfcxD60AQPfqDq0AWfcxD60ALffwDn4ALffwDn4AG/elDn4AQPfqDq0ALvehDq0AQPfqDq0AG/elDn4AG/elDn4AD/dZDn4ALvehDq0AI/dXDq0ALvehDq0AD/dZDn4AD/dZDn4ADPcMDn4AI/dXDq0AH/cMDq0AI/dXDq0ADPcMDn4AHPoJEa0A0fkFEa0AHPrvENgAz/nrENgAHPrvENgA0fkFEa0A0fkFEa0Ah/n6EK0Az/nrENgAgvnfENgAz/nrENgAh/n6EK0Ah/n6EK0APvnoEK0AgvnfENgAOPnLENgAgvnfENgAPvnoEK0APvnoEK0A9/jPEK0AOPnLENgA7/ivENgAOPnLENgA9/jPEK0A9/jPEK0As/ivEK0A7/ivENgAq/iMENgA7/ivENgAs/ivEK0As/ivEK0Ac/iIEK0Aq/iMENgAavhiENgAq/iMENgAc/iIEK0Ac/iIEK0AN/hbEK0AavhiENgALvgxENgAavhiENgAN/hbEK0AN/hbEK0A//cpEK0ALvgxENgA9/f6D9gALvgxENgA//cpEK0A//cpEK0AzffxD60A9/f6D9gAxve+D9gA9/f6D9gAzffxD60AzffxD60AoPe1D60Axve+D9gAnPd9D9gAxve+D9gAoPe1D60AoPe1D60Aefd1D60AnPd9D9gAefc5D9gAnPd9D9gAefd1D60Aefd1D60AWfcxD60Aefc5D9gAXffwDtgAefc5D9gAWfcxD60AWfcxD60AQPfqDq0AXffwDtgASfemDtgAXffwDtgAQPfqDq0AQPfqDq0ALvehDq0ASfemDtgAPfdZDtgASfemDtgALvehDq0ALvehDq0AI/dXDq0APfdZDtgAOfcMDtgAPfdZDtgAI/dXDq0AI/dXDq0AH/cMDq0AOfcMDtgA8/nNEP4AHPrOEP4AHPrvENgAHPrvENgAz/nrENgA8/nNEP4AofnEEP4A8/nNEP4Az/nrENgAz/nrENgAgvnfENgAofnEEP4AUfmxEP4AofnEEP4AgvnfENgAgvnfENgAOPnLENgAUfmxEP4ABPmVEP4AUfmxEP4AOPnLENgAOPnLENgA7/ivENgABPmVEP4Au/hwEP4ABPmVEP4A7/ivENgA7/ivENgAq/iMENgAu/hwEP4Aq/iMENgAavhiENgAu/hwEP4AdvhDEP4Au/hwEP4AavhiENgAavhiENgALvgxENgAdvhDEP4AN/gOEP4AdvhDEP4ALvgxENgALvgxENgA9/f6D9gAN/gOEP4A//fSD/4AN/gOEP4A9/f6D9gA9/f6D9gAxve+D9gA//fSD/4AzveQD/4A//fSD/4Axve+D9gAxve+D9gAnPd9D9gAzveQD/4ApfdJD/4AzveQD/4AnPd9D9gAnPd9D9gAefc5D9gApfdJD/4AhPf+Dv4ApfdJD/4Aefc5D9gAefc5D9gAXffwDtgAhPf+Dv4AbfevDv4AhPf+Dv4AXffwDtgAXffwDtgASfemDtgAbfevDv4AX/deDv4AbfevDv4ASfemDtgASfemDtgAPfdZDtgAX/deDv4AWvcMDv4AX/deDv4APfdZDtgAPfdZDtgAOfcMDtgAWvcMDv4AWvcMDv4Asff08VUBsfcMDlUBWvcMDv4AWvf08f4Asff08VUBWvcMDv4AOfcMDtgAWvf08f4AOfcMDtgAOff08dgAWvf08f4AOfcMDtgAH/cMDq0AOff08dgAH/cMDq0AH/f08a0AOff08dgAH/cMDq0ADPcMDn4AH/f08a0ADPcMDn4ADPf08X4AH/f08a0ADPcMDn4AAPcMDk4ADPf08X4AAPcMDk4AAPf08U4ADPf08X4AAPcMDk4A/PYMDhsAAPf08U4A/PYMDhsA/Pb08RsAAPf08U4AHPqJ71UBCfqK71UBHPoy7/4A8/kz7/4AHPoy7/4ACfqK71UBCfqK71UBvfmR71UB8/kz7/4Aofk87/4A8/kz7/4AvfmR71UBvfmR71UBc/mh71UBofk87/4AUflP7/4Aofk87/4Ac/mh71UBc/mh71UBK/m671UBUflP7/4ABPlr7/4AUflP7/4AK/m671UBK/m671UB5/jc71UBBPlr7/4Au/iQ7/4ABPlr7/4A5/jc71UBdvi97/4Au/iQ7/4A5/jc71UB5/jc71UBp/gG8FUBdvi97/4AN/jy7/4Advi97/4Ap/gG8FUBp/gG8FUBbfg48FUBN/jy7/4A//cu8P4AN/jy7/4Abfg48FUBbfg48FUBOvhw8FUB//cu8P4Azvdw8P4A//cu8P4AOvhw8FUBOvhw8FUBDviu8FUBzvdw8P4Apfe38P4Azvdw8P4ADviu8FUBDviu8FUB6vfx8FUBpfe38P4AhPcC8f4Apfe38P4A6vfx8FUB6vfx8FUBz/c48VUBhPcC8f4AbfdR8f4AhPcC8f4Az/c48VUBz/c48VUBvPeC8VUBbfdR8f4AX/ei8f4AbfdR8f4AvPeC8VUBvPeC8VUBs/fO8VUBX/ei8f4AWvf08f4AX/ei8f4As/fO8VUBs/fO8VUBsff08VUBWvf08f4AHPoy7/4A8/kz7/4AHPoR79gAz/kV79gAHPoR79gA8/kz7/4A8/kz7/4Aofk87/4Az/kV79gAgvkh79gAz/kV79gAofk87/4Aofk87/4AUflP7/4Agvkh79gAOPk179gAgvkh79gAUflP7/4AUflP7/4ABPlr7/4AOPk179gA7/hR79gAOPk179gABPlr7/4ABPlr7/4Au/iQ7/4A7/hR79gAq/h079gA7/hR79gAu/iQ7/4Aavie79gAq/h079gAu/iQ7/4Au/iQ7/4Advi97/4Aavie79gALvjP79gAavie79gAdvi97/4Advi97/4AN/jy7/4ALvjP79gA9/cG8NgALvjP79gAN/jy7/4AN/jy7/4A//cu8P4A9/cG8NgAxvdC8NgA9/cG8NgA//cu8P4A//cu8P4Azvdw8P4AxvdC8NgAnPeD8NgAxvdC8NgAzvdw8P4Azvdw8P4Apfe38P4AnPeD8NgAeffH8NgAnPeD8NgApfe38P4Apfe38P4AhPcC8f4AeffH8NgAXfcQ8dgAeffH8NgAhPcC8f4AhPcC8f4AbfdR8f4AXfcQ8dgASfda8dgAXfcQ8dgAbfdR8f4AbfdR8f4AX/ei8f4ASfda8dgAPfen8dgASfda8dgAX/ei8f4AX/ei8f4AWvf08f4APfen8dgAOff08dgAPfen8dgAWvf08f4A0fn77q0AHPr37q0AHPoR79gAHPoR79gAz/kV79gA0fn77q0Ah/kG760A0fn77q0Az/kV79gAz/kV79gAgvkh79gAh/kG760APvkY760Ah/kG760Agvkh79gAgvkh79gAOPk179gAPvkY760A9/gx760APvkY760AOPk179gAOPk179gA7/hR79gA9/gx760As/hR760A9/gx760A7/hR79gA7/hR79gAq/h079gAs/hR760Ac/h4760As/hR760Aq/h079gAq/h079gAavie79gAc/h4760AN/il760Ac/h4760Aavie79gAavie79gALvjP79gAN/il760A//fX760AN/il760ALvjP79gALvjP79gA9/cG8NgA//fX760AzfcP8K0A//fX760A9/cG8NgA9/cG8NgAxvdC8NgAzfcP8K0AoPdL8K0AzfcP8K0AxvdC8NgAxvdC8NgAnPeD8NgAoPdL8K0AefeL8K0AoPdL8K0AnPeD8NgAnPeD8NgAeffH8NgAefeL8K0AWffP8K0AefeL8K0AeffH8NgAeffH8NgAXfcQ8dgAWffP8K0AQPcW8a0AWffP8K0AXfcQ8dgAXfcQ8dgASfda8dgAQPcW8a0ALvdf8a0AQPcW8a0ASfda8dgASfda8dgAPfen8dgALvdf8a0AI/ep8a0ALvdf8a0APfen8dgAPfen8dgAOff08dgAI/ep8a0AH/f08a0AI/ep8a0AOff08dgAHPr37q0A0fn77q0AHPrk7n4Az/nn7n4AHPrk7n4A0fn77q0A0fn77q0Ah/kG760Az/nn7n4Ag/nz7n4Az/nn7n4Ah/kG760Ah/kG760APvkY760Ag/nz7n4AOPkF734Ag/nz7n4APvkY760APvkY760A9/gx760AOPkF734A8Pgf734AOPkF734A9/gx760A9/gx760As/hR760A8Pgf734AqvhA734A8Pgf734As/hR760As/hR760Ac/h4760AqvhA734AaPho734AqvhA734Ac/h4760Ac/h4760AN/il760AaPho734AKviW734AaPho734AN/il760AN/il760A//fX760AKviW734A8ffJ734AKviW734A//fX760A//fX760AzfcP8K0A8ffJ734AvvcC8H4A8ffJ734AzfcP8K0AzfcP8K0AoPdL8K0AvvcC8H4AkPdA8H4AvvcC8H4AoPdL8K0AoPdL8K0AefeL8K0AkPdA8H4AaPeC8H4AkPdA8H4AefeL8K0AefeL8K0AWffP8K0AaPeC8H4AR/fI8H4AaPeC8H4AWffP8K0AWffP8K0AQPcW8a0AR/fI8H4ALfcQ8X4AR/fI8H4AQPcW8a0AQPcW8a0ALvdf8a0ALfcQ8X4AG/db8X4ALfcQ8X4ALvdf8a0ALvdf8a0AI/ep8a0AG/db8X4AD/en8X4AG/db8X4AI/ep8a0AI/ep8a0AH/f08a0AD/en8X4ADPf08X4AD/en8X4AH/f08a0AHPrk7n4Az/nn7n4AHPrY7k4Azvnc7k4AHPrY7k4Az/nn7n4Az/nn7n4Ag/nz7n4Azvnc7k4Agfnn7k4Azvnc7k4Ag/nz7n4Ag/nz7n4AOPkF734Agfnn7k4ANfn67k4Agfnn7k4AOPkF734AOPkF734A8Pgf734ANfn67k4A6/gV704ANfn67k4A8Pgf734A8Pgf734AqvhA734A6/gV704Apfg2704A6/gV704AqvhA734AqvhA734AaPho734Apfg2704AYvhe704Apfg2704AaPho734AaPho734AKviW734AYvhe704AI/iN704AYvhe704AKviW734AKviW734A8ffJ734AI/iN704A6ffB704AI/iN704A8ffJ734A8ffJ734AvvcC8H4A6ffB704Atff7704A6ffB704AvvcC8H4AvvcC8H4AkPdA8H4Atff7704Ahvc68E4Atff7704AkPdA8H4AkPdA8H4AaPeC8H4Ahvc68E4AXvd98E4Ahvc68E4AaPeC8H4AaPeC8H4AR/fI8H4AXvd98E4APffD8E4AXvd98E4AR/fI8H4AR/fI8H4ALfcQ8X4APffD8E4AIvcN8U4APffD8E4ALfcQ8X4ALfcQ8X4AG/db8X4AIvcN8U4AD/dZ8U4AIvcN8U4AG/db8X4AG/db8X4AD/en8X4AD/dZ8U4ABPem8U4AD/dZ8U4AD/en8X4AD/en8X4ADPf08X4ABPem8U4AAPf08U4ABPem8U4ADPf08X4ACPrU7hsAHPrU7hsAHPrY7k4AHPrY7k4Azvnc7k4ACPrU7hsAufna7hsACPrU7hsAzvnc7k4Azvnc7k4Agfnn7k4Aufna7hsAavno7hsAufna7hsAgfnn7k4Agfnn7k4ANfn67k4Aavno7hsAHfn+7hsAavno7hsANfn67k4ANfn67k4A6/gV704AHfn+7hsA0/gb7xsAHfn+7hsA6/gV704A6/gV704Apfg2704A0/gb7xsAjPg/7xsA0/gb7xsApfg2704Apfg2704AYvhe704AjPg/7xsASfhq7xsAjPg/7xsAYvhe704AYvhe704AI/iN704ASfhq7xsAC/ic7xsASfhq7xsAI/iN704AI/iN704A6ffB704AC/ic7xsA0vfU7xsAC/ic7xsA6ffB704A6ffB704Atff7704A0vfU7xsAnvcR8BsA0vfU7xsAtff7704Atff7704Ahvc68E4AnvcR8BsAcfdT8BsAnvcR8BsAhvc68E4Ahvc68E4AXvd98E4AcfdT8BsAS/eZ8BsAcfdT8BsAXvd98E4AXvd98E4APffD8E4AS/eZ8BsALPfi8BsAS/eZ8BsAPffD8E4APffD8E4AIvcN8U4ALPfi8BsAFfcv8RsALPfi8BsAIvcN8U4AIvcN8U4AD/dZ8U4AFfcv8RsABfd98RsAFfcv8RsAD/dZ8U4AD/dZ8U4ABPem8U4ABfd98RsA/fbM8RsABfd98RsABPem8U4ABPem8U4AAPf08U4A/fbM8RsA/Pb08RsA/fbM8RsAAPf08U4AHPqJ71UB5AUy7/4A5AWJ71UBHPqJ71UBHPoy7/4A5AUy7/4AHPoy7/4AHPoR79gA5AUy7/4AHPoR79gA5AUR79gA5AUy7/4AHPoR79gAHPr37q0A5AUR79gAHPr37q0A5AX37q0A5AUR79gAHPr37q0AHPrk7n4A5AX37q0AHPrk7n4A5AXk7n4A5AX37q0AHPrk7n4AHPrY7k4A5AXk7n4AHPrY7k4A5AXY7k4A5AXk7n4AHPrY7k4AHPrU7hsA5AXY7k4AHPrU7hsA5AXU7hsA5AXY7k4A5AUy7/4ADQYz7/4A5AWJ71UBHQaM71UB5AWJ71UBDQYz7/4ADQYz7/4AXwY87/4AHQaM71UBaAaY71UBHQaM71UBXwY87/4AXwY87/4ArwZP7/4AaAaY71UBsgat71UBaAaY71UBrwZP7/4ArwZP7/4A/AZr7/4Asgat71UB+AbK71UBsgat71UB/AZr7/4A/AZr7/4ARQeQ7/4A+AbK71UBOgfw71UB+AbK71UBRQeQ7/4ARQeQ7/4Aige97/4AOgfw71UBdgce8FUBOgfw71UBige97/4Aige97/4AyQfy7/4Adgce8FUBrQdT8FUBdgce8FUByQfy7/4AyQfy7/4AAQgu8P4ArQdT8FUB3QeP8FUBrQdT8FUBAQgu8P4AAQgu8P4AMghw8P4A3QeP8FUBBQjP8FUB3QeP8FUBMghw8P4AMghw8P4AWwi38P4ABQjP8FUBJQgV8VUBBQjP8FUBWwi38P4AWwi38P4AfAgC8f4AJQgV8VUBPAhd8VUBJQgV8VUBfAgC8f4AfAgC8f4AkwhR8f4APAhd8VUBSgio8VUBPAhd8VUBkwhR8f4AkwhR8f4AoQii8f4ASgio8VUBTwj08VUBSgio8VUBoQii8f4AoQii8f4Apgj08f4ATwj08VUB5AXU7hsAIAbW7hsA5AXY7k4AMgbc7k4A5AXY7k4AIAbW7hsAIAbW7hsAbwbg7hsAMgbc7k4Afwbn7k4AMgbc7k4Abwbg7hsAbwbg7hsAvQby7hsAfwbn7k4Aywb67k4Afwbn7k4AvQby7hsAvQby7hsACAcL7xsAywb67k4AFQcV704Aywb67k4ACAcL7xsACAcL7xsAUQcs7xsAFQcV704AWwc2704AFQcV704AUQcs7xsAUQcs7xsAlgdU7xsAWwc2704Angde704AWwc2704AlgdU7xsAlgdU7xsA1weD7xsAngde704A3QeN704Angde704A1weD7xsA1weD7xsAEwi37xsA3QeN704AFwjB704A3QeN704AEwi37xsAEwi37xsASQjy7xsAFwjB704ASwj7704AFwjB704ASQjy7xsASQjy7xsAeQgx8BsASwj7704Aegg68E4ASwj7704AeQgx8BsAeQgx8BsAowh18BsAegg68E4Aogh98E4Aegg68E4Aowh18BsAowh18BsAxQi98BsAogh98E4AwwjD8E4Aogh98E4AxQi98BsAxQi98BsA4AgI8RsAwwjD8E4A3ggN8U4AwwjD8E4A4AgI8RsA4AgI8RsA9AhV8RsA3ggN8U4A8QhZ8U4A3ggN8U4A9AhV8RsA9AhV8RsAAAmk8RsA8QhZ8U4A/Aim8U4A8QhZ8U4AAAmk8RsAAAmk8RsABAn08RsA/Aim8U4AAAn08U4A/Aim8U4ABAn08RsA5AXY7k4AMgbc7k4A5AXk7n4AMQbn7n4A5AXk7n4AMgbc7k4AMgbc7k4Afwbn7k4AMQbn7n4AfQbz7n4AMQbn7n4Afwbn7k4Afwbn7k4Aywb67k4AfQbz7n4AyAYF734AfQbz7n4Aywb67k4Aywb67k4AFQcV704AyAYF734AEAcf734AyAYF734AFQcV704AFQcV704AWwc2704AEAcf734AVgdA734AEAcf734AWwc2704AWwc2704Angde704AVgdA734AmAdo734AVgdA734Angde704Angde704A3QeN704AmAdo734A1geW734AmAdo734A3QeN704A3QeN704AFwjB704A1geW734ADwjJ734A1geW734AFwjB704AFwjB704ASwj7704ADwjJ734AQggC8H4ADwjJ734ASwj7704ASwj7704Aegg68E4AQggC8H4AcAhA8H4AQggC8H4Aegg68E4Aegg68E4Aogh98E4AcAhA8H4AmAiC8H4AcAhA8H4Aogh98E4Aogh98E4AwwjD8E4AmAiC8H4AuQjI8H4AmAiC8H4AwwjD8E4AwwjD8E4A3ggN8U4AuQjI8H4A0wgQ8X4AuQjI8H4A3ggN8U4A3ggN8U4A8QhZ8U4A0wgQ8X4A5Qhb8X4A0wgQ8X4A8QhZ8U4A8QhZ8U4A/Aim8U4A5Qhb8X4A8Qin8X4A5Qhb8X4A/Aim8U4A/Aim8U4AAAn08U4A8Qin8X4A9Aj08X4A8Qin8X4AAAn08U4A5AXk7n4AMQbn7n4A5AX37q0ALwb77q0A5AX37q0AMQbn7n4AMQbn7n4AfQbz7n4ALwb77q0AeQYG760ALwb77q0AfQbz7n4AfQbz7n4AyAYF734AeQYG760AwgYY760AeQYG760AyAYF734AyAYF734AEAcf734AwgYY760ACQcx760AwgYY760AEAcf734AEAcf734AVgdA734ACQcx760ATQdR760ACQcx760AVgdA734AVgdA734AmAdo734ATQdR760AjQd4760ATQdR760AmAdo734AmAdo734A1geW734AjQd4760AyQel760AjQd4760A1geW734A1geW734ADwjJ734AyQel760AAQjX760AyQel760ADwjJ734ADwjJ734AQggC8H4AAQjX760AMwgP8K0AAQjX760AQggC8H4AQggC8H4AcAhA8H4AMwgP8K0AYAhL8K0AMwgP8K0AcAhA8H4AcAhA8H4AmAiC8H4AYAhL8K0AhwiL8K0AYAhL8K0AmAiC8H4AmAiC8H4AuQjI8H4AhwiL8K0ApwjP8K0AhwiL8K0AuQjI8H4AuQjI8H4A0wgQ8X4ApwjP8K0AwAgW8a0ApwjP8K0A0wgQ8X4A0wgQ8X4A5Qhb8X4AwAgW8a0A0ghf8a0AwAgW8a0A5Qhb8X4A5Qhb8X4A8Qin8X4A0ghf8a0A3Qip8a0A0ghf8a0A8Qin8X4A8Qin8X4A9Aj08X4A3Qip8a0A4Qj08a0A3Qip8a0A9Aj08X4A5AX37q0ALwb77q0A5AUR79gAMQYV79gA5AUR79gALwb77q0ALwb77q0AeQYG760AMQYV79gAfgYh79gAMQYV79gAeQYG760AeQYG760AwgYY760AfgYh79gAyAY179gAfgYh79gAwgYY760AwgYY760ACQcx760AyAY179gAEQdR79gAyAY179gACQcx760ACQcx760ATQdR760AEQdR79gAVQd079gAEQdR79gATQdR760ATQdR760AjQd4760AVQd079gAlgee79gAVQd079gAjQd4760AjQd4760AyQel760Algee79gA0gfP79gAlgee79gAyQel760AyQel760AAQjX760A0gfP79gACQgG8NgA0gfP79gAAQjX760AAQjX760AMwgP8K0ACQgG8NgAOghC8NgACQgG8NgAMwgP8K0AMwgP8K0AYAhL8K0AOghC8NgAZAiD8NgAOghC8NgAYAhL8K0AYAhL8K0AhwiL8K0AZAiD8NgAhwjH8NgAZAiD8NgAhwiL8K0AhwiL8K0ApwjP8K0AhwjH8NgAowgQ8dgAhwjH8NgApwjP8K0ApwjP8K0AwAgW8a0AowgQ8dgAtwha8dgAowgQ8dgAwAgW8a0AwAgW8a0A0ghf8a0Atwha8dgAwwin8dgAtwha8dgA0ghf8a0A0ghf8a0A3Qip8a0Awwin8dgAxwj08dgAwwin8dgA3Qip8a0A3Qip8a0A4Qj08a0Axwj08dgADQYz7/4A5AUy7/4A5AUR79gA5AUR79gAMQYV79gADQYz7/4AXwY87/4ADQYz7/4AMQYV79gAMQYV79gAfgYh79gAXwY87/4ArwZP7/4AXwY87/4AfgYh79gAfgYh79gAyAY179gArwZP7/4A/AZr7/4ArwZP7/4AyAY179gAyAY179gAEQdR79gA/AZr7/4ARQeQ7/4A/AZr7/4AEQdR79gAEQdR79gAVQd079gARQeQ7/4AVQd079gAlgee79gARQeQ7/4Aige97/4ARQeQ7/4Algee79gAlgee79gA0gfP79gAige97/4AyQfy7/4Aige97/4A0gfP79gA0gfP79gACQgG8NgAyQfy7/4AAQgu8P4AyQfy7/4ACQgG8NgACQgG8NgAOghC8NgAAQgu8P4AMghw8P4AAQgu8P4AOghC8NgAOghC8NgAZAiD8NgAMghw8P4AWwi38P4AMghw8P4AZAiD8NgAZAiD8NgAhwjH8NgAWwi38P4AfAgC8f4AWwi38P4AhwjH8NgAhwjH8NgAowgQ8dgAfAgC8f4AkwhR8f4AfAgC8f4AowgQ8dgAowgQ8dgAtwha8dgAkwhR8f4AoQii8f4AkwhR8f4Atwha8dgAtwha8dgAwwin8dgAoQii8f4Apgj08f4AoQii8f4Awwin8dgAwwin8dgAxwj08dgApgj08f4AP/j08ZABQfjJ8ZABP/hd+ZABQfjJ8ZABUPh18ZABP/hd+ZABUPh18ZABbvgl8ZABP/hd+ZABbvgl8ZABmvjc8JABP/hd+ZABmvjc8JAB0vib8JABP/hd+ZAB0vib8JABFflm8JABP/hd+ZABFflm8JABYPk98JABP/hd+ZABYPk98JABsvkj8JABP/hd+ZABsvkj8JAB/PlS8ZABP/hd+ZAB/PlS8ZAB/PmW8pABP/hd+ZABsvkj8JABB/oX8JAB/PlS8ZABB/oX8JABHPoX8JAB/PlS8ZAB/PmW8pABHPoJ95ABP/hd+ZABHPoJ95ABHPon+JABP/hd+ZABHPoX8JABFPux8JAB/PlS8ZAB/PmW8pABFPs385ABHPoJ95ABFPs385ABFPt69pABHPoJ95ABHPon+JABFPu2+JABP/hd+ZABFPs385ABsPsu9JABFPt69pABsPsu9JABsPte9ZABFPt69pABsPte9ZABDPwJ95ABFPt69pABHPoX8JABLPxS8ZABFPux8JABFPs385ABLPyW8pABsPsu9JABLPyW8pABuPyV85ABsPsu9JABLPxS8ZABuPyV85ABLPyW8pABDPwJ95ABuPz39ZABDPwn+JABsPte9ZABuPz39ZABDPwJ95ABLPxS8ZABRP1S8ZABuPyV85ABHPoX8JABRP1S8ZABLPxS8ZABRP1S8ZABRP2W8pABuPyV85ABuPz39ZABZP0J95ABDPwn+JABZP0J95ABZP0n+JABDPwn+JABDPwn+JABZP0n+JABFPu2+JABRP2W8pABwP0u9JABuPyV85ABuPz39ZABwP1e9ZABZP0J95ABHPoX8JABXP6x8JABRP1S8ZABwP1e9ZABXP4385ABZP0J95ABwP0u9JABXP4385ABwP1e9ZABRP2W8pABXP4385ABwP0u9JABXP4385ABXP569pABZP0J95ABZP0n+JABXP62+JABFPu2+JABFPu2+JABXP62+JABP/hd+ZABXP4385AB+P4u9JABXP569pAB+P4u9JAB+P5e9ZABXP569pAB+P5e9ZABVP8J95ABXP569pABXP4385ABdP+W8pAB+P4u9JABdP+W8pABAACV85AB+P4u9JABdP9S8ZABAACV85ABdP+W8pABVP8J95ABAAD39ZABVP8n+JAB+P5e9ZABAAD39ZABVP8J95ABdP9S8ZABjABS8ZABAACV85ABXP6x8JABjABS8ZABdP9S8ZABjABS8ZABjACW8pABAACV85ABAAD39ZABrAAJ95ABVP8n+JABrAAJ95ABrAAn+JABVP8n+JABVP8n+JABrAAn+JABXP62+JABjACW8pABCAEu9JABAACV85ABAAD39ZABCAFe9ZABrAAJ95ABXP6x8JABpAGx8JABjABS8ZABHPoX8JABpAGx8JABXP6x8JABCAFe9ZABpAE385ABrAAJ95ABCAEu9JABpAE385ABCAFe9ZABjACW8pABpAE385ABCAEu9JABpAE385ABpAF69pABrAAJ95ABrAAn+JABpAG2+JABXP62+JABXP62+JABpAG2+JABP/hd+ZABHPoX8JAB2wEX8JABpAGx8JAB2wEX8JAB2wHQ8JABpAGx8JABpAE385AB2wEY85ABpAF69pAB2wEY85AB2wGZ9pABpAF69pAB2wGX+JAB2wFd+ZABpAG2+JABpAG2+JAB2wFd+ZABP/hd+ZABP/gMDpABP/j08ZABP/hd+ZABvAJS8ZABpAGx8JAB2wHQ8JABnAIJ95ABpAF69pAB2wGZ9pABP/hd+ZABPPq//JABP/jdBZABPPq//JABPPq5/ZABP/jdBZABPPq5/ZABXPp2ApABP/jdBZABXPp2ApABXPpKA5ABP/jdBZABP/hd+ZABFPtD/JABPPq//JABPPq5/ZABFPs1/pABXPp2ApABFPs1/pABFPsMApABXPp2ApABXPpKA5ABFPu0A5ABP/jdBZABFPs1/pABcPtV/5ABFPsMApABcPtV/5ABcPvHAJABFPsMApABcPvHAJABzPt2ApABFPsMApABFPu0A5ABzPtKA5ABP/jdBZABP/hd+ZAB0Pvk+ZABFPtD/JAB0Pvk+ZAB0Pvw+pABFPtD/JAB0Pvw+pAB7Pu//JABFPtD/JABFPs1/pAB7Pu5/ZABcPtV/5ABzPtKA5ABEPzdBZABP/jdBZABzPt2ApABEPzdBZABzPtKA5ABzPt2ApABEPxRBZABEPzdBZAB7Pu5/ZABsPyc/pABcPtV/5AB7Pu//JABsPyc/pAB7Pu5/ZAB0Pvw+pABsPyc/pAB7Pu//JABzPt2ApABsPyAAZABEPxRBZABcPvHAJABsPyAAZABzPt2ApABP/hd+ZABuPxe+ZAB0Pvk+ZAB0Pvw+pABuPx2+5ABsPyc/pABsPyAAZABuPzwBJABEPxRBZABsPyAAZABYP1RBZABuPzwBJABuPx2+5ABhP2//JABsPyc/pABhP2//JABhP25/ZABsPyc/pABuPx2+5ABoP3w+pABhP2//JABYP1RBZABpP12ApABYP3dBZABsPyAAZABpP12ApABYP1RBZABpP12ApABpP1KA5ABYP3dBZABhP25/ZAB8P1V/5ABsPyc/pABsPyAAZAB8P3HAJABpP12ApABoP3w+pABXP5D/JABhP2//JABoP3k+ZABXP5D/JABoP3w+pAB8P1V/5ABXP41/pAB8P3HAJABhP25/ZABXP41/pAB8P1V/5ABXP41/pABXP4MApAB8P3HAJAB8P3HAJABXP4MApABpP12ApABpP1KA5ABXP60A5ABYP3dBZABXP41/pABFP92ApABXP4MApABXP60A5ABFP9KA5ABYP3dBZABoP3k+ZABGP/k+ZABXP5D/JABuPxe+ZABGP/k+ZABoP3k+ZABGP/k+ZABGP/w+pABXP5D/JABGP/w+pABNP+//JABXP5D/JABFP92ApABNP+5/ZABFP9KA5ABXP41/pABNP+5/ZABFP92ApABNP+5/ZABOP+b/5ABFP9KA5ABNP+//JABOP+b/5ABNP+5/ZABOP+b/5ABOP+BAJABFP9KA5ABOP+BAJABWP/dBZABFP9KA5ABFP9KA5ABWP/dBZABYP3dBZABOP+BAJABWP9RBZABWP/dBZABuPxe+ZABAABe+ZABGP/k+ZABP/hd+ZABAABe+ZABuPxe+ZABNP+//JABAAB2+5ABOP+b/5ABGP/w+pABAAB2+5ABNP+//JABAAB2+5ABAAAn/5ABOP+b/5ABOP+BAJABAAD1AJABWP9RBZABAAD1AJABAADwBJABWP9RBZABAAD1AJABqABRBZABAADwBJABAAB2+5AByACb/5ABAAAn/5ABqABRBZAByACBAJABqADdBZABAAD1AJAByACBAJABqABRBZAByACb/5ABzAC//JAByACBAJABAAB2+5ABzAC//JAByACb/5ABzAC//JABzAC5/ZAByACBAJABAAB2+5AB6ADw+pABzAC//JABzAC5/ZAB7AB2ApAByACBAJAByACBAJAB7AB2ApABqADdBZAB7AB2ApAB7ABKA5ABqADdBZAB6ADw+pABpAFD/JABzAC//JAB6ADk+ZABpAFD/JAB6ADw+pABzAC5/ZABpAE1/pAB7AB2ApABpAE1/pABpAEMApAB7AB2ApAB7ABKA5ABpAG0A5ABqADdBZAB6ADk+ZAB2wFd+ZABpAFD/JABAABe+ZAB2wFd+ZAB6ADk+ZABP/hd+ZAB2wFd+ZABAABe+ZAB2wFd+ZAB2wFi/JABpAFD/JABpAE1/pAB2wEW/pABpAEMApAB2wEW/pAB2wErApABpAEMApABpAG0A5AB2wGVA5ABqADdBZAB2wGVA5AB2wHdBZABqADdBZABP/gMDpABP/hd+ZABP/jdBZABYP0TBpABYP1RBZABYP3dBZABqAATBpABqABRBZABqADdBZAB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P/jdBZABmvgkD5ABbvjbDpABP/jdBZAB0vhlD5ABmvgkD5ABP/jdBZABFfmaD5AB0vhlD5ABP/jdBZABYPnDD5ABFfmaD5ABP/jdBZABsvndD5ABYPnDD5ABP/jdBZABB/rpD5ABsvndD5ABP/jdBZABHPrpD5ABB/rpD5ABP/jdBZABfPosCJABHPrpD5ABfPosCJABfPrcCJABHPrpD5ABfPrcCJABnPrjDZABHPrpD5ABnPrjDZABnPptDpABHPrpD5ABP/jdBZABFPvUB5ABfPosCJABfPrcCJABFPs0CZABnPrjDZABFPs0CZABFPudDZABnPrjDZABnPptDpABFPuzDpABHPrpD5ABFPs0CZABjPvjDZABFPudDZABFPuzDpABjPttDpABHPrpD5ABP/jdBZABrPssCJABFPvUB5ABjPvjDZABrPvcCJABjPttDpABFPs0CZABrPvcCJABjPvjDZABrPvcCJABEPzdBZABjPttDpABrPssCJABEPzdBZABrPvcCJABP/jdBZABEPzdBZABrPssCJABEPzdBZABEPwTBpABjPttDpABEPwTBpABMPwHC5ABjPttDpABMPwHC5ABMPylC5ABjPttDpABEPwTBpABuPx0BpABMPwHC5ABuPx0BpABuPy5CpABMPwHC5ABMPylC5ABuPzzC5ABjPttDpABuPx0BpABQP0HC5ABuPy5CpABuPzzC5ABQP2lC5ABjPttDpABQP0HC5ABYP0TBpABQP2lC5ABuPx0BpABYP0TBpABQP0HC5ABYP3dBZABxP0sCJABYP0TBpABYP0TBpABxP0sCJABQP2lC5ABxP0sCJABxP3cCJABQP2lC5ABxP3cCJAB5P3jDZABQP2lC5ABQP2lC5AB5P3jDZABjPttDpABjPttDpAB5P3jDZABHPrpD5AB5P3jDZAB5P1tDpABHPrpD5ABYP3dBZABXP7UB5ABxP0sCJABxP3cCJABXP40CZAB5P3jDZABXP40CZABXP6dDZAB5P3jDZAB5P1tDpABXP6zDpABHPrpD5ABXP40CZAB1P7jDZABXP6dDZABYP3dBZAB9P4sCJABXP7UB5AB1P7jDZAB9P7cCJAB1P5tDpABXP40CZAB9P7cCJAB1P7jDZAB9P7cCJABWP/dBZAB1P5tDpAB9P4sCJABWP/dBZAB9P7cCJABYP3dBZABWP/dBZAB9P4sCJABWP/dBZABWP8TBpAB1P5tDpABWP8TBpABeP8HC5AB1P5tDpABeP8HC5ABeP+lC5AB1P5tDpABWP8TBpABAAB0BpABeP8HC5ABAAB0BpABAAC5CpABeP8HC5ABeP+lC5ABAADzC5AB1P5tDpABAAB0BpABiAAHC5ABAAC5CpABAADzC5ABiAClC5AB1P5tDpABiAAHC5ABqAATBpABiAClC5ABAAB0BpABqAATBpABiAAHC5ABqADdBZABDAEsCJABqAATBpABqAATBpABDAEsCJABiAClC5ABDAEsCJABDAHcCJABiAClC5ABDAHcCJABLAHjDZABiAClC5ABiAClC5ABLAHjDZAB1P5tDpAB1P5tDpABLAHjDZABXP6zDpABLAHjDZABLAFtDpABXP6zDpABXP6zDpABLAFtDpABHPrpD5ABqADdBZABpAHUB5ABDAEsCJABDAHcCJABpAE0CZABLAHjDZABpAE0CZABpAGdDZABLAHjDZABLAFtDpABpAGzDpABHPrpD5ABqADdBZAB2wHdBZABpAHUB5ABpAE0CZABHALjDZABpAGdDZAB2wHdBZABPAIsCJABpAHUB5ABHALjDZABPALcCJABHAJtDpABpAE0CZABPALcCJABHALjDZABPALcCJABoALdBZABHAJtDpABPAIsCJABoALdBZABPALcCJAB2wHdBZABoALdBZABPAIsCJABoALdBZABoAITBpABHAJtDpABoAITBpABwAIHC5ABHAJtDpABwAIHC5ABwAKlC5ABHAJtDpABoAITBpABSAN0BpABwAIHC5ABSAN0BpABSAO5CpABwAIHC5ABwAKlC5ABSAPzC5ABHAJtDpABSAN0BpAB0AMHC5ABSAO5CpABSAPzC5AB0AOlC5ABHAJtDpAB0AMHC5AB8AMTBpAB0AOlC5ABSAN0BpAB8AMTBpAB0AMHC5AB8APdBZABVAQsCJAB8AMTBpAB8AMTBpABVAQsCJAB0AOlC5ABVAQsCJABVATcCJAB0AOlC5ABVATcCJABdATjDZAB0AOlC5AB0AOlC5ABdATjDZABHAJtDpABHAJtDpABdATjDZABpAGzDpABdATjDZABdARtDpABpAGzDpABpAGzDpABdARtDpABHPrpD5AB8APdBZAB7ATUB5ABVAQsCJABVATcCJAB7AQ0CZABdATjDZAB7AQ0CZAB7ASdDZABdATjDZABdARtDpAB7ASzDpABHPrpD5AB7AQ0CZABZAXjDZAB7ASdDZAB8APdBZABhAUsCJAB7ATUB5ABZAXjDZABhAXcCJABZAVtDpAB7AQ0CZABhAXcCJABZAXjDZABhAXcCJAB5AXpD5ABZAVtDpABZAVtDpAB5AXpD5AB7ASzDpAB7ASzDpAB5AXpD5ABHPrpD5ABhAUsCJAB5AXpD5ABhAXcCJABhAUsCJABJAblD5AB5AXpD5ABhAUsCJABdwbSD5ABJAblD5ABhAUsCJABxgawD5ABdwbSD5ABhAUsCJABDgeBD5ABxgawD5ABhAUsCJABSwdGD5ABDgeBD5ABhAUsCJABfgcBD5ABSwdGD5ABhAUsCJABowe0DpABfgcBD5ABhAUsCJABuQdhDpABowe0DpABhAUsCJABwQfdBZABuQdhDpAB8APdBZABwQfdBZABhAUsCJABwQfdBZABwQcMDpABuQdhDpABEPxRBZABEPwTBpABEPzdBZABWP9RBZABWP8TBpABWP/dBZABoAJRBZABoAITBpABoALdBZABwQf08ZABwQcMDpABwQfdBZABwQf08ZAB6Af08YwBwQcMDpAB6Af08YwB6AcMDowBwQcMDpAB6Af08YwBDgj08YEB6AcMDowBDgj08YEBDggMDoEB6AcMDowBDgj08YEBMAj08W4BDggMDoEBMAj08W4BMAgMDm4BDggMDoEBMAj08W4BTwj08VUBMAgMDm4BTwj08VUBTwgMDlUBMAgMDm4B5AWJ71UBHQaM71UB5AWo724BMQat724B5AWo724BHQaM71UBHQaM71UBaAaY71UBMQat724BfAa8724BMQat724BaAaY71UBaAaY71UBsgat71UBfAa8724BxQbV724BfAa8724Bsgat71UBsgat71UB+AbK71UBxQbV724BCgf3724BxQbV724B+AbK71UB+AbK71UBOgfw71UBCgf3724BSgch8G4BCgf3724BOgfw71UBOgfw71UBdgce8FUBSgch8G4BhAdU8G4BSgch8G4Bdgce8FUBdgce8FUBrQdT8FUBhAdU8G4BtweO8G4BhAdU8G4BrQdT8FUBrQdT8FUB3QeP8FUBtweO8G4B4QfO8G4BtweO8G4B3QeP8FUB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8vcMDoEB0PcMDm4B8vf08YEB0PcMDm4B0Pf08W4B8vf08YEB0PcMDm4BsfcMDlUB0Pf08W4BsfcMDlUBsff08VUB0Pf08W4BHPoX8JABB/oX8JABHPrw74wBwvn474wBHPrw74wBB/oX8JABB/oX8JABsvkj8JABwvn474wBa/kP8IwBwvn474wBsvkj8JABsvkj8JABYPk98JABa/kP8IwBGvk18IwBa/kP8IwBYPk98JABYPk98JABFflm8JABGvk18IwB0Php8IwBGvk18IwBFflm8JABFflm8JAB0vib8JAB0Php8IwBkfio8IwB0Php8IwB0vib8JAB0vib8JABmvjc8JABkfio8IwBXfjy8IwBkfio8IwBmvjc8JABmvjc8JABbvgl8ZABXfjy8IwBN/hD8YwBXfjy8IwBbvgl8ZABbvgl8ZABUPh18ZABN/hD8YwBIPia8YwBN/hD8YwBUPh18ZABUPh18ZABQfjJ8ZABIPia8YwBGPj08YwBIPia8YwBQfjJ8ZABQfjJ8ZABP/j08ZABGPj08YwBxfnR74EBHPrK74EBHPrw74wBHPrw74wBwvn474wBxfnR74EBcfnl74EBxfnR74EBwvn474wBwvn474wBa/kP8IwBcfnl74EBIfkH8IEBcfnl74EBa/kP8IwBa/kP8IwBGvk18IwBIfkH8IEB1/g08IEBIfkH8IEBGvk18IwBGvk18IwB0Php8IwB1/g08IEBlPhs8IEB1/g08IEB0Php8IwB0Php8IwBkfio8IwBlPhs8IEBXPiv8IEBlPhs8IEBkfio8IwBkfio8IwBXfjy8IwBXPiv8IEBL/j58IEBXPiv8IEBXfjy8IwBXfjy8IwBN/hD8YwBL/j58IEBDfhJ8YEBL/j58IEBN/hD8YwBN/hD8YwBIPia8YwBDfhJ8YEB+fed8YEBDfhJ8YEBIPia8YwBIPia8YwBGPj08YwB+fed8YEB8vf08YEB+fed8YEBGPj08YwBz/mt724BHPqo724BHPrK74EBHPrK74EBxfnR74EBz/mt724BhPm8724Bz/mt724BxfnR74EBxfnR74EBcfnl74EBhPm8724BO/nV724BhPm8724Bcfnl74EBcfnl74EBIfkH8IEBO/nV724B9vj3724BO/nV724BIfkH8IEBIfkH8IEB1/g08IEB9vj3724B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EvrADgAAyPkoEQAAHPosEQAAEvr4DQAAEvrADgAAHPosEQAAEvr4DQAAHPosEQAAfPosCAAA4PndBQAAEvr4DQAAfPosCAAAfPosCAAAHPosEQAAfPrcCAAAfPrcCAAAHPosEQAAnPrjDQAAnPrjDQAAHPosEQAAnPptDgAA4PndBQAAfPosCAAAFPvUBwAAfPrcCAAAnPrjDQAAFPs0CQAAFPs0CQAAnPrjDQAAFPudDQAAnPptDgAAHPosEQAAFPuzDgAAFPs0CQAAFPudDQAAjPvjDQAAFPuzDgAAHPosEQAAjPttDgAA4PndBQAAFPvUBwAArPssCAAAjPvjDQAAjPttDgAArPvcCAAAFPs0CQAAjPvjDQAArPvcCAAArPvcCAAAjPttDgAAEPzdBQAArPssCAAArPvcCAAAEPzdBQAA4PndBQAArPssCAAAEPzdBQAAEPzdBQAAjPttDgAAEPwTBgAAEPwTBgAAjPttDgAAMPwHCwAAMPwHCwAAjPttDgAAMPylCwAAEPwTBgAAMPwHCwAAuPx0BgAAuPx0BgAAMPwHCwAAuPy5CgAAMPylCwAAjPttDgAAuPzzCwAAuPx0BgAAuPy5CgAAQP0HCwAAuPzzCwAAjPttDgAAQP2lCwAAjPttDgAAHPosEQAAQP2lCwAAQP0HCwAAQP2lCwAAYP0TBgAAuPx0BgAAQP0HCwAAYP0TBgAAYP3dBQAAYP0TBgAAxP0sCAAAYP0TBgAAQP2lCwAAxP0sCAAAxP0sCAAAQP2lCwAAxP3cCAAAxP3cCAAAQP2lCwAA5P3jDQAAQP2lCwAAHPosEQAA5P3jDQAA5P3jDQAAHPosEQAA5P1tDgAAYP3dBQAAxP0sCAAAXP7UBwAAxP3cCAAA5P3jDQAAXP40CQAAXP40CQAA5P3jDQAAXP6dDQAA5P1tDgAAHPosEQAAXP6zDgAAXP40CQAAXP6dDQAA1P7jDQAAXP6zDgAAHPosEQAA1P5tDgAAYP3dBQAAXP7UBwAA9P4sCAAA1P7jDQAA1P5tDgAA9P7cCAAAXP40CQAA1P7jDQAA9P7cCAAA9P7cCAAA1P5tDgAAWP/dBQAA9P4sCAAA9P7cCAAAWP/dBQAAYP3dBQAA9P4sCAAAWP/dBQAAWP/dBQAA1P5tDgAAWP8TBgAAWP8TBgAA1P5tDgAAeP8HCwAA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9AYU8FL+BAYU8FL+BAYU8Lz99AYU8FL+BAYU8Lz99AYU8Lz9/Pl88bz9DPl88QAA/Pl88QAA/Pl88bz9DPl88bz9DPl88QAA/PnI8BD//PnI8AAADPnI8AAA/PnI8BD/DPnI8AAADPnI8BD/DPkU8Lz9DPkU8FL+DPnI8BD/DPnI8BD/DPnI8AAADPl88bz9DPkU8Lz9DPnI8BD/DPl88bz9DPl88bz9DPnI8AAADPl88QAA/PkU8Lz9/PkU8FL+DPkU8FL+/PkU8Lz9DPkU8FL+DPkU8Lz9DPnI8BD//PkU8FL+/PnI8BD/DPnI8BD/DPkU8FL+/PkU8FL+DPl88bz9/Pl88bz9/PkU8Lz9DPl88bz9/PkU8Lz9DPkU8Lz9EAeIAAAAXAaIAHD+XAaIAAAAEAeIAAAAEAeIAHD+XAaIAHD+pPmIAHD+8PiIAAAApPmIAAAApPmIAHD+8PiIAHD+8PiIAAAAEvr4DXD+Evr4DQAA+vj4DQAAEvr4DXD++vj4DQAA+vj4DXD+Bgf4DQAA7gX4DQAA7gX4DXD+Bgf4DQAA7gX4DXD+Bgf4DXD+Evr4DXD+EvrADgAAEvr4DQAAEvr4DXD+EvrADnD+EvrADgAABgfADgAA7gXADnD+7gXADgAABgfADgAABgfADnD+7gXADnD+EvrADnD++vjADgAAEvrADgAAEvrADnD++vjADnD++vjADgAA+vj4DXD++vj4DQAA+vjADgAA+vj4DXD++vjADgAA+vjADnD+Bgf4DXD+BgfADgAABgf4DQAABgf4DXD+BgfADnD+BgfADgAA7gX4DXD+7gX4DQAA7gXADgAA7gX4DXD+7gXADgAA7gXADnD+8PiIAHD+pPmIAHD+pPmA/HD+8PiIAHD+pPmA/HD+8PiA/HD+XAaA/HD+XAaIAHD+EAeIAHD+XAaA/HD+EAeIAHD+EAeA/HD+EvrADnD+Evr4DXD++vj4DXD+EvrADnD++vj4DXD++vjADnD+Bgf4DXD+7gX4DXD+7gXADnD+Bgf4DXD+7gXADnD+BgfADnD+8PioA/L58PioAwAA8PgIDQAA8PioA/L58PgIDQAA8PgIDfL5jPgIDY758PgIDfL5jPgIDQL58PgIDfL5BPkIDYD4jPgIDQL58PgIDQAABPkIDYD48PgIDfL58PgIDQAAkPkIDbD/BPkIDYD4kPkIDbD/kPkIDYD4BPkIDYD48PgIDQAA4PkIDQAAkPkIDbD/jPioA475jPioAwL58PioA/L58PioA/L5jPioAwL5BPmoA4D48PioAwAA8PioA/L5BPmoA4D48PioAwAABPmoA4D4kPmoA7D/kPmoA7D/BPmoA4D4kPmoA4D48PioAwAAkPmoA7D/4PmoAwAA4PkIDQAA4PmoAwAAkPmoA7D/4PkIDQAAkPmoA7D/kPkIDbD/kPkIDYD4kPmoA4D4BPmoA4D4kPkIDYD4BPmoA4D4BPkIDYD4kPmoA4D4kPkIDbD/kPmoA7D/kPmoA4D4kPkIDYD4kPkIDbD/8PgIDfL5jPioA4758PioA/L58PgIDfL5jPgIDY75jPioA475jPioAwL5jPioA475jPgIDY75jPioAwL5jPgIDY75jPgIDQL5BPkIDYD4BPmoA4D4jPioAwL5BPkIDYD4jPioAwL5jPgIDQL5EAeoA/L5EAcIDQAAEAeoAwAAEAeoA/L5EAcIDfL5EAcIDQAAcAYIDbD//AYIDYD4cAYIDYD4cAYIDbD/EAcIDQAA/AYIDYD4IAYIDQAAEAcIDQAAcAYIDbD/EAcIDQAAEAcIDfL5/AYIDYD4EAcIDfL5dAcIDY75/AYIDYD4dAcIDY75dAcIDQL5/AYIDYD4cAaoA7D/cAaoA4D4/AaoA4D4cAaoA7D//AaoA4D4EAeoAwAAIAaoAwAAcAaoA7D/EAeoAwAAEAeoAwAA/AaoA4D4EAeoA/L5EAeoA/L5/AaoA4D4dAeoA475dAeoA475/AaoA4D4dAeoAwL5cAaoA7D/IAaoAwAAIAYIDQAAcAaoA7D/IAYIDQAAcAYIDbD//AaoA4D4cAaoA4D4cAYIDYD4/AaoA4D4cAYIDYD4/AYIDYD4dAeoAwL5/AaoA4D4/AYIDYD4dAeoAwL5/AYIDYD4dAcIDQL5dAeoAwL5dAcIDY75dAeoA475dAeoAwL5dAcIDQL5dAcIDY75dAeoA475EAcIDfL5EAeoA/L5dAeoA475dAcIDY75EAcIDfL5cAaoA4D4cAaoA7D/cAYIDbD/cAaoA4D4cAYIDbD/cAYIDYD4pPl49Rb7pPmA/Bb7pPl49QAApPmA/Bb7pPmA/HD+pPl49QAApPmA/HD+pPmIAHD+pPl49QAApPmIAHD+pPmIAAAApPl49QAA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+P5e9QAAAAD39QAAAAD39ZAB+P5e9QAAAAD39ZAB+P5e9ZABAAD39ZABAAD39QAACAFe9QAAAAD39ZABCAFe9QAACAFe9ZABCAFe9ZABCAFe9QAACAEu9AAACAFe9ZABCAEu9AAACAEu9JABAACV85ABCAEu9AAAAACV8wAAAACV85ABCAEu9JABCAEu9AAAQAIu9JABSAOV8wAAQAIu9AAAQAIu9JABSAOV85ABSAOV8wAAQAJe9ZABQAIu9AAAQAJe9QAAQAJe9ZABQAIu9JABQAIu9AAAQAJe9ZABQAJe9QAASAP39QAAQAJe9ZABSAP39QAASAP39ZABSAP39ZABSAP39QAAUARe9QAASAP39ZABUARe9QAAUARe9ZABUARe9ZABUARe9QAAUAQu9AAAUARe9ZABUAQu9AAAUAQu9JABSAOV85ABUAQu9AAASAOV8wAASAOV85ABUAQu9JABUAQu9AAAHPoJ9wAAFPt69pABFPt69gAAHPoJ9wAAHPoJ95ABFPt69pABHPon+JABHPoJ9wAAHPon+AAAHPon+JABHPoJ95ABHPoJ9wAAHPon+AAAFPu2+AAAFPu2+JABHPon+AAAFPu2+JABHPon+JABFPu2+AAADPwn+AAADPwn+JABFPu2+AAADPwn+JABFPu2+JABDPwn+JABDPwn+AAADPwJ9wAADPwn+JABDPwJ9wAADPwJ95ABFPt69gAADPwJ95ABDPwJ9wAAFPt69gAAFPt69pABDPwJ95ABZP0J9wAAXP569pABXP569gAAZP0J9wAAZP0J95ABXP569pABZP0n+JABZP0J9wAAZP0n+AAAZP0n+JABZP0J95ABZP0J9wAAZP0n+AAAXP62+AAAXP62+JABZP0n+AAAXP62+JABZP0n+JABXP62+AAAVP8n+AAAVP8n+JABXP62+AAAVP8n+JABXP62+JABVP8n+JABVP8n+AAAVP8J9wAAVP8n+JABVP8J9wAAVP8J95ABXP569gAAVP8J95ABVP8J9wAAXP569gAAXP569pABVP8J95ABrAAJ95ABpAF69gAArAAJ9wAArAAJ95ABpAF69pABpAF69gAArAAn+JABrAAJ9wAArAAn+AAArAAn+JABrAAJ95ABrAAJ9wAArAAn+JABrAAn+AAApAG2+AAArAAn+JABpAG2+AAApAG2+JABpAG2+JABpAG2+AAAnAIn+AAApAG2+JABnAIn+AAAnAIn+JABnAIn+JABnAIn+AAAnAIJ9wAAnAIn+JABnAIJ9wAAnAIJ95ABpAF69pABnAIJ9wAApAF69gAApAF69pABnAIJ95ABnAIJ9wAA9AMJ95AB7AR69gAA9AMJ9wAA9AMJ95AB7AR69pAB7AR69gAA9AMn+JAB9AMJ9wAA9AMn+AAA9AMn+JAB9AMJ95AB9AMJ9wAA9AMn+JAB9AMn+AAA7AS2+AAA9AMn+JAB7AS2+AAA7AS2+JAB7AS2+JAB7AS2+AAA5AUn+AAA7AS2+JAB5AUn+AAA5AUn+JAB5AUn+JAB5AUn+AAA5AUJ9wAA5AUn+JAB5AUJ9wAA5AUJ95AB7AR69pAB5AUJ9wAA7AR69gAA7AR69pAB5AUJ95AB5AUJ9wAA0Pvk+QAAuPxe+ZABuPxe+QAA0Pvk+QAA0Pvk+ZABuPxe+ZAB0Pvw+pAB0Pvk+QAA0Pvw+gAA0Pvw+pAB0Pvk+ZAB0Pvk+QAA0Pvw+gAAuPx2+wAAuPx2+5AB0Pvw+gAAuPx2+5AB0Pvw+pABuPx2+wAAoP3w+gAAoP3w+pABuPx2+wAAoP3w+pABuPx2+5ABoP3w+pABoP3w+gAAoP3k+QAAoP3w+pABoP3k+QAAoP3k+ZABuPxe+QAAoP3k+ZABoP3k+QAAuPxe+QAAuPxe+ZABoP3k+ZABGP/k+QAAAABe+ZABAABe+QAAGP/k+QAAGP/k+ZABAABe+ZABGP/w+pABGP/k+QAAGP/w+gAAGP/w+pABGP/k+ZABGP/k+QAAGP/w+gAAAAB2+wAAAAB2+5ABGP/w+gAAAAB2+5ABGP/w+pABAAB2+5ABAAB2+wAA6ADw+gAAAAB2+5AB6ADw+gAA6ADw+pAB6ADw+pAB6ADw+gAA6ADk+QAA6ADw+pAB6ADk+QAA6ADk+ZABAABe+ZAB6ADk+QAAAABe+QAAAABe+ZAB6ADk+ZAB6ADk+QAAYALk+ZABSANe+QAAYALk+QAAYALk+ZABSANe+ZABSANe+QAAYALw+pABYALk+QAAYALw+gAAYALw+pABYALk+ZABYALk+QAAYALw+pABYALw+gAASAN2+wAAYALw+pABSAN2+wAASAN2+5ABSAN2+5ABSAN2+wAAMATw+gAASAN2+5ABMATw+gAAMATw+pABMATw+pABMATw+gAAMATk+QAAMATw+pABMATk+QAAMATk+ZABSANe+ZABMATk+QAASANe+QAASANe+ZABMATk+ZABMATk+QAAPPq//AAAFPtD/JABFPtD/AAAPPq//AAAPPq//JABFPtD/JABPPq5/ZABPPq//AAAPPq5/QAAPPq5/ZABPPq//JABPPq//AAAPPq5/QAAFPs1/gAAFPs1/pABPPq5/QAAFPs1/pABPPq5/ZABFPs1/gAA7Pu5/QAA7Pu5/ZABFPs1/gAA7Pu5/ZABFPs1/pAB7Pu5/ZAB7Pu5/QAA7Pu//AAA7Pu5/ZAB7Pu//AAA7Pu//JABFPtD/AAA7Pu//JAB7Pu//AAAFPtD/AAAFPtD/JAB7Pu//JABhP2//AAAXP5D/JABXP5D/AAAhP2//AAAhP2//JABXP5D/JABhP25/ZABhP2//AAAhP25/QAAhP25/ZABhP2//JABhP2//AAAhP25/QAAXP41/gAAXP41/pABhP25/QAAXP41/pABhP25/ZABXP41/gAANP+5/QAANP+5/ZABXP41/gAANP+5/ZABXP41/pABNP+5/ZABNP+5/QAANP+//AAANP+5/ZABNP+//AAANP+//JABXP5D/AAANP+//JABNP+//AAAXP5D/AAAXP5D/JABNP+//JABzAC//JABpAFD/AAAzAC//AAAzAC//JABpAFD/JABpAFD/AAAzAC5/ZABzAC//AAAzAC5/QAAzAC5/ZABzAC//JABzAC//AAAzAC5/ZABzAC5/QAApAE1/gAAzAC5/ZABpAE1/gAApAE1/pABpAE1/pABpAE1/gAAfAK5/QAApAE1/pABfAK5/QAAfAK5/ZABfAK5/ZABfAK5/QAAfAK//AAAfAK5/ZABfAK//AAAfAK//JABpAFD/JABfAK//AAApAFD/AAApAFD/JABfAK//JABfAK//AAAFAS//JAB7ARD/AAAFAS//AAAFAS//JAB7ARD/JAB7ARD/AAAFAS5/ZABFAS//AAAFAS5/QAAFAS5/ZABFAS//JABFAS//AAAFAS5/ZABFAS5/QAA7AQ1/gAAFAS5/ZAB7AQ1/gAA7AQ1/pAB7AQ1/pAB7AQ1/gAAxAW5/QAA7AQ1/pABxAW5/QAAxAW5/ZABxAW5/ZABxAW5/QAAxAW//AAAxAW5/ZABxAW//AAAxAW//JAB7ARD/JABxAW//AAA7ARD/AAA7ARD/JABxAW//JABxAW//AAAyvuJ/wAAsPwE/ywBsPwE/wAAyvuJ/wAAyvuJ/ywBsPwE/ywByvuTACwByvuJ/wAAyvuTAAAAyvuTACwByvuJ/ywByvuJ/wAAyvuTAAAAsPwYAQAAsPwYASwByvuTAAAAsPwYASwByvuTACwBsPwYAQAAlv2TAAAAlv2TACwBsPwYAQAAlv2TACwBsPwYASwBlv2TACwBlv2TAAAAlv2J/wAAlv2TACwBlv2J/wAAlv2J/ywBsPwE/wAAlv2J/ywBlv2J/wAAsPwE/wAAsPwE/ywBlv2J/ywBagKJ/ywBUAME/wAAagKJ/wAAagKJ/ywBUAME/ywBUAME/wAAagKTACwBagKJ/wAAagKTAAAAagKTACwBagKJ/ywBagKJ/wAAagKTACwBagKTAAAAUAMYAQAAagKTACwBUAMYAQAAUAMYASwBUAMYASwBUAMYAQAANgSTAAAAUAMYASwBNgSTAAAANgSTACwBNgSTACwBNgSTAAAANgSJ/wAANgSTACwBNgSJ/wAANgSJ/ywBUAME/ywBNgSJ/wAAUAME/wAAUAME/ywBNgSJ/ywBNgSJ/wAAOP+b/wAAAAAn/5ABAAAn/wAAOP+b/wAAOP+b/5ABAAAn/5ABOP+BAJABOP+b/wAAOP+BAAAAOP+BAJABOP+b/5ABOP+b/wAAOP+BAAAAAAD1AAAAAAD1AJABOP+BAAAAAAD1AJABOP+BAJABAAD1AJABAAD1AAAAyACBAAAAAAD1AJAByACBAAAAyACBAJAByACBAJAByACBAAAAyACb/wAAyACBAJAByACb/wAAyACb/5ABAAAn/5AByACb/wAAAAAn/wAAAAAn/5AByACb/5AByACb/wAAXPp2AgAAFPsMApABFPsMAgAAXPp2AgAAXPp2ApABFPsMApABXPpKAwAAXPp2ApABXPp2AgAAXPpKAwAAXPpKA5ABXPp2ApABXPpKAwAAFPu0AwAAFPu0A5ABXPpKAwAAFPu0A5ABXPpKA5ABFPu0AwAAzPtKAwAAzPtKA5ABFPu0AwAAzPtKA5ABFPu0A5ABzPtKAwAAzPt2AgAAzPt2ApABzPtKAwAAzPt2ApABzPtKA5ABFPsMAgAAzPt2ApABzPt2AgAAFPsMAgAAFPsMApABzPt2ApABpP12AgAAXP4MApABXP4MAgAApP12AgAApP12ApABXP4MApABpP1KAwAApP12ApABpP12AgAApP1KAwAApP1KA5ABpP12ApABpP1KAwAAXP60AwAAXP60A5ABpP1KAwAAXP60A5ABpP1KA5ABXP60AwAAFP9KAwAAFP9KA5ABXP60AwAAFP9KA5ABXP60A5ABFP9KAwAAFP92AgAAFP92ApABFP9KAwAAFP92ApABFP9KA5ABXP4MAgAAFP92ApABFP92AgAAXP4MAgAAXP4MApABFP92ApAB7AB2ApABpAEMAgAA7AB2AgAA7AB2ApABpAEMApABpAEMAgAA7ABKAwAA7AB2ApAB7AB2AgAA7ABKAwAA7ABKA5AB7AB2ApAB7ABKA5AB7ABKAwAApAG0AwAA7ABKA5ABpAG0AwAApAG0A5ABpAG0A5ABpAG0AwAAXAJKAwAApAG0A5ABXAJKAwAAXAJKA5ABXAJKAwAAXAJ2AgAAXAJ2ApABXAJKAwAAXAJ2ApABXAJKA5ABpAEMApABXAJ2AgAApAEMAgAApAEMApABXAJ2ApABXAJ2AgAANAR2ApAB7AQMAgAANAR2AgAANAR2ApAB7AQMApAB7AQMAgAANARKAwAANAR2ApABNAR2AgAANARKAwAANARKA5ABNAR2ApABNARKA5ABNARKAwAA7AS0AwAANARKA5AB7AS0AwAA7AS0A5AB7AS0A5AB7AS0AwAApAVKAwAA7AS0A5ABpAVKAwAApAVKA5ABpAVKAwAApAV2AgAApAV2ApABpAVKAwAApAV2ApABpAVKA5AB7AQMApABpAV2AgAA7AQMAgAA7AQMApABpAV2ApABpAV2AgAAEPxRBQAAuPzwBJABuPzwBAAAEPxRBQAAEPxRBZABuPzwBJABEPwTBgAAEPxRBZABEPxRBQAAEPwTBgAAEPwTBpABEPxRBZABEPwTBgAAuPx0BgAAuPx0BpABEPwTBgAAuPx0BpABEPwTBpABuPx0BgAAYP0TBgAAYP0TBpABuPx0BgAAYP0TBpABuPx0BpABYP0TBgAAYP1RBQAAYP1RBZABYP0TBgAAYP1RBZABYP0TBpABuPzwBAAAYP1RBZABYP1RBQAAuPzwBAAAuPzwBJABYP1RBZABWP9RBQAAAADwBJABAADwBAAAWP9RBQAAWP9RBZABAADwBJABWP8TBgAAWP9RBZABWP9RBQAAWP8TBgAAWP8TBpABWP9RBZABWP8TBgAAAAB0BgAAAAB0BpABWP8TBgAAAAB0BpABWP8TBpABAAB0BpABAAB0BgAAqAATBgAAAAB0BpABqAATBgAAqAATBpABqAATBgAAqABRBQAAqABRBZABqAATBgAAqABRBZABqAATBpABAADwBJABqABRBQAAAADwBAAAAADwBJABqABRBZABqABRBQAAoAJRBZABSAPwBAAAoAJRBQAAoAJRBZABSAPwBJABSAPwBAAAoAITBgAAoAJRBZABoAJRBQAAoAITBgAAoAITBpABoAJRBZABoAITBpABoAITBgAASAN0BgAAoAITBpABSAN0BgAASAN0BpABSAN0BpABSAN0BgAA8AMTBgAASAN0BpAB8AMTBgAA8AMTBpAB8AMTBgAA8ANRBQAA8ANRBZAB8AMTBgAA8ANRBZAB8AMTBpABSAPwBJAB8ANRBQAASAPwBAAASAPwBJAB8ANRBZAB8ANRBQAAfPosCAAAFPvUB5ABFPvUBwAAfPosCAAAfPosCJABFPvUB5ABfPrcCAAAfPosCJABfPosCAAAfPrcCAAAfPrcCJABfPosCJABfPrcCAAAFPs0CQAAFPs0CZABfPrcCAAAFPs0CZABfPrcCJABFPs0CQAArPvcCAAArPvcCJABFPs0CQAArPvcCJABFPs0CZABrPvcCAAArPssCAAArPssCJABrPvcCAAArPssCJABrPvcCJABFPvUBwAArPssCJABrPssCAAAFPvUBwAAFPvUB5ABrPssCJABxP0sCAAAXP7UB5ABXP7UBwAAxP0sCAAAxP0sCJABXP7UB5ABxP3cCAAAxP0sCJABxP0sCAAAxP3cCAAAxP3cCJABxP0sCJABxP3cCAAAXP40CQAAXP40CZABxP3cCAAAXP40CZABxP3cCJABXP40CQAA9P7cCAAA9P7cCJABXP40CQAA9P7cCJABXP40CZAB9P7cCAAA9P4sCAAA9P4sCJAB9P7cCAAA9P4sCJAB9P7cCJABXP7UBwAA9P4sCJAB9P4sCAAAXP7UBwAAXP7UB5AB9P4sCJABDAEsCJABpAHUBwAADAEsCAAADAEsCJABpAHUB5ABpAHUBwAADAHcCAAADAEsCJABDAEsCAAADAHcCAAADAHcCJABDAEsCJABDAHcCJABDAHcCAAApAE0CQAADAHcCJABpAE0CQAApAE0CZABpAE0CZABpAE0CQAAPALcCAAApAE0CZABPALcCAAAPALcCJABPALcCAAAPAIsCAAAPAIsCJABPALcCAAAPAIsCJABPALcCJABpAHUB5ABPAIsCAAApAHUBwAApAHUB5ABPAIsCJABPAIsCAAAVAQsCJAB7ATUBwAAVAQsCAAAVAQsCJAB7ATUB5AB7ATUBwAAVATcCAAAVAQsCJABVAQsCAAAVATcCAAAVATcCJABVAQsCJABVATcCJABVATcCAAA7AQ0CQAAVATcCJAB7AQ0CQAA7AQ0CZAB7AQ0CZAB7AQ0CQAAhAXcCAAA7AQ0CZABhAXcCAAAhAXcCJABhAXcCAAAhAUsCAAAhAUsCJABhAXcCAAAhAUsCJABhAXcCJAB7ATUB5ABhAUsCAAA7ATUBwAA7ATUB5ABhAUsCJABhAUsCAAAMPwHCwAAuPy5CpABuPy5CgAAMPwHCwAAMPwHC5ABuPy5CpABMPylCwAAMPwHC5ABMPwHCwAAMPylCwAAMPylC5ABMPwHC5ABMPylCwAAuPzzCwAAuPzzC5ABMPylCwAAuPzzC5ABMPylC5ABuPzzCwAAQP2lCwAAQP2lC5ABuPzzCwAAQP2lC5ABuPzzC5ABQP2lCwAAQP0HCwAAQP0HC5ABQP2lCwAAQP0HC5ABQP2lC5ABuPy5CgAAQP0HC5ABQP0HCwAAuPy5CgAAuPy5CpABQP0HC5ABeP8HCwAAAAC5CpABAAC5CgAAeP8HCwAAeP8HC5ABAAC5CpABeP+lCwAAeP8HC5ABeP8HCwAAeP+lCwAAeP+lC5ABeP8HC5ABeP+lCwAAAADzCwAAAADzC5ABeP+lCwAAAADzC5ABeP+lC5ABAADzC5ABAADzCwAAiAClCwAAAADzC5ABiAClCwAAiAClC5ABiAClCwAAiAAHCwAAiAAHC5ABiAClCwAAiAAHC5ABiAClC5ABAAC5CpABiAAHCwAAAAC5CgAAAAC5CpABiAAHC5ABiAAHCwAAwAIHC5ABSAO5CgAAwAIHCwAAwAIHC5ABSAO5CpABSAO5CgAAwAKlCwAAwAIHC5ABwAIHCwAAwAKlCwAAwAKlC5ABwAIHC5ABwAKlC5ABwAKlCwAASAPzCwAAwAKlC5ABSAPzCwAASAPzC5ABSAPzC5ABSAPzCwAA0AOlCwAASAPzC5AB0AOlCwAA0AOlC5AB0AOlCwAA0AMHCwAA0AMHC5AB0AOlCwAA0AMHC5AB0AOlC5ABSAO5CpAB0AMHCwAASAO5CgAASAO5CpAB0AMHC5AB0AMHCwAAnPrjDQAAFPudDZABFPudDQAAnPrjDQAAnPrjDZABFPudDZABnPptDgAAnPrjDZABnPrjDQAAnPptDgAAnPptDpABnPrjDZABnPptDgAAFPuzDgAAFPuzDpABnPptDgAAFPuzDpABnPptDpABFPuzDgAAjPttDgAAjPttDpABFPuzDgAAjPttDpABFPuzDpABjPttDgAAjPvjDQAAjPvjDZABjPttDgAAjPvjDZABjPttDpABFPudDQAAjPvjDZABjPvjDQAAFPudDQAAFPudDZABjPvjDZAB5P3jDQAAXP6dDZABXP6dDQAA5P3jDQAA5P3jDZABXP6dDZAB5P1tDgAA5P3jDZAB5P3jDQAA5P1tDgAA5P1tDpAB5P3jDZAB5P1tDgAAXP6zDgAAXP6zDpAB5P1tDgAAXP6zDpAB5P1tDpABXP6zDgAA1P5tDgAA1P5tDpABXP6zDgAA1P5tDpABXP6zDpAB1P5tDgAA1P7jDQAA1P7jDZAB1P5tDgAA1P7jDZAB1P5tDpABXP6dDQAA1P7jDZAB1P7jDQAAXP6dDQAAXP6dDZAB1P7jDZABLAHjDZABpAGdDQAALAHjDQAALAHjDZABpAGdDZABpAGdDQAALAFtDgAALAHjDZABLAHjDQAALAFtDgAALAFtDpABLAHjDZABLAFtDpABLAFtDgAApAGzDgAALAFtDpABpAGzDgAApAGzDpABpAGzDpABpAGzDgAAHAJtDgAApAGzDpABHAJtDgAAHAJtDpABHAJtDgAAHALjDQAAHALjDZABHAJtDgAAHALjDZABHAJtDpABpAGdDZABHALjDQAApAGdDQAApAGdDZABHALjDZABHALjDQAAdATjDZAB7ASdDQAAdATjDQAAdATjDZAB7ASdDZAB7ASdDQAAdARtDgAAdATjDZABdATjDQAAdARtDgAAdARtDpABdATjDZABdARtDpABdARtDgAA7ASzDgAAdARtDpAB7ASzDgAA7ASzDpAB7ASzDpAB7ASzDgAAZAVtDgAA7ASzDpABZAVtDgAAZAVtDpABZAVtDgAAZAXjDQAAZAXjDZABZAVtDgAAZAXjDZABZAVtDpAB7ASdDZABZAXjDQAA7ASdDQAA7ASdDZABZAXjDZABZAXjDQAAkATHAJABkATHACwBkARV/ywBkATHAJABkARV/ywBkARV/5ABUAOAAZABUAOAASwBkATHACwBUAOAAZABkATHACwBkATHAJABEALHAJABEALHACwBUAOAASwBEALHAJABUAOAASwBUAOAAZABEALHAJABEAJV/ywBEALHACwBEALHAJABEAJV/5ABEAJV/ywBUAOc/pABkARV/ywBUAOc/iwBUAOc/pABkARV/5ABkARV/ywBEAJV/5ABUAOc/iwBEAJV/ywBEAJV/5ABUAOc/pABUAOc/iwB8P3HAJAB8P3HACwB8P1V/ywB8P3HAJAB8P1V/ywB8P1V/5ABsPyAASwB8P3HACwB8P3HAJABsPyAASwB8P3HAJABsPyAAZABcPvHACwBsPyAASwBsPyAAZABcPvHACwBsPyAAZABcPvHAJABcPvHAJABcPtV/ywBcPvHACwBcPvHAJABcPtV/5ABcPtV/ywBsPyc/iwB8P1V/5AB8P1V/ywBsPyc/iwBsPyc/pAB8P1V/5ABcPtV/ywBsPyc/pABsPyc/iwBcPtV/ywBcPtV/5ABsPyc/pABEAJV/ywBagKJ/ywBEALHACwBagKJ/ywBagKTACwBEALHACwBEAJV/ywBUAOc/iwBagKJ/ywBUAOc/iwBUAME/ywBagKJ/ywBagKTACwBUAMYASwBEALHACwBUAMYASwBUAOAASwBEALHACwBUAOc/iwBNgSJ/ywBUAME/ywBUAMYASwBNgSTACwBUAOAASwBNgSJ/ywBkARV/ywBNgSTACwBUAOc/iwBkARV/ywBNgSJ/ywBkARV/ywBkATHACwBNgSTACwBNgSTACwBkATHACwBUAOAASwBcPtV/ywByvuJ/ywBcPvHACwByvuJ/ywByvuTACwBcPvHACwBcPtV/ywBsPyc/iwByvuJ/ywBsPyc/iwBsPwE/ywByvuJ/ywByvuTACwBsPwYASwBcPvHACwBsPwYASwBsPyAASwBcPvHACwBsPyc/iwBlv2J/ywBsPwE/ywBsPwYASwBlv2TACwBsPyAASwBlv2J/ywB8P1V/ywBlv2TACwBsPyc/iwB8P1V/ywBlv2J/ywB8P1V/ywB8P3HACwBlv2TACwBlv2TACwB8P3HACwBsPyAASwB",Yc="cPyI/5ABcPx4AJABaPwAAJABcPyI/5ABh/wS/5ABcPx4AJABh/wS/5ABh/zuAJABcPx4AJABh/wS/5ABrvyg/pABh/zuAJABrvyg/pABrvxgAZABh/zuAJABrvyg/pAB4/w0/pABrvxgAZAB4/w0/pAB4/zMAZABrvxgAZAB4/w0/pABJv3Q/ZAB4/zMAZABJv3Q/ZABJv0wApAB4/zMAZABJv3Q/ZABdf11/ZABJv0wApABdf11/ZABdf2LApABJv0wApABdf11/ZABlP0AAJABdf2LApABdf11/ZABnP2f/5ABlP0AAJABlP0AAJABnP1hAJABdf2LApABdf11/ZABsv1A/5ABnP2f/5ABnP1hAJABsv3AAJABdf2LApABdf11/ZAB0P0m/ZABsv1A/5ABsv3AAJAB0P3aApABdf2LApAB0P0m/ZAB2P3n/pABsv1A/5ABsv3AAJAB2P0ZAZAB0P3aApAB0P0m/ZABCv6U/pAB2P3n/pAB2P0ZAZABCv5sAZAB0P3aApAB0P0m/ZABNP7j/JABCv6U/pABCv5sAZABNP4dA5AB0P3aApABNP7j/JABSv5K/pABCv6U/pABCv5sAZABSv62AZABNP4dA5ABNP7j/JABlP4K/pABSv5K/pABSv62AZABlP72AZABNP4dA5ABNP7j/JABoP6u/JABlP4K/pABlP72AZABoP5SA5ABNP4dA5ABoP6u/JAB5/7Y/ZABlP4K/pABlP72AZAB5/4oApABoP5SA5ABoP6u/JABEv+H/JAB5/7Y/ZAB5/4oApABEv95A5ABoP5SA5ABEv+H/JABQP+y/ZAB5/7Y/ZAB5/4oApABQP9OApABEv95A5ABEv+H/JABiP9w/JABQP+y/ZABQP9OApABiP+QA5ABEv95A5ABiP9w/JABn/+c/ZABQP+y/ZABQP9OApABn/9kApABiP+QA5ABiP9w/JABAABo/JABn/+c/ZABAABo/JABAACU/ZABn/+c/ZABn/9kApABAABsApABiP+QA5ABAABsApABAACYA5ABiP+QA5ABAABo/JABYQCc/ZABAACU/ZABAABsApABYQBkApABAACYA5ABAABo/JABeABw/JABYQCc/ZABYQBkApABeACQA5ABAACYA5ABeABw/JABwACy/ZABYQCc/ZABYQBkApABwABOApABeACQA5ABeABw/JAB7gCH/JABwACy/ZABwABOApAB7gB5A5ABeACQA5AB7gCH/JABGQHY/ZABwACy/ZABwABOApABGQEoApAB7gB5A5AB7gCH/JABYAGu/JABGQHY/ZABGQEoApABYAFSA5AB7gB5A5ABYAGu/JABbAEK/pABGQHY/ZABGQEoApABbAH2AZABYAFSA5ABYAGu/JABtgFK/pABbAEK/pABbAH2AZABtgG2AZABYAFSA5ABYAGu/JABzAHj/JABtgFK/pABtgG2AZABzAEdA5ABYAFSA5ABzAHj/JAB9gGU/pABtgFK/pABtgG2AZAB9gFsAZABzAEdA5ABzAHj/JABKALn/pAB9gGU/pAB9gFsAZABKAIZAZABzAEdA5ABzAHj/JABMAIm/ZABKALn/pABKAIZAZABMALaApABzAEdA5ABMAIm/ZABTgJA/5ABKALn/pABKAIZAZABTgLAAJABMALaApABMAIm/ZABZAKf/5ABTgJA/5ABTgLAAJABZAJhAJABMALaApABZAKf/5ABiwJ1/ZABbAIAAJABMAIm/ZABiwJ1/ZABZAKf/5ABiwJ1/ZABiwKLApABbAIAAJABbAIAAJABiwKLApABZAJhAJABZAJhAJABiwKLApABMALaApABiwJ1/ZAB2gLQ/ZABiwKLApAB2gLQ/ZAB2gIwApABiwKLApAB2gLQ/ZABHQM0/pAB2gIwApABHQM0/pABHQPMAZAB2gIwApABHQM0/pABUgOg/pABHQPMAZABUgOg/pABUgNgAZABHQPMAZABUgOg/pABeQMS/5ABUgNgAZABeQMS/5ABeQPuAJABUgNgAZABeQMS/5ABkAOI/5ABeQPuAJABkAOI/5ABkAN4AJABeQPuAJABkAOI/5ABmAMAAJABkAN4AJABbAIAAJABZAJhAJABbAIAADACZAJhADACbAIAADACZAJhAJABZAJhAJABTgLAAJABZAJhADACTgLAADACZAJhADACTgLAAJABTgLAAJABKAIZAZABTgLAADACKAIZATACTgLAADACKAIZAZABKAIZAZAB9gFsAZABKAIZATAC9gFsATACKAIZATAC9gFsAZAB9gFsAZABtgG2AZAB9gFsATACtgG2ATAC9gFsATACtgG2AZABtgG2AZABbAH2AZABtgG2ATACbAH2ATACtgG2ATACbAH2AZABbAH2AZABGQEoApABbAH2ATACGQEoAjACbAH2ATACGQEoApABGQEoApABwABOApABGQEoAjACwABOAjACGQEoAjACwABOApABwABOApABYQBkApABwABOAjACYQBkAjACwABOAjACYQBkApABYQBkApABAABsApABYQBkAjACAABsAjACYQBkAjACAABsApABAABsApABn/9kApABAABsAjACn/9kAjACAABsAjACn/9kApABn/9kApABQP9OApABn/9kAjACQP9OAjACn/9kAjACQP9OApABQP9OApAB5/4oApABQP9OAjAC5/4oAjACQP9OAjAC5/4oApAB5/4oApABlP72AZAB5/4oAjAClP72ATAC5/4oAjAClP72AZABlP72AZABSv62AZABlP72ATACSv62ATAClP72ATACSv62AZABSv62AZABCv5sAZABSv62ATACCv5sATACSv62ATACCv5sAZABCv5sAZAB2P0ZAZABCv5sATAC2P0ZATACCv5sATAC2P0ZAZAB2P0ZAZABsv3AAJAB2P0ZATACsv3AADAC2P0ZATACsv3AAJABsv3AAJABnP1hAJABsv3AADACnP1hADACsv3AADACnP1hAJABnP1hAJABlP0AAJABnP1hADAClP0AADACnP1hADAClP0AAJABlP0AAJABnP2f/5ABlP0AADACnP2f/zAClP0AADACnP2f/5ABnP2f/5ABsv1A/5ABnP2f/zACsv1A/zACnP2f/zACsv1A/5ABsv1A/5AB2P3n/pABsv1A/zAC2P3n/jACsv1A/zAC2P3n/pAB2P3n/pABCv6U/pAB2P3n/jACCv6U/jAC2P3n/jACCv6U/pABCv6U/pABSv5K/pABCv6U/jACSv5K/jACCv6U/jACSv5K/pABSv5K/pABlP4K/pABSv5K/jAClP4K/jACSv5K/jAClP4K/pABlP4K/pAB5/7Y/ZABlP4K/jAC5/7Y/TAClP4K/jAC5/7Y/ZAB5/7Y/ZABQP+y/ZAB5/7Y/TACQP+y/TAC5/7Y/TACQP+y/ZABQP+y/ZABn/+c/ZABQP+y/TACn/+c/TACQP+y/TACn/+c/ZABn/+c/ZABAACU/ZABn/+c/TACAACU/TACn/+c/TACAACU/ZABAACU/ZABYQCc/ZABAACU/TACYQCc/TACAACU/TACYQCc/ZAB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QAEAALT2OQFFALT2QAEAAMj7OQFFALT2QAEAALT2OQG7/7T2OQFFALT2OQG7/7T2IgGGALT2IgGGALT2OQG7/7T2IgF6/7T2IgGGALT2IgF6/7T2/wDCALT2/wDCALT2IgF6/7T2/wA+/7T2/wDCALT2/wA+/7T2zwD0ALT2zwD0ALT2/wA+/7T2zwAM/7T2zwD0ALT2zwAM/7T2lgAbAbT2lgAbAbT2zwAM/7T2lgDl/rT2lgAbAbT2lgDl/rT2VgA0AbT2VgA0AbT2lgDl/rT2VgDM/rT2VgA0AbT2VgDM/rT2EQBAAbT2EQBAAbT2VgDM/rT2EQDA/rT2EQBAAbT2EQDA/rT2zP88AbT2zP88AbT2EQDA/rT2zP/E/rT2zP88AbT2zP/E/rT2iv8pAbT2iv8pAbT2zP/E/rT2iv/X/rT2iv8pAbT2iv/X/rT2TP8JAbT2TP8JAbT2iv/X/rT2TP/3/rT2TP8JAbT2TP/3/rT2GP/cALT2GP/cALT2TP/3/rT2GP8k/7T2GP/cALT2GP8k/7T27v6lALT27v6lALT2GP8k/7T27v5b/7T27v6lALT27v5b/7T20f5mALT20f5mALT27v5b/7T20f6a/7T20f5mALT20f6a/7T2wv4jALT2wv4jALT20f6a/7T2wv7d/7T2V/yz/zACWfy0/zACXPyF/zACWfxMADACV/xNADACXPx7ADACXPyF/zACWfy0/zACY/xX/zACWfxMADACXPx7ADACY/ypADACY/xX/zACWfy0/zACdvzF/zACWfxMADACY/ypADACdvw7ADACY/xX/zACdvzF/zACefxU/zACdvw7ADACY/ypADACefysADACefxU/zACdvzF/zACifzf/zACdvw7ADACefysADACifwhADACefxU/zACifzf/zACkPwAADACifwhADACefysADACkPwAADACefxU/zACkPwAADAClvxD/zAClvxD/zACkPwAADAClvy9ADACkPwAADACefysADAClvy9ADACi/zE/jAClvzM/jACnPyY/jAClvw0ATACi/w8ATACnPxoATACnPyY/jAClvzM/jACqvzn/jAClvxD/zAClvy9ADACqvwo/zACqvwo/zAClvy9ADACqvzYADAClvw0ATACnPxoATACqvwZATACnPyY/jACqvzn/jACrvxu/jACqvwZATACnPxoATACrvySATACrvxu/jACqvzn/jACr/xu/jACqvwZATACrvySATACr/ySATACr/xu/jACqvzn/jACsfwI/zACqvwo/zACqvzYADACsfwI/zACsfwI/zACqvzYADACsfz4ADACqvwZATACr/ySATACsfz4ADACsfz4ADACr/ySATACufxw/jACsfwI/zACsfz4ADACufxw/jACr/xu/jACsfwI/zACufxw/jACufxw/jACr/ySATACufyQATACufxw/jACufyQATACw/xw/jACw/xw/jACufyQATACw/yQATACw/xw/jACw/yQATACzfxv/jACzfxv/jACw/yQATACzfyRATACzfxv/jACzfyRATAC1/xt/jAC1/xt/jACzfyRATAC1/yTATAC1/xt/jAC1/yTATAC4fxp/jAC4fxp/jAC1/yTATAC4fyXATAC4fxp/jAC4fyXATAC6vxk/jAC6vxk/jAC4fyXATAC6vycATAC6vxk/jAC6vycATAC8vxf/jAC8vxf/jAC6vycATAC8vyhATAC8vxf/jAC8vyhATAC+vxY/jAC+vxY/jAC8vyhATAC+vyoATAC+vxY/jAC+vyoATACAf1Q/jACAf1Q/jAC+vyoATACAf2wATACAf1Q/jACAf2wATACBv1H/jACBv1H/jACAf2wATACBv25ATACBv1H/jACBv25ATACC/0+/jACC/0+/jACBv25ATACC/3CATACV/2p/TACV/13ATACXP2p/TACXP2p/TACV/13ATACZv2o/TACZv2o/TACV/13ATACcP2m/TACcP2m/TACV/13ATACev2i/TACev2i/TACV/13ATACg/2e/TACg/2e/TACV/13ATACi/2Y/TACi/2Y/TACV/13ATACk/2R/TACk/2R/TACV/13ATAClP0AADACk/2R/TAClP0AADACmf2J/TACmf2J/TAClP0AADACnP2f/zAClP0AADACV/13ATACnP1hADACmf2J/TACnP2f/zACn/2A/TACn/2A/TACnP2f/zACo/13/TACo/13/TACnP2f/zACp/1t/TACp/1t/TACnP2f/zACqf1j/TACqf1j/TACnP2f/zACqf1Z/TACqf1Z/TACnP2f/zACsv1A/zACnP1hADACV/13ATACsv3AADACqf1Z/TACsv1A/zAC2P3n/jACqf1P/TACqf1Z/TAC2P3n/jACsv3AADACV/13ATAC2P0ZATACqf1P/TAC2P3n/jAC5v39/DACp/1F/TACqf1P/TAC5v39/DACo/07/TACp/1F/TAC5v39/DACoP0z/TACo/07/TAC5v39/DAC5v39/DAC2P3n/jAC6f37/DAC6f37/DAC2P3n/jAC6v38/DAC6v38/DAC2P3n/jAC8v0C/TAC8v0C/TAC2P3n/jAC+/0I/TAC+/0I/TAC2P3n/jACBP4M/TACBP4M/TAC2P3n/jACCv6U/jAC2P0ZATACV/13ATACCv5sATACBP4M/TACCv6U/jACDv4P/TACCv5sATACV/13ATACFP53ATACDv4P/TACCv6U/jACGP4Q/TACGP4Q/TACCv6U/jACI/4R/TACI/4R/TACCv6U/jACLf4Q/TACLf4Q/TACCv6U/jACN/4N/TACN/4N/TACCv6U/jACQP4K/TACQP4K/TACCv6U/jACSf4F/TACSf4F/TACCv6U/jACSv5K/jACSf4F/TACSv5K/jACUv7//DACUv7//DACSv5K/jACWf74/DACWf74/DACSv5K/jACYP7w/DACYP7w/DACSv5K/jACZv7o/DACZv7o/DACSv5K/jACav7f/DACav7f/DACSv5K/jACbf7V/DACbf7V/DACSv5K/jACb/7L/DACcP7B/DACb/7L/DAClP4K/jACb/7L/DACSv5K/jAClP4K/jACb/62/DACcP7B/DAClP4K/jACb/62/DAClP4K/jACu/6O/DACbv6u/DACb/62/DACu/6O/DACu/6O/DAClP4K/jACxP6L/DACVwJe/TACwgFX/jACWAJo/TACSgIh/TACWAJK/TACWwJA/TACWAJo/TACwgFX/jACWwJy/TACSgIh/TACWwJA/TACXwI2/TACWwJy/TACwgFX/jACXwJ8/TACSgIh/TACXwI2/TACYAIz/TACXwJ8/TACwgFX/jACZAKF/TACZAKF/TACwgFX/jACagKN/TACagKN/TACwgFX/jACcQKU/TACcQKU/TACwgFX/jACeQKb/TACeQKb/TACwgFX/jACggKg/TACggKg/TACwgFX/jACiwKk/TACiwKk/TACwgFX/jAClQKn/TAClQKn/TACwgFX/jACnwKp/TACnwKp/TACwgFX/jACqQKp/TACqQKp/TACwgFX/jACtAKo/TACtAKo/TACwgFX/jACvgKm/TACvgKm/TACwgFX/jACxwKi/TACxwKi/TACwgFX/jACzQKg/TACzQKg/TACwgFX/jAC8AIb/jAC8AIb/jACwgFX/jAC8AIl/jACzQKg/TAC8AIb/jAC8QIR/jAC8AIl/jACwgFX/jAC8QIv/jACzQKg/TAC8QIR/jAC8QLO/TAC8QLO/TAC8QIR/jAC8wIH/jAC8QIv/jACwgFX/jAC8wI5/jAC8QLO/TAC8wIH/jAC9wL9/TAC8wI5/jACwgFX/jAC9wJD/jAC8QLO/TAC9wL9/TAC/AL0/TAC9wJD/jACwgFX/jAC/AJM/jAC8QLO/TAC/AL0/TACAgPs/TAC/AJM/jACwgFX/jACAgNU/jAC8QLO/TACAgPs/TACBQPp/TACAgNU/jACwgFX/jACBgNX/jACYQCc/TACwACy/TACdwCh/TACCgNb/jACAgNU/jACBgNX/jACbAIAADACZAJhADACBgNX/jACZAJhADACTgLAADACBgNX/jACZAKf/zACbAIAADACBgNX/jACTgJA/zACZAKf/zACBgNX/jACKALn/jACTgJA/zACBgNX/jAC9gGU/jACKALn/jACBgNX/jACwgFX/jAC9gGU/jACBgNX/jACBgNX/jACTgLAADACCgNb/jACCgNb/jACTgLAADACEgNi/jACEgNi/jACTgLAADACGgNn/jACGgNn/jACTgLAADACJANr/jACJANr/jACTgLAADACLgNu/jACLgNu/jACTgLAADACOANw/jACOANw/jACTgLAADACQgNw/jACQgNw/jACTgLAADACTANv/jACTgLAADACKAIZATACTANv/jACTANv/jACKAIZATACUQP3/jACUQP3/jACKAIZATACUQMY/zACUQMY/zACKAIZATACUQPoADACKAIZATAC9gFsATACUQPoADAC9gFsATAC7AF3ATACUQPoADACUQPoADAC7AF3ATACUQMJATACTANv/jACUQP3/jACUgNu/jACUQMJATAC7AF3ATACXQN3ATACUgNu/jACUQP3/jACXwPZ/jACUQMY/zACUQPoADACXwM3/zACXwM3/zACUQPoADACXwPJADACUQMJATACXQN3ATACXwMnATACUgNu/jACXwPZ/jACZwOf/jACXwMnATACXQN3ATACZwNhATACXwM3/zACXwPJADACcgPv/zACcgPv/zACXwPJADACcgMRADACZwOf/jACXwPZ/jACdQPE/jACXwMnATACZwNhATACdQM8ATACXwM3/zACcgPv/zACdwNN/zACcgMRADACXwPJADACdwOzADACdwNN/zACcgPv/zACfwPR/zACcgMRADACdwOzADACfwMvADACdwNN/zACfwPR/zAClwNX/zAClwNX/zACfwPR/zAClwO8/zACfwMvADACdwOzADAClwNEADAClwNEADACdwOzADAClwOpADACC/0+/jACC/3CATACDv00/jACDv00/jACC/3CATACDv3MATACDv00/jACDv3MATACEP0q/jACEP0q/jACDv3MATACEP3WATACEP0q/jACEP3WATACEf0g/jACEf0g/jACEP3WATACEf3gATACxP6L/DAClP4K/jACxP6M/DACxP6M/DAClP4K/jACy/6V/DACy/6V/DAClP4K/jAC0v6c/DAC0v6c/DAClP4K/jAC2v6i/DAC2v6i/DAClP4K/jAC4/6o/DAC4/6o/DAClP4K/jAC5/7Y/TAC4/6o/DAC5/7Y/TAC7P6s/DAC7P6s/DAC5/7Y/TAC9v6v/DAC9v6v/DAC5/7Y/TACAP+w/DACAP+w/DAC5/7Y/TACCv+x/DACCv+x/DAC5/7Y/TACFP+w/DACFP+w/DAC5/7Y/TACHv+t/DACHv+t/DAC5/7Y/TACKP+q/DACKP+q/DAC5/7Y/TACMf+l/DACMf+l/DAC5/7Y/TACOf+f/DACOf+f/DAC5/7Y/TACQP+y/TACOf+f/DACQP+y/TACQf+Y/DACQf+Y/DACQP+y/TACSP+R/DACSP+R/DACQP+y/TACTf+I/DACTf+I/DACQP+y/TACUv9//DACUv9//DACQP+y/TACVf91/DACVf91/DACQP+y/TACV/9r/DACV/9r/DACQP+y/TACV/9j/DACV/9j/DACQP+y/TACn/+c/TACV/9j/DACn/+c/TACpv9Y/DACpv9Y/DACn/+c/TACs/9X/DACs/9X/DACn/+c/TACv/9v/DACv/9v/DACn/+c/TAC2P+F/DAC2P+F/DACn/+c/TAC+P+Q/DAC+P+Q/DACn/+c/TACAACU/TAC+P+Q/DACAACU/TACGQCM/DACGQCM/DACAACU/TACNgB7/DACNgB7/DACAACU/TACSQBh/DACSQBh/DACAACU/TACTQBX/DACTQBX/DACAACU/TACYQCc/TACTQBX/DACYQCc/TACdwBc/DACdwBc/DACYQCc/TACdwCh/TACSv62ATACCv5sATACFP53ATAClgBg/DACTQBX/DACdwBc/DACdwBc/DACdwCh/TAClgBg/DAClgBg/DACdwCh/TACqQBj/DACqQBj/DACdwCh/TACqgBx/DACqgBx/DACdwCh/TACuACQ/DACuACQ/DACdwCh/TACwACy/TACuACQ/DACwACy/TAC0ACm/DAC0ACm/DACwACy/TAC8ACw/DAC8ACw/DACwACy/TACEQGt/DACEQGt/DACwACy/TACGQHY/TACEQGt/DACGQHY/TACLgGc/DACLgGc/DACGQHY/TACPAGL/DACPAGL/DACGQHY/TACbAEK/jACPAGL/DACbAEK/jACfAGk/DACfAGk/DACbAEK/jACkAG7/DACkAG7/DACbAEK/jACkAHG/DACfAGk/DACkAG7/DACkQGx/DACkAHG/DACbAEK/jACkQHQ/DACfAGk/DACkQGx/DACkgGu/DACkQHQ/DACbAEK/jAClAHa/DAClAHa/DACbAEK/jACmAHj/DACmAHj/DACbAEK/jACnQHs/DACnQHs/DACbAEK/jACowH0/DACowH0/DACbAEK/jACqgH8/DACqgH8/DACbAEK/jACsgEC/TACsgEC/TACbAEK/jACtgFK/jACsgEC/TACtgFK/jACuwEI/TACuwEI/TACtgFK/jACwgFX/jACuwEI/TACwgFX/jACxAEM/TACxAEM/TACwgFX/jACzgEP/TACzgEP/TACwgFX/jAC2AEQ/TAC2AEQ/TACwgFX/jAC4wER/TAC4wER/TACwgFX/jAC7QEQ/TAC7QEQ/TACwgFX/jAC9wEN/TAC9wEN/TACwgFX/jACAAIK/TACAAIK/TACwgFX/jACCQIF/TACCQIF/TACwgFX/jACEgL//DACEgL//DACwgFX/jACFwL7/DACFwL7/DACwgFX/jACSgIh/TACSgIh/TACwgFX/jACVwJU/TACVwJU/TACwgFX/jACVwJe/TACSgIh/TACVwJU/TACWAJK/TAClwNX/zAClwO8/zAClwNX/zAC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cgMRADACewMoAN0FcQMOANwFcgMRADACcQMOANwFcQP2/9wFcgMRADACcQP2/9wFcgPv/zACcgPv/zACcQP2/9wFdgPi/9wFcgPv/zACdgPi/9wFfwPR/zACfwPR/zACdgPi/9wFgQPP/90FfwPR/zACgQPP/90FkgO+/94FfwPR/zACkgO+/94FmAO7/zACmAO7/zACkgO+/94FqQOz/zACqQOz/zACkgO+/94FqQOz/98FqQNNADACpAN4ADACqQNNAN8FpAN4ADACogOKAOYFqQNNAN8FpAN4ADACnQOpADACogOKAOYFnQOpADACnQOpAOoFogOKAOYFdQM8ATACdQM8AQ8GYgMsAQoGdQM8ATACYgMsAQoGXwMnATACXwMnATACYgMsAQoGVgMYAQQGXwMnATACVgMYAQQGUQMJATACUQMJATACVgMYAQQGUAMCAf4FUQMJATACUAMCAf4FUAPuAPkFUQMJATACUAPuAPkFUQPoADACUQPoADACUAPuAPkFVwPXAPMFUQPoADACVwPXAPMFXwPJADACXwPJADACVwPXAPMFZwPAAO8FXwPJADACZwPAAO8FcgO2AO0FXwPJADACcgO2AO0FdwOzADACdwOzADACcgO2AO0FgAOvAOsFdwOzADACgAOvAOsFjgOqAOsFdwOzADACjgOqAOsFlwOpADACjgOqAOsFnQOpAOoFlwOpADACnQOpAOoFnQOpADAClwOpADACdQM8ATACZwNhATACdQM8AQ8GZwNhATACXQN4ASUGdQM8AQ8GZwNhATACUgOSATACXQN4ASUGUgOSATACUgOSATAGXQN4ASUGBQMXAjACBQMXAkAG/wIPAjAC/wIPAjACBQMXAkAG/wIPAkAG/wIPAjAC/wIPAkAG8QLxATAC8QLxATAC/wIPAkAG8QLxAUAG8QLxATAC8QLxAUAG8QLuAUAG8QLxATAC8QLuAUAG8QLPATAC8QLPATAC8QLuAUAG8QLPAUAG8QLPATAC8QLPAUAG/QK0AUAG8QLPATAC/QK0AUAG/wKxATAC/wKxATAC/QK0AUAGAgOtAT0G/wKxATACAgOtAT0GFQOcATUG/wKxATACFQOcATUGFwObATACFwObATACFQOcATUGLgOSATAGFwObATACLgOSATAGNwOQATACNwOQATACLgOSATAGSAOQATAGNwOQATACSAOQATAGUgOSATACUgOSATACSAOQATAGUgOSATAGzQJgAkAG8QIyAkAGzQJgAjAC8QIyAjACzQJgAjAC8QIyAkAG8QIyAkAGBQMXAkAG8QIyAjACBQMXAjAC8QIyAjACBQMXAkAGYALNAkAGWQK3AkAGYALNAjACWQK3AjACYALNAjACWQK3AkAGWQK3AkAGVwKgAkAGWQK3AjACWQKWAjACWQK3AjACVwKgAkAGVwKgAkAGWQKWAkAGWQKWAjACWQKWAkAGZgJ4AkAGWQKWAjACZgJ4AjACWQKWAjACZgJ4AkAGZgJ4AkAGfwJiAkAGZgJ4AjACfwJiAjACZgJ4AjACfwJiAkAGfwJiAkAGngJXAkAGfwJiAjACngJXAjACfwJiAjACngJXAkAGngJXAkAGoAJXAkAGngJXAjACwAJbAjACngJXAjACoAJXAkAGoAJXAkAGwAJbAkAGwAJbAjACwAJbAkAGzQJgAkAGwAJbAjACzQJgAjACwAJbAjACzQJgAkAGFwIFA0AGSgLfAkAGFwIFAzACSgLfAjACFwIFAzACSgLfAkAGSgLfAkAGYALNAkAGSgLfAjACYALNAjACSgLfAjACYALNAkAGkgFSA0AGkQFPA0AGkgFSAzACkQFPAzACkgFSAzACkQFPA0AGkQFPA0AGkAFFA0AGkQFPAzACkAFFAzACkQFPAzACkAFFA0AGkAFFA0AGkAE6A0AGkAFFAzACkAE6AzACkAFFAzACkAE6A0AGkAE6A0AGkQEwA0AGkAE6AzACkQEwAzACkAE6AzACkQEwA0AGkQEwA0AGlAEmA0AGkQEwAzAClAEmAzACkQEwAzAClAEmA0AGlAEmA0AGlQEkA0AGlAEmAzACmAEdAzAClAEmAzAClQEkA0AGlQEkA0AGmAEdA0AGmAEdAzACmAEdA0AGnQEUA0AGmAEdAzACnQEUAzACmAEdAzACnQEUA0AGnQEUA0AGowEMA0AGnQEUAzACowEMAzACnQEUAzACowEMA0AGowEMA0AGqgEEA0AGowEMAzACPAF1A0AGfAFcA0AGPAF1AzACfAFcAzACPAF1AzACfAFcA0AGfAFcA0AGkgFSA0AGfAFcAzACkgFSAzACfAFcAzACkgFSA0AGqQCdA0AGqQCaA0AGqQCdAzACqQCaAzACqQCdAzACqQCaA0AGqQCaA0AGqgCQA0AGqQCaAzACqgCQAzACqQCaAzACqgCQA0AGqgCQA0AGrQCGA0AGqgCQAzACrQCGAzACqgCQAzACrQCGA0AGrQCGA0AGsAB9A0AGrQCGAzACsAB9AzACrQCGAzACsAB9A0AGsAB9A0AGtQB0A0AGsAB9AzACtQB0AzACsAB9AzACtQB0A0AGtQB0A0AGtwBxA0AGtQB0AzACvABrAzACtQB0AzACtwBxA0AGtwBxA0AGvABrA0AGvABrAzACvABrA0AGwwBkA0AGvABrAzACwwBkAzACvABrAzACwwBkA0AGwwBkA0AGywBeA0AGwwBkAzACTQCpA0AGlgCgA0AGTQCpAzAClgCgAzACTQCpAzAClgCgA0AGlgCgA0AGqQCdA0AGlgCgAzACqQCdAzAClgCgAzACqQCdA0AGTQCpAzACSgCiAzACTQCpA0AGSgCiA0AGTQCpA0AGSgCiAzACSgCiAzACRgCZAzACSgCiA0AGRgCZA0AGSgCiA0AGRgCZAzACRgCZAzACQACQAzACRgCZA0AGQACQA0AGRgCZA0AGQACQAzACQACQAzACOQCIAzACQACQA0AGOQCIA0AGQACQA0AGOQCIAzACMwCDA0AGOQCIA0AGOQCIAzACOQCIAzACMgCBAzACMwCDA0AGMgCBA0AGMwCDA0AGMgCBAzACMgCBAzACKQB8AzACMgCBA0AGKQB8A0AGMgCBA0AGKQB8AzACKQB8AzACIAB3AzACKQB8A0AGIAB3A0AGKQB8A0AGIAB3AzACIAB3AzACFwBzAzACIAB3A0AGs/+pAzACpv+oAzACs/+pA0AGpv+oA0AGs/+pA0AGpv+oAzACpv+oAzACV/+dAzACpv+oA0AGV/+dA0AGpv+oA0AGV/+dAzACV/+dAzACV/+VAzACV/+dA0AGV/+VA0AGV/+dA0AGV/+VAzACV/+VAzACVf+LAzACV/+VA0AGVf+LA0AGV/+VA0AGVf+LAzACVf+LAzACUv+BAzACVf+LA0AGUv+BA0AGVf+LA0AGUv+BAzACUv+BAzACTf94AzACUv+BA0AGTf94A0AGUv+BA0AGTf94AzACSf9xA0AGTf94A0AGTf94AzACTf94AzACSP9vAzACSf9xA0AGSP9vA0AGSf9xA0AGSP9vAzACSP9vAzACQf9oAzACSP9vA0AGQf9oA0AGSP9vA0AGQf9oAzACQf9oAzACOf9hAzACQf9oA0AGOf9hA0AGQf9oA0AGOf9hAzACOf9hAzACMf9bAzACOf9hA0AGxP51AzACu/5yAzACxP51A0AGu/5yA0AGxP51A0AGu/5yAzACu/5yAzACbv5SAzACu/5yA0AGbv5SA0AGu/5yA0AGbv5SAzACbv5SAzACb/5KAzACbv5SA0AGb/5KA0AGbv5SA0AGb/5KAzACb/5KAzACcP4/AzACb/5KA0AGcP4/A0AGb/5KA0AGcP4/AzACcP4/AzACb/41AzACcP4/A0AGb/41A0AGcP4/A0AGb/41AzACb/41AzACbf4rAzACb/41A0AGbf4rA0AGb/41A0AGbf4rAzACa/4kA0AGbf4rA0AGbf4rAzACbf4rAzACav4hAzACa/4kA0AGav4hA0AGa/4kA0AGav4hAzACav4hAzACZv4YAzACav4hA0AGZv4YA0AGav4hA0AGZv4YAzACZv4YAzACYP4QAzACZv4YA0AGYP4QA0AGZv4YA0AGYP4QAzACYP4QAzACWf4IAzACYP4QA0AG6f0FAzAC5v0DAzAC6f0FA0AG5v0DA0AG6f0FA0AG5v0DAzAC5v0DAzACoP3NAjAC5v0DA0AGoP3NAkAG5v0DA0AGoP3NAjACoP3NAjACo/3FAjACoP3NAkAGo/3FAkAGoP3NAkAGo/3FAjACo/3FAjACp/27AjACo/3FAkAGp/27AkAGo/3FAkAGp/27AjACp/27AjACqf2xAjACp/27AkAGqf2xAkAGp/27AkAGqf2xAjACqf2xAjACqf2nAjACqf2xAkAGqf2nAkAGqf2xAkAGqf2nAjACqf2gAkAGqf2nAkAGqf2nAjACqf2nAjACqf2dAjACqf2gAkAGqf2dAkAGqf2gAkAGqf2dAjACqf2dAjACp/2TAjACqf2dAkAGp/2TAkAGqf2dAkAGp/2TAjACp/2TAjACo/2JAjACp/2TAkAGo/2JAkAGp/2TAkAGo/2JAjACo/2JAjACn/2AAjACo/2JAkAGM/1gAjACFv08AjACM/1gAkAGFv08AkAGM/1gAkAGFv08AjACFv08AjAC+/wXAjACFv08AkAG+/wXAkAGFv08AkAG+/wXAjACrvySATACrvySATAGr/ySATACr/ySATACrvySATAGufyQATACufyQATACrvySATAGwvyQAS8GufyQATACwvyQAS8Gw/yQATACw/yQATACwvyQAS8GzfyRATACzfyRATACwvyQAS8G1PySATEGzfyRATAC1PySATEG1/yTATAC1/yTATAC1PySATEG4fyXATAC4fyXATAC1PySATEG5PyYATMG4fyXATAC5PyYATMG6vycATAC6vycATAC5PyYATMG8fygATcG6vycATAC8fygATcG8vyhATAC8vyhATAC8fygATcG+vyoATAC+vyoATAC8fygATcGAf2wATACAf2wATAC8fygATcGA/20AUAGAf2wATACA/20AUAGBv25ATACBv25ATACA/20AUAGBv25AUAGrvySATACnPxoATACrvySATAGnPxoATACm/xlAR4GrvySATAGnPxoATACi/w8ATACm/xlAR4Gi/w8ATACi/w8AQ8Gm/xlAR4GY/ypADACY/ypAOoFefysADACefysADACY/ypAOoFffyuAOsFefysADACffyuAOsFkfy5AO0FefysADACkfy5AO0Flvy9ADAClvy9ADACkfy5AO0FnfzEAO8Flvy9ADACnfzEAO8FqPzUAPMFlvy9ADACqPzUAPMFqvzYADACqvzYADACqPzUAPMFr/zmAPcFqvzYADACr/zmAPcFsfz4ADACsfz4ADACr/zmAPcFsfz7APwFsfz4ADACsfz7APwFrfwPAQIGsfz4ADACrfwPAQIGqvwZATACqvwZATACrfwPAQIGpfwiAQcGqvwZATACpfwiAQcGmfwxAQwGqvwZATACmfwxAQwGlvw0ATAClvw0ATACmfwxAQwGi/w8ATACi/w8ATACmfwxAQwGi/w8AQ8GY/ypADACXPx7ADACY/ypAOoFXPx7ADACWfxeAOAFY/ypAOoFXPx7ADACV/xNADACWfxeAOAFV/xNADACV/xNAN8FWfxeAOAFV/yz/zACV/yz/98FWfy0/zACWfy0/zACV/yz/98FcfzA/94FWfy0/zACcfzA/94FdvzF/zACdvzF/zACcfzA/94FfvzN/90FdvzF/zACfvzN/90Fifze/90FdvzF/zACifze/90Fifzf/zACifzf/zACifze/90Fj/zz/9wFifzf/zACj/zz/9wFkPwAADACkPwAADACj/zz/9wFj/wKANwFkPwAADACj/wKANwFifwgAN0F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Uv9//EAGTf+I/EAGUv9//DACTf+I/DACUv9//DACTf+I/EAGTf+I/EAGSf+P/EAGTf+I/DACSP+R/DACTf+I/DACSf+P/EAGSf+P/EAGSP+R/EAGSP+R/DACSP+R/EAGQf+Y/EAGSP+R/DACQf+Y/DACSP+R/DACQf+Y/EAGQf+Y/EAGOf+f/EAGQf+Y/DACOf+f/DACQf+Y/DACOf+f/EAGOf+f/EAGMf+l/EAGOf+f/DACs/9X/EAGpv9Y/EAGs/9X/DACpv9Y/DACs/9X/DACpv9Y/EAGpv9Y/EAGV/9j/EAGpv9Y/DACV/9j/DACpv9Y/DACV/9j/EAGvABrA0AGtwBxA0AGAAFfA0AGvABrA0AGAAFfA0AGwwBkA0AGwwBkA0AGAAFfA0AGGgFXA0AGwwBkA0AGGgFXA0AGywBeA0AGywBeA0AGGgFXA0AGGQFWA0AG8QLuAUAG6AL7AWYGEAO6AUAGEAO6AUAG6AL7AWYGEwO0AUAG8QLuAUAG0QIaAkAG6AL7AWYG0QIaAkAGtwI8ApAG6AL7AWYG0QIaAkAGoAJXAkAGtwI8ApAGoAJXAkAGhwJyAkAGtwI8ApAGhwJyAkAGggJ3ArwGtwI8ApAGhwJyAkAGVwKgAkAGggJ3ArwGVwKgAkAGSgKsAuoGggJ3ArwGVwKgAkAGMQLAAkAGSgKsAuoGMQLAAkAGDwLaAhgHSgKsAuoGMQLAAkAG7gHxAkAGDwLaAhgH7gHxAkAG0wEBA0UHDwLaAhgH7gHxAkAG0wECA0AG0wEBA0UH0wECA0AGlgEjA3AH0wEBA0UH0wECA0AGlQEkA0AGlgEjA3AHlQEkA0AGbAE3A0AGlgEjA3AHbAE3A0AGWgE/A5gHlgEjA3AHbAE3A0AGKwFRA7MHWgE/A5gHbAE3A0AGGgFXA0AGKwFRA7MHGgFXA0AGAAFfA0AGKwFRA7MHAAFfA0AG+wBgA80HKwFRA7MHAAFfA0AGyABtA+QH+wBgA80HAAFfA0AGtwBxA0AGyABtA+QHtwBxA0AGkwB4A/gHyABtA+QHtwBxA0AGkAB4A0AGkwB4A/gHkAB4A0AGXAB/AwYIkwB4A/gHkAB4A0AGMwCDA0AGXAB/AwYIMwCDA0AGJACDAw8IXAB/AwYIMwCDA0AGHQCEA0AGJACDAw8IHQCEA0AG6f+EAxAIJACDAw8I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TARw/tgOTAR4/iYPTARW/mESTARW/jsGTASO/j8OTAR4/ooOTAR4/iYPTASO/nEPTARW/mESTARW/jsGTASz/voNTASO/j8OTASO/nEPTASz/rYPTARW/mESTARW/jsGTATL/g0GTASz/voNTASz/rYPTATL/o8STARW/mESTATL/g0GTATl/r0NTASz/voNTASz/rYPTATl/vMPTATL/o8STATL/g0GTAQi/4sNTATl/r0NTATl/vMPTAQi/yUQTATL/o8STATL/g0GTARF/+4FTAQi/4sNTAQi/yUQTARF/64STATL/o8STARF/+4FTARn/2YNTAQi/4sNTAQi/yUQTARn/0oQTARF/64STARF/+4FTASy/1ANTARn/2YNTARn/0oQTASy/2AQTARF/64STARF/+4FTATB/94FTASy/1ANTASy/2AQTATB/74STARF/64STATB/94FTAQAAEgNTASy/1ANTASy/2AQTAQAAGgQTATB/74STATB/94FTAQ/AN4FTAQAAEgNTAQAAGgQTAQ/AL4STATB/74STAQ/AN4FTAROAFANTAQAAEgNTAQAAGgQTAROAGAQTAQ/AL4STAQ/AN4FTASZAGYNTAROAFANTAROAGAQTASZAEoQTAQ/AL4STAQ/AN4FTAS7AO4FTASZAGYNTASZAEoQTAS7AK4STAQ/AL4STAS7AO4FTATeAIsNTASZAGYNTASZAEoQTATeACUQTAS7AK4STAS7AO4FTAQbAb0NTATeAIsNTATeACUQTAQbAfMPTAS7AK4STAS7AO4FTAQ1AQ0GTAQbAb0NTAQbAfMPTAQ1AY8STAS7AK4STAQ1AQ0GTARNAfoNTAQbAb0NTAQbAfMPTARNAbYPTAQ1AY8STAQ1AQ0GTARyAT8OTARNAfoNTARNAbYPTARyAXEPTAQ1AY8STAQ1AQ0GTASIAYoOTARyAT8OTARyAXEPTASIASYPTAQ1AY8STAQ1AQ0GTASQAdgOTASIAYoOTASIASYPTASQAdgOTAQ1AY8STAQ1AQ0GTASqATsGTASQAdgOTASqATsGTASqAWESTASQAdgOTASQAdgOTASqAWESTAQ1AY8STASqATsGTAQYAngGTASqAWESTAQYAngGTAQYAiQSTASqAWESTAQYAngGTAR9AsEGTAQYAiQSTAR9AsEGTAR9AtsRTAQYAiQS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tPvgA1UPtPvJA9EPTATgA1UPtPvJA9EPTATJA9EPTATgA1UPtPvJA9EPtPuiA0gQTATJA9EPtPuiA0gQTASiA0gQTATJA9EPtPuiA0gQtPtsA7oQTASiA0gQtPtsA7oQTARsA7oQTASiA0gQtPtsA7oQtPspAyQRTARsA7oQtPspAyQRTAQpAyQRTARsA7oQtPspAyQRtPvZAoURTAQpAyQRtPvZAoURTATZAoURTAQpAyQRtPvZAoURtPt9AtsRTATZAoURtPt9AtsRTAR9AtsRTATZAoURtPt9AtsRtPsYAiQSTAR9AtsRtPsYAiQSTAQYAiQSTAR9AtsRtPsYAiQStPuqAWESTAQYAiQStPuqAWESTASqAWESTAQYAiQStPuqAWEStPs1AY8STASqAWEStPs1AY8STAQ1AY8STASqAWEStPs1AY8StPu7AK4STAQ1AY8StPu7AK4STAS7AK4STAQ1AY8StPu7AK4StPs/AL4STAS7AK4StPs/AL4STAQ/AL4STAS7AK4StPs/AL4StPvB/74STAQ/AL4StPvB/74STATB/74STAQ/AL4StPvB/74StPtF/64STATB/74StPtF/64STARF/64STATB/74StPtF/64StPvL/o8STARF/64StPvL/o8STATL/o8STARF/64StPvL/o8StPtW/mESTATL/o8StPtW/mESTARW/mESTATL/o8StPtW/mEStPvo/SQSTARW/mEStPvo/SQSTATo/SQSTARW/mEStPvo/SQStPuD/dsRTATo/SQStPuD/dsRTASD/dsRTATo/SQStPuD/dsRtPsn/YURTASD/dsRtPsn/YURTAQn/YURTASD/dsRtPsn/YURfP3g/DARTAQn/YURfP3g/DARhALg/DARTAQn/YURtPsn/YURtPvX/CQRfP3g/DARhALg/DARTATX/CQRTAQn/YURtPvX/CQRXP3Q/BoRfP3g/DARhALg/DARsALK/BERTATX/CQRtPvX/CQRPP2//AIRXP3Q/BoRsALK/BER2wKz/O8QTATX/CQRtPvX/CQRGv2t/OUQPP2//AIR2wKz/O8QAQOf/M0QTATX/CQRtPvX/CQR+Pya/MYQGv2t/OUQtPvX/CQRtPuU/LoQ+Pya/MYQAQOf/M0QTASU/LoQTATX/CQRAQOf/M0QJAOL/KkQTASU/LoQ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Ef0g/kAG7fxM/kAGEP0q/kAGDv3rAUAGD/3uAUAGEP3qAUAGDv3rAUAGEP3qAUAG7fy0AUAG7fy0AUAGEP3qAUAGEf3gAUAG7fy0AUAGEf3gAUAGA/20AUAG8QLPAUAG8QLuAUAGEAO6AUAG8QLPAUAGEAO6AUAG/QK0AUAG/QK0AUAGEAO6AUAGEwO0AUAGTASQAdgOTASIASYPsASQAdgOsASIASYPsASQAdgOTASIASYPTASIASYPTARyAXEPsASIASYPsARyAXEPsASIASYPTARyAXEPTARyAXEPTARNAbYPsARyAXEPsARNAbYPsARyAXEPTARNAbYPTARNAbYPTAQbAfMPsARNAbYPsAQbAfMPsARNAbYPTAQbAfMPTAQbAfMPTATeACUQsAQbAfMPsATeACUQsAQbAfMPTATeACUQTATeACUQTASZAEoQsATeACUQsASZAEoQsATeACUQTASZAEoQTASZAEoQTAROAGAQsASZAEoQsAROAGAQsASZAEoQTAROAGAQTAROAGAQTAQAAGgQsAROAGAQsAQAAGgQsAROAGAQTAQAAGgQTAQAAGgQTASy/2AQsAQAAGgQsASy/2AQsAQAAGgQTASy/2AQTASy/2AQTARn/0oQsASy/2AQsARn/0oQsASy/2AQTARn/0oQTARn/0oQTAQi/yUQsARn/0oQsAQi/yUQsARn/0oQTAQi/yUQTAQi/yUQTATl/vMPsAQi/yUQsATl/vMPsAQi/yUQTATl/vMPTATl/vMPTASz/rYPsATl/vMPsASz/rYPsATl/vMPTASz/rYPTASz/rYPTASO/nEPsASz/rYPsASO/nEPsASz/rYPTASO/nEPTASO/nEPTAR4/iYPsASO/nEPsAR4/iYPsASO/nEPTAR4/iYPTAR4/iYPTARw/tgOsAR4/iYPsARw/tgOsAR4/iYPTARw/tgOTARw/tgOTAR4/ooOsARw/tgOsAR4/ooOsARw/tgOTAR4/ooOTAR4/ooOTASO/j8OsAR4/ooOsASO/j8OsAR4/ooOTASO/j8OTASO/j8OTASz/voNsASO/j8OsASz/voNsASO/j8OTASz/voNTASz/voNTATl/r0NsASz/voNsATl/r0NsASz/voNTATl/r0NTATl/r0NTAQi/4sNsATl/r0NsAQi/4sNsATl/r0NTAQi/4sNTAQi/4sNTARn/2YNsAQi/4sNsARn/2YNsAQi/4sNTARn/2YNTARn/2YNTASy/1ANsARn/2YNsASy/1ANsARn/2YNTASy/1ANTASy/1ANTAQAAEgNsASy/1ANsAQAAEgNsASy/1ANTAQAAEgNTAQAAEgNTAROAFANsAQAAEgNsAROAFANsAQAAEgNTAROAFANTAROAFANTASZAGYNsAROAFANsASZAGYNsAROAFANTASZAGYNTASZAGYNTATeAIsNsASZAGYNsATeAIsNsASZAGYNTATeAIsNTATeAIsNTAQbAb0NsATeAIsNsAQbAb0NsATeAIsNTAQbAb0NTAQbAb0NTARNAfoNsAQbAb0NsARNAfoNsAQbAb0NTARNAfoNTARNAfoNTARyAT8OsARNAfoNsARyAT8OsARNAfoNTARyAT8OTARyAT8OTASIAYoOsARyAT8OsASIAYoOsARyAT8OTASIAYoOTASIAYoOTASQAdgOsASIAYoOsASQAdgOsASIAYoOTASQAdgOtPuQAdgOtPuIAYoOUPuQAdgOUPuIAYoOUPuQAdgOtPuIAYoOtPuIAYoOtPtyAT8OUPuIAYoOUPtyAT8OUPuIAYoOtPtyAT8OtPtyAT8OtPtNAfoNUPtyAT8OUPtNAfoNUPtyAT8OtPtNAfoNtPtNAfoNtPsbAb0NUPtNAfoNUPsbAb0NUPtNAfoNtPsbAb0NtPsbAb0NtPveAIsNUPsbAb0NUPveAIsNUPsbAb0NtPveAIsNtPveAIsNtPuZAGYNUPveAIsNUPuZAGYNUPveAIsNtPuZAGYNtPuZAGYNtPtOAFANUPuZAGYNUPtOAFANUPuZAGYNtPtOAFANtPtOAFANtPsAAEgNUPtOAFANUPsAAEgNUPtOAFANtPsAAEgNtPsAAEgNtPuy/1ANUPsAAEgNUPuy/1ANUPsAAEgNtPuy/1ANtPuy/1ANtPtn/2YNUPuy/1ANUPtn/2YNUPuy/1ANtPtn/2YNtPtn/2YNtPsi/4sNUPtn/2YNUPsi/4sNUPtn/2YNtPsi/4sNtPsi/4sNtPvl/r0NUPsi/4sNUPvl/r0NUPsi/4sNtPvl/r0NtPvl/r0NtPuz/voNUPvl/r0NUPuz/voNUPvl/r0NtPuz/voNtPuz/voNtPuO/j8OUPuz/voNUPuO/j8OUPuz/voNtPuO/j8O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V/13ATACmf13AjACn/2AAjACV/13ATACn/2AAjACo/2JAjACV/13ATACo/2JAjACp/2TAjACqf2nAjACqf2xAjAC5v0DAzACqf2xAjACp/27AjAC5v0DAzACp/27AjACo/3FAjAC5v0DAzACo/3FAjACoP3NAjAC5v0DAzACqf2dAjACqf2nAjAC5v0DAzACp/2TAjACqf2dAjAC5v0DAzACV/13ATACp/2TAjAC5v0DAzACV/13ATAC5v0DAzAC6f0FAzACV/13ATAC6f0FAzAC6v0EAzACV/13ATAC6v0EAzAC8v3+AjACV/13ATAC8v3+AjAC+/34AjACV/13ATAC+/34AjACBP70AjACV/13ATACBP70AjACDv7xAjACV/13ATACDv7xAjACFP53ATACFP53ATACDv7xAjACGP7wAjACFP53ATACGP7wAjACI/7vAjACFP53ATACI/7vAjACLf7wAjACFP53ATACLf7wAjACN/7zAjACFP53ATACN/7zAjACQP72AjACFP53ATACQP72AjACSf77AjACFP53ATACSf77AjACSv62ATACSv62ATACSf77AjACUv4BAzACSv62ATACUv4BAzACWf4IAzACSv62ATACWf4IAzACYP4QAzACSv62ATACYP4QAzACZv4YAzACSv62ATACZv4YAzACav4hAzACSv62ATACav4hAzACbf4rAzACSv62ATACbf4rAzACb/41AzACcP4/AzACb/5KAzAClP72ATACb/41AzACcP4/AzAClP72ATACSv62ATACb/41AzAClP72ATAClP72ATACb/5KAzACu/5yAzACb/5KAzACbv5SAzACu/5yAzAClP72ATACu/5yAzACxP51AzAClP72ATACxP51AzACxP50AzAClP72ATACxP50AzACy/5rAzAClP72ATACy/5rAzAC0v5kAzAClP72ATAC0v5kAzAC2v5eAzAClP72ATAC2v5eAzAC4/5YAzAClP72ATAC4/5YAzAC5/4oAjAC5/4oAjAC4/5YAzAC7P5UAzAC5/4oAjAC7P5UAzAC9v5RAzAC5/4oAjAC9v5RAzACAP9QAzAC5/4oAjACAP9QAzACCv9PAzAC5/4oAjACCv9PAzACFP9QAzAC5/4oAjACFP9QAzACHv9TAzAC5/4oAjACHv9TAzACKP9WAzAC5/4oAjACKP9WAzACMf9bAzAC5/4oAjACMf9bAzACOf9hAzAC5/4oAjACOf9hAzACQP9OAjACQP9OAjACOf9hAzACQf9oAzACQP9OAjACQf9oAzACSP9vAzACQP9OAjACSP9vAzACTf94AzACQP9OAjACTf94AzACUv+BAzACQP9OAjACUv+BAzACVf+LAzACQP9OAjACVf+LAzACV/+VAzACQP9OAjACV/+VAzACV/+dAzACQP9OAjACV/+dAzACn/9kAjACn/9kAjACV/+dAzACpv+oAzACn/9kAjACpv+oAzACs/+pAzACn/9kAjACs/+pAzACtP+nAzACn/9kAjACtP+nAzACuP+dAzACn/9kAjACuP+dAzACvf+UAzACn/9kAjACvf+UAzACw/+MAzACn/9kAjACw/+MAzACyv+FAzACn/9kAjACyv+FAzAC0v9+AzACn/9kAjAC0v9+AzAC2/95AzACn/9kAjAC2/95AzAC5P91AzACn/9kAjAC5P91AzAC7v9yAzACn/9kAjAC7v9yAzAC+P9wAzACn/9kAjAC+P9wAzACAABsAjACAABsAjAC+P9wAzACAwBwAzACAABsAjACAwBwAzACDQBxAzACAABsAjACDQBxAzACFwBzAzACAABsAjACFwBzAzACIAB3AzACAABsAjACIAB3AzACKQB8AzACAABsAjACKQB8AzACMgCBAzACAABsAjACMgCBAzACOQCIAzACAABsAjACOQCIAzACQACQAzACAABsAjACQACQAzACRgCZAzACAABsAjACRgCZAzACSgCiAzACAABsAjACSgCiAzACTQCpAzACAABsAjACTQCpAzACYQBkAjACYQBkAjACTQCpAzACdwBfAjACdwBfAjACTQCpAzACdwCkAzACUf1XAjACXP1XAjACV/1XAjACwABOAjACYQBkAjACdwBfAjACdwBfAjACdwCkAzAClgCgAzACdwBfAjAClgCgAzACqQCdAzACdwBfAjACqQCdAzACqQCaAzACdwBfAjACqQCaAzACqgCQAzACdwBfAjACqgCQAzACrQCGAzACdwBfAjACrQCGAzACsAB9AzACdwBfAjACsAB9AzACtQB0AzACdwBfAjACtQB0AzACvABrAzACdwBfAjACvABrAzACwABOAjACwABOAjACvABrAzACwwBkAzACwABOAjACwwBkAzACywBeAzACwABOAjACywBeAzAC0wBYAzACwABOAjAC0wBYAzAC3QBUAzACwABOAjAC3QBUAzAC5wBRAzACwABOAjAC5wBRAzAC8QBQAzACwABOAjAC8QBQAzAC+wBPAzACwABOAjAC+wBPAzACBQFQAzACwABOAjACBQFQAzACDwFTAzACwABOAjACDwFTAzACGQFWAzACwABOAjACGQFWAzACGQEoAjACGQEoAjACGQFWAzACIgFbAzACGQEoAjACIgFbAzACKgFhAzACGQEoAjACKgFhAzACMgFoAzACGQEoAjACMgFoAzACOQFvAzACGQEoAjACOQFvAzACPAF1AzACGQEoAjACPAF1AzACbAH2ATACbAH2ATACPAF1AzACfAFcAzACbAH2ATACfAFcAzACkAE6AzACkAE6AzACfAFcAzACkAFFAzACbAH2ATACkAE6AzACkQEwAzACkAFFAzACfAFcAzACkQFPAzACkQFPAzACfAFcAzACkgFSAzACbAH2ATACkQEwAzAClAEmAzACbAH2ATAClAEmAzACmAEdAzACbAH2ATACmAEdAzACnQEUAzACbAH2ATACnQEUAzACowEMAzACbAH2ATACowEMAzACqgEEAzACbAH2ATACqgEEAzACsgH+AjACbAH2ATACsgH+AjACtgG2ATACtgG2ATACsgH+AjACuwH4AjACtgG2ATACuwH4AjACxAH0AjACtgG2ATACxAH0AjACzgHxAjACtgG2ATACzgHxAjAC2AHwAjACtgG2ATAC2AHwAjAC4wHvAjACtgG2ATAC4wHvAjAC7AF3ATAC7AF3ATAC4wHvAjAC7QHwAjAC7AF3ATAC7QHwAjAC9wHzAjAC7AF3ATAC9wHzAjACAAL2AjAC7AF3ATACAAL2AjACCQL7AjAC7AF3ATACCQL7AjACEgIBAzAC7AF3ATACEgIBAzACFwIFAzAC7AF3ATACFwIFAzACSgLfAjAC7AF3ATACSgLfAjACWQKWAjACWQKWAjACSgLfAjACWQK3AjACWQK3AjACSgLfAjACYALNAjAC7AF3ATACWQKWAjACZgJ4AjAC7AF3ATACZgJ4AjACfwJiAjAC7AF3ATACfwJiAjACngJXAjAC7AF3ATACngJXAjACwAJbAjAC7AF3ATACwAJbAjACzQJgAjAC7AF3ATACzQJgAjAC8QLPATAC8QLPATACzQJgAjAC8QLxATAC8QLxATACzQJgAjAC8QIyAjAC7AF3ATAC8QLPATAC/wKxATAC8QLxATAC8QIyAjAC/wIPAjAC/wIPAjAC8QIyAjACBQMXAjAC7AF3ATAC/wKxATACFwObATAC7AF3ATACFwObATACNwOQATAC7AF3ATACNwOQATACUgOSATAC7AF3ATACUgOSATACXQN3ATACTQCpAzAClgCgAzACdwCkAzAC9gFsATACtgG2ATAC7AF3ATACcQKU/TACeQKb/TACcQKU/UAGeQKb/UAGcQKU/UAGeQKb/TACeQKb/TACggKg/TACeQKb/UAGggKg/UAGeQKb/UAGggKg/TACggKg/TACiwKk/TACggKg/UAGiwKk/UAGggKg/UAGiwKk/TACiwKk/TAClQKn/TACiwKk/UAGlQKn/UAGiwKk/UAGlQKn/TAClQKn/TACnwKp/TAClQKn/UAGnwKp/UAGlQKn/UAGnwKp/TACoAKp/UAGnwKp/UAGnwKp/TACnwKp/TACqQKp/TACoAKp/UAGqQKp/UAGoAKp/UAGqQKp/TACqQKp/TACtAKo/TACqQKp/UAGtAKo/UAGqQKp/UAGtAKo/TACtAKo/TACvgKm/TACtAKo/UAGvgKm/UAGtAKo/UAGvgKm/TACvgKm/TACxwKi/TACvgKm/UAGxwKi/UAGvgKm/UAGxwKi/TACxwKi/TACzQKg/TACxwKi/UAGzQKg/UAGxwKi/UAGzQKg/TAC8wI5/jAC8wI5/kAG8QIv/jAC8QIv/jAC8wI5/kAG8QIv/kAG8QIv/jAC8QIv/kAG8AIl/jAC8AIl/jAC8QIv/kAG8AIl/kAG8AIl/jAC8AIl/kAG8AIb/jAC8AIb/jAC8AIl/kAG8AIb/kAG8AIb/jAC8AIb/kAG8QIS/kAG8AIb/jAC8QIS/kAG8QIR/jAC8QIR/jAC8QIS/kAG8QIR/kAG8QIR/jAC8QIR/kAG8wIH/jAC8wIH/jAC8QIR/kAG8wIH/kAG8wIH/jAC8wIH/kAG9wL9/TAC9wL9/TAC8wIH/kAG9wL9/UAG9wL9/TAC9wL9/UAG/AL0/TAC/AL0/TAC9wL9/UAG/AL0/UAG/AL0/TAC/AL0/UAGAgPs/TACAgPs/TAC/AL0/UAGAgPs/UAGAgPs/TACAgPs/UAGBQPp/TACBQPp/TACAgPs/UAGBQPp/UAGsgH+AkAGuwH4AkAGsgH+AjACuwH4AjACsgH+AjACuwH4AkAGuwH4AkAGxAH0AkAGuwH4AjACxAH0AjACuwH4AjACxAH0AkAGxAH0AkAGzgHxAkAGxAH0AjACzgHxAjACxAH0AjACzgHxAkAGzgHxAkAG2AHwAkAGzgHxAjAC2AHwAjACzgHxAjAC2AHwAkAG2AHwAkAG4wHvAkAG2AHwAjAC4wHvAjAC2AHwAjAC4wHvAkAG4wHvAkAG7QHwAkAG4wHvAjAC7QHwAjAC4wHvAjAC7QHwAkAG7QHwAkAG7gHxAkAG7QHwAjAC9wHzAjAC7QHwAjAC7gHxAkAG7gHxAkAG9wHzAkAG9wHzAjAC9wHzAkAGAAL2AkAG9wHzAjACAAL2AjAC9wHzAjACAAL2AkAGAAL2AkAGCQL7AkAGAAL2AjACCQL7AjACAAL2AjACCQL7AkAGCQL7AkAGEgIBA0AGCQL7AjACEgIBAzACCQL7AjACEgIBA0AGEgIBA0AGFwIFA0AGEgIBAzACFwIFAzACEgIBAzACFwIFA0AG5wBRA0AG8QBQA0AG5wBRAzAC8QBQAzAC5wBRAzAC8QBQA0AG8QBQA0AG+wBPA0AG8QBQAzAC+wBPAzAC8QBQAzAC+wBPA0AG+wBPA0AGBQFQA0AG+wBPAzACBQFQAzAC+wBPAzACBQFQA0AGBQFQA0AGDwFTA0AGBQFQAzACDwFTAzACBQFQAzACDwFTA0AGDwFTA0AGGQFWA0AGDwFTAzACGQFWAzACDwFTAzACGQFWA0AGGQFWA0AGGgFXA0AGGQFWAzACIgFbAzACGQFWAzACGgFXA0AGGgFXA0AGIgFbA0AGIgFbAzACIgFbA0AGKgFhA0AGIgFbAzACKgFhAzACIgFbAzACKgFhA0AGKgFhA0AGMgFoA0AGKgFhAzACMgFoAzACKgFhAzACMgFoA0AGMgFoA0AGOQFvA0AGMgFoAzACOQFvAzACMgFoAzACOQFvA0AGOQFvA0AGPAF1A0AGOQFvAzACPAF1AzACOQFvAzACPAF1A0AGDQBxA0AGFwBzA0AGDQBxAzACDQBxAzACAwBwAzACDQBxA0AGAwBwA0AGDQBxA0AGAwBwAzACAwBwAzAC+P9wAzACAwBwA0AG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EP3qATACEP3qAUAGD/3uAUAGEP3qATACD/3uAUAGDv30ATACDv30ATACD/3uAUAGDv30AUAGDv30ATACDv30AUAGC/3+ATACC/3+ATACDv30AUAGC/3+AUAGC/3+ATACC/3+AUAGBv0HAjACBv0HAjACC/3+AUAGBv0HAkAGBv0HAjACBv0HAkAGAf0QAjACAf0QAjACBv0HAkAGAf0QAkAGAf0QAjACAf0QAkAG+/wXAjAC+/wXAjACAf0QAkAG+/wXAkAGEf0g/jACEf3gATACFv3E/TACEP0W/jACEf0g/jACFv3E/TACDv0M/jACEP0W/jACFv3E/TACC/0C/jACDv0M/jACFv3E/TACBv35/TACC/0C/jACFv3E/TACAf3w/TACBv35/TACFv3E/TAC+/zp/TACAf3w/TACFv3E/TACFv3E/TACEf3gATACFv08AjACEf3gATACEP3qATACFv08AjACEP3qATACDv30ATACFv08AjACDv30ATACC/3+ATACFv08AjACC/3+ATACBv0HAjACFv08AjACBv0HAjACAf0QAjACFv08AjACAf0QAjAC+/wXAjACFv08AjACFv3E/TACFv08AjACM/2g/TACM/2g/TACFv08AjACM/1gAjACM/2g/TACM/1gAjACNP2g/TACNP2g/TACM/1gAjACNP1gAjACNP2g/TACNP1gAjACPv2k/TACPv2k/TACNP1gAjACPv1cAjACPv2k/TACPv1cAjACR/2n/TACR/2n/TACPv1cAjACR/1ZAjACR/2n/TACR/1ZAjACUf2p/TACUf2p/TACR/1ZAjACUf1XAjACUf2p/TACUf1XAjACV/2p/TACV/2p/TACUf1XAjACV/13ATACV/13ATACUf1XAjACV/1XAjACXP2p/TACUf2p/TACV/2p/TACBv1H/jACC/0+/kAGBv1H/kAGBv1H/jACBv1H/kAGA/1M/kAGBv1H/jACA/1M/kAGAf1Q/jACAf1Q/jACA/1M/kAG+vxY/jAC+vxY/jACA/1M/kAG8vxf/jAC8vxf/jACA/1M/kAG8vxf/jcG8vxf/jAC8vxf/jcG6vxk/jAC6vxk/jAC8vxf/jcG4fxp/jAC4fxp/jAC8vxf/jcG3/xq/jIG4fxp/jAC3/xq/jIG1/xt/jAC1/xt/jAC3/xq/jIGzfxv/jACzfxv/jAC3/xq/jIGyfxw/jAGzfxv/jACyfxw/jAGw/xw/jACw/xw/jACyfxw/jAGufxw/jACufxw/jACyfxw/jAGr/xu/jACyfxw/jAGrvxu/jAGr/xu/jACrvxu/jAGrvxu/jACr/xu/jACD/3uAUAGU/1HAkAGUf1XAkAGU/1HAkAGXP1XAkAGUf1XAkAGU/1HAkAGYP1XAkAGXP1XAkAGUf2p/UAGU/25/UAGD/0S/kAGUf2p/UAGXP2p/UAGU/25/UAGXP2p/UAGYP2p/UAGU/25/UAG";var In=document.getElementById("modell3d"),Xo=document.documentElement,Xc=()=>Xo.dataset.theme?Xo.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;function Vc(n){let t=Uint8Array.from(atob(n),A=>A.charCodeAt(0)),e=new Ee;return e.setAttribute("position",new re(Float32Array.from(new Int16Array(t.buffer),A=>A/200),3)),e}function Zp(){let n=new As({antialias:!0,alpha:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),In.prepend(n.domElement);let t=new ns,e=new ve(28,1,1,2e3);e.up.set(0,0,1),t.add(new Ps(16777215,10133158,1.9));let A=new ms(16777215,1.7);A.position.set(-60,-50,120),t.add(A);let i=(m,x={})=>new ds({color:m,roughness:.65,...x}),s=i(16777215),r=new Zn({color:9277848}),o=m=>{let x=Yo(Vc(m),.55),L=new We;return L.add(new Be(x,s),new rs(new fs(x,38),r)),t.add(L),L};o(jc);let a=o(Jc),c=new We;{let m=Vc(Yc).attributes.position,x=[[],[]];for(let R=0;R<m.count;R+=3){let O=(m.getZ(R)+m.getZ(R+1)+m.getZ(R+2))/3,J=O<8.01&&Math.abs(m.getY(R))<6?0:1;for(let N=0;N<3;N++)x[J].push(m.getX(R+N),m.getY(R+N),m.getZ(R+N))}let L=new te().set(1,0,0,0,0,0,1,21.98,0,-1,0,7,0,0,0,1);x.forEach((R,O)=>{let J=new Ee;J.setAttribute("position",new re(R,3)),J.applyMatrix4(L),c.add(new Be(Yo(J,.5),O?i(5922406):i(13215307,{metalness:.35,roughness:.4})))}),t.add(c)}let l=new We;l.position.set(0,-19.48,4.2),t.add(l);let f=(m,x,L,R,O,J)=>{let N=new Be(m,x);N.position.set(L,R,O),J&&(N.rotation.x=Math.PI/2),l.add(N)},u=(m,x,L,R,O,J,N,q=.15)=>f(new xs(m,x,L,3,q),R,O,J,N+L/2),d=i(13225425,{metalness:.4,roughness:.4}),p=i(14262374,{metalness:.3,roughness:.4});u(17.78,20.96,1.21,i(1908772),0,10.48,0,.5);for(let m=0;m<7;m++)for(let x of[-1,1])f(new Qn(.85,.85,.06,20),p,x*7.7,2.9+m*2.54,1.24,!0);u(12.4,11.5,2,d,0,11.6,1.21,.3),u(8.94,7.35,3.2,d,0,1.35,1.21,1.2);for(let[m,x,L,R]of[[8.3,2.5,1382170,-2.33],[6.4,.7,4145735,-2.36]]){let O=new Kn,J=x/2,N=m/2-J;O.absarc(N,0,J,-Math.PI/2,Math.PI/2),O.absarc(-N,0,J,Math.PI/2,Math.PI*1.5),f(new us(O,16),i(L,{roughness:1}),0,R,2.81,!0)}for(let m of[-1,1])u(3,2.6,1.1,d,m*4.24,19.55,1.21),f(new Qn(.95,.95,.6,24),i(2500651),m*4.24,19.55,2.55,!0),u(.6,1.1,.5,i(m<0?16764749:16738901),m*5.84,1.4,1.21,.05);u(2.6,2.6,.6,i(15263455),0,19.47,1.21,.1),f(new Qn(1,1,.7,24),p,0,19.47,2.1,!0);let P=new Ms(e,n.domElement);Object.assign(P,{enablePan:!1,minDistance:60,maxDistance:700}),n.domElement.style.touchAction="pan-y";let g=0,h=!1,M=0,C=()=>{M=0,n.render(t,e)},B=()=>{M||=requestAnimationFrame(C)};P.addEventListener("change",B);let G=()=>{let m=c.visible,x=m?[0,8,70]:[0,0,8+(a.position.z-12)*.55];P.target.set(...x),e.position.set(-1.05,-1.35,1.25).normalize().multiplyScalar(m?390:165).add(P.target),P.update(),B()},Q=()=>{s.color.set(Xc()?15856110:4014151),r.color.set(Xc()?9277848:8225161),B()},y=()=>{let m=In.clientWidth,x=Math.round(Math.min(460,Math.max(300,m*.7)));n.setSize(m,x),e.aspect=m/x,e.updateProjectionMatrix(),B()},I=()=>{let m=h?1:0;g=matchMedia("(prefers-reduced-motion:reduce)").matches?m:g+Math.sign(m-g)*Math.min(.06,Math.abs(m-g));let L=24*g*g*(3-2*g),R=(L-(a.position.z-12))*.55;a.position.z=12+L,c.visible||(P.target.z+=R,e.position.z+=R),P.update(),B(),g!==m&&requestAnimationFrame(I)},E=(m,x)=>{let L=document.getElementById(m);L.onclick=()=>L.setAttribute("aria-pressed",String(x()))};E("m3deckel",()=>(h=!h,I(),h)),E("m3antenne",()=>(c.visible=!c.visible,G(),c.visible)),document.getElementById("m3reset").onclick=G,c.visible=!1,a.position.z=12,y(),Q(),G(),new ResizeObserver(y).observe(In),new MutationObserver(Q).observe(Xo,{attributes:!0,attributeFilter:["data-theme"]}),matchMedia("(prefers-color-scheme:dark)").addEventListener("change",Q),In.dataset.bereit="1"}new IntersectionObserver((n,t)=>{if(n.some(e=>e.isIntersecting)){t.disconnect();try{Zp()}catch{In.classList.add("fehlt")}}},{rootMargin:"300px"}).observe(In);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
