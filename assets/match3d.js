/* TouchlineXI 3D match. Source: match3d/src. Includes three.js (MIT). */
var TXI=(()=>{var Yo=Object.defineProperty;var Xd=Object.getOwnPropertyDescriptor;var qd=Object.getOwnPropertyNames;var Yd=Object.prototype.hasOwnProperty;var Kd=(s,t)=>{for(var e in t)Yo(s,e,{get:t[e],enumerable:!0})},Zd=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of qd(t))!Yd.call(s,i)&&i!==e&&Yo(s,i,{get:()=>t[i],enumerable:!(n=Xd(t,i))||n.enumerable});return s};var Jd=s=>Zd(Yo({},"__esModule",{value:!0}),s);var Cy={};Kd(Cy,{FORMATIONS:()=>mi,SHIRT:()=>Ko,STYLES:()=>ra,assign:()=>Zo,clubKit:()=>Nn,db:()=>Hd,esc:()=>gt,firstTime:()=>Bo,inkOn:()=>dn,kitColour:()=>Xn,leave:()=>Yh,liveOdds:()=>rr,matchKits:()=>qr,mountDraft:()=>Ud,openHelp:()=>Vo,paint:()=>Rh,play:()=>Vd,poster:()=>Ay,showPlayer:()=>Ry,tips:()=>cs});var mi={"4-3-3":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[46,23],[42,50],[46,77],[70,17],[75,50],[70,83]],labels:["GK","LB","LCB","RCB","RB","LCM","CDM","RCM","LW","ST","RW"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","FWD","FWD","FWD"],links:[[1,5],[2,6],[3,6],[4,7],[5,8],[6,5],[6,7],[6,9],[5,9],[7,9],[7,10]],shotMod:.6,defMod:.1},"4-2-3-1":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[39,35],[39,65],[58,17],[59,50],[58,83],[75,50]],labels:["GK","LB","LCB","RCB","RB","LDM","RDM","LAM","CAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,5],[2,5],[3,6],[4,6],[5,6],[5,7],[5,8],[6,8],[6,9],[7,10],[8,10],[9,10]],shotMod:.3,defMod:-.15},"3-4-2-1":{coords:[[8,50],[22,24],[20,50],[22,76],[42,13],[40,38],[40,62],[42,87],[60,33],[60,67],[75,50]],labels:["GK","LCB","CB","RCB","LWB","LCM","RCM","RWB","LAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,4],[1,5],[2,5],[2,6],[3,6],[3,7],[4,8],[5,8],[6,9],[7,9],[8,10],[9,10]],shotMod:.4,defMod:-.2},"4-4-2":{coords:[[8,50],[24,14],[22,38],[22,62],[24,86],[46,15],[44,39],[44,61],[46,85],[72,34],[72,66]],labels:["GK","LB","LCB","RCB","RB","LM","LCM","RCM","RM","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,5],[2,6],[3,7],[4,8],[5,9],[6,7],[6,9],[7,10],[8,10],[9,10]],shotMod:.1,defMod:-.25},"3-5-2":{coords:[[8,50],[22,24],[20,50],[22,76],[44,13],[41,34],[37,50],[41,66],[44,87],[72,34],[72,66]],labels:["GK","LCB","CB","RCB","LWB","LCM","CDM","RCM","RWB","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,4],[2,6],[3,8],[6,5],[6,7],[4,9],[5,9],[7,10],[8,10],[9,10]],shotMod:.2,defMod:-.3}},Ko={GK:1,RB:2,RWB:2,LB:3,LWB:3,LCB:5,RCB:4,CB:6,CDM:6,LDM:6,RDM:8,LCM:8,RCM:10,CAM:10,LM:11,RM:7,LW:11,RW:7,LAM:11,RAM:7,ST:9,LS:9,RS:14},su={GK:"GK",CB:"DEF",LB:"DEF",RB:"DEF",LWB:"DEF",RWB:"DEF",CDM:"MID",CM:"MID",CAM:"MID",LM:"MID",RM:"MID",LW:"FWD",RW:"FWD",ST:"FWD",CF:"FWD"},jd={GK:["GK"],LB:["LB","LWB"],RB:["RB","RWB"],LCB:["CB"],RCB:["CB"],CB:["CB"],LWB:["LWB","LB","LM"],RWB:["RWB","RB","RM"],LCM:["CM","CDM","CAM"],RCM:["CM","CAM","CDM"],CDM:["CDM","CM"],LDM:["CDM","CM"],RDM:["CM","CDM"],CAM:["CAM","CM","CF"],LAM:["LM","LW","CAM"],RAM:["RM","RW","CAM"],LM:["LM","LW"],RM:["RM","RW"],LW:["LW","LM"],RW:["RW","RM"],ST:["ST","CF"],LS:["ST","CF","LW"],RS:["ST","CF","RW"]},ra={"Finesse Shot":["Bends shots into the corners",{crv:6,fin:2}],"Low Driven Shot":["Hard, low finishes",{fin:3,shp:3}],"Power Shot":["Strikes the ball very hard",{shp:8}],"Chip Shot":["Lifts it over the keeper",{fin:2,com:3}],"Precision Header":["Dangerous in the air",{hea:7}],Acrobatic:["Volleys and awkward finishes",{fin:2,agi:3}],Gamechanger:["Produces the unexpected finish",{fin:3,crv:4,com:3}],"Dead Ball":["Set-piece specialist",{fk:8,crs:2,crv:3}],"Incisive Pass":["Splits defences with through balls",{vis:4,pas:3}],"Pinged Pass":["Fast, accurate ground passes",{pas:4,lpa:2}],"Long Ball Pass":["Accurate over distance",{lpa:7}],"Tiki Taka":["Quick one-touch passing",{pas:4,ctl:2}],"Whipped Pass":["Whips in dangerous crosses",{crs:7}],Inventive:["Creative, disguised passes",{vis:5,crv:2}],Jockey:["Shepherds attackers well",{tck:3,agi:2}],Block:["Gets in the way of shots",{int:4}],Intercept:["Reads and cuts out passes",{int:6}],Anticipate:["Wins the ball standing up",{tck:5}],"Slide Tackle":["Clean, long slide tackles",{tck:4}],"Aerial Fortress":["Dominates aerial duels",{hea:4,jmp:5}],Technical:["Controlled dribbling at speed",{dri:5}],Rapid:["Very fast with the ball",{dri:2,pac:3}],"First Touch":["Kills the ball instantly",{ctl:6}],Trickster:["Beats defenders with skills",{dri:5,agi:2}],"Press Proven":["Keeps the ball under pressure",{com:5,str:2,ctl:2}],"Quick Step":["Explosive first yards",{acc:6}],Relentless:["Does not tire",{sta:8}],"Long Throw":["Launches throw-ins",{}],Bruiser:["Wins physical duels",{str:6}],Enforcer:["Strong shoulder-to-shoulder",{str:5,tck:2}],"Far Throw":["Starts attacks with long throws",{gkKic:4}],Footwork:["Saves with the feet",{gkRef:4}],"Cross Claimer":["Comes for crosses",{gkPos:5}],"Rush Out":["Quick off the line",{gkPos:3,acc:4}],"Far Reach":["Reaches the far corners",{gkDiv:5}],Deflector:["Pushes shots to safety",{gkDiv:2,gkRef:3}]};function Qd(s){return s?s.split(",").map(t=>t.trim()).filter(Boolean).map(t=>{let e=t.endsWith("+"),n=e?t.slice(0,-1).trim():t;return{name:n,plus:e,text:(ra[n]||["Special ability"])[0]}}):[]}var sa=class{constructor(t){this.cols=t.cols,this.xi=t.xi,this.clubs={},this.byId=new Map;for(let[e,n]of Object.entries(t.clubs)){let i=n.players.map(r=>{let a={id:r[0],name:r[1],full:r[2],pos:r[3],alt:r[4]?r[4].split(" "):[],nat:r[5],foot:r[6],wf:r[7],sm:r[8],dob:r[9],h:r[10],styles:Qd(r[11]),look:r[12],ovr:r[13],face:r[14],a:Object.fromEntries(t.cols.map((o,l)=>[o,r[15][l]])),est:!!r[16],club:e,cat:su[r[3]]||"MID"};return this.byId.set(a.id,a),a});this.clubs[e]={name:e,league:n.league,players:i}}}leagueClubs(t){return Object.values(this.clubs).filter(e=>e.league===t).map(e=>e.name).sort()}lineup(t,e){let n=this.clubs[t],i=this.xi[t],r=i&&i.length===11?i.map(a=>this.byId.get(a)):n.players;return Zo(r,e)}};function aa(s,t){let e=jd[t],n=e.indexOf(s.pos);if(t==="GK")return s.pos==="GK"?0:-60;if(s.pos==="GK")return-60;let i,r=s.alt.findIndex(a=>e.includes(a));if(n===0)i=0;else if(n>0)i=-1.5*n;else if(r>=0)i=-2.5;else{let a=su[e[0]];i=-8-7*Math.abs(["DEF","MID","FWD"].indexOf(a)-["DEF","MID","FWD"].indexOf(s.cat))}return/^L/.test(t)&&s.foot==="L"&&(i+=t==="LW"?.2:.8),/^R/.test(t)&&s.foot==="R"&&(i+=t==="RW"?.2:.8),i}function Zo(s,t){let e=mi[t].labels,n=[],i=new Set,r=(a,o)=>a.ovr+aa(a,e[o])*1.6;e.forEach((a,o)=>{let l=null;for(let c of s)!i.has(c)&&(!l||r(c,o)>r(l,o))&&(l=c);i.add(l),n.push(l)});for(let a=!0,o=0;a&&o<60;o++){a=!1;for(let l=0;l<11;l++){for(let c=l+1;c<11;c++)r(n[c],l)+r(n[l],c)>r(n[l],l)+r(n[c],c)+1e-6&&([n[l],n[c]]=[n[c],n[l]],a=!0);for(let c of s)!n.includes(c)&&r(c,l)>r(n[l],l)+1e-6&&(n[l]=c,a=!0)}}return n}function tp(s){let t={...s.a};for(let e of s.styles){let n=(ra[e.name]||[0,{}])[1];for(let i in n)t[i]=Math.min(99,t[i]+n[i]*(e.plus?1.6:1))}return t}function ru(s,t,e,n={}){let i=mi[e],r=new Set;return{name:s,formation:e,style:n.style,edge:n.edge||0,players:t.map((a,o)=>{let l=Ko[i.labels[o]];for(;r.has(l);)l++;return r.add(l),{id:a.id,name:a.name,full:a.full,num:l,pos:a.pos,cat:a.cat,foot:a.foot,wf:a.wf,h:a.h||181,ovr:a.ovr,look:a.look,src:a,a:tp(a),slot:{px:i.coords[o][0],py:i.coords[o][1],cat:i.cats[o],label:i.labels[o]}}})}}var ep=0,au=1,np=2;var uo=1,ih=2,ii=3,Si=0,ke=1,ue=2,bi=0,Is=1,Sr=2,ou=3,lu=4,ip=5,Hi=100,sp=101,rp=102,ap=103,op=104,lp=200,cp=201,hp=202,up=203,kl=204,zl=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,vp=212,yp=213,_p=214,Ul=0,Fl=1,Nl=2,ks=3,Ol=4,Bl=5,Hl=6,Vl=7,sh=0,Mp=1,bp=2,wi=0,wp=1,Sp=2,Ep=3,Nr=4,Tp=5,Ap=6,Rp=7,cu="attached",rh="detached",Sf=300,zs=301,Us=302,Gl=303,Wl=304,fo=306,$i=1e3,Wi=1001,$l=1002,Ye=1003,Cp=1004;var oa=1005;var qe=1006,Jo=1007;var Cn=1008;var oi=1009,Ef=1010,Tf=1011,Er=1012,ah=1013,Xi=1014,In=1015,Or=1016,oh=1017,lh=1018,Fs=1020,Af=35902,Rf=1021,Cf=1022,xn=1023,If=1024,Lf=1025,Ls=1026,Ns=1027,ch=1028,hh=1029,Pf=1030,uh=1031;var fh=1033,ka=33776,za=33777,Ua=33778,Fa=33779,Xl=35840,ql=35841,Yl=35842,Kl=35843,Zl=36196,Jl=37492,jl=37496,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,Na=36492,dc=36494,pc=36495,Df=36283,mc=36284,gc=36285,xc=36286;var Oa=2300,vc=2301,jo=2302,hu=2400,uu=2401,fu=2402;var Ip=3200,Lp=3201;var dh=0,Pp=1,Rn="",Re="srgb",Xs="srgb-linear",po="linear",he="srgb";var ds=7680;var du=519,Dp=512,kp=513,zp=514,kf=515,Up=516,Fp=517,Np=518,Op=519,pu=35044,zf=35048;var mu="300 es",ri=2e3,Ba=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,yc=180/Math.PI;function ji(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function Bp(s,t){return(s%t+t)%t}function tl(s,t,e){return(1-e)*s+e*t}function hr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ht=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=i[0],m=i[3],x=i[6],_=i[1],y=i[4],v=i[7],S=i[2],M=i[5],T=i[8];return r[0]=a*g+o*_+l*S,r[3]=a*m+o*y+l*M,r[6]=a*x+o*v+l*T,r[1]=c*g+h*_+u*S,r[4]=c*m+h*y+u*M,r[7]=c*x+h*v+u*T,r[2]=f*g+d*_+p*S,r[5]=f*m+d*y+p*M,r[8]=f*x+d*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=f*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new $t;function Uf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hp(){let s=Tr("canvas");return s.style.display="block",s}var gu={};function vr(s){s in gu||(gu[s]=!0,console.warn(s))}function Vp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gp(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?po:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var xu=[.64,.33,.3,.6,.15,.06],vu=[.2126,.7152,.0722],yu=[.3127,.329],_u=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Xs]:{primaries:xu,whitePoint:yu,transfer:po,toXYZ:_u,fromXYZ:Mu,luminanceCoefficients:vu,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:xu,whitePoint:yu,transfer:he,toXYZ:_u,fromXYZ:Mu,luminanceCoefficients:vu,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});var ps,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=Tr("canvas")),ps.width=t.width,ps.height=t.height;let n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$p=0,Ha=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(nl(i[a].image)):r.push(nl(i[a]))}else r=nl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_c.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xp=0,Ge=class s extends Ei{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Wi,i=Wi,r=qe,a=Cn,o=xn,l=oi,c=s.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ji(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case $l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case $l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Sf;Ge.DEFAULT_ANISOTROPY=1;var ne=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,S=(x+1)/2,M=(h+f)/4,T=(u+g)/4,R=(p+m)/4;return y>v&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=T/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=M/i,r=R/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=T/r,i=R/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ge(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ha(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Va=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==p){let m=1-o,x=l*f+c*d+h*p+u*g,_=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let S=Math.sqrt(y),M=Math.atan2(S,x*_);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S}let v=o*_;if(l=l*m+f*v,c=c*m+d*v,h=h*m+p*v,u=u*m+g*v,m===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new D,bu=new Ln,Wn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ca.subVectors(this.max,ur),ms.subVectors(t.a,ur),gs.subVectors(t.b,ur),xs.subVectors(t.c,ur),gi.subVectors(gs,ms),xi.subVectors(xs,gs),ki.subVectors(ms,xs);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-ki.z,ki.y,gi.z,0,-gi.x,xi.z,0,-xi.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-ki.y,ki.x,0];return!sl(e,ms,gs,xs,ca)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,ms,gs,xs,ca))?!1:(ha.crossVectors(gi,xi),e=[ha.x,ha.y,ha.z],sl(e,ms,gs,xs,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},jn=[new D,new D,new D,new D,new D,new D,new D,new D],En=new D,la=new Wn,ms=new D,gs=new D,xs=new D,gi=new D,xi=new D,ki=new D,ur=new D,ca=new D,ha=new D,zi=new D;function sl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zi.fromArray(s,r);let o=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qp=new Wn,fr=new D,rl=new D,Ke=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(rl)),this.expandByPoint(fr.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new D,al=new D,ua=new D,vi=new D,ol=new D,fa=new D,ll=new D,Ga=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){al.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ua),o=vi.dot(this.direction),l=-vi.dot(ua),c=vi.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(al).addScaledVector(ua,f),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,i,r){ol.subVectors(e,t),fa.subVectors(n,t),ll.crossVectors(ol,fa);let a=this.direction.dot(ll),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,t);let l=o*this.direction.dot(fa.crossVectors(vi,fa));if(l<0)return null;let c=o*this.direction.dot(ol.cross(vi));if(c<0||l+c>a)return null;let h=-o*vi.dot(ll);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,p,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,g,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Kp)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),yi.crossVectors(n,an),yi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),yi.crossVectors(n,an)),yi.normalize(),da.crossVectors(an,yi),i[0]=yi.x,i[4]=da.x,i[8]=an.x,i[1]=yi.y,i[5]=da.y,i[9]=an.y,i[2]=yi.z,i[6]=da.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],_=n[3],y=n[7],v=n[11],S=n[15],M=i[0],T=i[4],R=i[8],w=i[12],b=i[1],I=i[5],C=i[9],k=i[13],N=i[2],G=i[6],z=i[10],H=i[14],P=i[3],j=i[7],it=i[11],ft=i[15];return r[0]=a*M+o*b+l*N+c*P,r[4]=a*T+o*I+l*G+c*j,r[8]=a*R+o*C+l*z+c*it,r[12]=a*w+o*k+l*H+c*ft,r[1]=h*M+u*b+f*N+d*P,r[5]=h*T+u*I+f*G+d*j,r[9]=h*R+u*C+f*z+d*it,r[13]=h*w+u*k+f*H+d*ft,r[2]=p*M+g*b+m*N+x*P,r[6]=p*T+g*I+m*G+x*j,r[10]=p*R+g*C+m*z+x*it,r[14]=p*w+g*k+m*H+x*ft,r[3]=_*M+y*b+v*N+S*P,r[7]=_*T+y*I+v*G+S*j,r[11]=_*R+y*C+v*z+S*it,r[15]=_*w+y*k+v*H+S*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],m=t[11],x=t[15];return p*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+g*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+x*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],m=t[14],x=t[15],_=u*m*c-g*f*c+g*l*d-o*m*d-u*l*x+o*f*x,y=p*f*c-h*m*c-p*l*d+a*m*d+h*l*x-a*f*x,v=h*g*c-p*u*c+p*o*d-a*g*d-h*o*x+a*u*x,S=p*u*l-h*g*l-p*o*f+a*g*f+h*o*m-a*u*m,M=e*_+n*y+i*v+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=_*T,t[1]=(g*f*r-u*m*r-g*i*d+n*m*d+u*i*x-n*f*x)*T,t[2]=(o*m*r-g*l*r+g*i*c-n*m*c-o*i*x+n*l*x)*T,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*T,t[4]=y*T,t[5]=(h*m*r-p*f*r+p*i*d-e*m*d-h*i*x+e*f*x)*T,t[6]=(p*l*r-a*m*r-p*i*c+e*m*c+a*i*x-e*l*x)*T,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*T,t[8]=v*T,t[9]=(p*u*r-h*g*r-p*n*d+e*g*d+h*n*x-e*u*x)*T,t[10]=(a*g*r-p*o*r+p*n*c-e*g*c-a*n*x+e*o*x)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=S*T,t[13]=(h*g*i-p*u*i+p*n*f-e*g*f-h*n*m+e*u*m)*T,t[14]=(p*o*i-a*g*i-p*n*l+e*g*l+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,g=a*h,m=a*u,x=o*u,_=l*c,y=l*h,v=l*u,S=n.x,M=n.y,T=n.z;return i[0]=(1-(g+x))*S,i[1]=(d+v)*S,i[2]=(p-y)*S,i[3]=0,i[4]=(d-v)*M,i[5]=(1-(f+x))*M,i[6]=(m+_)*M,i[7]=0,i[8]=(p+y)*T,i[9]=(m-_)*T,i[10]=(1-(f+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=vs.set(i[0],i[1],i[2]).length(),a=vs.set(i[4],i[5],i[6]).length(),o=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);let c=1/r,h=1/a,u=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ri){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,p;if(o===ri)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Ba)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ri){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*c,d=(n+i)*h,p,g;if(o===ri)p=(a+r)*u,g=-2*u;else if(o===Ba)p=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new D,Tn=new Xt,Yp=new D(0,0,0),Kp=new D(1,1,1),yi=new D,da=new D,an=new D,wu=new Xt,Su=new Ln,Pn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,Eu=new D,ys=new Ln,ti=new Xt,pa=new D,dr=new D,Jp=new D,jp=new Ln,Tu=new D(1,0,0),Au=new D(0,1,0),Ru=new D(0,0,1),Cu={type:"added"},Qp={type:"removed"},_s={type:"childadded",child:null},cl={type:"childremoved",child:null},ze=class s extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Pn,n=new Ln,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new $t}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(dr,pa,this.up):ti.lookAt(pa,dr,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(ti),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ze.DEFAULT_UP=new D(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new D,ei=new D,hl=new D,ni=new D,Ms=new D,bs=new D,Iu=new D,ul=new D,fl=new D,dl=new D,pl=new ne,ml=new ne,gl=new ne,Vi=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){An.subVectors(i,e),ei.subVectors(n,e),hl.subVectors(t,e);let a=An.dot(An),o=An.dot(ei),l=An.dot(hl),c=ei.dot(ei),h=ei.dot(hl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,n),gl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(pl,r.x),a.addScaledVector(ml,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),ei.subVectors(t,e),An.cross(ei).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),An.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ms.subVectors(i,n),bs.subVectors(r,n),ul.subVectors(t,n);let l=Ms.dot(ul),c=bs.dot(ul);if(l<=0&&c<=0)return e.copy(n);fl.subVectors(t,i);let h=Ms.dot(fl),u=bs.dot(fl);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);dl.subVectors(t,r);let d=Ms.dot(dl),p=bs.dot(dl);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(bs,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Iu.subVectors(r,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Iu,o);let x=1/(m+g+f);return a=g*x,o=f*x,e.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ma={h:0,s:0,l:0};function xl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Bp(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xl(a,r,t+1/3),this.g=xl(a,r,t),this.b=xl(a,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ee.fromWorkingColorSpace(He.copy(this),t),Math.round(Ve(He.r*255,0,255))*65536+Math.round(Ve(He.g*255,0,255))*256+Math.round(Ve(He.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(He.copy(this),e);let n=He.r,i=He.g,r=He.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Re){ee.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,i=He.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(ma);let n=tl(_i.h,ma.h,e),i=tl(_i.s,ma.s,e),r=tl(_i.l,ma.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Dt;Dt.NAMES=Ff;var tm=0,li=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ji(),this.name="",this.blending=Is,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},we=class extends li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new D,ga=new ht,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pu&&(t.usage=this.usage),t}};var $a=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xa=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=0,gn=new Xt,vl=new ze,ws=new D,on=new Wn,pr=new Wn,De=new D,Ie=class s extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uf(t)?Xa:$a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(on.min,pr.min),on.expandByPoint(De),De.addVectors(on.max,pr.max),on.expandByPoint(De)):(on.expandByPoint(pr.min),on.expandByPoint(pr.max))}on.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),De.add(ws)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let c=new D,h=new D,u=new D,f=new ht,d=new ht,p=new ht,g=new D,m=new D;function x(R,w,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[R].add(g),o[w].add(g),o[b].add(g),l[R].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,w=_.length;R<w;++R){let b=_[R],I=b.start,C=b.count;for(let k=I,N=I+C;k<N;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new D,v=new D,S=new D,M=new D;function T(R){S.fromBufferAttribute(i,R),M.copy(S);let w=o[R];y.copy(w),y.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(M,w);let I=v.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,w=_.length;R<w;++R){let b=_[R],I=b.start,C=b.count;for(let k=I,N=I+C;k<N;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new Se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new Xt,Ui=new Ga,xa=new Ke,Pu=new D,va=new D,ya=new D,_a=new D,yl=new D,Ma=new D,Du=new D,ba=new D,_t=class extends ze{constructor(t=new Ie,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(yl.fromBufferAttribute(u,t),a?Ma.addScaledVector(yl,h):Ma.addScaledVector(yl.sub(e),h))}e.add(Ma)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(xa.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(xa,Pu)===null||Ui.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=o.getX(v),T=o.getX(v+1),R=o.getX(v+2);i=wa(this,x,t,n,c,h,u,M,T,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);i=wa(this,a,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,S=y;v<S;v+=3){let M=v,T=v+1,R=v+2;i=wa(this,x,t,n,c,h,u,M,T,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){let _=m,y=m+1,v=m+2;i=wa(this,a,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function nm(s,t,e,n,i,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Si,o),l===null)return null;ba.copy(o),ba.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:s}}function wa(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,va),s.getVertexPosition(l,ya),s.getVertexPosition(c,_a);let h=nm(s,t,e,n,va,ya,_a,Du);if(h){let u=new D;Vi.getBarycoord(Du,va,ya,_a,u),i&&(h.uv=Vi.getInterpolatedAttribute(i,o,l,c,u,new ht)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,o,l,c,u,new ht)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Vi.getNormal(va,ya,_a,f.normal),h.face=f,h.barycoord=u}return h}var yn=class s extends Ie{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function p(g,m,x,_,y,v,S,M,T,R,w){let b=v/T,I=S/R,C=v/2,k=S/2,N=M/2,G=T+1,z=R+1,H=0,P=0,j=new D;for(let it=0;it<z;it++){let ft=it*I-k;for(let Pt=0;Pt<G;Pt++){let jt=Pt*b-C;j[g]=jt*_,j[m]=ft*y,j[x]=N,c.push(j.x,j.y,j.z),j[g]=0,j[m]=0,j[x]=M>0?1:-1,h.push(j.x,j.y,j.z),u.push(Pt/T),u.push(1-it/R),H+=1}}for(let it=0;it<R;it++)for(let ft=0;ft<T;ft++){let Pt=f+ft+G*it,jt=f+ft+G*(it+1),Z=f+(ft+1)+G*(it+1),J=f+(ft+1)+G*it;l.push(Pt,jt,J),l.push(jt,Z,J),P+=6}o.addGroup(d,P,w),d+=P,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(s){let t={};for(let e=0;e<s.length;e++){let n=Os(s[e]);for(let i in n)t[i]=n[i]}return t}function im(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var sm={clone:Os,merge:Xe},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bs=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new D,ku=new ht,zu=new ht,Ce=class extends Bs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,zu),e.subVectors(zu,ku)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,Es=1,wc=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ce(Ss,Es,t,e);i.layers=this.layers,this.add(i);let r=new Ce(Ss,Es,t,e);r.layers=this.layers,this.add(r);let a=new Ce(Ss,Es,t,e);a.layers=this.layers,this.add(a);let o=new Ce(Ss,Es,t,e);o.layers=this.layers,this.add(o);let l=new Ce(Ss,Es,t,e);l.layers=this.layers,this.add(l);let c=new Ce(Ss,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qa=class extends Ge{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sc=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yn(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:bi});r.uniforms.tEquirect.value=e;let a=new _t(i,r),o=e.minFilter;return e.minFilter===Cn&&(e.minFilter=qe),new wc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},_l=new D,om=new D,lm=new $t,si=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_l.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lm.getNormalMatrix(t),i=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Ke,Sa=new D,Ar=class{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],g=i[10],m=i[11],x=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,m-d,v-x).normalize(),n[1].setComponents(l+r,f+c,m+d,v+x).normalize(),n[2].setComponents(l+a,f+h,m+p,v+_).normalize(),n[3].setComponents(l-a,f-h,m-p,v-_).normalize(),n[4].setComponents(l-o,f-u,m-g,v-y).normalize(),e===ri)n[5].setComponents(l+o,f+u,m+g,v+y).normalize();else if(e===Ba)n[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sa.x=i.normal.x>0?t.max.x:t.min.x,Sa.y=i.normal.y>0?t.max.y:t.min.y,Sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Of(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function cm(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var xe=class s extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let _=x*f-a;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-_,0),g.push(0,0,1),m.push(y/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let y=_+c*x,v=_+c*(x+1),S=_+1+c*(x+1),M=_+1+c*x;d.push(y,v,M),d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`struct PhysicalMaterial {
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:vm,batching_vertex:ym,begin_vertex:_m,beginnormal_vertex:Mm,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Im,color_pars_vertex:Lm,color_vertex:Pm,common:Dm,cube_uv_reflection_fragment:km,defaultnormal_vertex:zm,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:Hm,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:n0,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Km,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:x0,map_particle_fragment:v0,map_particle_pars_fragment:y0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:M0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:S0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:I0,normal_vertex:L0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:U0,opaque_fragment:F0,packing:N0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:H0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:X0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:K0,skinning_pars_vertex:Z0,skinning_vertex:J0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:fg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:xg,distanceRGBA_frag:vg,equirect_vert:yg,equirect_frag:_g,linedashed_vert:Mg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Sg,meshlambert_vert:Eg,meshlambert_frag:Tg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Ig,meshphong_vert:Lg,meshphong_frag:Pg,meshphysical_vert:Dg,meshphysical_frag:kg,meshtoon_vert:zg,meshtoon_frag:Ug,points_vert:Fg,points_frag:Ng,shadow_vert:Og,shadow_frag:Bg,sprite_vert:Hg,sprite_frag:Vg},ct={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Gn={basic:{uniforms:Xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Xe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Xe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Xe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Xe([ct.points,ct.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Xe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Xe([ct.common,ct.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Xe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Xe([ct.sprite,ct.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Xe([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Xe([ct.lights,ct.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Gn.physical={uniforms:Xe([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ea={r:0,b:0,g:0},Ni=new Pn,Gg=new Xt;function Wg(s,t,e,n,i,r,a){let o=new Dt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function g(_){let y=!1,v=p(_);v===null?x(o,l):v&&v.isColor&&(x(v,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===fo)?(h===void 0&&(h=new _t(new yn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Os(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ni.copy(y.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Ni)),h.material.toneMapped=ee.getTransfer(v.colorSpace)!==he,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new _t(new xe(2,2),new Ue({name:"BackgroundMaterial",uniforms:Os(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ee.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function x(_,y){_.getRGB(Ea,Nf(s)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,x(o,l)},render:g,addToRenderList:m}}function $g(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(b,I,C,k,N){let G=!1,z=u(k,C,I);r!==z&&(r=z,c(r.object)),G=d(b,k,C,N),G&&p(b,k,C,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(b,I,C,k),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,I,C){let k=C.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let G=N[I.id];G===void 0&&(G={},N[I.id]=G);let z=G[k];return z===void 0&&(z=f(l()),G[k]=z),z}function f(b){let I=[],C=[],k=[];for(let N=0;N<e;N++)I[N]=0,C[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:k,object:b,attributes:{},index:null}}function d(b,I,C,k){let N=r.attributes,G=I.attributes,z=0,H=C.getAttributes();for(let P in H)if(H[P].location>=0){let it=N[P],ft=G[P];if(ft===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),it===void 0||it.attribute!==ft||ft&&it.data!==ft.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function p(b,I,C,k){let N={},G=I.attributes,z=0,H=C.getAttributes();for(let P in H)if(H[P].location>=0){let it=G[P];it===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(it=b.instanceColor));let ft={};ft.attribute=it,it&&it.data&&(ft.data=it.data),N[P]=ft,z++}r.attributes=N,r.attributesNum=z,r.index=k}function g(){let b=r.newAttributes;for(let I=0,C=b.length;I<C;I++)b[I]=0}function m(b){x(b,0)}function x(b,I){let C=r.newAttributes,k=r.enabledAttributes,N=r.attributeDivisors;C[b]=1,k[b]===0&&(s.enableVertexAttribArray(b),k[b]=1),N[b]!==I&&(s.vertexAttribDivisor(b,I),N[b]=I)}function _(){let b=r.newAttributes,I=r.enabledAttributes;for(let C=0,k=I.length;C<k;C++)I[C]!==b[C]&&(s.disableVertexAttribArray(C),I[C]=0)}function y(b,I,C,k,N,G,z){z===!0?s.vertexAttribIPointer(b,I,C,N,G):s.vertexAttribPointer(b,I,C,k,N,G)}function v(b,I,C,k){g();let N=k.attributes,G=C.getAttributes(),z=I.defaultAttributeValues;for(let H in G){let P=G[H];if(P.location>=0){let j=N[H];if(j===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let it=j.normalized,ft=j.itemSize,Pt=t.get(j);if(Pt===void 0)continue;let jt=Pt.buffer,Z=Pt.type,J=Pt.bytesPerElement,dt=Z===s.INT||Z===s.UNSIGNED_INT||j.gpuType===ah;if(j.isInterleavedBufferAttribute){let Y=j.data,at=Y.stride,pt=j.offset;if(Y.isInstancedInterleavedBuffer){for(let St=0;St<P.locationSize;St++)x(P.location+St,Y.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let St=0;St<P.locationSize;St++)m(P.location+St);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let St=0;St<P.locationSize;St++)y(P.location+St,ft/P.locationSize,Z,it,at*J,(pt+ft/P.locationSize*St)*J,dt)}else{if(j.isInstancedBufferAttribute){for(let Y=0;Y<P.locationSize;Y++)x(P.location+Y,j.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<P.locationSize;Y++)m(P.location+Y);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let Y=0;Y<P.locationSize;Y++)y(P.location+Y,ft/P.locationSize,Z,it,ft*J,ft/P.locationSize*Y*J,dt)}}else if(z!==void 0){let it=z[H];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(P.location,it);break;case 3:s.vertexAttrib3fv(P.location,it);break;case 4:s.vertexAttrib4fv(P.location,it);break;default:s.vertexAttrib1fv(P.location,it)}}}}_()}function S(){R();for(let b in n){let I=n[b];for(let C in I){let k=I[C];for(let N in k)h(k[N].object),delete k[N];delete I[C]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let C in I){let k=I[C];for(let N in k)h(k[N].object),delete k[N];delete I[C]}delete n[b.id]}function T(b){for(let I in n){let C=n[I];if(C[b.id]===void 0)continue;let k=C[b.id];for(let N in k)h(k[N].object),delete k[N];delete C[b.id]}}function R(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Xg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*f[g];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===Or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==oi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==In&&!R)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:M}}function Yg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new si,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,v=x.clippingState||null;l.value=v,v=h(p,f,y,d);for(let S=0;S!==y;++S)v[S]=e[S];x.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=d+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,v=d;y!==g;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Kg(s){let t=new WeakMap;function e(a,o){return o===Gl?a.mapping=zs:o===Wl&&(a.mapping=Us),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Gl||o===Wl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Sc(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hs=class extends Bs{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rs=4,Uu=[.125,.215,.35,.446,.526,.582],Gi=20,Ml=new Hs,Fu=new Dt,bl=null,wl=0,Sl=0,El=!1,Bi=(1+Math.sqrt(5))/2,Ts=1/Bi,Nu=[new D(-Bi,Ts,0),new D(Bi,Ts,0),new D(-Ts,0,Bi),new D(Ts,0,Bi),new D(0,Bi,-Ts),new D(0,Bi,Ts),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ti=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){bl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,wl,Sl),this._renderer.xr.enabled=El,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Or,format:xn,colorSpace:Xs,depthBuffer:!1},i=Ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Jg(r,t,e)}return i}_compileMaterial(t){let e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,n,i){let o=new Ce(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Fu),h.toneMapping=wi,h.autoClear=!1;let d=new we({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),p=new _t(new yn,d),g=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(Fu),g=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(o.up.set(0,l[x],0),o.lookAt(c[x],0,0)):_===1?(o.up.set(0,0,l[x]),o.lookAt(0,c[x],0)):(o.up.set(0,l[x],0),o.lookAt(0,0,c[x]));let y=this._cubeSize;Ta(i,_*y,x>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===zs||t.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new _t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ml)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nu[(i-r-1)%Nu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _t(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);let x=[],_=0;for(let T=0;T<Gi;++T){let R=T/g,w=Math.exp(-R*R/2);x.push(w),T===0?_+=w:T<m&&(_+=2*w)}for(let T=0;T<x.length;T++)x[T]=x[T]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=x,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let v=this._sizeLods[i],S=3*v*(i>y-Rs?i-y+Rs:0),M=4*(this._cubeSize-v);Ta(e,S,M,3*v,2*v),l.setRenderTarget(e),l.render(u,Ml)}};function Zg(s){let t=[],e=[],n=[],i=s,r=s-Rs+1+Uu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Rs?l=Uu[a-s+Rs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,g=3,m=2,x=1,_=new Float32Array(g*p*d),y=new Float32Array(m*p*d),v=new Float32Array(x*p*d);for(let M=0;M<d;M++){let T=M%3*2/3-1,R=M>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(w,g*p*M),y.set(f,m*p*M);let b=[M,M,M,M,M,M];v.set(b,x*p*M)}let S=new Ie;S.setAttribute("position",new Se(_,g)),S.setAttribute("uv",new Se(y,m)),S.setAttribute("faceIndex",new Se(v,x)),t.push(S),i>Rs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ou(s,t,e){let n=new ln(s,t,e);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Jg(s,t,e){let n=new Float32Array(Gi),i=new D(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ph(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Bu(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Hu(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function ph(){return`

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
	`}function jg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Gl||l===Wl,h=l===zs||l===Us;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ti(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Ti(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tx(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let m=0,x=g.length;m<x;m++)t.remove(g[m])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let g=d[p];for(let m=0,x=g.length;m<x;m++)t.update(g[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let y=0,v=_.length;y<v;y+=3){let S=_[y+0],M=_[y+1],T=_[y+2];f.push(S,M,M,T,T,S)}}else if(p!==void 0){let _=p.array;g=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let S=y+0,M=y+1,T=y+2;f.push(S,M,M,T,T,S)}}else return;let m=new(Uf(f)?Xa:$a)(f,1);m.version=g;let x=r.get(u);x&&t.remove(x),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ex(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];e.update(m,n,1)}function u(f,d,p,g){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)c(f[x]/a,d[x],g[x]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,p);let x=0;for(let _=0;_<p;_++)x+=d[_]*g[_];e.update(x,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ix(s,t,e){let n=new WeakMap,i=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let v=o.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*S*4*u),T=new Va(M,v,S,u);T.type=In,T.needsUpdate=!0;let R=y*4;for(let b=0;b<u;b++){let I=m[b],C=x[b],k=_[b],N=v*S*4*b;for(let G=0;G<I.count;G++){let z=G*R;d===!0&&(i.fromBufferAttribute(I,G),M[N+z+0]=i.x,M[N+z+1]=i.y,M[N+z+2]=i.z,M[N+z+3]=0),p===!0&&(i.fromBufferAttribute(C,G),M[N+z+4]=i.x,M[N+z+5]=i.y,M[N+z+6]=i.z,M[N+z+7]=0),g===!0&&(i.fromBufferAttribute(k,G),M[N+z+8]=i.x,M[N+z+9]=i.y,M[N+z+10]=i.z,M[N+z+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ht(v,S)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function sx(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ya=class extends Ge{constructor(t,e,n,i,r,a,o,l,c,h=Ls){if(h!==Ls&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=Xi),n===void 0&&h===Ns&&(n=Fs),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bf=new Ge,Vu=new Ya(1,1),Hf=new Va,Vf=new bc,Gf=new qa,Gu=[],Wu=[],$u=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function qs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Gu[i];if(r===void 0&&(r=new Float32Array(i),Gu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function mo(s,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function cx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;qu.set(n),s.uniformMatrix2fv(this.addr,!1,qu),Pe(e,n)}}function hx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;Xu.set(n),s.uniformMatrix3fv(this.addr,!1,Xu),Pe(e,n)}}function ux(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;$u.set(n),s.uniformMatrix4fv(this.addr,!1,$u),Pe(e,n)}}function fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function gx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function _x(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Vu.compareFunction=kf,r=Vu):r=Bf,e.setTexture2D(t||r,i)}function Mx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vf,i)}function bx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Gf,i)}function wx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hf,i)}function Sx(s){switch(s){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ex(s,t){s.uniform1fv(this.addr,t)}function Tx(s,t){let e=qs(t,this.size,2);s.uniform2fv(this.addr,e)}function Ax(s,t){let e=qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Rx(s,t){let e=qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Cx(s,t){let e=qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ix(s,t){let e=qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lx(s,t){let e=qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Px(s,t){s.uniform1iv(this.addr,t)}function Dx(s,t){s.uniform2iv(this.addr,t)}function kx(s,t){s.uniform3iv(this.addr,t)}function zx(s,t){s.uniform4iv(this.addr,t)}function Ux(s,t){s.uniform1uiv(this.addr,t)}function Fx(s,t){s.uniform2uiv(this.addr,t)}function Nx(s,t){s.uniform3uiv(this.addr,t)}function Ox(s,t){s.uniform4uiv(this.addr,t)}function Bx(s,t,e){let n=this.cache,i=t.length,r=mo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Bf,r[a])}function Hx(s,t,e){let n=this.cache,i=t.length,r=mo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vf,r[a])}function Vx(s,t,e){let n=this.cache,i=t.length,r=mo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Gf,r[a])}function Gx(s,t,e){let n=this.cache,i=t.length,r=mo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Hf,r[a])}function Wx(s){switch(s){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Px;case 35667:case 35671:return Dx;case 35668:case 35672:return kx;case 35669:case 35673:return zx;case 5125:return Ux;case 36294:return Fx;case 36295:return Nx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}var Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}},Ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function Yu(s,t){s.seq.push(t),s.map[t.id]=t}function $x(s,t,e){let n=s.name,i=n.length;for(Tl.lastIndex=0;;){let r=Tl.exec(n),a=Tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Yu(e,c===void 0?new Ec(o,s,t):new Tc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ac(o),Yu(e,u)),e=u}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);$x(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ku(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Xx=37297,qx=0;function Yx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zu=new $t;function Kx(s){ee._getMatrix(Zu,ee.workingColorSpace,s);let t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case po:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ju(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Yx(s.getShaderSource(t),a)}else return i}function Zx(s,t){let e=Kx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jx(s,t){let e;switch(t){case wp:e="Linear";break;case Sp:e="Reinhard";break;case Ep:e="Cineon";break;case Nr:e="ACESFilmic";break;case Ap:e="AgX";break;case Rp:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Aa=new D;function jx(){ee.getLuminanceCoefficients(Aa);let s=Aa.x.toFixed(4),t=Aa.y.toFixed(4),e=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function tv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function yr(s){return s!==""}function ju(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(s){return s.replace(nv,sv)}var iv=new Map;function sv(s,t){let e=Yt[t];if(e===void 0){let n=iv.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(s){return s.replace(rv,av)}function av(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ef(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ov(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uo?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function lv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zs:case Us:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function hv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case bp:t="ENVMAP_BLENDING_ADD";break}return t}function uv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ov(e),c=lv(e),h=cv(e),u=hv(e),f=uv(e),d=Qx(e),p=tv(r),g=i.createProgram(),m,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),x.length>0&&(x+=`
`)):(m=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),x=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==wi?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=Rc(a),a=ju(a,e),a=Qu(a,e),o=Rc(o),o=ju(o,e),o=Qu(o,e),a=tf(a),o=tf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=_+m+a,v=_+x+o,S=Ku(i,i.VERTEX_SHADER,y),M=Ku(i,i.FRAGMENT_SHADER,v);i.attachShader(g,S),i.attachShader(g,M),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(I){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(g).trim(),k=i.getShaderInfoLog(S).trim(),N=i.getShaderInfoLog(M).trim(),G=!0,z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,S,M);else{let H=Ju(i,S,"vertex"),P=Ju(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+H+`
`+P)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(k===""||N==="")&&(z=!1);z&&(I.diagnostics={runnable:G,programLog:C,vertexShader:{log:k,prefix:m},fragmentShader:{log:N,prefix:x}})}i.deleteShader(S),i.deleteShader(M),R=new Ds(i,g),w=ev(i,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,Xx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=M,this}var dv=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ic(t),e.set(t,n)),n}},Ic=class{constructor(t){this.id=dv++,this.code=t,this.usedTimes=0}};function pv(s,t,e,n,i,r,a){let o=new Wa,l=new Cc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,I,C,k){let N=C.fog,G=k.geometry,z=w.isMeshStandardMaterial?C.environment:null,H=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),P=H&&H.mapping===fo?H.image.height:null,j=p[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let it=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=it!==void 0?it.length:0,Pt=0;G.morphAttributes.position!==void 0&&(Pt=1),G.morphAttributes.normal!==void 0&&(Pt=2),G.morphAttributes.color!==void 0&&(Pt=3);let jt,Z,J,dt;if(j){let ce=Gn[j];jt=ce.vertexShader,Z=ce.fragmentShader}else jt=w.vertexShader,Z=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),dt=l.getFragmentShaderID(w);let Y=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),pt=k.isInstancedMesh===!0,St=k.isBatchedMesh===!0,X=!!w.map,lt=!!w.matcap,Ut=!!H,U=!!w.aoMap,le=!!w.lightMap,Nt=!!w.bumpMap,Kt=!!w.normalMap,kt=!!w.displacementMap,pe=!!w.emissiveMap,zt=!!w.metalnessMap,L=!!w.roughnessMap,E=w.anisotropy>0,V=w.clearcoat>0,tt=w.dispersion>0,nt=w.iridescence>0,Q=w.sheen>0,It=w.transmission>0,mt=E&&!!w.anisotropyMap,Mt=V&&!!w.clearcoatMap,te=V&&!!w.clearcoatNormalMap,st=V&&!!w.clearcoatRoughnessMap,bt=nt&&!!w.iridescenceMap,Ft=nt&&!!w.iridescenceThicknessMap,Ot=Q&&!!w.sheenColorMap,wt=Q&&!!w.sheenRoughnessMap,Qt=!!w.specularMap,qt=!!w.specularColorMap,fe=!!w.specularIntensityMap,F=It&&!!w.transmissionMap,ut=It&&!!w.thicknessMap,K=!!w.gradientMap,et=!!w.alphaMap,yt=w.alphaTest>0,xt=!!w.alphaHash,Gt=!!w.extensions,be=wi;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(be=s.toneMapping);let Oe={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:Z,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:St,batchingColor:St&&k._colorsTexture!==null,instancing:pt,instancingColor:pt&&k.instanceColor!==null,instancingMorph:pt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?s.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Xs,alphaToCoverage:!!w.alphaToCoverage,map:X,matcap:lt,envMap:Ut,envMapMode:Ut&&H.mapping,envMapCubeUVHeight:P,aoMap:U,lightMap:le,bumpMap:Nt,normalMap:Kt,displacementMap:f&&kt,emissiveMap:pe,normalMapObjectSpace:Kt&&w.normalMapType===Pp,normalMapTangentSpace:Kt&&w.normalMapType===dh,metalnessMap:zt,roughnessMap:L,anisotropy:E,anisotropyMap:mt,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:st,dispersion:tt,iridescence:nt,iridescenceMap:bt,iridescenceThicknessMap:Ft,sheen:Q,sheenColorMap:Ot,sheenRoughnessMap:wt,specularMap:Qt,specularColorMap:qt,specularIntensityMap:fe,transmission:It,transmissionMap:F,thicknessMap:ut,gradientMap:K,opaque:w.transparent===!1&&w.blending===Is&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:yt,alphaHash:xt,combine:w.combine,mapUv:X&&g(w.map.channel),aoMapUv:U&&g(w.aoMap.channel),lightMapUv:le&&g(w.lightMap.channel),bumpMapUv:Nt&&g(w.bumpMap.channel),normalMapUv:Kt&&g(w.normalMap.channel),displacementMapUv:kt&&g(w.displacementMap.channel),emissiveMapUv:pe&&g(w.emissiveMap.channel),metalnessMapUv:zt&&g(w.metalnessMap.channel),roughnessMapUv:L&&g(w.roughnessMap.channel),anisotropyMapUv:mt&&g(w.anisotropyMap.channel),clearcoatMapUv:Mt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&g(w.sheenRoughnessMap.channel),specularMapUv:Qt&&g(w.specularMap.channel),specularColorMapUv:qt&&g(w.specularColorMap.channel),specularIntensityMapUv:fe&&g(w.specularIntensityMap.channel),transmissionMapUv:F&&g(w.transmissionMap.channel),thicknessMapUv:ut&&g(w.thicknessMap.channel),alphaMapUv:et&&g(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Kt||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(X||et),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:X&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:pe&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ue,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function x(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)b.push(I),b.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let b=p[w.type],I;if(b){let C=Gn[b];I=sm.clone(C.uniforms)}else I=w.uniforms;return I}function S(w,b){let I;for(let C=0,k=h.length;C<k;C++){let N=h[C];if(N.cacheKey===b){I=N,++I.usedTimes;break}}return I===void 0&&(I=new fv(s,b,w,r),h.push(I)),I}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:R}}function mv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function gv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function nf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,p,g,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=d,x.groupOrder=p,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function o(u,f,d,p,g,m){let x=a(u,f,d,p,g,m);d.transmission>0?n.push(x):d.transparent===!0?i.push(x):e.push(x)}function l(u,f,d,p,g,m){let x=a(u,f,d,p,g,m);d.transmission>0?n.unshift(x):d.transparent===!0?i.unshift(x):e.unshift(x)}function c(u,f){e.length>1&&e.sort(u||gv),n.length>1&&n.sort(f||nf),i.length>1&&i.sort(f||nf)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function xv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new sf,s.set(n,[a])):i>=r.length?(a=new sf,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function vv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Dt};break;case"SpotLight":e={position:new D,direction:new D,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function yv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var _v=0;function Mv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bv(s){let t=new vv,e=yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new Xt,a=new Xt;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,g=0,m=0,x=0,_=0,y=0,v=0,S=0,M=0,T=0;c.sort(Mv);for(let w=0,b=c.length;w<b;w++){let I=c[w],C=I.color,k=I.intensity,N=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=C.r*k,u+=C.g*k,f+=C.b*k;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],k);T++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,P=e.get(I);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=z,d++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(C).multiplyScalar(k),z.distance=N,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[g]=z;let H=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,H.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[g]=H.matrix,I.castShadow){let P=e.get(I);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,n.spotShadow[g]=P,n.spotShadowMap[g]=G,v++}g++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(C).multiplyScalar(k),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let H=I.shadow,P=e.get(I);P.shadowIntensity=H.intensity,P.shadowBias=H.bias,P.shadowNormalBias=H.normalBias,P.shadowRadius=H.radius,P.shadowMapSize=H.mapSize,P.shadowCameraNear=H.camera.near,P.shadowCameraFar=H.camera.far,n.pointShadow[p]=P,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=I.shadow.matrix,y++}n.point[p]=z,p++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(k),z.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[x]=z,x++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==x||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,R.directionalLength=d,R.pointLength=p,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=x,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=T,n.version=_v++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,m=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let y=c[x];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function rf(s){let t=new bv(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function wv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new rf(s),t.set(i,[o])):r>=a.length?(o=new rf(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lc=class extends li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`;function Tv(s,t,e){let n=new Ar,i=new ht,r=new ht,a=new ne,o=new Lc({depthPacking:Lp}),l=new Pc,c={},h=e.maxTextureSize,u={[Si]:ke,[ke]:Si,[ue]:ue},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Sv,fragmentShader:Ev}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new _t(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let x=this.type;this.render=function(M,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),C=s.state;C.setBlending(bi),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let k=x!==ii&&this.type===ii,N=x===ii&&this.type!==ii;for(let G=0,z=M.length;G<z;G++){let H=M[G],P=H.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let j=P.getFrameExtents();if(i.multiply(j),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,P.mapSize.y=r.y)),P.map===null||k===!0||N===!0){let ft=this.type!==ii?{minFilter:Ye,magFilter:Ye}:{};P.map!==null&&P.map.dispose(),P.map=new ln(i.x,i.y,ft),P.map.texture.name=H.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();let it=P.getViewportCount();for(let ft=0;ft<it;ft++){let Pt=P.getViewport(ft);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),C.viewport(a),P.updateMatrices(H,ft),n=P.getFrustum(),v(T,R,P.camera,H,this.type)}P.isPointLightShadow!==!0&&this.type===ii&&_(P,R),P.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(w,b,I)};function _(M,T){let R=t.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ln(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,R,f,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,R,d,g,null)}function y(M,T,R,w){let b=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)b=I;else if(b=R.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let C=b.uuid,k=T.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let G=N[k];G===void 0&&(G=b.clone(),N[k]=G,T.addEventListener("dispose",S)),b=G}if(b.visible=T.visible,b.wireframe=T.wireframe,w===ii?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=s.properties.get(b);C.light=R}return b}function v(M,T,R,w,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===ii)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let k=t.update(M),N=M.material;if(Array.isArray(N)){let G=k.groups;for(let z=0,H=G.length;z<H;z++){let P=G[z],j=N[P.materialIndex];if(j&&j.visible){let it=y(M,j,w,b);M.onBeforeShadow(s,M,T,R,k,it,P),s.renderBufferDirect(R,null,k,it,M,P),M.onAfterShadow(s,M,T,R,k,it,P)}}}else if(N.visible){let G=y(M,N,w,b);M.onBeforeShadow(s,M,T,R,k,G,null),s.renderBufferDirect(R,null,k,G,M,null),M.onAfterShadow(s,M,T,R,k,G,null)}}let C=M.children;for(let k=0,N=C.length;k<N;k++)v(C[k],T,R,w,b)}function S(M){M.target.removeEventListener("dispose",S);for(let R in c){let w=c[R],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Av={[Ul]:Fl,[Nl]:Hl,[Ol]:Vl,[ks]:Bl,[Fl]:Ul,[Hl]:Nl,[Vl]:Ol,[Bl]:ks};function Rv(s,t){function e(){let F=!1,ut=new ne,K=null,et=new ne(0,0,0,0);return{setMask:function(yt){K!==yt&&!F&&(s.colorMask(yt,yt,yt,yt),K=yt)},setLocked:function(yt){F=yt},setClear:function(yt,xt,Gt,be,Oe){Oe===!0&&(yt*=be,xt*=be,Gt*=be),ut.set(yt,xt,Gt,be),et.equals(ut)===!1&&(s.clearColor(yt,xt,Gt,be),et.copy(ut))},reset:function(){F=!1,K=null,et.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,K=null,et=null,yt=null;return{setReversed:function(xt){if(ut!==xt){let Gt=t.get("EXT_clip_control");ut?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let be=yt;yt=null,this.setClear(be)}ut=xt},getReversed:function(){return ut},setTest:function(xt){xt?Y(s.DEPTH_TEST):at(s.DEPTH_TEST)},setMask:function(xt){K!==xt&&!F&&(s.depthMask(xt),K=xt)},setFunc:function(xt){if(ut&&(xt=Av[xt]),et!==xt){switch(xt){case Ul:s.depthFunc(s.NEVER);break;case Fl:s.depthFunc(s.ALWAYS);break;case Nl:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case Ol:s.depthFunc(s.EQUAL);break;case Bl:s.depthFunc(s.GEQUAL);break;case Hl:s.depthFunc(s.GREATER);break;case Vl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=xt}},setLocked:function(xt){F=xt},setClear:function(xt){yt!==xt&&(ut&&(xt=1-xt),s.clearDepth(xt),yt=xt)},reset:function(){F=!1,K=null,et=null,yt=null,ut=!1}}}function i(){let F=!1,ut=null,K=null,et=null,yt=null,xt=null,Gt=null,be=null,Oe=null;return{setTest:function(ce){F||(ce?Y(s.STENCIL_TEST):at(s.STENCIL_TEST))},setMask:function(ce){ut!==ce&&!F&&(s.stencilMask(ce),ut=ce)},setFunc:function(ce,wn,Zn){(K!==ce||et!==wn||yt!==Zn)&&(s.stencilFunc(ce,wn,Zn),K=ce,et=wn,yt=Zn)},setOp:function(ce,wn,Zn){(xt!==ce||Gt!==wn||be!==Zn)&&(s.stencilOp(ce,wn,Zn),xt=ce,Gt=wn,be=Zn)},setLocked:function(ce){F=ce},setClear:function(ce){Oe!==ce&&(s.clearStencil(ce),Oe=ce)},reset:function(){F=!1,ut=null,K=null,et=null,yt=null,xt=null,Gt=null,be=null,Oe=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,g=!1,m=null,x=null,_=null,y=null,v=null,S=null,M=null,T=new Dt(0,0,0),R=0,w=!1,b=null,I=null,C=null,k=null,N=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(P)[1]),z=H>=1):P.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),z=H>=2);let j=null,it={},ft=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),jt=new ne().fromArray(ft),Z=new ne().fromArray(Pt);function J(F,ut,K,et){let yt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(F,xt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<K;Gt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(ut+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return xt}let dt={};dt[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),dt[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),dt[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(s.DEPTH_TEST),a.setFunc(ks),Nt(!1),Kt(au),Y(s.CULL_FACE),U(bi);function Y(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function at(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function pt(F,ut){return u[F]!==ut?(s.bindFramebuffer(F,ut),u[F]=ut,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function St(F,ut){let K=d,et=!1;if(F){K=f.get(ut),K===void 0&&(K=[],f.set(ut,K));let yt=F.textures;if(K.length!==yt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Gt=yt.length;xt<Gt;xt++)K[xt]=s.COLOR_ATTACHMENT0+xt;K.length=yt.length,et=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,et=!0);et&&s.drawBuffers(K)}function X(F){return p!==F?(s.useProgram(F),p=F,!0):!1}let lt={[Hi]:s.FUNC_ADD,[sp]:s.FUNC_SUBTRACT,[rp]:s.FUNC_REVERSE_SUBTRACT};lt[ap]=s.MIN,lt[op]=s.MAX;let Ut={[lp]:s.ZERO,[cp]:s.ONE,[hp]:s.SRC_COLOR,[kl]:s.SRC_ALPHA,[gp]:s.SRC_ALPHA_SATURATE,[pp]:s.DST_COLOR,[fp]:s.DST_ALPHA,[up]:s.ONE_MINUS_SRC_COLOR,[zl]:s.ONE_MINUS_SRC_ALPHA,[mp]:s.ONE_MINUS_DST_COLOR,[dp]:s.ONE_MINUS_DST_ALPHA,[xp]:s.CONSTANT_COLOR,[vp]:s.ONE_MINUS_CONSTANT_COLOR,[yp]:s.CONSTANT_ALPHA,[_p]:s.ONE_MINUS_CONSTANT_ALPHA};function U(F,ut,K,et,yt,xt,Gt,be,Oe,ce){if(F===bi){g===!0&&(at(s.BLEND),g=!1);return}if(g===!1&&(Y(s.BLEND),g=!0),F!==ip){if(F!==m||ce!==w){if((x!==Hi||v!==Hi)&&(s.blendEquation(s.FUNC_ADD),x=Hi,v=Hi),ce)switch(F){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sr:s.blendFunc(s.ONE,s.ONE);break;case ou:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ou:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,S=null,M=null,T.set(0,0,0),R=0,m=F,w=ce}return}yt=yt||ut,xt=xt||K,Gt=Gt||et,(ut!==x||yt!==v)&&(s.blendEquationSeparate(lt[ut],lt[yt]),x=ut,v=yt),(K!==_||et!==y||xt!==S||Gt!==M)&&(s.blendFuncSeparate(Ut[K],Ut[et],Ut[xt],Ut[Gt]),_=K,y=et,S=xt,M=Gt),(be.equals(T)===!1||Oe!==R)&&(s.blendColor(be.r,be.g,be.b,Oe),T.copy(be),R=Oe),m=F,w=!1}function le(F,ut){F.side===ue?at(s.CULL_FACE):Y(s.CULL_FACE);let K=F.side===ke;ut&&(K=!K),Nt(K),F.blending===Is&&F.transparent===!1?U(bi):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let et=F.stencilWrite;o.setTest(et),et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Y(s.SAMPLE_ALPHA_TO_COVERAGE):at(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(F){b!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),b=F)}function Kt(F){F!==ep?(Y(s.CULL_FACE),F!==I&&(F===au?s.cullFace(s.BACK):F===np?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):at(s.CULL_FACE),I=F}function kt(F){F!==C&&(z&&s.lineWidth(F),C=F)}function pe(F,ut,K){F?(Y(s.POLYGON_OFFSET_FILL),(k!==ut||N!==K)&&(s.polygonOffset(ut,K),k=ut,N=K)):at(s.POLYGON_OFFSET_FILL)}function zt(F){F?Y(s.SCISSOR_TEST):at(s.SCISSOR_TEST)}function L(F){F===void 0&&(F=s.TEXTURE0+G-1),j!==F&&(s.activeTexture(F),j=F)}function E(F,ut,K){K===void 0&&(j===null?K=s.TEXTURE0+G-1:K=j);let et=it[K];et===void 0&&(et={type:void 0,texture:void 0},it[K]=et),(et.type!==F||et.texture!==ut)&&(j!==K&&(s.activeTexture(K),j=K),s.bindTexture(F,ut||dt[F]),et.type=F,et.texture=ut)}function V(){let F=it[j];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(F){jt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),jt.copy(F))}function wt(F){Z.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function Qt(F,ut){let K=c.get(ut);K===void 0&&(K=new WeakMap,c.set(ut,K));let et=K.get(F);et===void 0&&(et=s.getUniformBlockIndex(ut,F.name),K.set(F,et))}function qt(F,ut){let et=c.get(ut).get(F);l.get(ut)!==et&&(s.uniformBlockBinding(ut,et,F.__bindingPointIndex),l.set(ut,et))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,it={},u={},f=new WeakMap,d=[],p=null,g=!1,m=null,x=null,_=null,y=null,v=null,S=null,M=null,T=new Dt(0,0,0),R=0,w=!1,b=null,I=null,C=null,k=null,N=null,jt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:at,bindFramebuffer:pt,drawBuffers:St,useProgram:X,setBlending:U,setMaterial:le,setFlipSided:Nt,setCullFace:Kt,setLineWidth:kt,setPolygonOffset:pe,setScissorTest:zt,activeTexture:L,bindTexture:E,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:bt,texImage3D:Ft,updateUBOMapping:Qt,uniformBlockBinding:qt,texStorage2D:te,texStorage3D:st,texSubImage2D:Q,texSubImage3D:It,compressedTexSubImage2D:mt,compressedTexSubImage3D:Mt,scissor:Ot,viewport:wt,reset:fe}}function af(s,t,e,n){let i=Cv(n);switch(e){case Rf:return s*t;case If:return s*t;case Lf:return s*t*2;case ch:return s*t/i.components*i.byteLength;case hh:return s*t/i.components*i.byteLength;case Pf:return s*t*2/i.components*i.byteLength;case uh:return s*t*2/i.components*i.byteLength;case Cf:return s*t*3/i.components*i.byteLength;case xn:return s*t*4/i.components*i.byteLength;case fh:return s*t*4/i.components*i.byteLength;case ka:case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ql:case Kl:return Math.max(s,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(s,8)*Math.max(t,8)/2;case Zl:case Jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Na:case dc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Df:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case gc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cv(s){switch(s){case oi:case Ef:return{byteLength:1,components:1};case Er:case Tf:case Or:return{byteLength:2,components:1};case oh:case lh:return{byteLength:2,components:4};case Xi:case ah:case In:return{byteLength:4,components:1};case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Iv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return d?new OffscreenCanvas(L,E):Tr("canvas")}function g(L,E,V){let tt=1,nt=zt(L);if((nt.width>V||nt.height>V)&&(tt=V/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(tt*nt.width),It=Math.floor(tt*nt.height);u===void 0&&(u=p(Q,It));let mt=E?p(Q,It):u;return mt.width=Q,mt.height=It,mt.getContext("2d").drawImage(L,0,0,Q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+It+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function m(L){return L.generateMipmaps}function x(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,E,V,tt,nt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=E;if(E===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),E===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),E===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),E===s.RGBA){let It=nt?po:ee.getTransfer(tt);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=It===he?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(L,E){let V;return L?E===null||E===Xi||E===Fs?V=s.DEPTH24_STENCIL8:E===In?V=s.DEPTH32F_STENCIL8:E===Er&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===Fs?V=s.DEPTH_COMPONENT24:E===In?V=s.DEPTH_COMPONENT32F:E===Er&&(V=s.DEPTH_COMPONENT16),V}function S(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ye&&L.minFilter!==qe?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function M(L){let E=L.target;E.removeEventListener("dispose",M),R(E),E.isVideoTexture&&h.delete(E)}function T(L){let E=L.target;E.removeEventListener("dispose",T),b(E)}function R(L){let E=n.get(L);if(E.__webglInit===void 0)return;let V=L.source,tt=f.get(V);if(tt){let nt=tt[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(L),Object.keys(tt).length===0&&f.delete(V)}n.remove(L)}function w(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let V=L.source,tt=f.get(V);delete tt[E.__cacheKey],a.memory.textures--}function b(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let nt=0;nt<E.__webglFramebuffer[tt].length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[tt][nt]);else s.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[tt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=L.textures;for(let tt=0,nt=V.length;tt<nt;tt++){let Q=n.get(V[tt]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[tt])}n.remove(L)}let I=0;function C(){I=0}function k(){let L=I;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),I+=1,L}function N(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function G(L,E){let V=n.get(L);if(L.isVideoTexture&&kt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,L,E);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function z(L,E){let V=n.get(L);if(L.version>0&&V.__version!==L.version){Z(V,L,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function H(L,E){let V=n.get(L);if(L.version>0&&V.__version!==L.version){Z(V,L,E);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function P(L,E){let V=n.get(L);if(L.version>0&&V.__version!==L.version){J(V,L,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}let j={[$i]:s.REPEAT,[Wi]:s.CLAMP_TO_EDGE,[$l]:s.MIRRORED_REPEAT},it={[Ye]:s.NEAREST,[Cp]:s.NEAREST_MIPMAP_NEAREST,[oa]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[Jo]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},ft={[Dp]:s.NEVER,[Op]:s.ALWAYS,[kp]:s.LESS,[kf]:s.LEQUAL,[zp]:s.EQUAL,[Np]:s.GEQUAL,[Up]:s.GREATER,[Fp]:s.NOTEQUAL};function Pt(L,E){if(E.type===In&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qe||E.magFilter===Jo||E.magFilter===oa||E.magFilter===Cn||E.minFilter===qe||E.minFilter===Jo||E.minFilter===oa||E.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,j[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,j[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,j[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,it[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ye||E.minFilter!==oa&&E.minFilter!==Cn||E.type===In&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function jt(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",M));let tt=E.source,nt=f.get(tt);nt===void 0&&(nt={},f.set(tt,nt));let Q=N(E);if(Q!==L.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),nt[Q].usedTimes++;let It=nt[L.__cacheKey];It!==void 0&&(nt[L.__cacheKey].usedTimes--,It.usedTimes===0&&w(E)),L.__cacheKey=Q,L.__webglTexture=nt[Q].texture}return V}function Z(L,E,V){let tt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=s.TEXTURE_3D);let nt=jt(L,E),Q=E.source;e.bindTexture(tt,L.__webglTexture,s.TEXTURE0+V);let It=n.get(Q);if(Q.version!==It.__version||nt===!0){e.activeTexture(s.TEXTURE0+V);let mt=ee.getPrimaries(ee.workingColorSpace),Mt=E.colorSpace===Rn?null:ee.getPrimaries(E.colorSpace),te=E.colorSpace===Rn||mt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let st=g(E.image,!1,i.maxTextureSize);st=pe(E,st);let bt=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),Ot=y(E.internalFormat,bt,Ft,E.colorSpace,E.isVideoTexture);Pt(tt,E);let wt,Qt=E.mipmaps,qt=E.isVideoTexture!==!0,fe=It.__version===void 0||nt===!0,F=Q.dataReady,ut=S(E,st);if(E.isDepthTexture)Ot=v(E.format===Ns,E.type),fe&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Ot,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Ot,st.width,st.height,0,bt,Ft,null));else if(E.isDataTexture)if(Qt.length>0){qt&&fe&&e.texStorage2D(s.TEXTURE_2D,ut,Ot,Qt[0].width,Qt[0].height);for(let K=0,et=Qt.length;K<et;K++)wt=Qt[K],qt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,wt.width,wt.height,bt,Ft,wt.data):e.texImage2D(s.TEXTURE_2D,K,Ot,wt.width,wt.height,0,bt,Ft,wt.data);E.generateMipmaps=!1}else qt?(fe&&e.texStorage2D(s.TEXTURE_2D,ut,Ot,st.width,st.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,bt,Ft,st.data)):e.texImage2D(s.TEXTURE_2D,0,Ot,st.width,st.height,0,bt,Ft,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){qt&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ot,Qt[0].width,Qt[0].height,st.depth);for(let K=0,et=Qt.length;K<et;K++)if(wt=Qt[K],E.format!==xn)if(bt!==null)if(qt){if(F)if(E.layerUpdates.size>0){let yt=af(wt.width,wt.height,E.format,E.type);for(let xt of E.layerUpdates){let Gt=wt.data.subarray(xt*yt/wt.data.BYTES_PER_ELEMENT,(xt+1)*yt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,xt,wt.width,wt.height,1,bt,Gt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,wt.width,wt.height,st.depth,bt,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Ot,wt.width,wt.height,st.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,wt.width,wt.height,st.depth,bt,Ft,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Ot,wt.width,wt.height,st.depth,0,bt,Ft,wt.data)}else{qt&&fe&&e.texStorage2D(s.TEXTURE_2D,ut,Ot,Qt[0].width,Qt[0].height);for(let K=0,et=Qt.length;K<et;K++)wt=Qt[K],E.format!==xn?bt!==null?qt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,wt.width,wt.height,bt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Ot,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,wt.width,wt.height,bt,Ft,wt.data):e.texImage2D(s.TEXTURE_2D,K,Ot,wt.width,wt.height,0,bt,Ft,wt.data)}else if(E.isDataArrayTexture)if(qt){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ot,st.width,st.height,st.depth),F)if(E.layerUpdates.size>0){let K=af(st.width,st.height,E.format,E.type);for(let et of E.layerUpdates){let yt=st.data.subarray(et*K/st.data.BYTES_PER_ELEMENT,(et+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,bt,Ft,yt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,Ft,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,st.width,st.height,st.depth,0,bt,Ft,st.data);else if(E.isData3DTexture)qt?(fe&&e.texStorage3D(s.TEXTURE_3D,ut,Ot,st.width,st.height,st.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,Ft,st.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,st.width,st.height,st.depth,0,bt,Ft,st.data);else if(E.isFramebufferTexture){if(fe)if(qt)e.texStorage2D(s.TEXTURE_2D,ut,Ot,st.width,st.height);else{let K=st.width,et=st.height;for(let yt=0;yt<ut;yt++)e.texImage2D(s.TEXTURE_2D,yt,Ot,K,et,0,bt,Ft,null),K>>=1,et>>=1}}else if(Qt.length>0){if(qt&&fe){let K=zt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,ut,Ot,K.width,K.height)}for(let K=0,et=Qt.length;K<et;K++)wt=Qt[K],qt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,bt,Ft,wt):e.texImage2D(s.TEXTURE_2D,K,Ot,bt,Ft,wt);E.generateMipmaps=!1}else if(qt){if(fe){let K=zt(st);e.texStorage2D(s.TEXTURE_2D,ut,Ot,K.width,K.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Ft,st)}else e.texImage2D(s.TEXTURE_2D,0,Ot,bt,Ft,st);m(E)&&x(tt),It.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function J(L,E,V){if(E.image.length!==6)return;let tt=jt(L,E),nt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);let Q=n.get(nt);if(nt.version!==Q.__version||tt===!0){e.activeTexture(s.TEXTURE0+V);let It=ee.getPrimaries(ee.workingColorSpace),mt=E.colorSpace===Rn?null:ee.getPrimaries(E.colorSpace),Mt=E.colorSpace===Rn||It===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let te=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,bt=[];for(let et=0;et<6;et++)!te&&!st?bt[et]=g(E.image[et],!0,i.maxCubemapSize):bt[et]=st?E.image[et].image:E.image[et],bt[et]=pe(E,bt[et]);let Ft=bt[0],Ot=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),Qt=y(E.internalFormat,Ot,wt,E.colorSpace),qt=E.isVideoTexture!==!0,fe=Q.__version===void 0||tt===!0,F=nt.dataReady,ut=S(E,Ft);Pt(s.TEXTURE_CUBE_MAP,E);let K;if(te){qt&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Qt,Ft.width,Ft.height);for(let et=0;et<6;et++){K=bt[et].mipmaps;for(let yt=0;yt<K.length;yt++){let xt=K[yt];E.format!==xn?Ot!==null?qt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,xt.width,xt.height,Ot,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,Qt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,xt.width,xt.height,Ot,wt,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,Qt,xt.width,xt.height,0,Ot,wt,xt.data)}}}else{if(K=E.mipmaps,qt&&fe){K.length>0&&ut++;let et=zt(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Qt,et.width,et.height)}for(let et=0;et<6;et++)if(st){qt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,bt[et].width,bt[et].height,Ot,wt,bt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,bt[et].width,bt[et].height,0,Ot,wt,bt[et].data);for(let yt=0;yt<K.length;yt++){let Gt=K[yt].image[et].image;qt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Gt.width,Gt.height,Ot,wt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,Qt,Gt.width,Gt.height,0,Ot,wt,Gt.data)}}else{qt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,wt,bt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Ot,wt,bt[et]);for(let yt=0;yt<K.length;yt++){let xt=K[yt];qt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Ot,wt,xt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,Qt,Ot,wt,xt.image[et])}}}m(E)&&x(s.TEXTURE_CUBE_MAP),Q.__version=nt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function dt(L,E,V,tt,nt,Q){let It=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),Mt=y(V.internalFormat,It,mt,V.colorSpace),te=n.get(E),st=n.get(V);if(st.__renderTarget=E,!te.__hasExternalTextures){let bt=Math.max(1,E.width>>Q),Ft=Math.max(1,E.height>>Q);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,Mt,bt,Ft,E.depth,0,It,mt,null):e.texImage2D(nt,Q,Mt,bt,Ft,0,It,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),Kt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,nt,st.__webglTexture,0,Nt(E)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,nt,st.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Y(L,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let tt=E.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,Q=v(E.stencilBuffer,nt),It=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=Nt(E);Kt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Q,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Q,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Q,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,L)}else{let tt=E.textures;for(let nt=0;nt<tt.length;nt++){let Q=tt[nt],It=r.convert(Q.format,Q.colorSpace),mt=r.convert(Q.type),Mt=y(Q.internalFormat,It,mt,Q.colorSpace),te=Nt(E);V&&Kt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,Mt,E.width,E.height):Kt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,Mt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let nt=tt.__webglTexture,Q=Nt(E);if(E.depthTexture.format===Ls)Kt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Ns)Kt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function pt(L){let E=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let tt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=tt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");at(E.__webglFramebuffer,L)}else if(V){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=s.createRenderbuffer(),Y(E.__webglDepthbuffer[tt],L,!1);else{let nt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Y(E.__webglDepthbuffer,L,!1);else{let tt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(L,E,V){let tt=n.get(L);E!==void 0&&dt(tt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&pt(L)}function X(L){let E=L.texture,V=n.get(L),tt=n.get(E);L.addEventListener("dispose",T);let nt=L.textures,Q=L.isWebGLCubeRenderTarget===!0,It=nt.length>1;if(It||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=E.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)V.__webglFramebuffer[mt][Mt]=s.createFramebuffer()}else V.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)V.__webglFramebuffer[mt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(It)for(let mt=0,Mt=nt.length;mt<Mt;mt++){let te=n.get(nt[mt]);te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Kt(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){let Mt=nt[mt];V.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);let te=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),bt=y(Mt.internalFormat,te,st,Mt.colorSpace,L.isXRRenderTarget===!0),Ft=Nt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,bt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Y(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)dt(V.__webglFramebuffer[mt][Mt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Mt);else dt(V.__webglFramebuffer[mt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(E)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let mt=0,Mt=nt.length;mt<Mt;mt++){let te=nt[mt],st=n.get(te);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),Pt(s.TEXTURE_2D,te),dt(V.__webglFramebuffer,L,te,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),m(te)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,tt.__webglTexture),Pt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)dt(V.__webglFramebuffer[Mt],L,E,s.COLOR_ATTACHMENT0,mt,Mt);else dt(V.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,mt,0);m(E)&&x(mt),e.unbindTexture()}L.depthBuffer&&pt(L)}function lt(L){let E=L.textures;for(let V=0,tt=E.length;V<tt;V++){let nt=E[V];if(m(nt)){let Q=_(L),It=n.get(nt).__webglTexture;e.bindTexture(Q,It),x(Q),e.unbindTexture()}}}let Ut=[],U=[];function le(L){if(L.samples>0){if(Kt(L)===!1){let E=L.textures,V=L.width,tt=L.height,nt=s.COLOR_BUFFER_BIT,Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(L),mt=E.length>1;if(mt)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[Mt]);let te=n.get(E[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,V,tt,0,0,V,tt,nt,s.NEAREST),l===!0&&(Ut.length=0,U.length=0,Ut.push(s.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ut.push(Q),U.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,It.__webglColorRenderbuffer[Mt]);let te=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,te,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Nt(L){return Math.min(i.maxSamples,L.samples)}function Kt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function kt(L){let E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function pe(L,E){let V=L.colorSpace,tt=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Xs&&V!==Rn&&(ee.getTransfer(V)===he?(tt!==xn||nt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=C,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=P,this.rebindTextures=St,this.setupRenderTarget=X,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Kt}function Lv(s,t){function e(n,i=Rn){let r,a=ee.getTransfer(i);if(n===oi)return s.UNSIGNED_BYTE;if(n===oh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Af)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return s.BYTE;if(n===Tf)return s.SHORT;if(n===Er)return s.UNSIGNED_SHORT;if(n===ah)return s.INT;if(n===Xi)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Or)return s.HALF_FLOAT;if(n===Rf)return s.ALPHA;if(n===Cf)return s.RGB;if(n===xn)return s.RGBA;if(n===If)return s.LUMINANCE;if(n===Lf)return s.LUMINANCE_ALPHA;if(n===Ls)return s.DEPTH_COMPONENT;if(n===Ns)return s.DEPTH_STENCIL;if(n===ch)return s.RED;if(n===hh)return s.RED_INTEGER;if(n===Pf)return s.RG;if(n===uh)return s.RG_INTEGER;if(n===fh)return s.RGBA_INTEGER;if(n===ka||n===za||n===Ua||n===Fa)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===Jl)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===dc||n===pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Df||n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Dc=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},vn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pv={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ge,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:Dv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends Ei{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=new kc,m=e.getContextAttributes(),x=null,_=null,y=[],v=[],S=new ht,M=null,T=new Ce;T.viewport=new ne;let R=new Ce;R.viewport=new ne;let w=[T,R],b=new Dc,I=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=y[Z];return J===void 0&&(J=new _r,y[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=y[Z];return J===void 0&&(J=new _r,y[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=y[Z];return J===void 0&&(J=new _r,y[Z]=J),J.getHandSpace()};function k(Z){let J=v.indexOf(Z.inputSource);if(J===-1)return;let dt=y[J];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,c||a),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",G);for(let Z=0;Z<y.length;Z++){let J=v[Z];J!==null&&(v[Z]=null,y[Z].disconnect(J))}I=null,C=null,g.reset(),t.setRenderTarget(x),d=null,f=null,u=null,i=null,_=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",N),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(S),i.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ln(d.framebufferWidth,d.framebufferHeight,{format:xn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,dt=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?Ns:Ls,dt=m.stencil?Fs:Xi);let at={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(at),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ln(f.textureWidth,f.textureHeight,{format:xn,type:oi,depthTexture:new Ya(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Z){for(let J=0;J<Z.removed.length;J++){let dt=Z.removed[J],Y=v.indexOf(dt);Y>=0&&(v[Y]=null,y[Y].disconnect(dt))}for(let J=0;J<Z.added.length;J++){let dt=Z.added[J],Y=v.indexOf(dt);if(Y===-1){for(let pt=0;pt<y.length;pt++)if(pt>=v.length){v.push(dt),Y=pt;break}else if(v[pt]===null){v[pt]=dt,Y=pt;break}if(Y===-1)break}let at=y[Y];at&&at.connect(dt)}}let z=new D,H=new D;function P(Z,J,dt){z.setFromMatrixPosition(J.matrixWorld),H.setFromMatrixPosition(dt.matrixWorld);let Y=z.distanceTo(H),at=J.projectionMatrix.elements,pt=dt.projectionMatrix.elements,St=at[14]/(at[10]-1),X=at[14]/(at[10]+1),lt=(at[9]+1)/at[5],Ut=(at[9]-1)/at[5],U=(at[8]-1)/at[0],le=(pt[8]+1)/pt[0],Nt=St*U,Kt=St*le,kt=Y/(-U+le),pe=kt*-U;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(pe),Z.translateZ(kt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),at[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let zt=St+kt,L=X+kt,E=Nt-pe,V=Kt+(Y-pe),tt=lt*X/L*zt,nt=Ut*X/L*zt;Z.projectionMatrix.makePerspective(E,V,tt,nt,zt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let J=Z.near,dt=Z.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),b.near=R.near=T.near=J,b.far=R.far=T.far=dt,(I!==b.near||C!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,C=b.far),T.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,b.layers.mask=T.layers.mask|R.layers.mask;let Y=Z.parent,at=b.cameras;j(b,Y);for(let pt=0;pt<at.length;pt++)j(at[pt],Y);at.length===2?P(b,T,R):b.projectionMatrix.copy(T.projectionMatrix),it(Z,b,Y)};function it(Z,J,dt){dt===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=yc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let ft=null;function Pt(Z,J){if(h=J.getViewerPose(c||a),p=J,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Y=!1;dt.length!==b.cameras.length&&(b.cameras.length=0,Y=!0);for(let pt=0;pt<dt.length;pt++){let St=dt[pt],X=null;if(d!==null)X=d.getViewport(St);else{let Ut=u.getViewSubImage(f,St);X=Ut.viewport,pt===0&&(t.setRenderTargetTextures(_,Ut.colorTexture,f.ignoreDepthValues?void 0:Ut.depthStencilTexture),t.setRenderTarget(_))}let lt=w[pt];lt===void 0&&(lt=new Ce,lt.layers.enable(pt),lt.viewport=new ne,w[pt]=lt),lt.matrix.fromArray(St.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(St.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(X.x,X.y,X.width,X.height),pt===0&&(b.matrix.copy(lt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Y===!0&&b.cameras.push(lt)}let at=i.enabledFeatures;if(at&&at.includes("depth-sensing")){let pt=u.getDepthInformation(dt[0]);pt&&pt.isValid&&pt.texture&&g.init(t,pt,i.renderState)}}for(let dt=0;dt<y.length;dt++){let Y=v[dt],at=y[dt];Y!==null&&at!==void 0&&at.update(Y,J,c||a)}ft&&ft(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let jt=new Of;jt.setAnimationLoop(Pt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}},Oi=new Pn,zv=new Xt;function Uv(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Nf(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,_,y,v){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,_,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ke&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ke&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=t.get(x),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Oi.copy(v),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Oi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,_,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,_){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ke&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let _=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fv(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(p(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(f(_),r[_.id]=M)}function h(_){let y=u();_.__bindingPointIndex=y;let v=s.createBuffer(),S=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],v=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,T=v.length;M<T;M++){let R=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,b=R.length;w<b;w++){let I=R[w];if(d(I,M,w,S)===!0){let C=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],N=0;for(let G=0;G<k.length;G++){let z=k[G],H=g(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,C+N,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,y,v,S){let M=_.value,T=y+"_"+v;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let R=S[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return S[T]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let T=0,R=y.length;T<R;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,I=w.length;b<I;b++){let C=w[b],k=Array.isArray(C.value)?C.value:[C.value];for(let N=0,G=k.length;N<G;N++){let z=k[N],H=g(z),P=v%S,j=P%H.boundary,it=P+j;v+=j,it!==0&&S-it<H.storage&&(v+=S-it),C.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=H.storage}}}let M=v%S;return M>0&&(v+=S-M),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function x(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:x}}var Vs=class{constructor(t={}){let{canvas:e=Hp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),m=null,x=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=wi,this.toneMappingExposure=1;let v=this,S=!1,M=0,T=0,R=null,w=-1,b=null,I=new ne,C=new ne,k=null,N=new Dt(0),G=0,z=e.width,H=e.height,P=1,j=null,it=null,ft=new ne(0,0,z,H),Pt=new ne(0,0,z,H),jt=!1,Z=new Ar,J=!1,dt=!1,Y=new Xt,at=new Xt,pt=new D,St=new ne,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Ut(){return R===null?P:1}let U=n;function le(A,O){return e.getContext(A,O)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let O="webgl2";if(U=le(O,A),U===null)throw le(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Nt,Kt,kt,pe,zt,L,E,V,tt,nt,Q,It,mt,Mt,te,st,bt,Ft,Ot,wt,Qt,qt,fe,F;function ut(){Nt=new Qg(U),Nt.init(),qt=new Lv(U,Nt),Kt=new qg(U,Nt,t,qt),kt=new Rv(U,Nt),Kt.reverseDepthBuffer&&f&&kt.buffers.depth.setReversed(!0),pe=new nx(U),zt=new mv,L=new Iv(U,Nt,kt,zt,Kt,qt,pe),E=new Kg(v),V=new jg(v),tt=new cm(U),fe=new $g(U,tt),nt=new tx(U,tt,pe,fe),Q=new sx(U,nt,tt,pe),Ot=new ix(U,Kt,L),st=new Yg(zt),It=new pv(v,E,V,Nt,Kt,fe,st),mt=new Uv(v,zt),Mt=new xv,te=new wv(Nt),Ft=new Wg(v,E,V,kt,Q,d,l),bt=new Tv(v,Q,Kt),F=new Fv(U,pe,Kt,kt),wt=new Xg(U,Nt,pe),Qt=new ex(U,Nt,pe),pe.programs=It.programs,v.capabilities=Kt,v.extensions=Nt,v.properties=zt,v.renderLists=Mt,v.shadowMap=bt,v.state=kt,v.info=pe}ut();let K=new zc(v,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(A){A!==void 0&&(P=A,this.setSize(z,H,!1))},this.getSize=function(A){return A.set(z,H)},this.setSize=function(A,O,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,H=O,e.width=Math.floor(A*P),e.height=Math.floor(O*P),W===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(z*P,H*P).floor()},this.setDrawingBufferSize=function(A,O,W){z=A,H=O,P=W,e.width=Math.floor(A*W),e.height=Math.floor(O*W),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,O,W,$){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,O,W,$),kt.viewport(I.copy(ft).multiplyScalar(P).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,O,W,$){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,O,W,$),kt.scissor(C.copy(Pt).multiplyScalar(P).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){kt.setScissorTest(jt=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(A=!0,O=!0,W=!0){let $=0;if(A){let B=!1;if(R!==null){let rt=R.texture.format;B=rt===fh||rt===uh||rt===hh}if(B){let rt=R.texture.type,vt=rt===oi||rt===Xi||rt===Er||rt===Fs||rt===oh||rt===lh,At=Ft.getClearColor(),Rt=Ft.getClearAlpha(),Bt=At.r,Wt=At.g,Ct=At.b;vt?(p[0]=Bt,p[1]=Wt,p[2]=Ct,p[3]=Rt,U.clearBufferuiv(U.COLOR,0,p)):(g[0]=Bt,g[1]=Wt,g[2]=Ct,g[3]=Rt,U.clearBufferiv(U.COLOR,0,g))}else $|=U.COLOR_BUFFER_BIT}O&&($|=U.DEPTH_BUFFER_BIT),W&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Mt.dispose(),te.dispose(),zt.dispose(),E.dispose(),V.dispose(),Q.dispose(),fe.dispose(),F.dispose(),It.dispose(),K.dispose(),K.removeEventListener("sessionstart",Zh),K.removeEventListener("sessionend",Jh),Di.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=pe.autoReset,O=bt.enabled,W=bt.autoUpdate,$=bt.needsUpdate,B=bt.type;ut(),pe.autoReset=A,bt.enabled=O,bt.autoUpdate=W,bt.needsUpdate=$,bt.type=B}function xt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){let O=A.target;O.removeEventListener("dispose",Gt),be(O)}function be(A){Oe(A),zt.remove(A)}function Oe(A){let O=zt.get(A).programs;O!==void 0&&(O.forEach(function(W){It.releaseProgram(W)}),A.isShaderMaterial&&It.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,W,$,B,rt){O===null&&(O=X);let vt=B.isMesh&&B.matrixWorld.determinant()<0,At=Gd(A,O,W,$,B);kt.setMaterial($,vt);let Rt=W.index,Bt=1;if($.wireframe===!0){if(Rt=nt.getWireframeAttribute(W),Rt===void 0)return;Bt=2}let Wt=W.drawRange,Ct=W.attributes.position,ie=Wt.start*Bt,de=(Wt.start+Wt.count)*Bt;rt!==null&&(ie=Math.max(ie,rt.start*Bt),de=Math.min(de,(rt.start+rt.count)*Bt)),Rt!==null?(ie=Math.max(ie,0),de=Math.min(de,Rt.count)):Ct!=null&&(ie=Math.max(ie,0),de=Math.min(de,Ct.count));let me=de-ie;if(me<0||me===1/0)return;fe.setup(B,$,At,W,Rt);let Qe,re=wt;if(Rt!==null&&(Qe=tt.get(Rt),re=Qt,re.setIndex(Qe)),B.isMesh)$.wireframe===!0?(kt.setLineWidth($.wireframeLinewidth*Ut()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(B.isLine){let Lt=$.linewidth;Lt===void 0&&(Lt=1),kt.setLineWidth(Lt*Ut()),B.isLineSegments?re.setMode(U.LINES):B.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else B.isPoints?re.setMode(U.POINTS):B.isSprite&&re.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)re.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))re.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Lt=B._multiDrawStarts,Jn=B._multiDrawCounts,ae=B._multiDrawCount,Sn=Rt?tt.get(Rt).bytesPerElement:1,fs=zt.get($).currentProgram.getUniforms();for(let rn=0;rn<ae;rn++)fs.setValue(U,"_gl_DrawID",rn),re.render(Lt[rn]/Sn,Jn[rn])}else if(B.isInstancedMesh)re.renderInstances(ie,me,B.count);else if(W.isInstancedBufferGeometry){let Lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Jn=Math.min(W.instanceCount,Lt);re.renderInstances(ie,me,Jn)}else re.render(ie,me)};function ce(A,O,W){A.transparent===!0&&A.side===ue&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,ia(A,O,W),A.side=Si,A.needsUpdate=!0,ia(A,O,W),A.side=ue):ia(A,O,W)}this.compile=function(A,O,W=null){W===null&&(W=A),x=te.get(W),x.init(O),y.push(x),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(x.pushLight(B),B.castShadow&&x.pushShadow(B))}),A!==W&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(x.pushLight(B),B.castShadow&&x.pushShadow(B))}),x.setupLights();let $=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let rt=B.material;if(rt)if(Array.isArray(rt))for(let vt=0;vt<rt.length;vt++){let At=rt[vt];ce(At,W,B),$.add(At)}else ce(rt,W,B),$.add(rt)}),y.pop(),x=null,$},this.compileAsync=function(A,O,W=null){let $=this.compile(A,O,W);return new Promise(B=>{function rt(){if($.forEach(function(vt){zt.get(vt).currentProgram.isReady()&&$.delete(vt)}),$.size===0){B(A);return}setTimeout(rt,10)}Nt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let wn=null;function Zn(A){wn&&wn(A)}function Zh(){Di.stop()}function Jh(){Di.start()}let Di=new Of;Di.setAnimationLoop(Zn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(A){wn=A,K.setAnimationLoop(A),A===null?Di.stop():Di.start()},K.addEventListener("sessionstart",Zh),K.addEventListener("sessionend",Jh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,R),x=te.get(A,y.length),x.init(O),y.push(x),at.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Z.setFromProjectionMatrix(at),dt=this.localClippingEnabled,J=st.init(this.clippingPlanes,dt),m=Mt.get(A,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&qo(rt,O,-1/0,v.sortObjects)}qo(A,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(j,it),lt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,lt&&Ft.addToRenderList(m,A),this.info.render.frame++,J===!0&&st.beginShadows();let W=x.state.shadowsArray;bt.render(W,A,O),J===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,B=m.transmissive;if(x.setupLights(),O.isArrayCamera){let rt=O.cameras;if(B.length>0)for(let vt=0,At=rt.length;vt<At;vt++){let Rt=rt[vt];Qh($,B,A,Rt)}lt&&Ft.render(A);for(let vt=0,At=rt.length;vt<At;vt++){let Rt=rt[vt];jh(m,A,Rt,Rt.viewport)}}else B.length>0&&Qh($,B,A,O),lt&&Ft.render(A),jh(m,A,O);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,O),fe.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(x=y[y.length-1],J===!0&&st.setGlobalState(v.clippingPlanes,x.state.camera)):x=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function qo(A,O,W,$){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){$&&St.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);let vt=Q.update(A),At=A.material;At.visible&&m.push(A,vt,At,W,St.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){let vt=Q.update(A),At=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),St.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),St.copy(vt.boundingSphere.center)),St.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(At)){let Rt=vt.groups;for(let Bt=0,Wt=Rt.length;Bt<Wt;Bt++){let Ct=Rt[Bt],ie=At[Ct.materialIndex];ie&&ie.visible&&m.push(A,vt,ie,W,St.z,Ct)}}else At.visible&&m.push(A,vt,At,W,St.z,null)}}let rt=A.children;for(let vt=0,At=rt.length;vt<At;vt++)qo(rt[vt],O,W,$)}function jh(A,O,W,$){let B=A.opaque,rt=A.transmissive,vt=A.transparent;x.setupLightsView(W),J===!0&&st.setGlobalState(v.clippingPlanes,W),$&&kt.viewport(I.copy($)),B.length>0&&na(B,O,W),rt.length>0&&na(rt,O,W),vt.length>0&&na(vt,O,W),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Qh(A,O,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[$.id]===void 0&&(x.state.transmissionRenderTarget[$.id]=new ln(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Or:oi,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let rt=x.state.transmissionRenderTarget[$.id],vt=$.viewport||I;rt.setSize(vt.z,vt.w);let At=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(N),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),lt&&Ft.render(W);let Rt=v.toneMapping;v.toneMapping=wi;let Bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),x.setupLightsView($),J===!0&&st.setGlobalState(v.clippingPlanes,$),na(A,W,$),L.updateMultisampleRenderTarget(rt),L.updateRenderTargetMipmap(rt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ct=0,ie=O.length;Ct<ie;Ct++){let de=O[Ct],me=de.object,Qe=de.geometry,re=de.material,Lt=de.group;if(re.side===ue&&me.layers.test($.layers)){let Jn=re.side;re.side=ke,re.needsUpdate=!0,tu(me,W,$,Qe,re,Lt),re.side=Jn,re.needsUpdate=!0,Wt=!0}}Wt===!0&&(L.updateMultisampleRenderTarget(rt),L.updateRenderTargetMipmap(rt))}v.setRenderTarget(At),v.setClearColor(N,G),Bt!==void 0&&($.viewport=Bt),v.toneMapping=Rt}function na(A,O,W){let $=O.isScene===!0?O.overrideMaterial:null;for(let B=0,rt=A.length;B<rt;B++){let vt=A[B],At=vt.object,Rt=vt.geometry,Bt=$===null?vt.material:$,Wt=vt.group;At.layers.test(W.layers)&&tu(At,O,W,Rt,Bt,Wt)}}function tu(A,O,W,$,B,rt){A.onBeforeRender(v,O,W,$,B,rt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,O,W,$,A,rt),B.transparent===!0&&B.side===ue&&B.forceSinglePass===!1?(B.side=ke,B.needsUpdate=!0,v.renderBufferDirect(W,O,$,B,A,rt),B.side=Si,B.needsUpdate=!0,v.renderBufferDirect(W,O,$,B,A,rt),B.side=ue):v.renderBufferDirect(W,O,$,B,A,rt),A.onAfterRender(v,O,W,$,B,rt)}function ia(A,O,W){O.isScene!==!0&&(O=X);let $=zt.get(A),B=x.state.lights,rt=x.state.shadowsArray,vt=B.state.version,At=It.getParameters(A,B.state,rt,O,W),Rt=It.getProgramCacheKey(At),Bt=$.programs;$.environment=A.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(A.isMeshStandardMaterial?V:E).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",Gt),Bt=new Map,$.programs=Bt);let Wt=Bt.get(Rt);if(Wt!==void 0){if($.currentProgram===Wt&&$.lightsStateVersion===vt)return nu(A,At),Wt}else At.uniforms=It.getUniforms(A),A.onBeforeCompile(At,v),Wt=It.acquireProgram(At,Rt),Bt.set(Rt,Wt),$.uniforms=At.uniforms;let Ct=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ct.clippingPlanes=st.uniform),nu(A,At),$.needsLights=$d(A),$.lightsStateVersion=vt,$.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=Wt,$.uniformsList=null,Wt}function eu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ds.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function nu(A,O){let W=zt.get(A);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Gd(A,O,W,$,B){O.isScene!==!0&&(O=X),L.resetTextureUnits();let rt=O.fog,vt=$.isMeshStandardMaterial?O.environment:null,At=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xs,Rt=($.isMeshStandardMaterial?V:E).get($.envMap||vt),Bt=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ct=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,de=!!W.morphAttributes.color,me=wi;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(me=v.toneMapping);let Qe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=Qe!==void 0?Qe.length:0,Lt=zt.get($),Jn=x.state.lights;if(J===!0&&(dt===!0||A!==b)){let mn=A===b&&$.id===w;st.setState($,A,mn)}let ae=!1;$.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Jn.state.version||Lt.outputColorSpace!==At||B.isBatchedMesh&&Lt.batching===!1||!B.isBatchedMesh&&Lt.batching===!0||B.isBatchedMesh&&Lt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Lt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Lt.instancing===!1||!B.isInstancedMesh&&Lt.instancing===!0||B.isSkinnedMesh&&Lt.skinning===!1||!B.isSkinnedMesh&&Lt.skinning===!0||B.isInstancedMesh&&Lt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Lt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Lt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Lt.instancingMorph===!1&&B.morphTexture!==null||Lt.envMap!==Rt||$.fog===!0&&Lt.fog!==rt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==st.numPlanes||Lt.numIntersection!==st.numIntersection)||Lt.vertexAlphas!==Bt||Lt.vertexTangents!==Wt||Lt.morphTargets!==Ct||Lt.morphNormals!==ie||Lt.morphColors!==de||Lt.toneMapping!==me||Lt.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Lt.__version=$.version);let Sn=Lt.currentProgram;ae===!0&&(Sn=ia($,O,B));let fs=!1,rn=!1,lr=!1,ge=Sn.getUniforms(),Vn=Lt.uniforms;if(kt.useProgram(Sn.program)&&(fs=!0,rn=!0,lr=!0),$.id!==w&&(w=$.id,rn=!0),fs||b!==A){kt.buffers.depth.getReversed()?(Y.copy(A.projectionMatrix),Gp(Y),Wp(Y),ge.setValue(U,"projectionMatrix",Y)):ge.setValue(U,"projectionMatrix",A.projectionMatrix),ge.setValue(U,"viewMatrix",A.matrixWorldInverse);let di=ge.map.cameraPosition;di!==void 0&&di.setValue(U,pt.setFromMatrixPosition(A.matrixWorld)),Kt.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ge.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,rn=!0,lr=!0)}if(B.isSkinnedMesh){ge.setOptional(U,B,"bindMatrix"),ge.setOptional(U,B,"bindMatrixInverse");let mn=B.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),ge.setValue(U,"boneTexture",mn.boneTexture,L))}B.isBatchedMesh&&(ge.setOptional(U,B,"batchingTexture"),ge.setValue(U,"batchingTexture",B._matricesTexture,L),ge.setOptional(U,B,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",B._indirectTexture,L),ge.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",B._colorsTexture,L));let cr=W.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&Ot.update(B,W,Sn),(rn||Lt.receiveShadow!==B.receiveShadow)&&(Lt.receiveShadow=B.receiveShadow,ge.setValue(U,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Vn.envMap.value=Rt,Vn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Vn.envMapIntensity.value=O.environmentIntensity),rn&&(ge.setValue(U,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&Wd(Vn,lr),rt&&$.fog===!0&&mt.refreshFogUniforms(Vn,rt),mt.refreshMaterialUniforms(Vn,$,P,H,x.state.transmissionRenderTarget[A.id]),Ds.upload(U,eu(Lt),Vn,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ds.upload(U,eu(Lt),Vn,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ge.setValue(U,"center",B.center),ge.setValue(U,"modelViewMatrix",B.modelViewMatrix),ge.setValue(U,"normalMatrix",B.normalMatrix),ge.setValue(U,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let mn=$.uniformsGroups;for(let di=0,pi=mn.length;di<pi;di++){let iu=mn[di];F.update(iu,Sn),F.bind(iu,Sn)}}return Sn}function Wd(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function $d(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,O,W){zt.get(A.texture).__webglTexture=O,zt.get(A.depthTexture).__webglTexture=W;let $=zt.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let W=zt.get(A);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,W=0){R=A,M=O,T=W;let $=!0,B=null,rt=!1,vt=!1;if(A){let Rt=zt.get(A);if(Rt.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Rt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Rt.__hasExternalTextures)L.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ct=A.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&zt.has(Ct)&&(A.width!==Ct.image.width||A.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}let Bt=A.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(vt=!0);let Wt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?B=Wt[O][W]:B=Wt[O],rt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?B=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[W]:B=Wt,I.copy(A.viewport),C.copy(A.scissor),k=A.scissorTest}else I.copy(ft).multiplyScalar(P).floor(),C.copy(Pt).multiplyScalar(P).floor(),k=jt;if(kt.bindFramebuffer(U.FRAMEBUFFER,B)&&$&&kt.drawBuffers(A,B),kt.viewport(I),kt.scissor(C),kt.setScissorTest(k),rt){let Rt=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,W)}else if(vt){let Rt=zt.get(A.texture),Bt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.__webglTexture,W||0,Bt)}w=-1},this.readRenderTargetPixels=function(A,O,W,$,B,rt,vt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){kt.bindFramebuffer(U.FRAMEBUFFER,At);try{let Rt=A.texture,Bt=Rt.format,Wt=Rt.type;if(!Kt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-$&&W>=0&&W<=A.height-B&&U.readPixels(O,W,$,B,qt.convert(Bt),qt.convert(Wt),rt)}finally{let Rt=R!==null?zt.get(R).__webglFramebuffer:null;kt.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,O,W,$,B,rt,vt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){let Rt=A.texture,Bt=Rt.format,Wt=Rt.type;if(!Kt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-$&&W>=0&&W<=A.height-B){kt.bindFramebuffer(U.FRAMEBUFFER,At);let Ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),U.readPixels(O,W,$,B,qt.convert(Bt),qt.convert(Wt),0);let ie=R!==null?zt.get(R).__webglFramebuffer:null;kt.bindFramebuffer(U.FRAMEBUFFER,ie);let de=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Vp(U,de,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(Ct),U.deleteSync(de),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,W=0){A.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);let $=Math.pow(2,-W),B=Math.floor(A.image.width*$),rt=Math.floor(A.image.height*$),vt=O!==null?O.x:0,At=O!==null?O.y:0;L.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,vt,At,B,rt),kt.unbindTexture()},this.copyTextureToTexture=function(A,O,W=null,$=null,B=0){A.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let rt,vt,At,Rt,Bt,Wt,Ct,ie,de,me=A.isCompressedTexture?A.mipmaps[B]:A.image;W!==null?(rt=W.max.x-W.min.x,vt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Rt=W.min.x,Bt=W.min.y,Wt=W.isBox3?W.min.z:0):(rt=me.width,vt=me.height,At=me.depth||1,Rt=0,Bt=0,Wt=0),$!==null?(Ct=$.x,ie=$.y,de=$.z):(Ct=0,ie=0,de=0);let Qe=qt.convert(O.format),re=qt.convert(O.type),Lt;O.isData3DTexture?(L.setTexture3D(O,0),Lt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),Lt=U.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),Lt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Jn=U.getParameter(U.UNPACK_ROW_LENGTH),ae=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Sn=U.getParameter(U.UNPACK_SKIP_PIXELS),fs=U.getParameter(U.UNPACK_SKIP_ROWS),rn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Bt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wt);let lr=A.isDataArrayTexture||A.isData3DTexture,ge=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Vn=zt.get(A),cr=zt.get(O),mn=zt.get(Vn.__renderTarget),di=zt.get(cr.__renderTarget);kt.bindFramebuffer(U.READ_FRAMEBUFFER,mn.__webglFramebuffer),kt.bindFramebuffer(U.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let pi=0;pi<At;pi++)lr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,B,Wt+pi),A.isDepthTexture?(ge&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(O).__webglTexture,B,de+pi),U.blitFramebuffer(Rt,Bt,rt,vt,Ct,ie,rt,vt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ge?U.copyTexSubImage3D(Lt,B,Ct,ie,de+pi,Rt,Bt,rt,vt):U.copyTexSubImage2D(Lt,B,Ct,ie,de+pi,Rt,Bt,rt,vt);kt.bindFramebuffer(U.READ_FRAMEBUFFER,null),kt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ge?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Lt,B,Ct,ie,de,rt,vt,At,Qe,re,me.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,B,Ct,ie,de,rt,vt,At,Qe,me.data):U.texSubImage3D(Lt,B,Ct,ie,de,rt,vt,At,Qe,re,me):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,B,Ct,ie,rt,vt,Qe,re,me.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,B,Ct,ie,me.width,me.height,Qe,me.data):U.texSubImage2D(U.TEXTURE_2D,B,Ct,ie,rt,vt,Qe,re,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,Jn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Sn),U.pixelStorei(U.UNPACK_SKIP_ROWS,fs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,rn),B===0&&O.generateMipmaps&&U.generateMipmap(Lt),kt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,W=null,$=null,B=0){return A.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,A=arguments[2],O=arguments[3],B=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,W,$,B)},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),kt.unbindTexture()},this.resetState=function(){M=0,T=0,R=null,kt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Ka=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cn=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var of=new D,lf=new ne,cf=new ne,Nv=new D,hf=new Xt,Ra=new D,Al=new Ke,uf=new Xt,Rl=new Ga,Za=class extends _t{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ke),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(i),t.ray.intersectsSphere(Al)!==!1&&(uf.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(uf),!(this.boundingBox!==null&&Rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;lf.fromBufferAttribute(i.attributes.skinIndex,t),cf.fromBufferAttribute(i.attributes.skinWeight,t),of.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=cf.getComponent(r);if(a!==0){let o=lf.getComponent(r);hf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Nv.copy(of).applyMatrix4(hf),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gs=class extends Ge{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ye,h=Ye,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=new Xt,Ov=new Xt,Ja=class s{constructor(t=[],e=[]){this.uuid=ji(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ov;ff.multiplyMatrices(o,e[r]),ff.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Gs(e,t,t,xn,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Rr),this.bones.push(a),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},Dn=class extends Se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new Xt,df=new Xt,Ca=[],pf=new Wn,Bv=new Xt,mr=new _t,gr=new Ke,Ai=class extends _t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),pf.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ke),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),gr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,As),df.multiplyMatrices(n,As),mr.matrixWorld=df,mr.raycast(t,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(i*this.count),i,this.count,ch,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ja=class extends Ge{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Ye,this.minFilter=Ye,this.generateMipmaps=!1,this.needsUpdate=!0}};var $n=class extends Ge{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ht:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,i=[],r=[],a=[],o=new D,l=new Xt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ve(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ve(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cr=class extends _n{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends Cr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Ia=new D,Cl=new mh,Il=new mh,Ll=new mh,Fc=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ia.subVectors(i[0],i[1]).add(i[0]),c=Ia);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ia.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Cl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,g,m),Il.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,g,m),Ll.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Il.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ll.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Cl.calc(l),Il.calc(l),Ll.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Hv(s,t){let e=1-s;return e*e*t}function Vv(s,t){return 2*(1-s)*s*t}function Gv(s,t){return s*s*t}function Mr(s,t,e,n){return Hv(s,t)+Vv(s,e)+Gv(s,n)}function Wv(s,t){let e=1-s;return e*e*e*t}function $v(s,t){let e=1-s;return 3*e*e*s*t}function Xv(s,t){return 3*(1-s)*s*s*t}function qv(s,t){return s*s*s*t}function br(s,t,e,n,i){return Wv(s,t)+$v(s,e)+Xv(s,n)+qv(s,i)}var Qa=class extends _n{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,i.x,r.x,a.x,o.x),br(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nc=class extends _n{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,i.x,r.x,a.x,o.x),br(t,i.y,r.y,a.y,o.y),br(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends _n{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends _n{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends _n{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,i.x,r.x,a.x),Mr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends _n{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,i.x,r.x,a.x),Mr(t,i.y,r.y,a.y),Mr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(mf(o,l.x,c.x,h.x,u.x),mf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}},gf=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:Fc,CubicBezierCurve:Qa,CubicBezierCurve3:Nc,EllipseCurve:Cr,LineCurve:to,LineCurve3:Oc,QuadraticBezierCurve:eo,QuadraticBezierCurve3:Bc,SplineCurve:no}),Hc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new gf[i.type]().fromJSON(i))}return this}},io=class extends Hc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new eo(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Qa(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Cr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ri=class s extends Ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ir=class s extends Ie{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],m=n/2,x=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function _(){let v=new D,S=new D,M=0,T=(e-t)/n;for(let R=0;R<=r;R++){let w=[],b=R/r,I=b*(e-t)+t;for(let C=0;C<=i;C++){let k=C/i,N=k*l+o,G=Math.sin(N),z=Math.cos(N);S.x=I*G,S.y=-b*n+m,S.z=I*z,u.push(S.x,S.y,S.z),v.set(G,T,z).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-b),w.push(p++)}g.push(w)}for(let R=0;R<i;R++)for(let w=0;w<r;w++){let b=g[w][R],I=g[w+1][R],C=g[w+1][R+1],k=g[w][R+1];(t>0||w!==0)&&(h.push(b,I,k),M+=3),(e>0||w!==r-1)&&(h.push(I,C,k),M+=3)}c.addGroup(x,M,0),x+=M}function y(v){let S=p,M=new ht,T=new D,R=0,w=v===!0?t:e,b=v===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),p++;let I=p;for(let C=0;C<=i;C++){let N=C/i*l+o,G=Math.cos(N),z=Math.sin(N);T.x=w*z,T.y=m*b,T.z=w*G,u.push(T.x,T.y,T.z),f.push(0,b,0),M.x=G*.5+.5,M.y=z*.5*b+.5,d.push(M.x,M.y),p++}for(let C=0;C<i;C++){let k=S+C,N=I+C;v===!0?h.push(N,N+1,k):h.push(N+1,N,k),R+=3}c.addGroup(x,R,v===!0?1:2),x+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vc=class s extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new D,v=new D,S=new D;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],v),d(e[M+2],S),l(y,v,S,_)}function l(_,y,v,S){let M=S+1,T=[];for(let R=0;R<=M;R++){T[R]=[];let w=_.clone().lerp(v,R/M),b=y.clone().lerp(v,R/M),I=M-R;for(let C=0;C<=I;C++)C===0&&R===M?T[R][C]=w:T[R][C]=w.clone().lerp(b,C/I)}for(let R=0;R<M;R++)for(let w=0;w<2*(M-R)-1;w++){let b=Math.floor(w/2);w%2===0?(f(T[R][b+1]),f(T[R+1][b]),f(T[R][b])):(f(T[R][b+1]),f(T[R+1][b+1]),f(T[R+1][b]))}}function c(_){let y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new D;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,S=x(_)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],S=a[_+4],M=Math.max(y,v,S),T=Math.min(y,v,S);M>.9&&T<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let _=new D,y=new D,v=new D,S=new D,M=new ht,T=new ht,R=new ht;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),M.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),S.copy(_).add(y).add(v).divideScalar(3);let I=m(S);g(M,b+0,_,I),g(T,b+2,y,I),g(R,b+4,v,I)}}function g(_,y,v,S){S<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Lr=class extends io{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new io().fromJSON(i))}return this}},Yv={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Wf(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=Qv(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Pr(r,a,e,o,l,d,0),a}};function Wf(s,t,e,n,i){let r,a;if(i===h1(s,t,e,n)>0)for(r=t;r<e;r+=n)a=xf(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=xf(r,s[r],s[r+1],a);return a&&go(a,a.next)&&(kr(a),a=a.next),a}function qi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(go(e,e.next)||_e(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&s1(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Zv(s,n,i,r):Kv(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),kr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Jv(qi(s),t,e),Pr(s,t,e,n,i,r,2)):a===2&&jv(s,t,e,n,i,r):Pr(qi(s),t,e,n,i,r,1);break}}}function Kv(s){let t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=i>r?i>a?i:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Cs(i,o,r,l,a,c,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zv(s,t,e,n){let i=s.prev,r=s,a=s.next;if(_e(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,p=h<u?h<f?h:f:u<f?u:f,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,x=Gc(d,p,t,e,n),_=Gc(g,m,t,e,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=x&&v&&v.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Cs(o,h,l,u,c,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=g&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Cs(o,h,l,u,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Cs(o,h,l,u,c,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=g&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Cs(o,h,l,u,c,f,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Jv(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!go(i,r)&&$f(i,n,n.next,r)&&Dr(i,r)&&Dr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),kr(n),kr(n.next),n=s=r),n=n.next}while(n!==s);return qi(n)}function jv(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&o1(a,o)){let l=Xf(a,o);a=qi(a,a.next),l=qi(l,l.next),Pr(a,t,e,n,i,r,0),Pr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Qv(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Wf(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(a1(c));for(i.sort(t1),r=0;r<i.length;r++)e=e1(i[r],e);return e}function t1(s,t){return s.x-t.x}function e1(s,t){let e=n1(s,t);if(!e)return t;let n=Xf(e,s);return qi(n,n.next),qi(e,e.next)}function n1(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Cs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Dr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&i1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function i1(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function s1(s,t,e,n){let i=s;do i.z===0&&(i.z=Gc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,r1(i)}function r1(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Gc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function a1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Cs(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function o1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!l1(s,t)&&(Dr(s,t)&&Dr(t,s)&&c1(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||go(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function go(s,t){return s.x===t.x&&s.y===t.y}function $f(s,t,e,n){let i=Pa(_e(s,t,e)),r=Pa(_e(s,t,n)),a=Pa(_e(e,n,s)),o=Pa(_e(e,n,t));return!!(i!==r&&a!==o||i===0&&La(s,e,t)||r===0&&La(s,n,t)||a===0&&La(e,s,n)||o===0&&La(e,t,n))}function La(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Pa(s){return s>0?1:s<0?-1:0}function l1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$f(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Dr(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function c1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Xf(s,t){let e=new Wc(s.i,s.x,s.y),n=new Wc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xf(s,t,e,n){let i=new Wc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var wr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];vf(t),yf(n,t);let a=t.length;e.forEach(vf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,yf(n,e[l]);let o=Yv.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function yf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var so=class s extends Vc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var zr=class s extends Ie{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new D,p=new ht;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let x=r+m/n*a;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let g=0;g<i;g++){let m=g*(n+1);for(let x=0;x<n;x++){let _=x+m,y=_,v=_+n+1,S=_+n+2,M=_+1;o.push(y,v,M),o.push(v,S,M)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ro=class s extends Ie{constructor(t=new Lr([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(i,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;wr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){let _=p[m];wr.isClockWise(_)===!0&&(p[m]=_.reverse())}let g=wr.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){let _=p[m];d=d.concat(_)}for(let m=0,x=d.length;m<x;m++){let _=d[m];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,x=g.length;m<x;m++){let _=g[m],y=_[0]+u,v=_[1]+u,S=_[2]+u;n.push(y,v,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function u1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ci=class s extends Ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let _=[],y=x/n,v=0;x===0&&a===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let M=S/e;u.x=-t*Math.cos(i+M*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+M*r)*Math.sin(a+y*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(M+v,1-y),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let y=h[x][_+1],v=h[x][_],S=h[x+1][_],M=h[x+1][_+1];(x!==0||a>0)&&d.push(y,v,M),(x!==n-1||l<Math.PI)&&d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ao=class extends li{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Dt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ee=class extends li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ze=class extends li{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Da(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function f1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ws=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$c=class extends Ws{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case uu:r=t,o=2*e-n;break;case fu:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:a=t,l=2*n-e;break;case fu:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,_=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*g+.5*p,v=d*m-d*g;for(let S=0;S!==o;++S)r[S]=x*a[h+S]+_*a[c+S]+y*a[l+S]+v*a[u+S];return r}},Xc=class extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},qc=class extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case vc:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&f1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[f+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=vc;var Yi=class extends kn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Oa;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends kn{};Yc.prototype.ValueTypeName="color";var Kc=class extends kn{};Kc.prototype.ValueTypeName="number";var Zc=class extends Ws{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},oo=class extends kn{InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends kn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Oa;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends kn{};Jc.prototype.ValueTypeName="vector";var _f={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},jc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},d1=new jc,Ur=class{constructor(t){this.manager=t!==void 0?t:d1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qc=class extends Ur{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=_f.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Tr("img");function l(){h(),_f.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var lo=class extends Ur{constructor(t){super(t)}load(t,e,n,i){let r=new Ge,a=new Qc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Fr=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$s=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pl=new Xt,Mf=new D,bf=new D,co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mf),bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bf),e.updateMatrixWorld(),Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wf=new Xt,xr=new D,Dl=new D,th=class extends co{constructor(){super(new Ce(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(xr),Dl.copy(n.position),Dl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dl),n.updateMatrixWorld(),i.makeTranslation(-xr.x,-xr.y,-xr.z),wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf)}},ho=class extends Fr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},eh=class extends co{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new eh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ji=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gh="\\[\\]\\.:\\/",p1=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",m1="[^"+gh.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",xh),x1=/(WCOD+)?/.source.replace("WCOD",m1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),_1=new RegExp("^"+g1+x1+v1+y1+"$"),M1=["material","materials","bones","map"],nh=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(t){let e=_1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);M1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=nh;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Py=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Et=.03333333333333333,Qs=9.81,ts=.0125,yo=1.5,zn=.31,yh=s=>.0106+.0134/(1+Math.exp((s-13)/2.2)),ot=(s,t,e)=>s<t?t:s>e?e:s,hn=(s,t,e)=>s+(t-s)*e,q=(s,t,e=0)=>Math.sqrt(s*s+t*t+e*e),Hr=s=>1/(1+Math.exp(-s)),b1=s=>Math.atan2(s.vz,s.vx),Ne=(s,t)=>{let e=(s-t)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function w1(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.n=()=>Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e()),e}var Ks={b0:3.12,lnD:-1.61,a:.688,head:-.713,press:-.438,lane:-.182};function js(s,t){let e=Math.max(52.5-s,.3),n=q(e,t),i=Math.atan2(3.66*2*e,e*e+t*t-3.66*3.66);return{d:n,ang:i<0?i+Math.PI:i}}function qf(s,t,e=0,n=0,i=0){let{d:r,ang:a}=js(s,t);return ot(Hr(Ks.b0+Ks.lnD*Math.log(r)+Ks.a*a+Ks.head*e+Ks.press*n+Ks.lane*i),.005,.95)}var Zs=(s,t)=>{let e=q(52.5-s,t*.85);return .006+.02*((s+52.5)/(2*52.5))+.3*Math.exp(-e/13.5)*(.5+.5*Math.exp(-Math.abs(t)/13))},Br=(s,t)=>t?7.4:ot(8.4+s*.15,9,12.5),Js=(s,t)=>{let e=yo/ts;return Math.sqrt((t*t+e)*Math.exp(2*ts*s)-e)},S1=(s,t)=>{let e=yo/ts,n=(s*s+e)*Math.exp(-2*ts*t)-e;return n>0?Math.sqrt(n):0};function vh(s,t){let e=0,n=6;for(let i=0;i<n;i++){let r=S1(s,(i+.5)*t/n);if(r<.4)return 9;e+=t/n/r}return e}function E1(s,t,e,n,i,r){let a=t,o=0,l=0,c=0,h=0,u=1/50;for(;l<r&&h<5;){let f=q(a,e,o),d=1-yh(f)*f*u,p=-n*o,g=n*a;if(a=a*d+p*u,o=o*d+g*u,e=e*d-(Qs+i*a)*u,l+=a*u,s+=e*u,c+=o*u,h+=u,a<1)return{t:5,y:s,z:c}}return{t:h,y:s,z:c}}function Yf(s,t,e,n,i,r,a){let o=(e-s)/(t/n)+.5*Qs*(t/n),l=0;for(let c=0;c<5;c++){let h=E1(s,n,o,i,r,t);a&&(n=ot(n*(h.t/a),4,40)),o+=(e-h.y)/Math.max(h.t,.1),l=-Math.atan2(h.z,t)}return{vh:n,vy:o,an:l}}var T1=(s,t=0)=>(.8+.52*s-.0156*s*s)*(1-.36*t),Je={bk:.12,gku:-17,gkl:.05,tk:1.2,tw:.36,fw:1.8,pr:.0017,dr:.0026,ls:.008,st:-5,rn:.5,sh:.8,tr:.02,rx:.2,sv:-.08},A1=1.7,Vr=.77,R1=new Set(["pac","acc","agi","bal","str","jmp","sta","agg"]),Kf={GK:{GK:1,DEF:.22,MID:.2,FWD:.18},DEF:{GK:.18,DEF:1,MID:.86,FWD:.66},MID:{GK:.16,DEF:.84,MID:1,FWD:.92},FWD:{GK:.15,DEF:.62,MID:.88,FWD:1}},C1=()=>({touches:0,boxT:0,pass:0,passOk:0,fwd:0,fwdOk:0,longA:0,longOk:0,crossA:0,crossOk:0,thrA:0,thrOk:0,prog:0,f3:0,boxP:0,key:0,xa:0,assists:0,shots:0,sot:0,goals:0,xg:0,big:0,headS:0,drbA:0,dribbles:0,carry:0,carryD:0,progC:0,disp:0,mis:0,lost:0,tkA:0,tackles:0,past:0,inter:0,blk:0,clr:0,rec:0,press:0,pressW:0,duA:0,duW:0,aeA:0,aeW:0,fouls:0,fouled:0,yellow:0,red:0,off:0,dist:.001,hsr:.001,sprD:.001,spr:0,top:.001,saves:0,faced:0,conc:0,xgf:0,claim:0,heat:new Uint16Array(384),pos:[],def:[]}),xo=(s,t)=>q(52.5-s,t),Qi=(s,t)=>s>52.5-16.5&&Math.abs(t)<20.16,_h=class{constructor(t,e,n,i,r,a){this.x=.01,this.z=.01,this.vx=.01,this.vz=.01,this.yaw=.01,this.px_=.01,this.pz_=.01,this.pyaw=.01,this.tx=.01,this.tz=.01,this.want=.01,this.au=.01,this.aw=.01,this.acc=.01,this.turn=.01,this.sta=.999,this.cool=.01,this.stun=.01,this.think=.01,this.hold=.01,this.run=.01,this.runW=.01,this.drb=.01,this.inGoal=0,this.k=e,this.team=n,this.a=i,this.fit=r,this.gk=a.cat==="GK",this.tier=ot((a.px-20)/55,0,1),this.w0=(a.py-50)/50*34,this.cat=a.cat,this.label=a.label,this.vmax=Math.max(6.7,8.2+(i.pac-Vr)*3.8),this.amax=5.2+i.acc*3.4;let o=new Set((t.src?.styles||[]).map(l=>l.name));this.sweep=this.gk?ot(.3+.7*(i.gkPos-Vr)+(o.has("Rush Out")?.45:0)+(o.has("Footwork")?.1:0),.05,1):0,this.foot=t.foot,this.wf=t.wf,this.h=t.h,this.id=t.id,this.name=t.name,this.full=t.full,this.num=t.num,this.ovr=t.ovr,this.src=t.src,this.yellow=0,this.out=!1,this.down=!1,this.look=null,this.act=null,this.dive=null,this.slide=null,this.setTarget=null,this.hands=!1,this.plan=null,this.dx=null,this.dz=null,this.jumpAt=0,this.offT=.01,this.offX=null,this.offZ=null,this.ph=.01,this.pph=.01,this.bd=.01,this.tau=.01,this.hit=null,this.turnTo=null,this.jock=.01,this.lag=.01,this.space=.01,this.moveCd=.01,this.tk=null,this.move=null,this.duel=null,this.prS=-1,this.prT=-99.5,this.cx=.01,this.cz=.01,this.fast=!1,this.st=C1()}},tr=class{constructor(t){this.r=w1(t.seed??1),this.playTime=(t.minutes||6)*60,this.t=0,this.live=0,this.half=1,this.phase="dead",this.score=[0,0],this.events=[],this.outbox=[],this.shots=[],this.passes=[],this.control=null,this.level=t.level??1,this.ball={x:0,y:.11,z:0,vx:0,vy:0,vz:0,spin:0,top:0,knuckle:0,spell:0,spot:!1,owner:null,last:null,prevTouch:null,inNet:0,path:[]},this.teams=[t.home,t.away].map((e,n)=>this.makeTeam(e,n)),this.all=[...this.teams[0].players,...this.teams[1].players],this.restart({type:"kickoff",team:0,x:0,z:0},!0)}makeTeam(t,e){let n={i:e,name:t.name,side:e?-1:1,style:{press:.5,line:.5,width:.5,direct:.5,tempo:.5,...t.style},edge:t.edge||0,poss:0,lineU:-30,stats:{shots:0,sot:0,xg:0,pass:0,passOk:0,tackles:0,inter:0,corners:0,fouls:0,saves:0,yellow:0,red:0,off:0,dist:0,buildP:0,highD:0,f3T:0,wins:0}};return n.players=t.players.map((i,r)=>{let a=i.slot,o=(Kf[i.cat||a.cat]||Kf.MID)[a.cat],l={};for(let[u,f]of Object.entries(i.a))l[u]=ot(Vr+(f*(R1.has(u)?1:hn(.72,1,o))/100-Vr)*A1,.05,1.15);l.fit=o;let c=(a.px-50)*.8,h=(a.py-50)/50*34;return new _h(i,r,e,l,o,a)}),n.squad=n.players,n}get minute(){let t=this.playTime/2,e=(this.live-(this.half-1)*t)/t*45;return Math.min(Math.floor((this.half-1)*45+e)+1,this.half*45)}emit(t,e={}){let n={type:t,t:this.t,min:this.minute,...e};return this.events.push(n),this.outbox.push(n),n}U(t,e){return e*t.side}cut(t,e){let n=e.x-t.x,i=e.z-t.z,r=t.vmax*.93,a=e.vx*e.vx+e.vz*e.vz-r*r,o=n*e.vx+i*e.vz,l=n*n+i*i;return ot((a<-.01?(-o-Math.sqrt(Math.max(o*o-a*l,0)))/a:o<0?l/(-2*o):5)+Math.max(t.stun,0),0,5)}opp(t){return this.teams[1-t.i]}step(){let t=this.ball;this.t+=Et;for(let e of this.all)e.px_=e.x,e.pz_=e.z,e.pyaw=e.yaw,e.pph=e.ph;if(t.px=t.x,t.py=t.y,t.pz=t.z,this.phase==="over"){for(let e of this.all)this.steer(e,e.x,e.z,0);return}this.phase==="dead"?this.stepDead():(this.live+=Et,t.owner&&(this.teams[t.owner.team].poss+=Et)),this.predict(),this.shape();for(let e of this.teams)this.teamBrain(e);for(let e of this.all)e.out&&!(this.dead?.by===e&&this.phase==="dead"&&this.dead.t<2.8)&&this.steer(e,e.x*.4,-34-3.2,.42,null);t.owner&&this.phase==="live"&&this.ownerBrain(t.owner);for(let e of this.all)this.integrate(e);this.collide();for(let e=0;e<4;e++)this.part=(e+1)/4,this.ballStep(Et/4);if(this.phase==="live"&&(this.contests(),this.bounds()),this.phase==="live"&&this.live>=this.playTime/2*this.half&&!this.danger()&&this.endHalf(),(this.tick=(this.tick||0)+1)%6===0&&this.phase==="live")for(let e of this.all){if(e.out)continue;let n=this.teams[e.team],i=this.U(n,e.x),r=e.z*n.side;e.st.heat[ot((i+52.5)/(2*52.5)*24|0,0,23)*16+ot((r+34)/68*16|0,0,15)]++}}danger(){let t=this.ball;return this.live<this.playTime/2*this.half+6&&(t.shot||Math.abs(t.x)>34)}endHalf(){if(this.half===1){this.half=2,this.emit("half");for(let t of this.teams)t.side*=-1;for(let t of this.all)t.sta=Math.min(1,t.sta+.12);this.live=this.playTime/2,this.restart({type:"kickoff",team:1,x:0,z:0},!0)}else this.phase="over",this.ball.owner=null,this.emit("full")}predict(){let t=this.ball,e=t.path,{x:n,y:i,z:r,vx:a,vy:o,vz:l}=t,c=.1,h=t.spin,u=t.top;for(let f=0;f<30;f++){e[f]=e[f]||{},e[f].x=n,e[f].y=i,e[f].z=r;let d=q(a,o,l),p=1-(i>.25?yh(d):ts)*d*c;if(a*=p,l*=p,o*=p,i>.11+.02||o>.5){if(h||u){let g=-h*l*c;l+=h*a*c,a+=g,o-=u*q(a,l)*c}o-=Qs*c,i+=o*c,i<.11&&(i=.11,o=-o*.55,a*=.88,l*=.88,o<.8&&(o=0))}else{let g=q(a,l),m=Math.max(0,g-yo*c);g>0&&(a*=m/g,l*=m/g)}n+=a*c,r+=l*c}}reach(t,e=1){let n=this.ball.path,i=t.vmax*.92;for(let a=0;a<30;a++){let o=n[a];if(o.y>e||Math.abs(o.x)>52.5+1||Math.abs(o.z)>35)continue;let l=q(o.x-t.x,o.z-t.z);if(Math.max(0,l-.45)/i+(t.stun>0?t.stun:.12)<=a*.1+.05)return{t:a*.1,x:o.x,z:o.z,y:o.y}}let r=n[29];return{t:3+q(r.x-t.x,r.z-t.z)/i,x:ot(r.x,-52.5,52.5),z:ot(r.z,-34,34),y:r.y}}fetch(t,e){let n=this.ball,i=n.x-t.x,r=n.z-t.z;q(n.vx-t.vx,n.vz-t.vz)<3&&n.y<1&&q(i,r)<1.6?this.steer(t,n.x+n.vx*.3+i,n.z+n.vz*.3+r,1,null):this.steer(t,e.x,e.z,1,n)}shape(){let t=this.ball,e=t.owner?t.owner.team:t.last?t.last.team:0;for(let n of this.teams){let i=ot(this.U(n,t.x),-52.5,52.5),r=t.z*n.side,a=e===n.i,o=n.style,c=this.opp(n).players.filter(g=>!g.gk).map(g=>this.U(n,g.x)).sort((g,m)=>m-g);n.offside=Math.max(c[0],i,0),n.has=a,n.hasK=(n.hasK??.5)+((a?1:0)-(n.hasK??.5))*Je.tr;let h=n.hasK,u=(o.line-.5)*12,f=hn(ot(i*.62-15+u,-39,-4+u),ot(i*.62-11+u,-30,10+u),h),d=hn(27,43,h),p=hn(.6+o.width*.08,.84+o.width*.2,h);n.lineU+=ot(f-n.lineU,-.25,.25);for(let g of n.players){if(g.gk)continue;let m=n.lineU+g.tier*d,x=g.w0*p+r*hn(.36,.1,h);g.cat==="DEF"&&Math.abs(g.w0)>18&&a&&(m+=11*o.width*ot((i+20)/40,0,1)*g.a.sta),a&&(m=Math.min(m,Math.max(n.offside-.8,i))),g.au=ot(m,-52.5+4,52.5-5),g.aw=ot(x,-34+1.5,34-1.5)}}}teamBrain(t){let e=this.ball,n=this.opp(t),i=e.owner,r=i&&i.team===t.i,a=this.phase==="live",o=this.control&&this.control.team===t.i?this.control.player:null,l=t.style,c=[];if(a&&!i){if(c=t.players.filter(f=>!f.gk||Math.abs(e.x+t.side*52.5)<20+26*f.sweep).map(f=>({p:f,r:this.reach(f,f.gk?2.4:2)})).sort((f,d)=>f.r.t-d.r.t),e.target&&e.target.team===t.i&&e.kickAge<2.5){let f=c.find(d=>d.p===e.target);f&&(c=[f,...c.filter(d=>d!==f)])}}else if(a&&!r){let f=this.U(t,e.x),d=q(i.vx,i.vz)<3;c=t.players.filter(g=>!g.gk&&g!==o).map(g=>({p:g,d:this.cut(g,i)+(this.U(t,g.x)>f+1?.55:0)+(g.cat==="DEF"&&f>5&&d?.8:0)-(g===t.first?.35:0)})).sort((g,m)=>g.d-m.d),t.first=c[0]?.p;let p=this.control;t.sit=o&&!p.second&&q(o.x-e.x,o.z-e.z)<9&&(this.U(t,o.x)<f+1.5||q(o.x-e.x,o.z-e.z)<2.2)}let h=new Map;if(a&&!r&&!t.has){let f=n.players.filter(p=>!p.gk&&p!==i).sort((p,g)=>Zs(this.U(n,g.x),g.z)-Zs(this.U(n,p.x),p.z)),d=new Set(t.players.filter(p=>!p.gk&&p!==c[0]?.p&&p!==c[1]?.p&&p!==o));for(let p of f.slice(0,7)){let g=null,m=13;for(let x of d){let _=q(x.au*t.side-p.x,x.aw*t.side-p.z)*.7+q(x.x-p.x,x.z-p.z)*.3;_<m&&(m=_,g=x)}g&&(h.set(g,p),d.delete(g))}}let u=this.U(t,e.x);a&&r&&(t.near=t.players.filter(f=>!f.gk&&f!==i&&f!==o).map(f=>({p:f,d:q(f.x-e.x,f.z-e.z)})).sort((f,d)=>f.d-d.d).slice(0,3).map(f=>f.p));for(let f of t.players){if(f===i)continue;if(f.setTarget){this.steer(f,f.setTarget.x,f.setTarget.z,f.setTarget.v??.6,f.setTarget.look);continue}if(f===o&&a){this.userMove(f);continue}if(f.gk){this.keeper(t,f,c);continue}let d=f.au*t.side,p=f.aw*t.side,g=.32;if(a&&!i&&c[0]){let _=c.findIndex(y=>y.p===f);if(_===0||_===1&&c[1].r.t<c[0].r.t+.5&&e.target!==c[0].p){let y=c[_].r;if(e.y>1.2&&this.t>(f.jumpAt||0))for(let v of[2,3]){let S=e.path[v];if(S.y>1.5&&S.y<2.5&&q(S.x-f.x-f.vx*v*.1,S.z-f.z-f.vz*v*.1)<1){f.jumpAt=this.t+1.6,this.outbox.push({type:"act",p:f,kind:"jump",c:v*.1});break}}this.fetch(f,y);continue}}if(a&&i&&!r){let _=c.findIndex(v=>v.p===f);if(_===0&&!i.gk){this.engage(t,f,i,u,t.sit?4.2:0);continue}if(_===1&&!i.gk&&u<26){let v=-52.5*t.side-e.x,S=-e.z,M=q(v,S)||1,T=u<-20&&q(f.x-e.x,f.z-e.z)<8,R=T?2.3:5.5,w=this.U(t,f.x)>u;(T||q(f.x-e.x,f.z-e.z)<1.7)&&this.tryTackle(f,i,!1),this.steer(f,e.x+i.vx*.35+v/M*R,e.z+i.vz*.35+S/M*R-Math.sign(e.z||1)*1.2,w||q(i.vx,i.vz)>4?1:.85,e);continue}let y=h.get(f);if(y){let v=-52.5*t.side-y.x,S=-y.z,M=q(v,S)||1,T=ot(.16-this.U(t,y.x)/50,.05,.9),R=1.3+Math.min(3.2,q(e.x-y.x,e.z-y.z)*.085),w=y.x+v/M*R+(e.x-y.x)*.04,b=y.z+S/M*R+(e.z-y.z)*.04;d=hn(d,w,T),p=hn(p,b,T),g=.55+.4*T}u<-5&&(g=Math.max(g,.75)),this.U(t,f.x)>u+1&&u<18&&(g=Math.max(g,.92))}if(a&&r){let _=this.support(t,f,i,d,p);d=_.x,p=_.z,g=_.v}let m=q(d-f.x,p-f.z),x=q(f.x-e.x,f.z-e.z)>22;m>9&&(g=Math.max(g,x?.5:.72)),m>18&&(g=Math.max(g,.9)),m<5&&x&&(g=Math.min(g,.12+m*.05)),this.steer(f,d,p,g,e)}}engage(t,e,n,i,r=0){let a=this.ball;if(e.lag>0){e.lag-=Et;return}if(e.tk)return;let o=-52.5*t.side-a.x,l=-a.z*.9,c=q(o,l)||1,h=o/c,u=l/c,f=e.x-a.x,d=e.z-a.z,p=q(f,d),g=q(n.vx,n.vz),m=f*h+d*u,x=r<0||!r&&(i<6+t.style.press*32||g>4||n.hold>3),_=x&&g<2.2&&e.jock>.7,y=r>0?r:x?1.15:4.6;if(p<2.2?(e.prS!==a.spell&&(e.prS=a.spell,e.prT=this.t,e.st.press++),e.jock+=Et):e.jock=0,_)this.steer(e,a.x+a.vx*.1,a.z+a.vz*.1,.9,a);else if(m>.2||p>3.4){let v=Math.min(this.cut(e,n),1.4)*(p>2.6?.9:.3);this.steer(e,a.x+n.vx*v+h*y,a.z+n.vz*v+u*y,p>y+1.6||g>4?1:.72,a)}else this.steer(e,n.x+n.vx*.4+h*.9,n.z+n.vz*.4+u*.9,1,null);x&&this.tryTackle(e,n,m<.2)}tryTackle(t,e,n){let i=this.ball,r=q(t.x-i.x,t.z-i.z);if(t.tk||t.cool>0||t.stun>0||t.slide||r>1.7){n&&this.control?.player!==t&&!t.tk&&!t.slide&&t.stun<=0&&t.cool<=0&&r<2.4&&this.U(this.teams[t.team],i.x)<-14&&this.r()<Et*(t.yellow?.3:1.1)*t.a.agg&&this.startSlide(t,i);return}let a=q(i.x-e.x,i.z-e.z)>.78?1:0,o=(this.control?.player===t?1.9:t.yellow?.5:1)*(this.control&&this.control.team!==t.team?[.6,1,1.35][this.level]:1);this.r()<Et*o*(Je.tk+1.6*t.a.agg+2*a+(n?.9:0)+Math.min(t.jock,1.6)*.8)*(e.act?1.7:1)&&this.startTackle(t)}startTackle(t){t.tk||t.slide||t.stun>0||t.act||t.cool>0||(t.tk={t:0,hit:!1},t.cool=.75+this.r()*.3,this.outbox.push({type:"act",p:t,kind:"tackle",c:.2}))}support(t,e,n,i,r){let a=this.ball,o=this.U(t,e.x),l=this.U(t,a.x),c=t.side,h=q(e.x-a.x,e.z-a.z);if(e.run=Math.max(0,e.run-Et),e.run<=0&&e.tier>.5&&l>-25&&h<38&&this.r()<Et*(Je.rn+.5*e.a.pos*e.a.pac+.2*t.style.direct)){e.run=1.4+this.r()*1.6;let f=-1,d=this.opp(t).players;for(let p=0;p<5;p++){let g=ot(e.z*c+(p-2)*5,-27,27)*.85,m=(t.offside+3)*c,x=12;for(let _ of d)_.gk||(x=Math.min(x,q(_.x-m,_.z-g*c)));x+=this.r()*2-Math.abs(p-2)*.5,x>f&&(f=x,e.runW=g)}}if(e.run>0){let f=t.offside-.4;return{x:(a.passTo===e?52.5-6:o>f-.5?f:Math.min(f+6,52.5-7))*c,z:e.runW*c,v:1}}let u=t.near?t.near.indexOf(e):-1;if(u>=0&&!(l>Je.st&&e.tier>.6&&u)){if(e.offT-=Et,e.offT<=0){e.offT=.25+this.r()*.15;let f=-99,d=this.opp(t).players,p=12+3*u;for(let g=0;g<12;g++){let m=g/12*6.283,x=a.x+Math.cos(m)*p,_=a.z+Math.sin(m)*p;if(Math.abs(x)>52.5-3||Math.abs(_)>32)continue;let y=6,v=8;for(let M of d){let T=M.x+M.vx*.4,R=M.z+M.vz*.4;y=Math.min(y,vo(T,R,a.x,a.z,x,_)),v=Math.min(v,q(T-x,R-_))}let S=Math.min(y,3.5)*1.1+Math.min(v,7)*.45-q(x-e.x,_-e.z)*.16-q(x-i,_-r)*.07+Math.cos(m)*c*Je.fw;for(let M of t.near)M!==e&&M.offX!==null&&(S-=Math.max(0,9-q(M.offX-x,M.offZ-_))*.35);this.U(t,x)>t.offside-.5&&(S-=3),S>f&&(f=S,e.offX=x,e.offZ=_)}}if(e.offX!==null)return{x:e.offX,z:e.offZ,v:q(e.offX-e.x,e.offZ-e.z)>5||this.pressure(n)>.3?.95:.6}}else e.offX=null;if(l>26&&Math.abs(a.z)>13&&e.tier>.55){let f=[[46.5,-Math.sign(a.z*c)*-2.5],[45.5,Math.sign(a.z*c)*-4.5],[40.5,0],[35.5,Math.sign(a.z*c)*-6]],d=f[e.k%4];return{x:Math.min(d[0],Math.max(t.offside,l)-.3)*c,z:d[1]*c,v:.9}}if(h<26){let f=-9,d=i,p=r,g=this.opp(t);for(let m=0;m<5;m++){let x=m/5*6.283+e.k,_=m?4.5:0,y=ot(i+Math.cos(x)*_,-52.5+2,52.5-2),v=ot(r+Math.sin(x)*_,-33,33),S=9;for(let T of g.players){let R=vo(T.x,T.z,a.x,a.z,y,v);R<S&&(S=R)}let M=Math.min(S,5)*.5-q(y-i,v-r)*.1-Math.abs(q(y-a.x,v-a.z)-13)*.05;M>f&&(f=M,d=y,p=v)}i=d,r=p}return{x:i,z:r,v:l>15?.6:.42}}keeper(t,e,n){let i=this.ball,r=-52.5*t.side,a=this.phase==="live";if(e.dive)return;if(a&&i.shot&&i.shot.team!==t.i&&!i.shot.done){let p=i.shot;if(p.react=p.react??.36+.05*this.r.n()-.19*e.a.gkRef+.16*(ot(p.head?p.p.a.hea:p.p.a.fin,.1,1.15)-Vr)+(p.set==="Penalty"?.17+this.r()*.2:0),this.t-p.t0<p.react){this.steer(e,e.x,e.z,0,i);return}let g=Math.sign(r),m=i.vx*g>1?(e.x+.25*-g-i.x)/i.vx:9;if(m>0&&m<1.3){let x=1-ts*q(i.vx,i.vz)*m*.5,_=i.z+i.vz*x*m+.5*i.spin*i.vx*m*m,y=Math.max(.11,i.y+i.vy*m-.5*Qs*m*m),v=_-e.z,S=Math.abs(v)-.35,M=(this.r()-.5)*.5*(1.1-e.a.gkPos);if(p.err=p.err??M,Math.abs(_)<3.66+.3&&y<2.44+.25){let T=S/(3.4+1.6*e.a.gkDiv)+.08;if(S<.15){this.steer(e,e.x,_,1,i),m<.35&&(e.dive={side:Math.sign(v)||1,t:0,dz:v+p.err,h:y,flat:!0,T:.2});return}if(m<=T+.06){e.dive={side:Math.sign(v)*1,t:0,dz:ot(v+p.err,-3.1,3.1),h:ot(y,.1,2.5),T:ot(m,.18,.62)},this.emit("dive",{p:e});return}this.steer(e,e.x,e.z+Math.sign(v)*1.2,.8,i);return}}}if(a&&!i.owner&&!i.shot&&n[0]&&Math.abs(r-i.x)<26+26*e.sweep){let p=n.find(m=>m.p===e),g=this.reachTeam(1-t.i);if(p&&Math.abs(p.r.x-r)<15.5+12*e.sweep&&Math.abs(p.r.z)<19&&p.r.t<g-.14+.5*e.sweep&&(p.r.t<(n.find(m=>m.p!==e)?.r.t??9)+.1+.4*e.sweep||p.r.y>1.2)){this.steer(e,p.r.x,p.r.z,1,i);return}}let o=a&&i.owner&&i.owner.team!==t.i&&!i.owner.act?i.owner:null;if(o){let p=q(i.x-r,i.z);if(Math.abs(i.z)<20&&!t.players.some(m=>m!==e&&!m.gk&&q(m.x-r,m.z)<p-.5&&Math.abs(m.z-i.z*.6)<9)&&this.pressure(o,2.5)<.2&&p<14+20*e.sweep&&p>5){let m=ot(q(e.x-i.x,e.z-i.z)/9,.1,.6),x=i.x+o.vx*m,_=i.z+o.vz*m;if(q(x-r,_)<5+22*e.sweep){this.steer(e,x,_,1,i);return}}}let l=q(i.x-r,i.z),c=ot(1+3.4*e.sweep*ot((l-14)/10,0,1)+(l<28?(28-l)*.16:(l-28)*(.08+.2*e.sweep)),.9,l<28?4.6+2*e.sweep:7+14*e.sweep),h=a&&i.owner&&i.owner.team!==t.i&&l<15+8*e.sweep&&this.pressure(i.owner,3.5)<.12?1:0,u=Math.min(c+h*(1.8+7*e.sweep),l-(h?1:2.2)),f=r+(i.x-r)/l*Math.max(u,.6),d=ot(i.z/l*Math.max(u,.6)*1.08,-4.6,4.6);this.steer(e,f,d,h?1:l<30?.7:.35,i)}reachTeam(t){let e=9;for(let n of this.teams[t].players)n.gk||(e=Math.min(e,this.reach(n,1.2).t));return e}laneCount(t,e){let n=0;for(let i of this.opp(e).players)!i.gk&&(i.x-t.x)*e.side>0&&vo(i.x,i.z,t.x,t.z,52.5*e.side,ot(t.z,-2.5,2.5))<1.4&&n++;return Math.min(n,3)}pressure(t,e=4){let n=0;for(let i of this.teams[1-t.team].players){let r=q(i.x-t.x,i.z-t.z);r<e&&(n+=(1-r/e)**1.3*(i.stun>0?.3:1))}return Math.min(1,n)}footFor(t,e){let n=Ne(e,t.yaw),i=n>0?1:0,r=t.foot==="L"?"L":"R",a=Math.abs(n)<.35?r:i?"R":"L",o=a!==r,l=(t.wf||3)/5;return o&&l<.75&&Math.abs(n)<1.1?{foot:r,pen:.12}:{foot:a,pen:o?(1-l)*.75:0}}ownerBrain(t){let e=this.teams[t.team],n=this.ball,i=e.style,r=this.U(e,t.x),a=t.z*e.side;if(t.hold=(t.hold||0)+Et,this.judgeDuel(t),t.act){this.steer(t,t.x+t.vx*.3,t.z+t.vz*.3,.5,t.act.look);return}if(t.turnTo){let h=t.turnTo,u=h.o,f=u.to?u.to.x+u.to.vx*.4:u.tx,d=u.to?u.to.z+u.to.vz*.4:u.tz,p=Math.atan2(d-t.z,f-t.x),g=t.yaw+ot(Ne(p,t.yaw),-1.1,1.1);if(h.t+=Et,this.steer(t,t.x+Math.cos(g)*3,t.z+Math.sin(g)*3,.3,{x:f,z:d}),Math.abs(Ne(p,t.yaw))<1.15||h.t>.9){let m=q(f-t.x,d-t.z);(this.control?.player===t||u.air||this.passRisk(t,f,d,this.opp(e),Js(m,Br(m)),m,0)>.45)&&this.pass(t,e,u.type==="pass"?{...u,tx:f,tz:d,d:m,v0:Js(m,Br(m))}:u),t.turnTo=null}return}if(this.control&&this.control.player===t){this.userMove(t);return}if(t.gk){this.steer(t,ot(t.x+e.side*2,-52.5+1.5,52.5-1.5),t.z,t.hold<.8?.3:0,{x:0,z:t.z});let h=!t.hands&&this.pressure(t,10)>.2;!t.dive&&t.hold>(t.hands?1.1:h?.15:.7)&&(h&&this.pressure(t,6)>.3?this.clear(t,e):this.choosePass(t,e,!0));return}if(t.move){this.steer(t,t.x+Math.cos(t.move.dir)*5,t.z+Math.sin(t.move.dir)*5,1,null);return}t.think-=Et;let o=this.pressure(t);if(t.think<=0){t.think=.11+.13*(1-t.a.rea)+(1-i.tempo)*.1;let h=this.options(t,e,o);t.plan=h;let u=.12+.2*(1-t.a.ctl);if(h.shot>.2&&h.shot>h.pass.v&&h.shot>h.drib.v){this.shoot(t,e,o);return}if(t.hold>u){if(h.shot>h.pass.v&&h.shot>h.drib.v){this.shoot(t,e,o);return}if(h.pass.v>h.drib.v&&h.pass.to&&(h.pass.ok>.4-.08*t.hold||r>0)){this.pass(t,e,h.pass);return}if(o>.45&&r<-18+t.hold*3&&h.drib.v<0&&h.pass.v<0){this.clear(t,e);return}}t.dx=h.drib.x,t.dz=h.drib.z,t.space=h.drib.far||0;let f=this.t>t.moveCd&&this.blocker(t,t.dx,t.dz);if(f&&this.r()<.12+.5*t.a.dri*t.a.dri){this.takeOn(t,f);return}}let l=t.dx??52.5*e.side,c=t.dz??t.z;this.steer(t,l,c,t.space>=8||o>.25||r>5?1:t.space>4?.88:.6,null)}blocker(t,e,n){let i=Math.atan2(n-t.z,e-t.x),r=null,a=2.7;for(let o of this.teams[1-t.team].players){let l=q(o.x-t.x,o.z-t.z);l<a&&l>.8&&o.stun<=0&&Math.abs(Ne(Math.atan2(o.z-t.z,o.x-t.x),i))<.8&&(a=l,r=o)}return r}takeOn(t,e,n){let i=Math.atan2(e.z-t.z,e.x-t.x);if(n===void 0){let r=this.teams[t.team],a=o=>{let l=t.x+Math.cos(i+o)*5,c=t.z+Math.sin(i+o)*5,h=Math.min(6,34-Math.abs(c));for(let u of this.opp(r).players)u!==e&&(h=Math.min(h,q(u.x-l,u.z-c)));return h-Math.abs(Ne(i+o,Math.atan2(-c*.5,52.5*r.side-l)))*1.2};n=i+(a(.95)>a(-.95)?.95:-.95)}t.move={t:0,dir:n},t.moveCd=this.t+1.6,e.lag=Math.max(0,.1+.3*t.a.dri+.12*t.a.agi-.2*e.a.rea),t.st.drbA++,t.duel={q:e,t:this.t+1},this.outbox.push({type:"act",p:t,kind:"feint",c:.1})}judgeDuel(t){let e=t.duel;if(!e||this.t<e.t)return;t.duel=null;let n=this.teams[t.team];(this.U(n,t.x)>this.U(n,e.q.x)-.4||q(t.x-e.q.x,t.z-e.q.z)>3)&&this.wonDuel(t,e.q)}wonDuel(t,e){t.st.dribbles++,t.st.duA++,t.st.duW++,e.st.duA++,e.st.past++}options(t,e,n){let i=this.opp(e),r=this.U(e,t.x),a=t.z*e.side,o=t.a,l=.008*(1.25-o.vis),c=e.style,{d:h,ang:u}=js(r,a),f=-9;if(h<30&&r<52.5-.5){let v=0;for(let T of i.players)T.gk||vo(T.x,T.z,t.x,t.z,52.5*e.side,ot(t.z,-2,2))<.9&&(T.x-t.x)*e.side>0&&(v+=.35);let S=this.footFor(t,Math.atan2(52.5*e.side-t.x,-t.z)),M=h>18?o.lng*.75+o.fin*.25:o.fin;f=ot(Hr(2.21-1.483*Math.log(h)+1.243*u-.57*n-.12*this.laneCount(t,e)),.005,.95)*(.45+.85*M)*(1-Math.min(v,.75))*(1-S.pen*.5)*hn(1.6,Je.sh,ot((h-9)/13,0,1))*(1-.7*ot((Math.abs(Ne(Math.atan2(-t.z,52.5*e.side-t.x),t.yaw))-1.1)/1.2,0,1))+(h<11&&u>.5?.1:0)+this.r.n()*l}let d=this.bestPass(t,e,n,l),p={v:-1},g=Math.atan2(t.vz,t.vx),m=q(t.vx,t.vz),x=t.vmax*.84,_=Math.atan2(-t.z*.35,52.5*e.side-t.x),y=.012+Zs(-r,t.z)*.7;for(let v=0;v<9;v++){let S=_+(v-4)*.55,M=m>3?Math.abs(Ne(S,g))*.0022:0,T=1;for(let R of[4.5,9,15]){let w=t.x+Math.cos(S)*R,b=t.z+Math.sin(S)*R;if(Math.abs(w)>52.5-1||Math.abs(b)>34-1.5)break;let I=R/x+.1;for(let k of i.players){if(k.gk&&r<25)continue;let N=Math.max(0,q(k.x+k.vx*.25-w,k.z+k.vz*.25-b)-1.1)/(k.vmax*.85)+.15+Math.max(0,k.stun)-I;N<.9&&(T*=1-.6*Hr(1.2-N*4.5)*(1.16-.62*o.dri-.18*o.pac+.16*k.a.tck))}let C=T*(Zs(this.U(e,w),b)*1.08+Je.dr*R*Math.cos(S-_))-(1-T)*y-M-Math.max(0,Math.abs(b)-25)*5e-4+this.r.n()*l*.4+(c.direct-.5)*.002;C>p.v&&(p={v:C,x:t.x+Math.cos(S)*Math.max(R,6),z:ot(t.z+Math.sin(S)*Math.max(R,6),1.5-34,34-1.5),keep:T,far:T>.75?R:0})}}return t.hold>2&&!(p.far>=8&&p.keep>.75)&&(p.v-=.006*(t.hold-2)),{shot:f,pass:d,drib:p}}passRisk(t,e,n,i,r,a,o){let l=1;for(let c of i.players){let h=9;for(let u=1;u<=5;u++){let f=u/5;if(o&&f<.75)continue;let d=hn(t.x,e,f),p=hn(t.z,n,f),g=o?o*f:vh(r,a*f),m=Math.max(0,q(c.x+c.vx*.25-d,c.z+c.vz*.25-p)-.75)/(c.vmax*.8)+Je.rx;h=Math.min(h,m-g)}l*=Hr((h+.05)*5.5+1.5)}return l}bestPass(t,e,n,i,r){let a=this.opp(e),o=t.a,l=e.style,c={v:-1,to:null},h=this.U(e,t.x);for(let u of e.players){if(u===t||u.gk&&(h>Je.gku||this.pressure(u,9)>.2))continue;let f=this.U(e,u.x);if(f>e.offside+.1&&f>h)continue;let d=[.35,u.run>0||u.tier>.45&&f>0?1.25:0];for(let p=0;p<3;p++){let g,m,x=0,_="pass",y=q(u.x-t.x,u.z-t.z);if(y<4||y>62)continue;if(p===0){let z=y/20;g=u.x+u.vx*z*.8,m=u.z+u.vz*z*.8}else if(p===1){if(!d[1])continue;let z=7+u.a.pac*6;g=u.x+e.side*z,m=u.z*.9+u.vz*.7,_="through"}else{if(y<20)continue;let z=Math.abs(t.z)>15&&h>24&&Math.abs(u.z)<11&&f>34;_=z?"cross":"long",g=u.x+u.vx*.9,m=u.z+u.vz*.9,u.run>0&&!z&&(g+=e.side*7)}if(Math.abs(g)>52.5-1.5||Math.abs(m)>33)continue;let v=q(g-t.x,m-t.z),S,M;if(p===2)M=.82+v*.023,x=M,S=0;else{if(S=Js(v,Br(v,p===1)),S>28)continue;M=vh(S,v)}let T=Math.max(0,q(u.x-g,u.z-m)-.8)/(u.vmax*.9),R=Hr((M-T+.35)*5),w=p===2?_==="cross"?o.crs:o.lpa:o.pas,b=this.passRisk(t,g,m,a,S,v,x)*R*(1-(1.02-w)*(.1+v*.011)*(1+n*.8));_==="cross"?b=(.12+.26*o.crs)*(.7+.5*u.a.hea)*(1-.3*n):p===2&&(b*=.52);let I=this.U(e,g),C=(p===2?.6:1)*Je.pr*(I<h?Je.bk*Math.max(I-h,-15):Math.min(I-h,25))+Zs(I,m)*(_==="cross"?2.3:1)+(p===2?0:.0035),k=1-.35*this.pressure(u,3.2),N=(l.direct-.5)*(I-h)*22e-5,G=b*C*k-(1-b)*(Je.ls+Zs(-I,m)*(u.gk?Je.gkl:.8))+N+this.r.n()*i+n*.004-ot((Math.abs(Ne(Math.atan2(m-t.z,g-t.x),t.yaw))-1.2)/1.9,0,1)*(.003+.012*n);G>c.v&&Object.assign(c,{v:G,to:u,tx:g,tz:m,type:_,d:v,v0:S,ok:b,air:x})}}return c}choosePass(t,e,n){let i=this.bestPass(t,e,this.pressure(t),.004,!0);i.to?this.pass(t,e,i):n&&this.clear(t,e)}clear(t,e){this.pass(t,e,{to:null,tx:t.x+e.side*38,tz:ot(t.z*1.4+(this.r()-.5)*16,-39,39),type:"clear",d:40,air:1.8})}startAct(t,e,n,i,r,a){t.act={kind:e,t:0,c:n,look:i,fn:r,foot:a,done:!1},this.outbox.push({type:"act",p:t,kind:e,c:n,foot:a})}pass(t,e,n){let i=this.ball,r=Math.atan2(n.tz-t.z,n.tx-t.x),a=this.footFor(t,r),o=t.gk&&t.hands&&n.d>6,l=Math.abs(Ne(r,t.yaw)),c=l>2.4&&n.type==="pass"&&n.d<9&&this.r()<.3*t.a.dri;if(l>1.7&&!c&&!t.hands&&!t.turnTo&&n.type!=="clear"){t.turnTo={o:n,t:0};return}t.turnTo=null,i.passTo=n.to,this.startAct(t,c?"heel":o?n.air?"punt":"throw":n.air?"long":"pass",n.air?.26:.17,{x:n.tx,z:n.tz},()=>{let h=t.a,u=this.pressure(t),f=n.type==="cross"?h.crs:n.air?h.lpa:h.pas,d=Math.max(.008,.012+.075*(1.02-f))*(1+u*.9+a.pen*1.6)*(1-.2*e.edge),p=n.tx,g=n.tz;if(n.to){let S=n.air||vh(n.v0,n.d);n.type==="pass"&&(p=n.to.x+n.to.vx*S*.8,g=n.to.z+n.to.vz*S*.8)}let m=p-i.x,x=g-i.z,_=Math.max(q(m,x),1),y=Math.atan2(x,m)+this.r.n()*d,v=1+this.r.n()*d*.9;if(i.top=i.knuckle=0,n.air){let S=(a.foot==="L"?1:-1)*(n.type==="cross"?.05+.1*h.crv:.02),M=n.type==="clear"?0:-.05,T=Yf(i.y,_,n.type==="cross"?1.6:.6,_/n.air,S,M,n.air);i.vx=Math.cos(y+T.an)*T.vh*v,i.vz=Math.sin(y+T.an)*T.vh*v,i.vy=T.vy*(1+this.r.n()*d*.5),i.spin=S,i.top=M}else{let S=Math.min(Js(_,Br(_,n.type==="through")),29)*v;i.vx=Math.cos(y)*S,i.vz=Math.sin(y)*S,i.vy=.15+S*.012,i.spin=0}this.release(t,n.type==="clear"?null:n.to),n.type!=="clear"?(i.passFrom=t,this.logPass(t,e,n,p,g,u)):t.st.clr++,this.markOffside(e,t),this.outbox.push({type:"kick",p:t,kind:n.type,v:q(i.vx,i.vz)})},a.foot)}logPass(t,e,n,i,r,a){let o=e.side,l=t.st,c={p:t,team:e.i,x:t.x*o,z:t.z*o,tx:i*o,tz:r*o,type:n.type,est:n.ok,d:n.d,press:a,ok:0,min:this.minute},h=n.air&&n.type!=="cross"&&n.d>25;l.pass++,e.stats.pass++,c.x<10.5&&e.stats.buildP++,c.tx-c.x>1&&(l.fwd++,c.fwd=1),n.type==="cross"&&l.crossA++,n.type==="through"&&l.thrA++,h&&(l.longA++,c.far=1),this.ball.passInfo=c,this.passes.push(c)}completed(t){let e=this.ball,n=e.passFrom,i=e.passInfo,r=this.teams[t.team],a=n.st;if(e.recvAge=0,!i||i.ok)return;a.passOk++,r.stats.passOk++;let o=t.x*r.side,l=t.z*r.side;i.ok=1,i.to=t,i.tx=o,i.tz=l,i.fwd&&a.fwdOk++,i.type==="cross"&&a.crossOk++,i.type==="through"&&a.thrOk++,i.far&&a.longOk++,o>17.5&&i.x<=17.5&&a.f3++,Qi(o,l)&&!Qi(i.x,i.z)&&a.boxP++,o>-10.5&&(xo(i.x,i.z)-xo(o,l)>9.1||Qi(o,l)&&!Qi(i.x,i.z))&&(a.prog++,i.prog=1)}endCarry(t){let e=this.teams[t.team],n=e.side,i=q(t.x-t.cx,t.z-t.cz);if(i<3)return;let r=t.st,a=t.x*n,o=t.z*n;r.carry++,r.carryD+=i,a>-10.5&&xo(t.cx*n,t.cz*n)-xo(a,o)>9.1&&r.progC++}defAct(t,e,n=t.x,i=t.z){let r=this.teams[t.team];t.st[e]++,t.st.def.push([e,n*r.side,i*r.side]),n*r.side>-10.5&&r.stats.highD++}release(t,e){let n=this.ball;n.spot=!1,n.y<1.2&&this.mark(t,0,t.hands&&t.act?.kind!=="punt"?"hands":"foot"),n.owner&&(this.endCarry(n.owner),n.owner.duel=n.owner.move=null),n.owner&&(n.owner.hold=0,n.owner.hands=!1),n.owner=null,n.last=t,n.target=e,n.kickAge=0,n.shot=null,t.cool=.35,t.hold=0,t.think=.1}markOffside(t,e){let n=Math.max(t.offside,0)+.25;this.off=this.phase==="live"&&!this.noOffside?new Set(t.players.filter(i=>i!==e&&this.U(t,i.x)>n)):null,this.noOffside=!1}shoot(t,e,n,i,r){let a=this.ball,o=t.a,l=this.U(e,t.x),c=t.z*e.side,{d:h}=js(l,c),u=qf(l,c,0,n,this.laneCount(t,e)),f=52.5*e.side,d=this.opp(e).players.find(M=>M.gk),p=this.footFor(t,Math.atan2(-t.z,f-t.x)),g=Math.sign(-(d?d.z:0)||this.r()-.5),m=this.r()<.72?g:-g,x=ot(h>18?o.lng*.6+o.fin*.4:o.fin,.1,1.15),_=m*3.66*(.36+.42*x+.14*this.r()),y=this.r()<.62,v=y?.2+this.r()*.3:1.2+.5*x+this.r()*.45,S=r?.how||(h>9&&h<21&&n<.5&&this.r()<o.crv*.55?"finesse":"power");this.startAct(t,"shot",.3,{x:f,z:r?.tz??_},()=>this.strike(t,e,{tz:r?.tz??_,ty:r?.ty??v,xg:u,press:this.pressure(t),pen:p.pen,d:h,power:i??.62+.38*this.r(),how:S,foot:p.foot}),p.foot),t.act.how=S,t.act.high=(r?.ty??v)>.9}strike(t,e,n){let i=this.ball,r=t.a,a=52.5*e.side,o=n.head?r.hea:n.d>18?r.lng*.65+r.fin*.35:r.fin,l=ot(o*.9+r.com*.1,.1,1.14),c=a-i.x,h=n.tz-i.z,u=q(c,h),f=n.head?11+6*r.hea+3*r.str:(18.5+13*r.shp*n.power)*(n.d<9?.86:1)*(n.how==="finesse"?.84:1),d=Math.max(.04,.046+.142*(1.12-l))*(1+.65*n.press+.9*n.pen)*(n.head?1.3:hn(.74,1.42,ot((n.d-8)/16,0,1)))*(n.fk?.8:1)*(n.how==="finesse"?.9:1)*Math.exp(-.3*e.edge),p=n.head?0:n.fk&&n.set!=="Penalty"?.1+.12*r.crv:n.how==="finesse"?.08+.12*r.crv:.015,g=(n.foot==="L"?1:-1)*p,m=n.fk&&n.set!=="Penalty"?.09:n.how==="power"&&n.d>17?.05:0,x=Yf(i.y,u,n.ty,f,g,m),_=Math.atan2(h,c)+x.an+this.r.n()*d;i.vx=Math.cos(_)*f,i.vz=Math.sin(_)*f,i.vy=x.vy+this.r.n()*d*f*.72,i.spin=g,i.top=m,i.knuckle=n.how==="power"&&n.d>20&&this.r()<r.shp*.5?1.5+this.r()*2:0,i.kph=this.r()*6.28,this.release(t,null);let y={t0:this.t,team:e.i,p:t,xg:n.xg,u:this.U(e,t.x),w:t.z*e.side,min:this.minute,res:"off",head:!!n.head,press:n.press,lane:this.laneCount(t,e),set:n.set||null,half:this.half};i.shot=y,y.how=n.head?"header":n.how||"power",y.v=f,this.shots.push(y),t.st.shots++,t.st.xg+=n.xg,n.head&&t.st.headS++,n.xg>=.3&&t.st.big++,e.stats.shots++,e.stats.xg+=n.xg,i.passFrom&&i.passFrom.team===e.i&&i.passFrom!==t&&i.recvAge<6&&(y.assist=i.passFrom,i.passFrom.st.key++,i.passFrom.st.xa+=n.xg,i.passInfo&&(i.passInfo.key=1)),this.emit("shot",{p:t,team:e.i,xg:n.xg,d:n.d,shot:y}),this.outbox.push({type:"kick",p:t,kind:"shot",v:f})}userMove(t){let e=this.control,n=this.teams[t.team],i=this.ball,r=q(e.x,e.z),a=i.owner===t,o=e.sprint?1:.66,l=e.shot||e.kick;if(t.act)return;if(e.aim=a||i.target===t?this.pickPass(t,n,e.held==="through"?"through":e.held==="lob"?"long":"pass",e.heldPower):null,a){if(e.shot){let u=e.shot;e.shot=null,this.userShot(t,n,u);return}if(e.kick){let u=e.kick;if(e.kick=null,this.userPass(t,n,u))return}if(e.skill&&(e.skill=!1,this.t>t.moveCd)){let u=this.teams[1-t.team].players.reduce((d,p)=>q(p.x-t.x,p.z-t.z)<q(d.x-t.x,d.z-t.z)?p:d),f=r>.2?Math.atan2(e.z,e.x):void 0;q(u.x-t.x,u.z-t.z)<4.5?this.takeOn(t,u,f):(t.move={t:0,dir:f??t.yaw},t.moveCd=this.t+1.2)}if(t.move){this.steer(t,t.x+Math.cos(t.move.dir)*5,t.z+Math.sin(t.move.dir)*5,1,null);return}}else l&&(i.owner&&i.owner.team!==t.team||i.target!==t&&!(this.reach(t,1.8).t<.8))&&(e.shot=e.kick=null),e.tackle&&(e.tackle=!1,this.startTackle(t)),e.slide&&(e.slide=!1,this.startSlide(t,q(i.x-t.x,i.z-t.z)<4?i:null)),e.skill=!1;a&&(e.tackle=e.slide=!1);let c=i.owner&&i.owner.team!==t.team?i.owner:null,h=q(i.x-t.x,i.z-t.z);if(c&&h<2.2&&t.prS!==i.spell&&(t.prS=i.spell,t.prT=this.t,t.st.press++),c&&e.contain){t.lag=0;let u=h>2.4?2:1.45;this.engage(n,t,c,this.U(n,i.x),u);return}if(!a&&e.win&&i.last!==t){if(c)this.engage(n,t,c,this.U(n,i.x),c.gk?3:-1);else{let u=this.reach(t,1.9);this.fetch(t,u)}return}if(!a&&i.target===t&&!i.owner&&(r<.2||i.kickAge<.8)){let u=this.reach(t,1.9);this.fetch(t,u);return}if(r>.15){let u=a||q(t.vx,t.vz)>4.2?null:i,f=e.x/r,d=e.z/r;if(c&&e.sprint&&h>1.2&&h<7){let p=Math.atan2(i.z+c.vz*.3-t.z,i.x+c.vx*.3-t.x),g=Math.atan2(d,f),m=Ne(p,g);Math.abs(m)<.6&&(f=Math.cos(g+m*.5),d=Math.sin(g+m*.5))}this.steer(t,t.x+f*6,t.z+d*6,o*Math.min(1,r),u)}else if(a&&this.pressure(t,3)>.25){let u=this.teams[1-t.team].players.reduce((f,d)=>q(d.x-t.x,d.z-t.z)<q(f.x-t.x,f.z-t.z)?d:f);this.steer(t,t.x+(t.x-u.x)*.4,t.z+(t.z-u.z)*.4,.35,{x:t.x*2-u.x,z:t.z*2-u.z})}else this.steer(t,t.x,t.z,0,a?null:i)}pickPass(t,e,n,i=0){let r=this.control,a=q(r.x,r.z),o=a>.2?Math.atan2(r.z,r.x):t.yaw,l=n==="long"?24+26*i:n==="through"?14+18*i:9+26*i,c=n==="long"?62:44,h=null,u=-9;for(let f of e.players){if(f===t)continue;let d=q(f.x-t.x,f.z-t.z),p=Math.abs(Ne(Math.atan2(f.z-t.z,f.x-t.x),o));if(d<3||d>c||p>1.3)continue;let g=1.6-p*2.1-Math.abs(d-l)*.024-(f.gk?.8:0)+(n==="through"&&f.run>0?.25:0);g>u&&(u=g,h=f)}return h}userPass(t,e,n){let i=this.control,r=n.kind,a=n.to||this.pickPass(t,e,r==="lob"?"long":r,n.power),o=q(i.x,i.z);if(!a)return!1;let l,c,h=r==="lob"?"long":r;if(h==="through"){let d=o>.2?Math.atan2(i.z,i.x):Math.atan2(0,e.side),p=6+7*n.power+2*a.a.pac;l=a.x+a.vx*.4+(Math.cos(d)*.35+e.side*.65)*p,c=a.z+a.vz*.4+Math.sin(d)*.5*p,a.run=Math.max(a.run,1.6),a.runW=c*e.side}else{let d=q(a.x-t.x,a.z-t.z)/20;l=a.x+a.vx*d*.8,c=a.z+a.vz*d*.8,h==="long"&&this.U(e,t.x)>22&&Math.abs(t.z)>13&&(h="cross",l=a.x+a.vx*.6)}l=ot(l,-52.5+1,52.5-1),c=ot(c,-33,33);let u=q(l-t.x,c-t.z),f=h==="long"?.82+u*.023:h==="cross"?.72+u*.02:0;return this.pass(t,e,{to:a,tx:l,tz:c,d:u,v0:Js(u,Br(u,h==="through")),type:h,air:f}),a.gk||(i.player=a),!0}shotAim(t,e,n){let i=this.control,r=q(i.x,i.z)>.2?ot(i.z/q(i.x,i.z),-1,1):0,a=this.opp(e).players.find(c=>c.gk),o=Math.abs(r)>.15?Math.sign(r):Math.sign(-a.z)||1,l=ot(n.power,.1,1);return{tz:o*3.66*(.38+.18*Math.abs(r)+.32*ot(t.a.fin,.1,1.15)),ty:n.how==="low"?.25:.3+l*l*2.15,how:n.how==="finesse"?"finesse":"power"}}userShot(t,e,n){this.shoot(t,e,this.pressure(t),.3+ot(n.power,.1,1)*.75,this.shotAim(t,e,n))}switchPlayer(t){let e=this.control,n=this.ball;if(!e)return;let i=this.teams[e.team],r=n.owner&&n.owner.team!==i.i?n.owner:null,a=this.U(i,n.x),o=c=>r?this.cut(c,r)+(this.U(i,c.x)>a+1?.7:0):this.reach(c,1.9).t,l=i.players.filter(c=>!c.gk&&(t||c!==e.player)).map(c=>[o(c),c]).sort((c,h)=>c[0]-h[0]);e.player=l[0][1]}startSlide(t,e){if(t.stun>0||t.act||t.slide||t.tk)return;let n=e?Math.atan2(e.z+(e.vz||0)*.25-t.z,e.x+(e.vx||0)*.25-t.x):t.yaw,i=Math.max(5.5,q(t.vx,t.vz));t.yaw=n,t.slide={t:0,vx:Math.cos(n)*i,vz:Math.sin(n)*i,hit:!1},t.stun=1.15,this.outbox.push({type:"act",p:t,kind:"slide",c:0})}steer(t,e,n,i,r){t.tx=e,t.tz=n,t.want=i,t.look=r===void 0?null:r}integrate(t){t.cool-=Et,t.stun>0?t.stun-=Et:t.down=!1;let e=this.ball,n=e.owner===t,i=t.a;if(t.act){let g=t.act;g.t+=Et,!g.done&&g.t>=g.c&&(g.done=!0,(n||g.free)&&g.fn()),(g.t>g.c+.28||g.done&&g.t>g.c+.16)&&(t.act=null),!g.done&&!n&&!g.free&&(t.act=null)}let r,a,o=q(t.vx,t.vz);if(t.dive)this.moveDive(t);else if(t.slide){let g=t.slide;g.t+=Et,!g.hit&&g.t<.7&&e.owner&&e.owner.team!==t.team&&q(e.x-t.x,e.z-t.z)<1.25?(g.hit=!0,this.resolveTackle(t,!0)):!g.hit&&g.t>=.7&&(g.hit=!0,t.st.tkA++);let m=Math.max(0,1-g.t/.75);t.vx=g.vx*m,t.vz=g.vz*m,g.t>1.1&&(t.slide=null)}else{let g=t.tx-t.x,m=t.tz-t.z,x=q(g,m),_=.9+.1*t.sta,y=t.vmax*_*(n?(.8+.1*i.dri)*(1-this.shoulder(t)):1)*(t.stun>0?.35:1),v=t.want>=.99?y:t.want<=0?0:hn(1.3,y,t.want**1.25),S=t.amax*(1-.45*Math.min(1,o/t.vmax))*(t.move?1.5:1);(x<.12||t.down)&&(v=0),(t.want<.99||!n)&&(v=Math.min(v,Math.sqrt(2*4.2*x)+.15));let M=x>.001?g/x*v:0,T=x>.001?m/x*v:0;r=M-t.vx,a=T-t.vz;let R=q(r,a),w=S*(v<o?1.35:1)*Et;R>w&&(r*=w/R,a*=w/R),t.vx+=r,t.vz+=a}if(t.tk){let g=t.tk;g.t+=Et;let m=e.x-t.x,x=e.z-t.z,_=q(m,x)||1,y=ot(_*5,2.5,6);g.hit?(t.vx*=.9,t.vz*=.9,g.t>.52&&(t.tk=null)):(t.vx+=(m/_*y+e.vx*.35-t.vx)*.3,t.vz+=(x/_*y+e.vz*.35-t.vz)*.3,g.t>=.2&&(g.hit=!0,this.resolveTackle(t,!1)))}t.move&&((t.move.t+=Et)>.42||!n)&&(t.move=null),t.x+=t.vx*Et,t.z+=t.vz*Et;let l=q(t.vx,t.vz),c=t.st;t.acc=(l-o)/Et,c.dist+=l*Et,l>c.top&&!t.tk&&!t.slide&&!t.dive&&(c.top=Math.min(l,t.vmax)),l>7?(c.sprD+=l*Et,t.fast||(t.fast=!0,c.spr++)):(l>5.5&&(c.hsr+=l*Et),l<6.2&&(t.fast=!1)),t.ph+=l*Et/T1(l,ot((Math.abs(Ne(b1(t),t.yaw))-.85)*2.5,0,1)),t.ph>1&&(t.ph-=1),t.sta=ot(t.sta-(l>5.5?1:l>3?.35:-.05)*Et*(.0052-.0034*i.sta)*(360/this.playTime),.25,1);let h=null;t.act&&t.act.look?h=t.act.look:(t.turnTo||t.look&&(l<4.4||t.gk))&&(h=t.look);let u=Math.atan2(t.vz,t.vx),f=t.yaw;h?f=Math.atan2(h.z-t.z,h.x-t.x):l>.5&&(f=u),t.slide&&(f=t.yaw),t.dive&&(f=t.dive.yaw??(t.dive.yaw=Math.atan2(e.z-t.z,e.x-t.x)*.3+(t.x>0?Math.PI:0)*.7||t.yaw)),t.dive&&(f=t.x>0?Math.PI:0);let d=(6+5*i.agi)*(n?.9:1)*Et;if(t.act?.foot){let g=Ne(f,t.yaw);f=t.act.done||Math.abs(g)<.45?t.yaw:f-Math.sign(g)*.45,d=4.5*Et}else t.turnTo&&(d=(3.8+2.2*i.agi)*Et);let p=Ne(f,t.yaw);t.turn=ot(p,-d,d),t.yaw+=t.turn,t.x=ot(t.x,-52.5-4.2,52.5+4.2),t.z=ot(t.z,-34-3.4,34+3.4),n&&!t.act?.done&&this.carry(t,l)}shoulder(t){let e=0;for(let n of this.teams[1-t.team].players){let i=q(n.x-t.x,n.z-t.z);i<1.15&&n.stun<=0&&(e=Math.max(e,(1.15-i)*ot(.38+(n.a.str-t.a.str)*.5,.12,.6)))}return Math.min(e,.26)}moveDive(t){let e=t.dive;e.t+=Et;let n=e.flat?Math.abs(e.dz):Math.max(-.7,Math.abs(e.dz)-1.35),i=e.t<e.T?1:Math.max(0,1-(e.t-e.T)/.35),r=ot(n/e.T,-2.2,4.2+t.a.gkDiv);t.vz=Math.sign(e.dz)*r*i,t.vx*=.85,e.t>(e.flat?.5:e.T+1.25)&&(t.dive=null,t.stun=.1)}carry(t,e){let n=this.ball;if(n.spot){n.vx=n.vy=n.vz=0;return}if(t.act?.kind==="throwin"){n.x=t.x,n.z=t.z,n.y=2.1,n.vx=n.vy=n.vz=0;return}if(t.gk&&t.hands&&t.dive&&!t.dive.flat){let S=t.dive,M=Math.sign(S.dz)||1,T=.35,R=t.x-Math.sign(t.x)*.28,w=t.z+M*.5;n.vx=(R-n.x)*T/Et,n.vz=(w-n.z)*T/Et,n.x+=(R-n.x)*T,n.z+=(w-n.z)*T,n.y+=(.3-n.y)*.3,n.vy=0;return}if(t.gk&&t.hands){n.x=t.x+Math.cos(t.yaw)*.32,n.z=t.z+Math.sin(t.yaw)*.32,n.y+=((t.act?.kind==="punt"?.45:1.12)-n.y)*.3,n.vx=t.vx,n.vz=t.vz,n.vy=0;return}let i=t.foot==="L",r=e<3.6||t.move,a=r?.5:1,o=((t.ph-(i?.92:.42)+1)%a/a)**.72,l=.37+(t.act?0:e*(.036+.075*(1.1-t.a.dri))*(r?.6:1)*4*o*(1-o)),c=e>1&&!t.turnTo&&!t.act?Math.atan2(t.vz,t.vx):t.yaw;(e<1||t.turnTo)&&(t.bd=t.yaw),t.bd+=ot(Ne(c,t.bd),-1,1)*(o<.3||t.move?.45:.12);let h=ot(Ne(t.bd,c),-.8,.8),u=c+h,f=(i?-1:1)*.11,d=t.x+Math.cos(u)*l-Math.sin(u)*f,p=t.z+Math.sin(u)*l+Math.cos(u)*f,g=1-Math.exp(-Et*16),m=n.x,x=n.z,_=(d-t.vx*Et-n.x)*g,y=(p-t.vz*Et-n.z)*g,v=Math.min(1,6.5*Et/(q(_,y)||1));n.x+=_*v+t.vx*Et,n.z+=y*v+t.vz*Et,n.y=Math.max(.11,n.y+(.11-n.y)*.35),n.vx=(n.x-m)/Et,n.vz=(n.z-x)/Et,n.vy=0,n.last=t,o<t.tau-.3&&this.mark(t,1),t.tau=o}collide(){let t=this.all;for(let e=0;e<2;e++){for(let n=0;n<22;n++)for(let i=n+1;i<22;i++){let r=t[n],a=t[i],o=a.x-r.x,l=a.z-r.z,c=o*o+l*l,h=zn*2;if(c<h*h){let u=Math.sqrt(c)||.01,f=o/u||1,d=l/u,p=(h-u)/2,g=ot(.5+(a.a.str-r.a.str)*.7,.25,.75);r.x-=f*p*2*g,r.z-=d*p*2*g,a.x+=f*p*2*(1-g),a.z+=d*p*2*(1-g);let m=(a.vx-r.vx)*f+(a.vz-r.vz)*d;m<0&&(r.vx+=f*m*g,r.vz+=d*m*g,a.vx-=f*m*(1-g),a.vz-=d*m*(1-g))}}for(let n of t)this.goalFrame(n)}}goalFrame(t){let e=Math.sign(t.x)||1,n=t.x*e,i=zn+.06;if(n<52.5-1.2){t.inGoal=0;return}for(let a of[-3.66,3.66]){let o=n-52.5,l=t.z-a,c=q(o,l);if(c<i){let h=c>1e-4?o/c:-1,u=c>1e-4?l/c:0;t.x=(52.5+h*i)*e,t.z=a+u*i;let f=t.vx*e*h+t.vz*u;f<0&&(t.vx-=f*h*e,t.vz-=f*u)}}let r=t.x*e;if(r<=52.5){t.inGoal=0;return}if(!t.inGoal&&Math.abs(t.z)<3.66-.2&&(t.px_*e<=52.5+.02||t.inGoal)&&(t.inGoal=1),t.inGoal)t.z=ot(t.z,-3.66+zn,3.66-zn),t.x=Math.min(r,52.5+2-zn-.15)*e;else if(r<52.5+2+zn&&Math.abs(t.z)<3.66+zn){let a=3.66+zn-Math.abs(t.z),o=52.5+2+zn-r;a<o?(t.z=Math.sign(t.z||1)*(3.66+zn),t.vz=0):(t.x=(52.5+2+zn)*e,t.vx=0)}}mark(t,e=this.part,n="foot"){let i=this.ball;i.hit={t:this.t,f:e,x:i.x,y:i.y,z:i.z},t&&(t.hit={t:this.t-Et+e*Et,x:i.x,y:i.y,z:i.z,vx:i.vx-t.vx,vz:i.vz-t.vz,part:n})}ballStep(t){let e=this.ball;if(e.kickAge=(e.kickAge??9)+t,e.recvAge=(e.recvAge??9)+t,e.owner||e.held)return;let n=e.x,i=e.y,r=e.z,a=e.y>.25,o=q(e.vx,e.vy,e.vz),l=1-(a?yh(o):ts)*o*t;if(e.vx*=l,e.vy*=l,e.vz*=l,a){let m=-e.spin*e.vz*t;e.vz+=e.spin*e.vx*t,e.vx+=m,e.vy-=e.top*q(e.vx,e.vz)*t,e.knuckle&&o>17&&(e.vz+=Math.sin(e.kickAge*9+e.kph)*e.knuckle*t)}if(e.spin&&(e.spin*=1-.12*t),(e.y>.11+.001||e.vy>0)&&(e.vy-=Qs*t),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<=.11)if(e.y=.11,e.vy<-.7){this.mark(),this.outbox.push({type:"bounce",v:-e.vy}),e.vy*=-.58;let m=.84+ot(e.top,-.08,.1);e.vx*=m,e.vz*=m,e.spin*=.4,e.top*=.3,e.knuckle=0}else{e.vy=0;let m=q(e.vx,e.vz),x=Math.max(0,m-yo*t);m>0&&(e.vx*=x/m,e.vz*=x/m)}let c=Math.sign(e.x)||1,h=e.x*c,u=.06+.11;if(h>52.5-.6&&h<52.5+.6){if(e.y<2.44+u)for(let m of[-3.66,3.66]){let x=h-52.5,_=e.z-m,y=q(x,_);y<u&&this.bouncePost(c,x/(y||1),0,_/(y||1),u-y)}if(Math.abs(e.z)<3.66+.06){let m=e.x*c-52.5,x=e.y-2.44,_=q(m,x);_<u&&this.bouncePost(c,m/(_||1),x/(_||1),0,u-_)}}let f=e.x*c;if(n*c<=52.5+.11&&f>52.5+.11&&Math.abs(e.z)<3.66&&e.y<2.44&&(e.inNet=c),e.inNet===c){let m=54.38-e.y*.32;f>m&&(e.x=m*c,e.vx*c>2&&this.outbox.push({type:"net",x:e.x,y:e.y,z:e.z,v:e.vx*c}),e.vx*=-.08,e.vz*=.35,e.vy*=.4),Math.abs(e.z)>3.66-.12&&(e.z=Math.sign(e.z)*(3.66-.12),e.vz*=-.1,e.vx*=.5),e.y>2.44-.12&&(e.y=2.44-.12,e.vy*=-.1),f<52.5-.3&&(e.inNet=0)}else f>52.5+.02&&f<52.5+2&&Math.abs(e.z)<3.66+.11&&e.y<2.44&&(Math.abs(r)>=3.66+.11-.02||Math.abs(e.z)>3.66-.1?(e.z=Math.sign(e.z)*(3.66+.11),e.vz*=-.2,e.vx*=.6):n*c>=52.5+2?(e.x=(52.5+2)*c,e.vx*=-.2):i>=2.44&&(e.y=2.44+.11,e.vy*=-.2));let p=52.5+4.4,g=34+3.6;Math.abs(e.x)>p&&(e.x=Math.sign(e.x)*p,e.vx*=-.3),Math.abs(e.z)>g&&(e.z=Math.sign(e.z)*g,e.vz*=-.3),this.phase==="live"&&(e.shot&&!e.shot.done&&this.trySave(),this.touchBodies(n,r))}bouncePost(t,e,n,i,r){let a=this.ball;a.x+=e*r*t,a.y+=n*r,a.z+=i*r;let o=a.vx*t*e+a.vy*n+a.vz*i;o<0&&(a.vx-=1.62*o*e*t,a.vy-=1.62*o*n,a.vz-=1.62*o*i,-o>3&&(this.emit("post",{v:-o}),a.shot&&!a.shot.done&&(a.shot.res="post",a.shot.wood=!0)))}trySave(){let t=this.ball,e=t.shot,n=this.teams[1-e.team],i=n.players.find(f=>f.gk);if(!i)return;let r=(i.x-t.x)*Math.sign(t.vx);if(r>.3||r<-.4)return;let a=i.a,o=i.dive,l;if(o&&!o.flat){let f=ot(o.t/Math.max(o.T,.1),0,1),d=.35+1.2*f,p=hn(1,o.h,f),g=i.z+Math.sign(o.dz)*d;l=Zf(0,t.y,t.z,0,.75,i.z,0,p,g)}else l=Zf(0,t.y,t.z,0,.1,i.z,0,1.95,i.z)-.18-(Math.abs(t.z-i.z)<.9?.12:0);e.luck??=this.r.n();let c=Je.sv+.18*a.gkDiv+.09*a.gkRef-this.teams[e.team].edge*.07-.01*(q(t.vx,t.vy,t.vz)-22)+.09*e.luck;if(l>c)return;this.mark(i,this.part,t.y<.5&&!o?"foot":"hands");let h=q(t.vx,t.vy,t.vz);e.done=!0,e.res="saved",this.creditSot(e),i.st.saves++,n.stats.saves++;let u=this.r()<ot(1.35-h/27+(a.gkHan-.75)*1.2-(o&&!o.flat?.42:0),.04,.96);if(this.emit("save",{p:i,shot:e,hold:u}),u)this.take(i,!0),i.hands=!0;else{let f=Math.sign(t.z-i.z)||(this.r()<.5?1:-1),d=-Math.sign(i.x),p=this.r()<.78;t.vx=p?-d*(2+this.r()*3):d*(3+this.r()*5),t.vz=f*(3.5+this.r()*5),t.vy=1+this.r()*3,t.last=i,t.target=null,t.kickAge=0,i.cool=.4}}creditSot(t){if(!t.sot){t.sot=!0,t.p.st.sot++,this.teams[t.team].stats.sot++;let e=this.teams[1-t.team].players.find(n=>n.gk).st;e.faced++,e.xgf+=t.xg}}coming(t){let e=this.ball,n=e.vx-t.vx,i=e.vz-t.vz;return(e.x-t.x)*n+(e.z-t.z)*i<0||q(n,i)<1.5&&q(e.x-t.x,e.z-t.z)>.55}touchBodies(){let t=this.ball,e=q(t.vx,t.vy,t.vz),n=null,i=9,r=t.target,a=r&&r.cool<=0&&r.stun<=.25?q(t.x-r.x,t.z-r.z):9;for(let f of this.all){if(f.cool>0||f.stun>.25||f.dive||t.last===f&&t.kickAge<.3)continue;let d=q(t.x-f.x,t.z-f.z),p=t.last&&t.last.team!==f.team;if(p&&a<1.1&&a<d)continue;let g=t.shot?p&&!f.gk?.56:f.gk&&p?.5:.3:p?.26+.2*f.a.int:t.y>1.25?.85:Math.min(.8,.55+.2*f.a.ctl+(f===t.target?.1:0));d<g&&d<i&&!(d>(t.y>1.25?.28:.38)&&this.coming(f))&&t.y<(f.gk?2.5:1.95+(f.h?(f.h-180)/100:0))&&(i=d,n=f)}if(!n)return;let o=n,l=t.last&&t.last.team!==o.team,c=this.teams[o.team];if(this.off&&this.off.has(o)&&t.last&&t.last.team===o.team){c.stats.off++,o.st.off++,this.emit("offside",{p:o,team:o.team}),this.restart({type:"free",team:1-o.team,x:ot(o.x,-52.5+1,52.5-1),z:o.z,off:!0});return}if(t.shot&&!t.shot.done){if(o.gk&&l)return;this.mark(o),t.shot.done=!0,l&&(t.shot.res="blocked",this.emit("block",{p:o,shot:t.shot}),this.defAct(o,"blk"));let f=.32;t.vx=-t.vx*f+(this.r()-.5)*5,t.vz=t.vz*.5+(this.r()-.5)*6,t.vy=1+this.r()*2.5,t.last=o,o.cool=.3,t.target=null;return}if(t.y<=1.25)this.mark(o);else{this.header(o,c,l);return}let h=ot((e-7)/24,0,1)+(t.y>.6?.12:0)+this.pressure(o,1.8)*.16,u=o.gk||this.r()<ot(1.06-h*(1.35-.95*o.a.ctl)-(l?.1-.12*o.a.int:0),.15,.995);l&&t.passFrom&&(this.defAct(o,"inter"),c.stats.inter++),u?this.take(o):(!l&&o===t.target&&(o.st.mis++,o.st.lost++),t.vx=t.vx*.25+o.vx*.5+(this.r()-.5)*3,t.vz=t.vz*.25+o.vz*.5+(this.r()-.5)*3,t.vy=this.r()*1.5,t.last=o,t.target=null,o.cool=.28,t.kickAge=.3,t.passFrom=null)}take(t,e){let n=this.ball,i=this.teams[t.team];if(n.passFrom&&n.passFrom.team===t.team&&n.passFrom!==t?this.completed(t):n.last&&n.last.team!==t.team&&(n.last.st.lost++,n.passFrom=null),n.spell++,this.side!==t.team){this.side=t.team,i.stats.wins++,!e&&!n.shot&&t.st.rec++;for(let o of i.players)this.t-o.prT<4&&(o.st.pressW++,o.prT=-99)}t.cx=t.x,t.cz=t.z,t.bd=t.yaw,t.move=t.duel=t.turnTo=null,t.space=0,t.tk=null;let r=t.x*i.side;Qi(r,t.z)&&t.st.boxT++,r>17.5&&i.stats.f3T++,n.owner=t,n.last=t,n.target=null,n.passTo=null,n.spin=0,n.inNet=0,n.shot&&(n.shot.done=!0),n.shot=null,this.off=null,t.hold=0,t.think=.05,t.st.touches++,t.st.pos.push([t.x*i.side,t.z*i.side]),t.run=0,t.drb=0,t.gk&&Math.abs(t.x)>52.5-16.5&&Math.abs(t.z)<20&&(e||n.y>.5||!n.passFrom)&&(t.hands=!0);let a=this.control;a&&(a.team===t.team?t.gk||(a.player=t):a.auto!==!1&&a.player&&q(a.player.x-t.x,a.player.z-t.z)>7&&this.switchPlayer(!0))}header(t,e,n){let i=this.ball,r=this.opp(e),a=t,o=-9;for(let p of this.all){let g=q(i.x-p.x,i.z-p.z);if(g>.9||p.stun>0||p.cool>0)continue;let m=p.gk?Math.abs(p.x)>52.5-16?1.25+.5*p.a.gkPos:0:p.a.hea*.5+p.a.jmp*.35+((p.h||182)-175)*.018+p.a.str*.15-g*.25+this.r()*.5+(p===i.target?.3:0);m>o&&(o=m,a=p)}if(t=a,e=this.teams[t.team],n=i.last&&i.last.team!==t.team,!t.gk){for(let p of this.opp(e).players)if(!p.gk&&q(i.x-p.x,i.z-p.z)<1.9){t.st.aeA++,t.st.aeW++,t.st.duA++,t.st.duW++,p.st.aeA++,p.st.duA++;break}}if(this.off&&this.off.has(t)&&i.last.team===t.team){e.stats.off++,t.st.off++,this.emit("offside",{p:t,team:t.team}),this.restart({type:"free",team:1-t.team,x:t.x,z:t.z,off:!0});return}if(this.mark(t,this.part,t.gk?"hands":i.y>1.45?"head":"chest"),t.gk){this.take(t,!0),t.hands=!0,this.outbox.push({type:"act",p:t,kind:"catch",c:0}),this.emit("claim",{p:t}),t.st.claim++;return}if(i.y<1.7&&this.pressure(t,2.2)<.2&&this.r()<t.a.ctl){i.vx*=.1,i.vz*=.1,i.vy=-1,i.y=.9,this.take(t);return}this.outbox.push({type:"act",p:t,kind:"header",c:.05});let l=this.U(e,t.x),{d:c}=js(l,t.z);if(!n&&i.passFrom&&i.passFrom.team===t.team&&i.passFrom!==t&&this.completed(t),c<13.5&&l<52.5-.8){let p=this.pressure(t,2.2);i.passFrom=n?null:i.passFrom,this.strike(t,e,{head:!0,tz:(this.r()<.5?-1:1)*3.66*.68,ty:this.r()<.6?.5:1.7,xg:qf(l,t.z*e.side,1,p,this.laneCount(t,e)),press:p,pen:0,d:c,power:.6,set:i.set});return}n&&(l<-22?this.defAct(t,"clr"):i.passFrom&&(this.defAct(t,"inter"),e.stats.inter++));let h=null,u=9;for(let p of e.players){if(p===t||p.gk)continue;let g=q(p.x-t.x,p.z-t.z),m=Math.abs(g-9)+(this.U(e,p.x)<l?3:0);g>4&&g<20&&m<u&&(u=m,h=p)}let f=h&&this.r()<.45+.4*t.a.hea?Math.atan2(h.z-t.z,h.x-t.x):Math.atan2(this.r.n()*.6,e.side),d=l<-25?13:8.5;i.vx=Math.cos(f)*d,i.vz=Math.sin(f)*d,i.vy=l<-25?5:1.5,i.last=t,i.target=h,i.kickAge=0,i.passFrom=null,t.cool=.4,this.off=null}contests(){let t=this.ball,e=t.owner;if(!e||e.gk)return;let n=this.teams[1-e.team],i=n.players.find(r=>r.gk);i.cool>0||i.stun>0||q(t.x-i.x,t.z-i.z)>1.35||e.act||!Qi(-this.U(n,t.x),t.z)||(i.dive={side:Math.sign(t.z-i.z)||1,t:0,dz:ot((t.z-i.z)*1.1,-1.4,1.4),h:.1,T:.18,smother:!0},i.cool=.5+this.r()*.25,i.st.tkA++,this.r()<.45+.35*i.a.gkRef?this.winBall(i,e,!0):(i.stun=.35+.35*e.a.dri,this.outbox.push({type:"beaten",p:i,by:e})))}resolveTackle(t,e){let n=this.ball,i=n.owner;if(t.st.tkA++,!i||i.team===t.team||i.gk&&i.hands){i||t.st.tkA--;return}let r=this.teams[i.team];if(q(n.x-t.x,n.z-t.z)>(e?1.4:1.08+.18*t.a.tck)){t.stun=.28;return}let o=this.control?this.control.team===t.team?.06:[-.12,0,.09][this.level]:0,l=Math.cos(Ne(Math.atan2(t.z-i.z,t.x-i.x),i.yaw))<-.35,c=q(n.x-i.x,n.z-i.z)>.78,h=ot(Je.tw+(t.a.tck*.65+t.a.str*.15+t.a.int*.2-(i.a.dri*.6+i.a.agi*.2+i.a.str*.2))*.95+(c?.16:0)+(l?-.16:.04)+(e?.08:0)+(i.act?.1:0)-(i.move?.22*i.a.dri:0)-r.edge*.05+o,.08,.88);if(this.r()<h){this.winBall(t,i,this.r()<.6,e);return}if(this.r()<(.21+(l?.24:0)+(e?.24:0))*(.6+.8*t.a.agg)*(Qi(this.U(r,i.x),i.z)?.3:1)){this.foul(t,i,e,l);return}t.stun=.32+.3*i.a.dri,i.duel||i.st.drbA++,i.duel=null,this.wonDuel(i,t),this.outbox.push({type:"beaten",p:t,by:i})}winBall(t,e,n,i){let r=this.ball,a=this.teams[t.team];this.defAct(t,"tackles"),a.stats.tackles++,t.st.duA++,t.st.duW++,e.st.duA++,e.st.lost++,e.st.disp++,this.endCarry(e),this.emit("tackle",{p:t,on:e});let o=this.r()<(i?.6:.12)+(t.a.str-e.a.bal)*.5;if(e.stun=o?2:.45,e.down=o,this.outbox.push({type:"act",p:e,kind:o?"fall":"stumble",c:0}),e.act=e.move=e.duel=e.turnTo=null,r.passFrom=null,r.owner=null,r.last=t,r.target=null,r.kickAge=.4,this.mark(t,1),n)e.cool=.6,this.take(t),t.gk&&(t.hands=!0);else{let l=a.players.filter(h=>h!==t&&!h.gk).sort((h,u)=>q(h.x-r.x,h.z-r.z)-q(u.x-r.x,u.z-r.z))[0],c=(l?Math.atan2(l.z-r.z,l.x-r.x):t.yaw)+this.r.n()*.7;r.vx=Math.cos(c)*5.5,r.vz=Math.sin(c)*5.5,r.vy=.8,e.cool=.6,t.cool=.25}}foul(t,e,n,i){let r=this.teams[t.team],a=this.teams[e.team],o=this.U(a,e.x),l=o>52.5-16.5&&Math.abs(e.z)<20.15;r.stats.fouls++,this.defAct(t,"fouls"),e.st.fouled++,e.st.duA++,e.st.duW++,t.st.duA++,this.endCarry(e);let c=r.players.filter(d=>!d.gk&&d!==t&&this.U(a,d.x)>o-1&&Math.abs(d.z-e.z)<18).length,h=c===0&&o>8&&Math.abs(e.z)<22,u=this.r(),f=null;!t.gk&&(h&&!l&&u<.07||n&&i&&u<.04)?f="red":u<.2+(n?.2:0)+(i?.16:0)+(c<2&&o>0?.25:0)+(l?.1:0)&&(f=t.yellow?!t.gk&&this.r()<.5?"second":null:"yellow"),(f==="yellow"||f==="second")&&(t.yellow++,t.st.yellow++,r.stats.yellow++),this.emit("foul",{p:t,on:e,card:f,pen:l}),this.outbox.push({type:"act",p:e,kind:"fall",c:0}),e.stun=2.2,e.down=!0,this.restart({...l?{type:"penalty",x:(52.5-11)*a.side,z:0}:{type:"free",x:ot(e.x,-52.5+2,52.5-2),z:ot(e.z,-34+.5,34-.5)},team:a.i,after:f?3.6:l?2.2:1.6,card:f,by:t}),f&&f!=="yellow"&&this.sendOff(t)}sendOff(t){let e=this.teams[t.team];t.out=!0,t.st.red=1,e.stats.red++,t.cool=1e9,t.setTarget=null,e.players=e.players.filter(n=>n!==t),this.control?.player===t&&this.switchPlayer(!0)}bounds(){let t=this.ball,e=Math.sign(t.x);if(!(t.owner&&!t.owner.act&&Math.abs(t.x)<=52.5+.11&&Math.abs(t.z)<=34+.11)&&t.owner?.act?.kind!=="throwin"){if(t.inNet&&Math.abs(t.x)>52.5+.11){this.goal(e);return}if(Math.abs(t.x)>52.5+.11){let n=this.teams.find(r=>-r.side===e),i=t.last?t.last.team:n.i;if(t.shot&&!t.shot.done&&(t.shot.done=!0),i===n.i){let r=this.opp(n);r.stats.corners++,this.emit("corner",{team:r.i}),this.restart({type:"corner",team:r.i,x:(52.5-.3)*e,z:(34-.3)*(Math.sign(t.z)||1)})}else this.emit("goalkick",{team:n.i,shot:t.shot}),this.restart({type:"goalkick",team:n.i,x:(52.5-5.5)*e,z:5*(Math.sign(t.z)||1)});return}if(Math.abs(t.z)>34+.11){let n=t.last?t.last.team:0;this.restart({type:"throw",team:1-n,x:ot(t.x,-52.5+1,52.5-1),z:Math.sign(t.z)*(34+.15)})}}}goal(t){let e=this.teams.find(o=>o.side===t),n=this.ball,i=n.shot&&n.shot.team===e.i?n.shot:this.shots.length&&this.t-this.shots.at(-1).t0<2.5&&this.shots.at(-1).team===e.i?this.shots.at(-1):null;this.score[e.i]++;let r=!1,a=i?i.p:n.last;i?(i.res="goal",i.done=!0,this.opp(e).players.find(o=>o.gk).st.conc++,this.creditSot(i),i.p.st.goals++,i.assist&&i.assist.st.assists++):a&&a.team!==e.i?r=!0:a&&a.st.goals++,this.emit("goal",{p:a,team:e.i,own:r,assist:i&&i.assist,shot:i,score:[...this.score]}),this.restart({type:"kickoff",team:1-e.i,x:0,z:0,after:5.6,scorer:a})}restart(t,e){let n=this.ball;n.owner&&(n.owner.hands=!1,n.owner.act=null);for(let r of this.all)r.tk=r.move=r.duel=r.turnTo=null,r.lag=0;n.owner=null,n.spin=n.top=n.knuckle=0,n.shot=null,n.target=null,n.passFrom=null,n.set=null,this.off=null,this.phase="dead";let i=this.teams[t.team];t.t=0,t.placed=!1,t.wait=e?0:t.after||{throw:.7,goalkick:1.5,corner:1.5,free:1.6,penalty:2.2,kickoff:1}[t.type],t.cut=t.type!=="throw",t.go=t.wait+{throw:1.3,goalkick:1.3,corner:1.7,free:1.5,penalty:2.2,kickoff:e?1.6:1.3}[t.type],this.dead=t}stepDead(){let t=this.dead,e=this.ball,n=this.teams[t.team],i=this.opp(n);if(t.t+=Et,t.card&&t.t<2.8&&!t.placed&&(t.by.setTarget={x:t.by.x,z:t.by.z,v:.2}),t.scorer&&!t.placed){let l=t.scorer,c=this.teams[l.team];if(t.t<t.wait){let h=ot(l.x+0,-52.5,52.5);l.setTarget={x:t.cx??(t.cx=Math.sign(h)*(52.5-4)),z:t.cz??(t.cz=(Math.sign(l.z)||1)*29),v:.8};for(let u of c.players)u!==l&&!u.gk&&q(u.x-l.x,u.z-l.z)<35&&(u.setTarget={x:l.x+Math.cos(u.k*2)*1.5,z:l.z+Math.sin(u.k*2)*1.5,v:.8})}}if(t.t>=t.wait&&!t.placed&&(t.placed=!0,this.place(t,n,i),t.cut&&this.outbox.push({type:"cut",kind:t.type}),this.emit("restart",{kind:t.type,team:n.i})),!t.placed)return;e.held=!0,e.vx=e.vy=e.vz=0,t.type!=="throw"&&(e.x=t.x,e.z=t.z,e.y=.11);let r=t.taker,a=Math.atan2(-r.z,n.side*52.5-r.x);if(t.type==="throw")if(r.setTarget={x:t.x,z:t.z+Math.sign(t.z)*.25,v:.95,look:{x:t.x,z:0}},q(r.x-t.x,r.z-t.z)<.7)e.x+=(r.x-e.x)*.35,e.z+=(r.z-e.z)*.35,e.y+=(2.05-e.y)*.35;else{let l=t.x-e.x,c=t.z-e.z,h=Math.min(1,16*Et/(q(l,c)||1));e.x+=l*h,e.z+=c*h,e.y=.11}else t.t<=t.go-(t.type==="kickoff"?0:.95)?r.setTarget={x:t.wx,z:t.wz,v:.2,look:e}:r.setTarget={x:e.x-Math.cos(t.aim??a)*.45,z:e.z-Math.sin(t.aim??a)*.45,v:.72,look:e};let o=this.control;if(o&&o.team===t.team&&(t.type==="penalty"||t.direct)&&!r.act){if(o.player=r,o.setPiece=t.type,t.aim=Math.atan2(ot(o.z,-1,1)*3,n.side*52.5-r.x),!o.shot&&t.t<t.go+9)return}else o&&(o.setPiece=null);t.t>=t.go&&(t.type!=="throw"||q(r.x-t.x,r.z-t.z)<.9||t.t>t.go+3)&&this.takeRestart(t,n,i)}place(t,e,n){let i=(c,h,u,f)=>{c.x=ot(h,-55,55),c.z=ot(u,-36.5,36.5),c.vx=c.vz=0,c.dive=c.slide=c.act=null,c.stun=0,c.down=!1,c.run=0,c.yaw=c.pyaw=Math.atan2((f?.z??t.z)-c.z,(f?.x??t.x)-c.x),c.px_=c.x,c.pz_=c.z},r=e.side,a=this.ball;a.inNet=0;for(let c of this.all)c.setTarget=null,t.cut&&(c.dive=null,c.hands=!1,c.out&&i(c,c.x*.4,-34-3.2));let o=c=>c.players.filter(h=>!h.gk),l=[e,n].map(c=>c.players.find(h=>h.gk));if(t.type==="kickoff"){for(let h of this.teams){h.lineU=-22,h.hasK=.5;for(let u of h.players){let f=u.gk?-49.5:Math.min(-1.2,-40+u.tier*38+5),d=u.w0*.85,p=f*h.side,g=d*h.side;if(h!==e&&q(p,g)<9.6){let m=9.6/(q(p,g)||1);p=p*m||-9.6*h.side,g*=m}i(u,p,g,{x:0,z:0})}}let c=o(e).sort((h,u)=>u.tier-h.tier);t.taker=c[0],i(c[0],-.45*r,.1,{x:0,z:0}),i(c[1],-1.5*r,7.5,{x:0,z:0})}else if(t.type==="corner"){let c=o(e),h=o(n),u=Math.sign(t.z),f=c.reduce((m,x)=>x.a.crs>m.a.crs&&x.cat!=="FWD"?x:m,c.find(m=>m.cat!=="FWD")||c[0]);t.taker=f,t.aim=Math.atan2(-u,-.45*r),i(f,t.x-Math.cos(t.aim)*2.5,t.z-Math.sin(t.aim)*2.5);let d=c.filter(m=>m!==f).sort((m,x)=>x.a.hea+(x.h||180)/200-m.a.hea-(m.h||180)/200),p=[[6.2,2.2],[7.5,-2.5],[9.5,.5],[11.5,-5],[12,4.5],[17.5,-1],[20,9]];d.forEach((m,x)=>x<7?i(m,(52.5-p[x][0])*r,p[x][1]*u+this.r()-.5):i(m,(3-x)*2.6*r,(x-8)*14)),h.sort((m,x)=>x.a.hea-m.a.hea).forEach((m,x)=>{x<6?i(m,(52.5-p[x][0]+1)*r,p[x][1]*u+.4):x===6?i(m,(52.5-.9)*r,3*u):x===7?i(m,(52.5-5)*r,5.5*u):x===8?i(m,(52.5-18)*r,6*u):i(m,(x-9)*6*r+4*r,(x-9)*10)}),i(l[1],(52.5-.9)*r,.4*u),i(l[0],(-52.5+14)*r,0)}else if(t.type==="goalkick"){for(let c of this.teams){c.lineU=c===e?-30:-6,c.hasK=c===e?1:0;for(let h of o(c)){let u=c===e?-33+h.tier*44:-14+h.tier*34;i(h,u*c.side,h.w0*.92*c.side)}}t.taker=l[0],i(l[0],t.x-1.6*r,t.z+.6,{x:0,z:0}),i(l[1],(52.5-7)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="penalty"){let c=o(e);t.taker=c.reduce((u,f)=>(f.a.pen||f.a.fin)>(u.a.pen||u.a.fin)?f:u,c[0]);let h=0;for(let u of[...c,...o(n)])u!==t.taker&&(i(u,(52.5-18.5-h%3*1.6)*r,-13+h*1.4),h++);i(t.taker,t.x-2.6*r,-.9*r),i(l[1],(52.5-.25)*r,0),i(l[0],(-52.5+6)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="free"){let c=this.U(e,t.x),h=q(52.5-c,t.z),u=o(e);t.direct=h<29&&Math.abs(t.z)<17&&!t.off,t.taker=t.direct?u.reduce((d,p)=>p.a.fk+p.a.crv*.4>d.a.fk+d.a.crv*.4?p:d,u[0]):u.reduce((d,p)=>q(p.x-t.x,p.z-t.z)<q(d.x-t.x,d.z-t.z)?p:d,u[0]);let f=Math.atan2(-t.z,r*52.5-t.x);t.aim=f;for(let d of this.teams){let p=d===e,g=this.U(d,t.x),m=ot(g*.62-(p?9:14),-38,12);d.lineU=m;for(let x of o(d)){let _=m+x.tier*(p?40:27),y=x.w0*(p?.9:.65)+t.z*d.side*.2;p&&(_=Math.min(_,52.5-9)),i(x,_*d.side,y*d.side)}}i(t.taker,t.x-Math.cos(f)*1.9-Math.sin(f)*.5,t.z-Math.sin(f)*1.9+Math.cos(f)*.5),t.direct&&(o(n).sort((p,g)=>p.tier-g.tier).slice(2,6).forEach((p,g)=>i(p,t.x+Math.cos(f)*9.2-Math.sin(f)*(g-1.5)*.66,t.z+Math.sin(f)*9.2+Math.cos(f)*(g-1.5)*.66)),i(l[1],(52.5-1.2)*r,-Math.sign(t.z||1)*-.9));for(let d of this.all)if(d.team!==e.i){let p=q(d.x-t.x,d.z-t.z);if(p<9.1){let g=9.15/(p||1);d.x=t.x+(d.x-t.x||1)*g,d.z=t.z+(d.z-t.z)*g,d.px_=d.x,d.pz_=d.z}}}else if(t.type==="throw"){let c=o(e);t.taker=c.reduce((h,u)=>{let f=d=>q(d.x-t.x,d.z-t.z)-(d.cat==="DEF"&&Math.abs(d.w0)>15?8:0)+(d.cat==="FWD"?6:0);return f(u)<f(h)?u:h},c[0])}t.cut&&this.collide(),t.wx=t.taker.x,t.wz=t.taker.z;for(let c of this.all)c.px_=c.x,c.pz_=c.z,t.cut&&c!==t.taker&&(c.setTarget={x:c.x,z:c.z,v:.2,look:{x:t.x,z:t.z}})}takeRestart(t,e,n){let i=this.ball,r=t.taker;i.held=!1,this.phase="live";for(let h of this.all)h.setTarget=null,h.think=.2;i.owner=r,i.last=r,r.cx=r.x,r.cz=r.z,r.hold=1,r.act=null,r.hands=!1,i.kickAge=0,i.spot=t.type!=="throw";let a=e.side;this.noOffside=t.type!=="free";let o=this.control?.team===e.i?this.control:null,l=o?.shot;if(o&&(o.setPiece=null,o.shot=o.kick=null),l&&(t.type==="penalty"||t.direct)){let h=t.type!=="penalty",u=Math.abs(o.z)>.15?Math.sign(o.z):this.r()<.5?-1:1,{d:f}=js(this.U(e,r.x),r.z),d=u*3.66*(.55+.32*Math.min(1,Math.abs(o.z))),p=Math.max(0,l.power-.85)*4;this.startAct(r,"shot",.3,{x:52.5*a,z:d},()=>this.strike(r,e,{tz:d,ty:(h?1.5:.3)+l.power*(h?.6:1.5)+p,xg:h?ot(.11-(f-18)*.005,.03,.12):.78,press:0,pen:0,d:f,power:h?.1+l.power*.45:.35+l.power*.6,fk:!0,set:h?"Free kick":"Penalty",foot:r.foot}),r.foot);return}if(t.type==="penalty"){let h=(this.r()<.5?-1:1)*3.66*(.6+.22*this.r());this.startAct(r,"shot",.3,{x:52.5*a,z:h},()=>this.strike(r,e,{tz:h,ty:this.r()<.6?.4:1.6,xg:.78,press:0,pen:0,d:11,power:.75,fk:!0,set:"Penalty"}),r.foot);return}if(t.type==="corner"){let h=Math.sign(t.z),u=e.players.filter(d=>d!==r&&!d.gk&&Math.hypot(d.x-52.5*a,d.z)<16),f=u[this.r()*u.length|0]||e.players[9];i.set="Corner",this.pass(r,e,{to:f,tx:f.x-.8*a,tz:f.z+h*.5,d:q(f.x-i.x,f.z-i.z),type:"cross",air:1.25});return}if(t.type==="free"&&t.direct&&this.r()<.72){let h=-Math.sign(t.z||1)*3.66*-.72*(this.r()<.6?1:-1),u=this.U(e,r.x),{d:f}=js(u,r.z);this.startAct(r,"shot",.3,{x:52.5*a,z:h},()=>{let d=r.a.fin;this.strike(r,e,{tz:h,ty:1.9,xg:ot(.11-(f-18)*.005,.03,.12),press:0,pen:0,d:f,power:.35,fk:!0,set:"Free kick",foot:r.foot})},r.foot);return}if(t.type==="throw"){let h=e.players.filter(p=>p!==r&&!p.gk).map(p=>({q:p,s:Math.abs(q(p.x-r.x,p.z-r.z)-11)+this.pressure(p,4)*9})).sort((p,g)=>p.s-g.s)[0].q,u=ot(h.x+h.vx*.5,-52.5+1,52.5-1),f=ot(h.z,-34+1.5,34-1.5),d=ot(q(u-r.x,f-r.z),4,24);i.owner=r,this.startAct(r,"throwin",.25,{x:u,z:f},()=>{let p=Math.atan2(f-i.z,u-i.x),g=.55+d*.025;i.y=2.1,i.vx=Math.cos(p)*d/g,i.vz=Math.sin(p)*d/g,i.vy=(.3-2.1)/g+.5*Qs*g,this.release(r,h),i.passFrom=null,r.cool=.8,this.off=null},"R");return}if(t.type==="goalkick"&&this.r()<.45+.3*e.style.direct){let h=e.players.filter(f=>f.tier>.5),u=h[this.r()*h.length|0];this.pass(r,e,{to:u,tx:u.x,tz:u.z,d:q(u.x-i.x,u.z-i.z),type:"long",air:2.2});return}let c=this.bestPass(r,e,0,.002,!0);if(c.to)this.pass(r,e,c);else{let h=e.players.filter(f=>f!==r&&!f.gk).sort((f,d)=>q(f.x-r.x,f.z-r.z)-q(d.x-r.x,d.z-r.z))[0],u=q(h.x-i.x,h.z-i.z);this.pass(r,e,{to:h,tx:h.x,tz:h.z,d:u,v0:Js(u,5),type:"pass"})}}finish(t=3600*30){let e=0;for(;this.phase!=="over"&&e++<t;)this.step(),this.outbox.length=0;return this}};function vo(s,t,e,n,i,r){let a=i-e,o=r-n,l=ot(((s-e)*a+(t-n)*o)/(a*a+o*o||1),0,1);return q(s-e-a*l,t-n-o*l)}function Zf(s,t,e,n,i,r,a,o,l){let c=a-n,h=o-i,u=l-r,f=ot(((s-n)*c+(t-i)*h+(e-r)*u)/(c*c+h*h+u*u||1),0,1);return q(s-n-c*f,t-i-h*f,e-r-u*f)}var I1={pos:Int16Array,delta:Int16Array,uv:Uint16Array,si:Uint8Array,sw:Uint8Array,mask:Uint8Array,pid:Uint16Array,q:Int16Array,hip:Int16Array},ky=Math.PI*2,je=(s,t,e)=>s<t?t:s>e?e:s,Vt=(s,t,e)=>{let n=je((e-s)/(t-s),0,1);return n*n*(3-2*n)};function _o(s,t,e,n,i,r){let a=e[n],o=e[n+1],l=e[n+2],c=e[n+3],h=i[r],u=i[r+1],f=i[r+2],d=i[r+3];s[t]=c*h+a*d+o*f-l*u,s[t+1]=c*u-a*f+o*d+l*h,s[t+2]=c*f+a*u-o*h+l*d,s[t+3]=c*d-a*h-o*u-l*f}var es=new Float32Array(4);function L1(s,t,e,n){let i=Math.sin(n/2);return es[0]=s*i,es[1]=t*i,es[2]=e*i,es[3]=Math.cos(n/2),es}var Mo=class{constructor(t){let e=Uint8Array.from(atob(t.bin),r=>r.charCodeAt(0)).buffer,n=t.meta,i=(r,[a,o])=>new I1[r](e,a,o);this.bones=n.bones,this.parents=n.parents,this.shapes=n.shapes,this.NB=n.bones.length,this.b=Object.fromEntries(n.bones.map((r,a)=>[r,a])),this.heads=Float32Array.from(n.heads.flat()),this.parts={};for(let[r,a]of Object.entries(n.parts)){let o={};for(let l of["pos","delta","uv","si","sw","mask","pid"])o[l]=i(l,a[l]);o.n=a.n,o.lod=a.idx.map(([l,c])=>new Se(new Uint16Array(e,l,c),1)),o.attr={uv:new Se(o.uv,2,!0),skinIndex:new Se(o.si,4),skinWeight:new Se(o.sw,4,!0),aMask:new Se(o.mask,4,!0)},this.parts[r]=o}this.clips={};for(let[r,a]of Object.entries(n.clips))this.clips[r]={...a,q:Float32Array.from(i("q",a.q),o=>o/32767),hip:Float32Array.from(i("hip",a.hip),o=>o/1e4)};this.tex=t.tex;for(let r of Object.keys(this.clips))(r.startsWith("kick")||r==="side")&&(this.clips[r+"L"]=this.mirror(this.clips[r]))}async loadTextures(t){let e=new lo,n=Math.min(4,t.capabilities.getMaxAnisotropy()),i=async(r,a)=>{let o=await e.loadAsync(r);return o.flipY=!1,o.anisotropy=n,a&&(o.colorSpace=Re),o};this.skinTex=await Promise.all(this.tex.skin.map(r=>i(r,!0))),this.hairTex=await i(this.tex.hair,!0),this.clothN=await i(this.tex.clothN,!1),this.clothAO=(await e.loadAsync(this.tex.clothAO)).image}mirror(t){let e=this.NB,n=new Float32Array(t.q.length),i=t.hip.slice(),r=this.bones.map((a,o)=>/[LR]$/.test(a)?this.b[a.slice(0,-1)+(a.endsWith("L")?"R":"L")]:o);for(let a=0;a<t.n;a++){i[a*3]*=-1;for(let o=0;o<e;o++){let l=(a*e+o)*4,c=(a*e+r[o])*4;n[l]=t.q[c],n[l+1]=-t.q[c+1],n[l+2]=-t.q[c+2],n[l+3]=t.q[c+3]}}return{...t,q:n,hip:i,foot:"L"}}sample(t,e,n){let i=this.NB*4,r=e*t.fps;r=t.loop?(r%t.n+t.n)%t.n:je(r,0,t.n-1);let a=Math.floor(r),o=t.loop?(a+1)%t.n:Math.min(a+1,t.n-1),l=r-a,c=t.q,h=n.q,u=a*i,f=o*i;for(let d=0;d<i;d+=4){let p=c[u+d]*c[f+d]+c[u+d+1]*c[f+d+1]+c[u+d+2]*c[f+d+2]+c[u+d+3]*c[f+d+3],g=p<0?-l:l;for(let m=0;m<4;m++)h[d+m]=c[u+d+m]*(1-l)+c[f+d+m]*g;td(h,d)}for(let d=0;d<3;d++)n.hip[d]=t.hip[a*3+d]*(1-l)+t.hip[o*3+d]*l}geometry(t,e){let n=this.parts[t],i=n.n,r=n.delta.length/(i*3),a=new Float32Array(i*3),o=new Float32Array(i*3),l=new Float32Array((Math.max(...n.pid)+1)*3),c=this.shapes.map(d=>(e[d]||0)/1e5);for(let d=0;d<i;d++)for(let p=0;p<3;p++){let g=n.pos[d*3+p]/16e3;for(let m=0;m<r;m++)c[m]&&(g+=c[m]*n.delta[(d*r+m)*3+p]);a[d*3+p]=g}let h=n.lod[0].array;for(let d=0;d<h.length;d+=3){let p=h[d]*3,g=h[d+1]*3,m=h[d+2]*3,x=a[g]-a[p],_=a[g+1]-a[p+1],y=a[g+2]-a[p+2],v=a[m]-a[p],S=a[m+1]-a[p+1],M=a[m+2]-a[p+2],T=_*M-y*S,R=y*v-x*M,w=x*S-_*v;for(let b of[h[d],h[d+1],h[d+2]]){let I=n.pid[b]*3;l[I]+=T,l[I+1]+=R,l[I+2]+=w}}for(let d=0;d<i;d++){let p=n.pid[d]*3,g=Math.hypot(l[p],l[p+1],l[p+2])||1;for(let m=0;m<3;m++)o[d*3+m]=l[p+m]/g}let u=new Se(a,3),f=new Se(o,3);return n.lod.map(d=>{let p=new Ie;p.setIndex(d),p.setAttribute("position",u),p.setAttribute("normal",f);for(let g in n.attr)p.setAttribute(g,n.attr[g]);return p.boundingSphere=new Ke(new D(0,.9,0),1.6),p})}createPlayer(t,e){return new Sh(this,t,e)}};function td(s,t){let e=1/(Math.hypot(s[t],s[t+1],s[t+2],s[t+3])||1);s[t]*=e,s[t+1]*=e,s[t+2]*=e,s[t+3]*=e}var Wr=class{constructor(t){this.kit=t,this.q=new Float32Array(t.NB*4),this.hip=new Float32Array(3),this.w=new Float32Array(t.NB*4),this.p=new Float32Array(t.NB*3)}blend(t,e,n){let i=this.q,r=t.q;for(let o=0,l=0;o<i.length;o+=4,l++){let c=n?e*n[l]:e;if(c<=0)continue;let h=i[o]*r[o]+i[o+1]*r[o+1]+i[o+2]*r[o+2]+i[o+3]*r[o+3],u=h<0?-c:c;for(let f=0;f<4;f++)i[o+f]=i[o+f]*(1-c)+r[o+f]*u;td(i,o)}let a=n?e*n[0]:e;for(let o=0;o<3;o++)this.hip[o]+=(t.hip[o]-this.hip[o])*a}turn(t,e,n,i,r,a){if(Math.abs(r)<1e-4)return;let o=t*4;L1(e,n,i,r);let l=P1;a?_o(l,0,es,0,this.q,o):_o(l,0,this.q,o,es,0);for(let c=0;c<4;c++)this.q[o+c]=l[c]}solve(){let{parents:t,heads:e,NB:n}=this.kit,{q:i,w:r,p:a}=this;for(let o=0;o<n;o++){let l=t[o],c=o*4,h=o*3;if(l<0){for(let M=0;M<4;M++)r[c+M]=i[c+M];for(let M=0;M<3;M++)a[h+M]=this.hip[M];continue}let u=l*4,f=r[u],d=r[u+1],p=r[u+2],g=r[u+3],m=e[h]-e[l*3],x=e[h+1]-e[l*3+1],_=e[h+2]-e[l*3+2],y=2*(d*_-p*x),v=2*(p*m-f*_),S=2*(f*x-d*m);a[h]=a[l*3]+m+g*y+d*S-p*v,a[h+1]=a[l*3+1]+x+g*v+p*y-f*S,a[h+2]=a[l*3+2]+_+g*S+f*v-d*y,_o(r,c,r,u,i,c)}}write(t){let{heads:e,NB:n}=this.kit,{w:i,p:r}=this;for(let a=0;a<n;a++){let o=a*4,l=a*3,c=a*16,h=i[o],u=i[o+1],f=i[o+2],d=i[o+3],p=1-2*(u*u+f*f),g=2*(h*u+f*d),m=2*(h*f-u*d),x=2*(h*u-f*d),_=1-2*(h*h+f*f),y=2*(u*f+h*d),v=2*(h*f+u*d),S=2*(u*f-h*d),M=1-2*(h*h+u*u),T=e[l],R=e[l+1],w=e[l+2];t[c]=p,t[c+1]=g,t[c+2]=m,t[c+3]=0,t[c+4]=x,t[c+5]=_,t[c+6]=y,t[c+7]=0,t[c+8]=v,t[c+9]=S,t[c+10]=M,t[c+11]=0,t[c+12]=r[l]-(p*T+x*R+v*w),t[c+13]=r[l+1]-(g*T+_*R+S*w),t[c+14]=r[l+2]-(m*T+y*R+M*w),t[c+15]=1}}},P1=new Float32Array(4),oe=(s,t)=>[s[t],s[t+1],s[t+2]],Fn=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],wh=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Jf=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],fn=s=>Math.sqrt(wh(s,s)),ed=(s,t)=>{let[e,n,i,r]=s,a=[2*(n*t[2]-i*t[1]),2*(i*t[0]-e*t[2]),2*(e*t[1]-n*t[0])];return[t[0]+r*a[0]+n*a[2]-i*a[1],t[1]+r*a[1]+i*a[0]-e*a[2],t[2]+r*a[2]+e*a[1]-n*a[0]]},hi=(s,t)=>{let e=[0,0,0,1];return _o(e,0,s,0,t,0),e},Mh=s=>[-s[0],-s[1],-s[2],s[3]],Ci=(s,t)=>{let e=fn(s)||1,n=Math.sin(t/2)/e;return[s[0]*n,s[1]*n,s[2]*n,Math.cos(t/2)]},un=(s,t)=>[s[t],s[t+1],s[t+2],s[t+3]],jf=(s,t,e)=>{let n=s[0]*t[0]+s[1]*t[1]+s[2]*t[2]+s[3]*t[3]<0?-e:e,i=s.map((a,o)=>a*(1-e)+t[o]*n),r=Math.hypot(...i);return i.map(a=>a/r)},bh=(s,t,e)=>s.map((n,i)=>n+(t[i]-n)*e),Qf=(s,t,e,n)=>s.map((i,r)=>i*(1-n)*(1-n)+2*t[r]*n*(1-n)+e[r]*n*n);function Un(s,t,e,n,i,r){let{w:a,p:o,q:l}=s,c=oe(o,t*3),h=oe(o,e*3),u=oe(o,n*3),f=Fn(h,c),d=Fn(u,h),p=fn(f),g=fn(d),m=Fn(i,c),x=Math.min(fn(m),(p+g)*.997),_=Jf(f,d),y=Math.acos(je(wh(f,d)/(p*g),-1,1)),v=Math.PI-Math.acos(je((p*p+g*g-x*x)/(2*p*g),-1,1)),S=Ci(fn(_)>1e-4?_:[1,0,0],v-y),M=Fn([h[0]+0,h[1],h[2]],c),T=ed(S,d),R=[M[0]+T[0],M[1]+T[1],M[2]+T[2]],w=Jf(R,m),b=Ci(fn(w)>1e-6?w:[1,0,0],Math.atan2(fn(w),wh(R,m))),I=hi(b,un(a,t*4)),C=hi(b,hi(S,un(a,e*4))),k=un(a,s.kit.parents[t]*4),N=(G,z)=>{l[z]=G[0],l[z+1]=G[1],l[z+2]=G[2],l[z+3]=G[3]};N(hi(Mh(k),I),t*4),N(hi(Mh(I),C),e*4),N(hi(Mh(C),r),n*4)}var D1={side:{out:1.15,toe:.02,at:.42,bs:.36,bh:.16,ft:.4,fh:.16,cross:.05,lean:.12,tilt:.05},drive:{out:.22,toe:.72,at:.5,bs:.62,bh:.5,ft:.66,fh:.46,cross:.12,lean:.2,tilt:.15},finesse:{out:.8,toe:.2,at:.45,bs:.5,bh:.32,ft:.52,fh:.36,cross:.34,lean:.06,tilt:.17},loft:{out:.45,toe:.42,at:.55,bs:.6,bh:.42,ft:.62,fh:.62,cross:.16,lean:-.1,tilt:.16},heel:{heel:1,out:0,toe:0,at:0,bs:.3,bh:.12,ft:.3,fh:.14,cross:0,lean:.12,tilt:.05}},nd=s=>`{ float rim=1.-saturate(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*rim*rim*rim*${s}; }
#include <opaque_fragment>`,k1=s=>t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMask; varying vec4 vMask;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMask=aMask;
transformed+=normal*uGlove.a*aMask.z*.006+normal*uSleeve.a*aMask.w*.008;`).replace("void main() {",`uniform vec4 uGlove; uniform vec4 uSleeve; varying vec3 vP;
void main() { vP=position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMask; uniform vec3 uTint; uniform vec4 uBeard; uniform vec4 uScalp; uniform vec4 uGlove; uniform vec4 uSleeve; uniform float uCut; uniform vec3 uIris; varying vec3 vP;`).replace("#include <map_fragment>",`#include <map_fragment>
      vec2 ey=(vMapUv-vec2(.18,.10))*4.; float eye=step(0.,ey.x)*step(ey.x,1.)*step(0.,ey.y)*step(ey.y,1.); vec3 eyeC=diffuseColor.rgb; diffuseColor.rgb*=uTint; // the eyes sit in one corner of the skin picture and keep their own colour
      float grain=.82+.36*fract(sin(dot(floor(vMapUv*900.),vec2(12.9898,78.233)))*43758.5453);
      diffuseColor.rgb=mix(diffuseColor.rgb,uBeard.rgb*grain,clamp(vMask.x*uBeard.a,0.,1.));
      // hair drawn on the head itself: a fade gets thinner towards the ears, braids run from the forehead to the neck
      float cut=1.; if(uCut==1.) cut=.3+.7*smoothstep(1.60,1.70,vP.y); if(uCut==2.) cut=mix(.45,1.,smoothstep(.12,.34,abs(fract(vP.x*46.+.5)-.5)))*(.8+.2*sin(vP.z*330.+vP.y*330.));
      diffuseColor.rgb=mix(diffuseColor.rgb,uScalp.rgb*grain,clamp(vMask.y*uScalp.a*cut,0.,1.));
      if(eye>0.){ float d=min(length(ey-vec2(.707,.297)),length(ey-vec2(.293,.71))); diffuseColor.rgb=mix(eyeC,uIris*(.5+2.*eyeC.r),smoothstep(.125,.105,d)*smoothstep(.040,.052,d)); }
      float slv=smoothstep(.45,.55,vMask.w)*(1.-smoothstep(.3,.5,vMask.z))*uSleeve.a;
      diffuseColor.rgb=mix(diffuseColor.rgb,uSleeve.rgb,slv);
      diffuseColor.rgb=mix(diffuseColor.rgb,uGlove.rgb,smoothstep(.3,.5,vMask.z)*uGlove.a);`).replace("#include <opaque_fragment>",nd(".34"))},Gr=(s,t)=>{let e=new Dt(s);return{value:new ne(e.r,e.g,e.b,t)}},Sh=class{constructor(t,e,n){this.kit=t,this.root=new vn,this.pose=new Wr(t),this.tmp=new Wr(t);let i=t.bones.map(()=>new Rr);this.skel=new Ja(i,i.map(()=>new Xt)),this.skel.computeBoneTexture(),this.skel.update=()=>{this.skel.boneTexture&&(this.skel.boneTexture.needsUpdate=!0)};let r=e.scale||1;this.scale=r,this.root.scale.setScalar(r);let a={uTint:{value:new Dt(...e.tint||[1,1,1])},uBeard:Gr(e.hairColor,e.beard||0),uScalp:e.hair==="bald"?Gr(e.scalpSkin||"#a9765a",.9):Gr(e.hairColor,{none:.92,fade:1,braids:1}[e.hair]||.8),uCut:{value:{fade:1,braids:2}[e.hair]||0},uIris:{value:new Dt(e.iris||"#4a2c17")},uGlove:Gr(e.gloves||"#ffffff",e.gloves?1:0),uSleeve:Gr(e.sleeves||"#ffffff",e.sleeves?1:0)},o=new Ee({map:t.skinTex[e.skin||0],roughness:.62,envMapIntensity:.55});o.onBeforeCompile=k1(a),o.customProgramCacheKey=()=>"txi-skin";let l=new Ee({map:n,normalMap:t.clothN,normalScale:new ht(1.5,-1.5),roughness:.82,side:ue,envMapIntensity:.6}),c={value:new Dt(e.trim||"#ffffff")},h=this.uFl={value:new ht(0,0)};this.uSh={value:0},l.onBeforeCompile=p=>{p.uniforms.uTrim=c,p.uniforms.uFl=h,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMask; varying vec4 vMask; varying vec3 vP; uniform vec2 uFl;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        float loose=uFl.x*smoothstep(1.42,1.05,position.y)*smoothstep(.44,.56,position.y), w1=position.y*34.+position.x*19.+uFl.y*12., w2=position.y*19.-position.z*26.-uFl.y*8.; objectNormal+=vec3(cos(w2)*.35,cos(w1)*.5,-cos(w2)*.35)*loose;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMask=aMask; vP=position; transformed+=normal*(sin(w1)+sin(w2))*.0065*loose;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMask; varying vec3 vP; uniform vec3 uTrim;`).replace("#include <map_fragment>",`#include <map_fragment>
        float e=max(vMask.x,vMask.y*.68), w=fwidth(e)+1e-4; diffuseColor.rgb=mix(diffuseColor.rgb,uTrim*(gl_FrontFacing?1.:.45),smoothstep(.5-w,.5+w,e));
        if(!gl_FrontFacing) diffuseColor.rgb*=.55;`).replace("#include <opaque_fragment>",nd(".28"))},l.customProgramCacheKey=()=>"txi-cloth";for(let p of[o,l]){let g=p.onBeforeCompile;p.onBeforeCompile=m=>{g(m),m.uniforms.uSh=this.uSh,m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSh;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-uSh; reflectedLight.directSpecular*=1.-uSh;`)}}let u=new Dt(e.hairColor).multiplyScalar(4.2),f=new Ee({map:t.hairTex,color:u,alphaTest:.38,alphaToCoverage:!0,side:ue,roughness:.68,envMapIntensity:.5}),d=t.parts["hair_"+e.hair]?"hair_"+e.hair:"hair_none";this.meshes=[["skin",o],["kit",l],[d,f]].map(([p,g])=>{let m=t.geometry(p,e.shape||{}),x=new Za(m[0],g);return x.bindMode=rh,x.bind(this.skel,new Xt),x.userData.lods=m,x.castShadow=p!==d||d!=="hair_none",x.receiveShadow=p==="kit",x.boundingSphere=new Ke(new D(0,.9,0),1.7),x.computeBoundingSphere=()=>{},this.root.add(x),x}),this.lod=0,this.phase=Math.random(),this.act=null,this.actW=0,this.idleT=Math.random()*5,this.lookYaw=0,this.hipYaw=0,this.lean=0,this.bank=0,this.v=0,this.sway=0,this.wSide=0,this.wBack=0,this.tmp2=new Wr(t),this.feet=[0,1].map(()=>({on:!1,x:0,z:0,dx:0,dz:0}))}setLod(t){if(t!==this.lod){this.lod=t;for(let e of this.meshes)e.geometry=e.userData.lods[t]}}play(t,e={}){let n=this.kit.clips[t];this.prev=this.act&&this.actW>.05?this.act:null,this.act={c:n,name:t,t:e.from||0,to:e.to??(n.n-1)/n.fps,rate:e.rate||1,fi:e.fadeIn??.1,fo:e.fadeOut??.18,hold:e.hold||0,mask:e.mask||null,age:0,loop:!!e.loop,y:e.y,next:e.next}}stop(t=.2){this.act&&(this.act.loop=!1,this.act.hold=0,this.act.fo=t,this.act.to=Math.min(this.act.to,this.act.t))}gait(t){let e=this.kit.clips,n=this.kit.gaits||(this.kit.gaits=["walk","jog","run","fast","sprint"].map(o=>e[o])),i=0;for(;i<n.length-2&&t>n[i+1].speed;)i++;let r=n[i],a=n[i+1];return{a:r,b:a,k:Vt(0,1,(t-r.speed)/(a.speed-r.speed))}}update(t){let e=this.kit,{idle:n,ready:i,back:r,side:a,sideL:o}=e.clips,l=this.pose,c=this.tmp,h=t.dt,u=e.b,f=40;this.v+=(t.speed-this.v)*Math.min(1,h*14);let d=this.v/this.scale,p=je(t.moveYaw||0,-Math.PI,Math.PI),g=Math.abs(p),m=Math.min(1,h*9);this.wSide+=(Vt(.85,1.25,g)*(1-Vt(1.95,2.35,g))*Vt(.5,1.4,d)*(1-Vt(3.6,4.8,d))-this.wSide)*m,this.wBack+=(Vt(1.95,2.35,g)-this.wBack)*m;let x=g>2.1?p-Math.sign(p)*Math.PI:je(p,-1.2,1.2)*(1-this.wSide);this.hipYaw+=(x*Vt(.3,1.5,d)-this.hipYaw)*m;let _=t.phase;_===void 0&&(_=this.phase=(this.phase+d*h/(.8+.52*d-.0156*d*d))%1);let y=this.gait(d),v=_*f;if(e.sample(y.a,v/f,l),y.k>0&&(e.sample(y.b,v/f,c),l.blend(c,y.k)),this.wBack>.01){let I=1-Vt(1.2,2.4,d);if(e.sample(e.clips.jog,1-v/f,c),I>0){let C=this.tmp2;e.sample(r,v/f,C),c.blend(C,I)}l.blend(c,this.wBack)}this.wSide>.01&&(e.sample(p>0?o:a,v/f,c),l.blend(c,this.wSide*.9)),this.idleT+=h;let S=1-Vt(.15,1.1,d);S>0&&(e.sample(n,this.idleT,c),l.blend(c,S)),t.ready&&(e.sample(i,this.idleT,c),l.blend(c,.5*t.ready*(1-.75*Vt(.8,3,d)))),l.turn(0,0,1,0,this.hipYaw,!0),l.turn(u.spine,0,1,0,-this.hipYaw*.5),l.turn(u.chest,0,1,0,-this.hipYaw*.5);let M=this.act;if(M){M.age+=h,M.t+=h*M.rate,M.loop&&M.t>M.to&&(M.t-=M.to);let I=1;if(!M.loop&&M.t>M.to){let C=M.t-M.to;I=1-Vt(M.hold,M.hold+M.fo,C),M.next&&C>M.hold&&(this.play(...M.next),this.act.age=this.act.fi,I=1),C>M.hold+M.fo&&!M.next&&(this.act=null)}this.actW=Math.min(Vt(0,M.fi,M.age),I),e.sample(M.c,Math.min(M.t,M.to),c),M.y!==void 0&&(c.hip[1]=M.y),c.hip[0]=c.hip[2]=0,l.blend(c,this.actW,M.mask)}else this.actW=0;t.stumble&&this.stagger(l,t.stumble);let T=je((t.look||0)-je((t.turn||0)*.3,-.5,.5)*Vt(1,3,d),-1.25,1.25)*(1-this.actW*.8);if(this.lookYaw+=(T-this.lookYaw)*Math.min(1,h*7),l.turn(u.chest,0,1,0,this.lookYaw*.22),l.turn(u.neck,0,1,0,this.lookYaw*.33),l.turn(u.head,0,1,0,this.lookYaw*.45),l.turn(u.head,1,0,0,(t.lookDown||0)*(1-this.actW)),t.dive&&this.dive(l,t.dive),t.arms){let I=t.arms;l.turn(u.uarmL,0,0,1,I,!0),l.turn(u.uarmR,0,0,1,-I,!0)}if(l.solve(),!t.dive&&!t.floor&&this.actW<.3){let I=Math.min(l.p[u.toeL*3+1],l.p[u.toeR*3+1])-e.heads[u.toeL*3+1];if(I<0){l.hip[1]-=I;for(let C=1;C<l.p.length;C+=3)l.p[C]-=I}}if(t.tackle&&this.lunge(l,t.tackle,t.ball),t.armUp){l.solve();let I=oe(l.p,u.uarmR*3),C=oe(l.p,u.handR*3),k=[I[0]-.1,I[1]+.54,I[2]+.12];Un(l,u.uarmR,u.farmR,u.handR,C.map((N,G)=>N+(k[G]-N)*t.armUp+(G===2?.25*Math.sin(Math.PI*t.armUp):0)),hi(Ci([1,0,0],-2.6*t.armUp),un(l.w,u.handR*4))),l.solve()}let R=t.dive||t.kick||this.actW>.3||t.floor||t.tackle||t.stumble,w=je((t.accel||0)*.026,-.17,.2),b=je(Math.atan((t.turn||0)*this.v/9.81)*.55+(this.sway||0),-.4,.4);this.lean+=((R?0:w)-this.lean)*Math.min(1,h*7),this.bank+=((R?0:b)-this.bank)*Math.min(1,h*8),this.sway&&(this.sway*=Math.exp(-h*6)),t.x!==void 0&&this.plant(l,t,y,R,S),t.kick?this.kick(l,t.kick):t.reach?.w>.01&&this.reach(l,t.reach,!!t.dive),l.write(this.skel.boneMatrices),this.uFl.value.set(.12+.88*Vt(1,6.5,d),this.idleT)}plant(t,e,n,i,r){let a=this.kit.b,o=Math.cos(e.yaw),l=Math.sin(e.yaw),c=this.scale,h=e.dt,u=Math.floor(e.phase*40)%40,f=this.feet,d=[],p=[],g=this.wBack<.4&&this.wSide<.4?(n.k>.5?n.b:n.a).con:this.wSide>=.4?this.kit.clips[(e.moveYaw||0)>0?"sideL":"side"].con:this.kit.clips.back.con;for(let m=0;m<2;m++){let x=(m?a.footR:a.footL)*3,_=t.p[x],y=t.p[x+2],v=e.x+(o*_+l*y)*c,S=e.z+(-l*_+o*y)*c,M=f[m];if(!i&&(r>.6||g[m][u]==="1")){M.on||(M.on=!0,M.x=v+M.dx,M.z=S+M.dz);let R=M.x-v,w=M.z-S,b=Math.sqrt(R*R+w*w),I=.17;b>.6?(M.on=!1,M.dx=M.dz=0):b>I&&(M.x=v+R/b*I,M.z=S+w/b*I),M.on&&(M.dx=M.x-v,M.dz=M.z-S)}else{M.on=!1;let R=Math.exp(-h*11);M.dx*=R,M.dz*=R}d.push([_+(o*M.dx-l*M.dz)/c,t.p[x+1],y+(l*M.dx+o*M.dz)/c]),p.push(un(t.w,(m?a.footR:a.footL)*4))}i&&Math.abs(this.lean)+Math.abs(this.bank)<.01||(t.turn(0,1,0,0,this.lean,!0),t.turn(0,0,0,1,this.bank,!0),t.hip[0]-=Math.sin(this.bank)*t.hip[1],t.hip[2]+=Math.sin(this.lean)*t.hip[1]*.6,t.hip[1]*=Math.cos(this.bank)*.995,t.solve(),!i&&(Un(t,a.thighL,a.shinL,a.footL,d[0],p[0]),Un(t,a.thighR,a.shinR,a.footR,d[1],p[1]),t.solve()))}lunge(t,e,n){let i=this.kit.b,r=Vt(0,.18,e)*(1-Vt(.3,.54,e));if(r<=0)return;let a=[oe(t.p,i.footL*3),oe(t.p,i.footR*3)],o=[un(t.w,i.footL*4),un(t.w,i.footR*4)],l=n||[a[1][0],.11,.75];(this.tkFoot===void 0||e<.05)&&(this.tkFoot=Math.hypot(l[0]-a[0][0],l[2]-a[0][2])<Math.hypot(l[0]-a[1][0],l[2]-a[1][2])?0:1);let c=this.tkFoot,h=c?1:-1,u=oe(t.p,(c?i.thighR:i.thighL)*3),f=this.kit.heads[i.footL*3+1];t.hip[1]-=.17*r,t.hip[2]+=.1*r,t.turn(0,1,0,0,.1*r,!0),t.turn(0,0,1,0,-h*-.22*r,!0),t.turn(i.spine,1,0,0,.3*r),t.turn(i.uarmL,0,0,1,(c?1:.55)*r,!0),t.turn(i.uarmR,0,0,1,-(c?.55:1)*r,!0),t.turn(i[c?"uarmL":"uarmR"],1,0,0,-.7*r,!0),t.solve();let d=l[0]-u[0],p=l[2]-.12-u[2],g=Math.hypot(d,p),m=Math.min(1,.82/(g||1)),x=[u[0]+d*m,Math.max(f*.9,.09)+.05*Math.sin(Math.PI*Vt(0,.2,e)),u[2]+p*m],_=a[c],y=_.map((M,T)=>M+(x[T]-M)*r),v=a[1-c],S=[v[0],v[1]+(f-v[1])*r,v[2]-.16*r];Un(t,c?i.thighL:i.thighR,c?i.shinL:i.shinR,c?i.footL:i.footR,S,o[1-c]),Un(t,c?i.thighR:i.thighL,c?i.shinR:i.shinL,c?i.footR:i.footL,y,hi(Ci([0,1,0],-h*.75*r),o[c])),t.solve()}kick(t,e){let n=this.kit.b,i=this.kit.heads,r=D1[e.style],{t:a,power:o,wind:l}=e,c=e.foot,h=c?-1:1,u=[[n.thighL,n.shinL,n.footL,n.toeL],[n.thighR,n.shinR,n.footR,n.toeR]],f=u[c],d=u[1-c],p=[0,1,0],g=Math.hypot(...e.dir)||1,m=[e.dir[0]/g,0,e.dir[1]/g],x=[m[2],0,-m[0]],_=(le,Nt,Kt=0,kt=0)=>[le[0]+m[0]*Nt+x[0]*kt,le[1]+Kt,le[2]+m[2]*Nt+x[2]*kt],y=Vt(-l,-l*.5,a)*(1-Vt(.2,.44,a)),v=Vt(-l,-l*.4,a)*(1-Vt(-l*.4,.02,a)),S=Vt(-.03,.13,a)*(1-Vt(.2,.44,a));if(y<=0)return;let M=h*(.42*v-.4*S)*o;t.turn(0,0,1,0,M,!0),t.turn(0,0,0,1,h*r.tilt*y,!0),t.turn(n.spine,0,1,0,-M*1.5),t.turn(n.spine,1,0,0,-.16*o*v+r.lean*y+.14*o*S),t.hip[0]-=h*r.tilt*.35*y,t.hip[1]-=(.03+.03*o)*y;let T=c?n.uarmL:n.uarmR,R=c?n.uarmR:n.uarmL;t.turn(T,0,0,1,-h*(.35+.75*o)*y,!0),t.turn(T,1,0,0,(.5*v-.7*S)*o,!0),t.turn(R,0,0,1,h*.35*o*y,!0),t.turn(R,1,0,0,(-.35*v+.75*S)*o,!0),t.turn(n.head,1,0,0,.22*y*(1-S)),t.solve();let w=Math.atan2(m[0],m[2]),b=je(w,-.7,.7),I=i[d[2]*3+1],C=je(a,-.12,.16),k=_([e.at[0]-e.vel[0]*C,0,e.at[2]-e.vel[1]*C],r.heel?.1:-.07,0,-h*.25),N=Vt(-l*.75,-l*.35,a)*(1-Vt(.1,.3,a));k[1]=I;let G=oe(t.p,d[2]*3),z=jf(un(t.w,d[2]*4),Ci(p,b),N),H=bh(G,k,N),P=Math.hypot(k[0]-t.hip[0],k[2]-t.hip[2])-.2;if(P>0){let le=Math.min(P,.45)/(P+.2)*N;t.hip[0]+=(k[0]-t.hip[0])*le,t.hip[2]+=(k[2]-t.hip[2])*le,t.solve()}let j=oe(t.p,d[0]*3),it=fn(Fn(oe(i,d[1]*3),oe(i,d[0]*3)))+fn(Fn(oe(i,d[2]*3),oe(i,d[1]*3))),ft=Math.hypot(H[0]-j[0],H[2]-j[2]),Pt=je(j[1]-H[1]-Math.sqrt(Math.max(.01,(it*.985)**2-ft*ft)),0,.12);Pt>0&&(t.hip[1]-=Pt,t.solve());let jt=Fn(oe(i,f[3]*3),oe(i,f[2]*3)),Z=r.heel?[0,-.02,-.06]:jt.map(le=>le*r.at),J=r.heel?Ci(p,0):hi(Ci(p,w+h*r.out),Ci([1,0,0],r.toe)),dt=ed(J,Z),Y=_([e.at[0]-dt[0],Math.max(.055,e.at[1]-.04)-dt[1],e.at[2]-dt[2]],-.155);Y[1]=Math.max(Y[1],I*.8);let at=oe(t.p,f[2]*3),pt=un(t.w,f[2]*4),St=_(Y,-r.bs*(.55+.45*o),r.bh*(.5+.5*o),h*.07),X=_(Y,r.ft*(.5+.5*o),r.fh*(.35+.65*o)+(e.lift||0),-h*r.cross),lt=l*.45,Ut;a<-lt?Ut=bh(at,St,Vt(-l,-lt,a)):a<0?Ut=Qf(St,_(Y,-.22,.015),Y,((a+lt)/lt)**1.35):a<.17?Ut=Qf(Y,_(Y,r.ft*.6,.02),X,1-(1-a/.17)**1.8):Ut=bh(X,at,Vt(.17,.44,a));let U=Vt(-l*.85,-l*.3,a)*(1-Vt(.12,.4,a));Un(t,d[0],d[1],d[2],H,z),Un(t,f[0],f[1],f[2],Ut,jf(pt,J,U)),t.solve()}reach(t,e,n){let i=this.kit.b,r=e.w;if(e.part&&e.part!=="foot"){let T=!n&&e.part==="hands"?[[i.thighL,i.shinL,i.footL],[i.thighR,i.shinR,i.footR]].map(G=>[G,oe(t.p,G[2]*3),un(t.w,G[2]*4)]):null,R=T?Vt(1,.25,e.at[1])*r:0;R>0&&(t.hip[1]-=.4*R,t.hip[2]-=.12*R,t.turn(i.spine,1,0,0,.55*R),t.turn(i.chest,1,0,0,.3*R),t.turn(i.head,1,0,0,-.35*R),t.solve());let w=oe(t.p,i.head*3),b=e.part==="head"?[w[0],w[1]+.1,w[2]+.09]:oe(t.p,i.chest*3),I=Fn(e.at,b),C=fn(I),k=e.part==="head"?.07:.62,N=C>k?Math.min(.5,C-k)/C:0;if(t.hip[0]+=I[0]*N*r,t.hip[1]+=je(I[1]*N,-.25,.45)*r,t.hip[2]+=I[2]*N*r,t.solve(),e.part==="head")return;if(T){let G=I[0]*N*r*.7;for(let[z,H,P]of T)Un(t,z[0],z[1],z[2],[H[0]+G,H[1],H[2]],P);t.solve()}for(let[G,z,H,P]of[[1,i.uarmL,i.farmL,i.handL],[-1,i.uarmR,i.farmR,i.handR]]){let j=oe(t.p,P*3),it=[e.at[0]+G*.09,e.at[1],e.at[2]-.05];Un(t,z,H,P,j.map((ft,Pt)=>ft+(it[Pt]-ft)*r),un(t.w,P*4))}t.solve();return}let a=[[i.thighL,i.shinL,i.footL,i.toeL],[i.thighR,i.shinR,i.footR,i.toeR]],o=[e.at[0]+e.from[0]*.15,Math.max(.05,e.at[1]-.045),e.at[2]+e.from[1]*.15],l=T=>{let R=oe(t.p,T[2]*3),w=oe(t.p,T[3]*3);return R.map((b,I)=>b+(w[I]-b)*.8)},c=T=>fn(Fn(l(T),o)),h=e.foot??(this.foot??=c(a[0])<c(a[1])?0:1);e.foot=h;let u=a[h],f=a[1-h],d=oe(t.p,f[2]*3),p=un(t.w,f[2]*4),g=un(t.w,u[2]*4),m=l(u),x=oe(t.p,u[2]*3),_=x.map((T,R)=>T+(o[R]-m[R])*r),y=oe(t.p,u[0]*3),v=this.kit.leg??(this.kit.leg=fn(Fn(oe(this.kit.heads,u[1]*3),oe(this.kit.heads,u[0]*3)))+fn(Fn(oe(this.kit.heads,u[2]*3),oe(this.kit.heads,u[1]*3)))),S=Math.hypot(_[0]-y[0],_[2]-y[2]),M=je(y[1]-_[1]-Math.sqrt(Math.max(.01,(v*.985)**2-S*S)),0,.07);M>0&&(t.hip[1]-=M,t.solve()),M>0&&Un(t,f[0],f[1],f[2],d,p),Un(t,u[0],u[1],u[2],_,g),t.solve()}stagger(t,e){let n=this.kit.b,i=Vt(0,.14,e)*(1-Vt(.4,.95,e));if(i<=0)return;let r=Math.sin(e*13);t.hip[1]-=.09*i,t.turn(0,1,0,0,.2*i,!0),t.turn(0,0,0,1,.12*r*i,!0),t.turn(n.spine,1,0,0,.38*i),t.turn(n.chest,0,1,0,.2*r*i),t.turn(n.uarmL,0,0,1,(.95+.4*r)*i,!0),t.turn(n.uarmR,0,0,1,-(.95-.4*r)*i,!0),t.turn(n.head,1,0,0,-.35*i)}dive(t,e){let n=this.kit.b,i=1-Vt(0,1,e.out||0),r=Vt(0,.96,e.k)*i,a=Vt(1,1.6,e.k)*i,o=Vt(0,.3,e.k)*(1-Vt(.4,.9,e.k))*i,l=e.side,c=e.h*(1-a),h=l>0?"L":"R",u=l>0?"R":"L";t.turn(0,0,0,1,-l*r*(1.38-.55*c+.12*a),!0),t.hip[1]=t.hip[1]*(1-r)+(.5+e.h*.62)*r,t.hip[1]=t.hip[1]*(1-a)+.16*a-.16*o,t.turn(n.spine,0,0,1,-l*.18*r*(1-a));let f=1-.4*Vt(1.5,2,e.k);t.turn(n["uarm"+h],0,0,1,l*2.95*r*f,!0),t.turn(n["uarm"+u],0,0,1,-l*3.2*r*f,!0),e.k<=0&&(t.hip[1]-=.12,t.turn(n.spine,1,0,0,.2)),t.turn(n["uarm"+u],1,0,0,-.35*r,!0);let d=(p,g,m)=>t.turn(n[p],1,0,0,g*m,!0);d("thigh"+h,-.55,o),d("shin"+h,1,o),d("thigh"+u,-.7,r*(1-.5*a)),d("shin"+u,1.1,r*(1-.4*a)),d("thigh"+h,.15,r),d("shin"+h,.35,r)}dispose(){for(let t of this.meshes)t.userData.lods.forEach(e=>e.dispose()),t.material.dispose();this.meshes[1].material.map?.dispose(),this.skel.dispose()}};var $r=1024,id=676,z1=[8,14,344,404],U1=[416,40,262,380],F1=[[700,118,228,142],[700,278,236,142]],N1=[0,434,790,242],bo=[712,2,312,106],O1=[804,460,205,203],ns=s=>{let t=parseInt(s.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255},Mn=(s,t,[e,n,i,r])=>{s.fillStyle=t,s.fillRect(e,n,i,r)};function B1(s,t,e){let[n,i,r,a]=O1,o=u=>n+u*r,l=u=>i+u*a;Mn(s,t,[n-8,i-8,r+23,a+16]),s.save(),s.beginPath(),s.rect(n-8,i-8,r+23,a+16),s.clip();let c=s.createLinearGradient(o(0),0,o(1),0);c.addColorStop(0,e),c.addColorStop(.3,e),c.addColorStop(.62,t),s.globalAlpha=.85,s.fillStyle=c,s.fillRect(n-8,i,r+23,a),s.globalAlpha=1,s.fillStyle="rgba(0,0,0,.14)";for(let u=0;u<9;u++)for(let f of[-1,1])s.beginPath(),s.ellipse(o(.5+u*.05),l(.5+f*(.2+.012*u)),1.6,11,.5*f,0,7),s.fill();Mn(s,"rgba(0,0,0,.42)",[o(.03),l(.33),.4*r,.34*a]),Mn(s,"rgba(0,0,0,.3)",[o(.4),l(.445),.24*r,.11*a]),s.strokeStyle=ns(t)>.5?"#1a2036":"#f4f6f8",s.lineWidth=2.4;for(let u=0;u<6;u++)s.beginPath(),s.moveTo(o(.43+u*.036),l(.44)),s.lineTo(o(.445+u*.036),l(.56)),s.stroke();let h=ns(e)>.75?"#d6dae4":e;for(let[u,f]of[[-.05,.155],[.895,.155]])Mn(s,h,[n-8,l(u),r+23,f*a]);Mn(s,"rgba(0,0,0,.25)",[n-8,l(.1),r+23,1.5]),Mn(s,"rgba(0,0,0,.25)",[n-8,l(.893),r+23,1.5]),s.restore()}function Xr(s,t,e,n){let i=document.createElement("canvas");i.width=$r,i.height=id;let r=i.getContext("2d");Mn(r,s.shirt,[0,0,$r,434]);for(let[u,f]of[z1,U1].entries()){r.save(),r.beginPath(),r.rect(...f),r.clip();let[d,p,g,m]=f,x=u?548:180;if(r.fillStyle=s.trim,s.pattern==="stripes")for(let _=-4;_<=4;_++)r.fillRect(x+_*46-11.5,p,23,m);if(s.pattern==="pinstripes")for(let _=-8;_<=8;_++)r.fillRect(x+_*22-1.5,p,3,m);if(s.pattern==="hoops")for(let _=0;_<6;_++)r.fillRect(d,p+40+_*64,g,32);s.pattern==="halves"&&r.fillRect(x,p,g,m),s.pattern==="sash"&&(r.translate(x,p+m/2),r.rotate(-.7),r.fillRect(-400,-30,800,60)),s.pattern==="chest"&&r.fillRect(d,p+130,g,46),r.restore()}for(let u of F1)Mn(r,s.sleeve||s.shirt,u);let a=r.createLinearGradient(0,0,0,434);a.addColorStop(0,"rgba(255,255,255,.07)"),a.addColorStop(1,"rgba(0,0,0,.09)"),r.fillStyle=a,r.fillRect(0,0,$r,434),Mn(r,s.shorts,N1),Mn(r,s.shorts,[0,434,$r,242]),Mn(r,s.socks,bo),Mn(r,s.trim,[bo[0],bo[1]+10,bo[2],9]);let o=s.ink||(ns(s.shirt)>.55?"#111827":"#ffffff"),l=ns(o)>.5?"rgba(0,0,0,.45)":"rgba(255,255,255,.55)",c=(u,f,d,p,g,m="800")=>{r.font=`${m} ${p}px "TXI Display", "Arial Narrow", Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle";let x=r.measureText(u).width,_=Math.min(1,g/x);r.save(),r.translate(f,d),r.scale(_,1),s.pattern&&(r.lineWidth=p*.12,r.strokeStyle=l,r.lineJoin="round",r.strokeText(u,0,0)),r.fillStyle=o,r.fillText(u,0,0),r.restore()};t&&c(t.toUpperCase(),548,122,34,158),e&&(c(String(e),548,206,122,150),c(String(e),180,172,58,90)),n&&(r.globalCompositeOperation="multiply",r.drawImage(n,0,0,$r,id),r.globalCompositeOperation="source-over"),B1(r,s.boots||"#f4f6f8",s.boots2||"#111827");let h=new $n(i);return h.flipY=!1,h.colorSpace=Re,h.anisotropy=4,h}var H1={Arsenal:"#d8121d #ffffff #ffffff #d8121d - #ffffff","Aston Villa":"#6d1035 #95bfe5 #ffffff #95bfe5 - #95bfe5",Bournemouth:"#c8102e #101010 #101010 #101010 stripes",Brentford:"#d20f1f #ffffff #101010 #101010 stripes",Brighton:"#0057b8 #ffffff #0057b8 #ffffff stripes",Chelsea:"#0a3d91 #ffffff #0a3d91 #ffffff",Coventry:"#59bfe6 #ffffff #59bfe6 #59bfe6","Crystal Palace":"#1b458f #c4122e #1b458f #1b458f stripes",Everton:"#0a3c9e #ffffff #ffffff #ffffff",Fulham:"#f7f7f7 #111111 #111111 #f7f7f7",Hull:"#f5a12d #111111 #111111 #f5a12d stripes",Ipswich:"#1d4fb0 #ffffff #ffffff #1d4fb0",Leeds:"#f7f7f7 #ffcd00 #f7f7f7 #f7f7f7",Liverpool:"#c8102e #ffffff #c8102e #c8102e","Man City":"#6cabdd #ffffff #ffffff #6cabdd","Man United":"#da1a22 #111111 #ffffff #111111",Newcastle:"#f7f7f7 #111111 #111111 #111111 stripes","Nott'm Forest":"#d40e1b #ffffff #ffffff #d40e1b",Sunderland:"#e01a2b #ffffff #111111 #111111 stripes",Tottenham:"#f7f7f7 #132257 #132257 #f7f7f7","Real Madrid":"#f7f7f7 #c9a44b #f7f7f7 #f7f7f7","FC Barcelona":"#a50044 #154284 #154284 #a50044 stripes","Atl\xE9tico de Madrid":"#d3202f #ffffff #1c3a78 #d3202f stripes","Athletic Bilbao":"#d3202f #ffffff #111111 #111111 stripes","RC Deportivo":"#ffffff #1f5fbf #1f5fbf #1f5fbf stripes","Getafe CF":"#1456a8 #ffffff #1456a8 #1456a8","Valencia CF":"#f7f7f7 #111111 #111111 #f7f7f7","M\xE1laga CF":"#6fb4e8 #ffffff #1d4b8f #6fb4e8 stripes","Real Betis":"#ffffff #0b9447 #ffffff #0b9447 stripes","Rayo Vallecano":"#f7f7f7 #d3202f #f7f7f7 #f7f7f7 sash","Levante UD":"#1a4a9c #a3122a #1a4a9c #1a4a9c stripes",Alav\u00E9s:"#1360b5 #ffffff #1360b5 #ffffff stripes","Elche CF":"#f7f7f7 #0a7a3b #f7f7f7 #f7f7f7 chest","Sevilla FC":"#f7f7f7 #d3202f #f7f7f7 #111111","Celta Vigo":"#8ac3ee #ffffff #ffffff #8ac3ee","RCD Espanyol":"#1c74c4 #ffffff #1c74c4 #1c74c4 stripes","Real Sociedad":"#1a59b5 #ffffff #ffffff #1a59b5 stripes","Villarreal CF":"#f6e02d #1a4a9c #f6e02d #f6e02d","CA Osasuna":"#c8102e #14284f #14284f #14284f","Racing Santander":"#f7f7f7 #0a7a3b #111111 #0a7a3b","AC Milan":"#c8102e #111111 #ffffff #111111 stripes",Inter:"#0b4ea2 #111111 #111111 #111111 stripes",Juventus:"#f7f7f7 #111111 #ffffff #f7f7f7 stripes",Napoli:"#12a0d7 #ffffff #ffffff #12a0d7",Roma:"#8e1f2f #f0bc42 #8e1f2f #8e1f2f",Lazio:"#87d8f7 #ffffff #ffffff #87d8f7",Atalanta:"#1e71b8 #111111 #111111 #111111 stripes",Fiorentina:"#5b2c86 #ffffff #5b2c86 #5b2c86",Bologna:"#a21c26 #1a2f48 #ffffff #1a2f48 stripes",Torino:"#7d1b22 #ffffff #ffffff #111111",Genoa:"#a81c2b #12284c #12284c #a81c2b halves",Cagliari:"#a81c2b #12284c #12284c #12284c halves",Udinese:"#f7f7f7 #111111 #111111 #f7f7f7 stripes",Sassuolo:"#00a752 #111111 #111111 #111111 stripes",Como:"#1d56a5 #ffffff #1d56a5 #1d56a5",Venezia:"#111111 #f27a1a #111111 #111111",Frosinone:"#f6d32d #1d4b9f #1d4b9f #f6d32d",Lecce:"#f6d32d #c8102e #1d4b9f #f6d32d stripes",Monza:"#d3202f #ffffff #d3202f #d3202f",Parma:"#f7f7f7 #111111 #111111 #f7f7f7 chest","Bayern M\xFCnchen":"#dc052d #ffffff #dc052d #dc052d","Borussia Dortmund":"#fde100 #111111 #111111 #fde100","RB Leipzig":"#f7f7f7 #dd0741 #dd0741 #f7f7f7","Bayer Leverkusen":"#e32221 #111111 #111111 #e32221","Eintracht Frankfurt":"#111111 #e1000f #111111 #111111","VfB Stuttgart":"#f7f7f7 #e32219 #f7f7f7 #f7f7f7 chest","SC Freiburg":"#c8102e #111111 #111111 #c8102e","TSG Hoffenheim":"#1961b5 #ffffff #1961b5 #1961b5","1. FSV Mainz 05":"#c3141e #ffffff #ffffff #c3141e","1. FC K\xF6ln":"#f7f7f7 #ed1c24 #f7f7f7 #ed1c24","Union Berlin":"#d4011d #f5d400 #ffffff #d4011d",M\u00F6nchengladbach:"#f7f7f7 #1f9b48 #111111 #f7f7f7","SV Werder Bremen":"#1d9053 #ffffff #ffffff #1d9053","FC Augsburg":"#f7f7f7 #ba3733 #f7f7f7 #46714d","Hamburger SV":"#f7f7f7 #1d5cad #c8102e #1d5cad","FC Schalke 04":"#004d9d #ffffff #ffffff #004d9d","SC Paderborn 07":"#0a56a5 #111111 #111111 #0a56a5","SV Elversberg":"#111111 #f7f7f7 #111111 #111111 stripes"},hd=s=>{let[t,e,n,i,r,a]=s.split(" ");return{shirt:t,trim:e,shorts:n,socks:i,pattern:r&&r!=="-"?r:"",sleeve:a}},Nn=s=>hd(H1[s]||"#0f766e #facc15 #0b3b36 #0f766e chest"),wo=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),Ii=(s,t)=>{let e=wo(s),n=wo(t);return Math.sqrt(2*(e[0]-n[0])**2+4*(e[1]-n[1])**2+3*(e[2]-n[2])**2)},sd=["#f7f7f7 #1f2937 #f7f7f7 #f7f7f7","#111827 #e5e7eb #111827 #111827","#facc15 #111827 #111827 #facc15","#5eead4 #134e4a #134e4a #5eead4"].map(hd);function qr(s,t,e){let n=e||Nn(s),i=Nn(t),r=a=>{let o=l=>l.pattern==="stripes"||l.pattern==="halves"?[l.shirt,l.trim]:[l.shirt];return Math.min(...o(n).flatMap(l=>o(a).map(c=>Ii(l,c))))<190&&Ii(n.shirt,a.shirt)<330};return r(i)&&(i=sd.filter(a=>!r(a)).sort((a,o)=>Ii(o.shirt,n.shirt)-Ii(a.shirt,n.shirt))[0]||sd[1]),[n,i]}var rd=["#22c55e","#f59e0b","#a855f7","#0ea5e9","#f472b6"];function Yr(s,t,e){let n=rd.slice(e?1:0).concat(rd).sort((i,r)=>Math.min(Ii(r,s.shirt),Ii(r,t.shirt))-Math.min(Ii(i,s.shirt),Ii(i,t.shirt)))[e?1:0];return{shirt:n,trim:"#0f172a",shorts:n,socks:n,pattern:"",sleeve:n}}var Xn=s=>(ns(s.shirt)>.9||ns(s.shirt)<.08)&&s.pattern?s.trim:s.shirt,ud={z:"none",f:"fade",d:"braids",b:"bald",s:"short04",w:"short02",c:"short01",a:"afro01",p:"ponytail01",l:"bob02"},So={k:"#15100d",d:"#2b1b12",m:"#4b3120",y:"#a67c45",r:"#7a3417",g:"#77716b"},ad={1:[0,[1.06,1.05,1.05]],2:[0,[.98,.92,.87]],3:[0,[.82,.7,.6]],4:[1,[1.95,1.82,1.7]],5:[1,[1.32,1.26,1.22]]},fd={skin:["1","2","3","4","5"],hair:Object.keys(ud),colour:Object.keys(So),beard:["0","1","2"]},Ah={...So,1:"#efc6a4",2:"#d9a983",3:"#b98058",4:"#8a5a3b",5:"#4f3020"},dd={z:"Buzz cut",f:"Fade",d:"Braids",b:"Shaved",s:"Short",w:"Wavy",c:"Textured",a:"Curly",p:"Tied back",l:"Long"},pd=()=>{try{return JSON.parse(localStorage.getItem("txi-looks")||"{}")}catch{return{}}},V1=s=>{let t=7;for(let e of String(s))t=t*31+e.charCodeAt(0)>>>0;return"3"+"swczfsw"[t%7]+"dmkdm"[(t>>>5)%5]+"0102"[(t>>>9)%4]},Eo=s=>pd()[s.id]||s.look||V1(s.id);function md(s,t){try{let e=pd();e[s]=t,localStorage.setItem("txi-looks",JSON.stringify(e))}catch{}}var od=["#f4f6f8 #111827","#111827 #f4f6f8","#ff3b5c #ffe1e6","#c8f531 #111827","#22b8ff #ffffff","#ff7a1a #1b1b1b","#f4f6f8 #ff3b5c","#7a3cff #d9ff5a","#111827 #ffcf33","#ff5fc4 #ffffff"],Eh=["#4a2c17","#6b4423","#3d6b8f","#5b7a4a","#2c1a10"];function To(s,t,e){let n=Eo(s),i=+n[0]>=4,[r,a]=ad[n[0]]||ad[3],o=2166136261;for(let m of String(s.id))o=Math.imul(o^m.charCodeAt(0),16777619);let l=m=>{let x=Math.imul(o^Math.imul(m+1,2654435761),2246822507);return x^=x>>>13,x=Math.imul(x,3266489909),((x^x>>>16)>>>0)/4294967296},c=m=>Math.max(0,Math.min(1,m)),h=(s.a?.str??70)/100,u=ud[n[1]]||"short04",f=So[n[2]]||So.d,d=s.dob?(Date.now()-new Date(s.dob))/315576e5:26,p=l(0),g=od[Math.floor(l(9)*od.length)].split(" ");return{skin:r,tint:a,hair:u,hairColor:f,beard:[0,.38,.85][+n[3]||0],trim:e.trim,boots:g[0],boots2:g[1],scalpSkin:Ah[n[0]],gloves:t?"#e8f7ee":null,scale:(s.h||181)/100/1.775,sleeves:t?e.shirt:l(10)<.16?e.sleeve||e.shirt:null,iris:i?Eh[4]:n[2]==="y"||n[2]==="r"?Eh[2+Math.floor(l(11)*2)]:Eh[Math.floor(l(11)*4)],shape:{afr:{3:.12,4:.5,5:.85}[n[0]]||0,asi:n[4]==="e"?.95:0,strong:c((h-.62)*2.6),slim:c((.72-h)*2.4),jaw:l(1),oval:p<.4?l(2):0,long:p>.7?l(2):0,round:p>.4&&p<.6?l(2)*.9:0,gaunt:c(l(3)*1.5-.5),nose:(l(4)-.4)*1.3,nose2:(l(5)-.45)*1.5,lips:l(6)*(i?.9:.6)-.15,eyes:l(7)*1.1-.2,brows:.35+l(8)*.6,age:c((d-25)/12)}}}var G1=(s,t,e)=>"#"+wo(s).map((n,i)=>Math.round(n+(t[i]-n)*e).toString(16).padStart(2,"0")).join(""),W1=s=>(s/=255)<=.04045?s/12.92:((s+.055)/1.055)**2.4,ld=s=>{let[t,e,n]=wo(s).map(W1);return .2126*t+.7152*e+.0722*n},Th=(s,t)=>{let e=ld(s),n=ld(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)},dn=s=>Th(s,"#1e2746")>=Th(s,"#ffffff")?"#1e2746":"#ffffff",cd=(s,t)=>{let e=t?"#1e2746":"#ffffff",n=t?[255,255,255]:[30,39,70],i=s;for(let r=0;Th(i,e)<(t?3.5:3.2)&&r<.9;)i=G1(s,n,r+=.05);return i};function Rh(s,t,e,n=document.documentElement){let i=qr(s,t,e);return i.map(Xn).forEach((r,a)=>{let o="ha"[a];for(let[l,c]of[["",r],["t",dn(r)],["m",cd(r)],["d",cd(r,!0)]])n.style.setProperty(`--${o}${l}`,c)}),i}var se=s=>new Dt(s),ui=(s,t,e)=>Math.max(t,Math.min(e,s)),fi=(s,t,e)=>s+(t-s)*e,er={clear:[.34,0],cloudy:[.86,0],light:[.93,.32],heavy:[1,1]},gd=[{a:se("#2a69b4"),b:se("#8dbbe6"),c:se("#bcd4e8"),sun:se("#fff2dc"),si:3.2,pos:[38,62,34],h1:se("#cfe4ff"),h2:se("#5d7a4a"),hi:1.2,fog:se("#c4d8e6"),exp:.98,lamps:0,env:.75},{a:se("#34457f"),b:se("#a293a6"),c:se("#f3c49c"),sun:se("#ffd3a6"),si:3.3,pos:[56,44,30],h1:se("#c9c6ea"),h2:se("#5f7a4e"),hi:1.25,fog:se("#d2b0a6"),exp:1.1,lamps:.7,env:.62},{a:se("#040814"),b:se("#0d1a33"),c:se("#263752"),sun:se("#eef4ff"),si:3,pos:[26,58,40],h1:se("#a9c1ea"),h2:se("#31482c"),hi:1.05,fog:se("#0b1526"),exp:1.02,lamps:1,env:.5}],$1=se("#8b97a5"),X1=se("#141b28"),q1={day:0,sunset:1,night:2};function Y1(s=256){let t=new Float32Array(s*s),e=11,n=()=>(e=e*16807%2147483647)/2147483647;for(let l=0,c=64,h=1;l<5;l++,c/=2,h*=.55){let u=s/c,f=Array.from({length:u*u},n),d=(p,g)=>f[(g+u)%u*u+(p+u)%u];for(let p=0;p<s;p++)for(let g=0;g<s;g++){let m=g/c,x=p/c,_=m|0,y=x|0,v=T=>T*T*(3-2*T),S=v(m-_),M=v(x-y);t[p*s+g]+=h*fi(fi(d(_,y),d(_+1,y),S),fi(d(_,y+1),d(_+1,y+1),S),M)}}let i=9,r=-9;for(let l of t)i=Math.min(i,l),r=Math.max(r,l);let a=new Uint8Array(s*s*4);t.forEach((l,c)=>{a[c*4]=a[c*4+1]=a[c*4+2]=255*(l-i)/(r-i),a[c*4+3]=255});let o=new Gs(a,s,s);return o.wrapS=o.wrapT=$i,o.magFilter=qe,o.minFilter=Cn,o.generateMipmaps=!0,o.needsUpdate=!0,o}var K1=()=>{let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.08,"rgba(255,255,255,.75)"),e.addColorStop(.25,"rgba(255,255,255,.22)"),e.addColorStop(.55,"rgba(255,255,255,.06)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new $n(s)},Ao=class{constructor(t,e,n,i){this.scene=t,this.r=e,this.tod=q1[n]??2,this.night=this.tod===2,[this.cloud,this.rain]=er[i]||er.clear,this.goal=[this.cloud,this.rain],this.wet=this.rain,this.flash=0,this.t=0,this.noise=Y1();let r=this.u={uT:{value:0},uNoise:{value:this.noise},uCloud:{value:0},uRain:{value:0},uWet:{value:0},uLamp:{value:0},uOver:{value:0},uA:{value:se("#000")},uB:{value:se("#000")},uC:{value:se("#000")},uSun:{value:new D(0,1,0)},uSunC:{value:se("#fff")},uFocus:{value:new D},uFlash:{value:0},uRoof:{value:0}};this.hemi=new $s("#fff","#fff",1),this.sun=new Zi("#fff",1),this.sunPos=new D(0,60,30),t.add(this.hemi,this.sun,this.sun.target),t.fog=new Ka("#000",110,330),this.sky=new _t(new ci(320,32,20),new Ue({side:ke,depthWrite:!1,fog:!1,uniforms:r,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform vec3 uA,uB,uC,uSun,uSunC; uniform float uT,uCloud,uLamp,uOver,uFlash; uniform sampler2D uNoise;
      void main(){ vec3 d=normalize(p); float h=clamp(d.y,0.,1.); vec3 k=mix(uC,uB,smoothstep(0.,.22,h)); k=mix(k,uA,smoothstep(.18,.8,h)); float s=max(dot(d,uSun),0.), day=1.-smoothstep(.75,1.,uLamp);
        if(uLamp>.8){ vec2 g=floor(d.xz/(d.y+.25)*90.); float r=fract(sin(dot(g,vec2(12.99,78.23)))*43758.5); k+=step(.9972,r)*fract(r*917.)*(1.-uCloud)*1.2*smoothstep(.1,.4,h); }
        k+=uSunC*day*(pow(s,900.)*4.+pow(s,18.)*.32)*(1.-uOver);
        if(d.y>.01){ vec2 q=d.xz/(d.y+.16); float n=texture2D(uNoise,q*.075+uT*vec2(.0022,.0009)).r*.6+texture2D(uNoise,q*.21-uT*vec2(.0014,.0026)).r*.28+texture2D(uNoise,q*.6+uT*.004).r*.12, m=smoothstep(.72-uCloud*.58,.95-uCloud*.5,n)*smoothstep(.01,.12,d.y);
          float lit=clamp((n-texture2D(uNoise,(q+uSun.xz*.35)*.075+uT*vec2(.0022,.0009)).r*.88)*2.6+.45,0.,1.); vec3 hi=mix(mix(vec3(1.),uSunC,.45)*(.55+.55*day),uC*1.5+.02,1.-day), lo=mix(uB*.62+.12*day,uB*.8,uOver); vec3 cl=mix(lo,hi,lit*(1.-uOver*.62)); k=mix(k,cl,m*.94); k+=uFlash*m*vec3(.55,.6,.8); }
        gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})),t.add(this.sky),this.apply(),this.reflections(),this.makeRain(),this.makeGrass(),this.makeBits()}set(t){this.goal=er[t]||er.clear,this.fresh=!0}apply(){let t=Math.min(1,Math.floor(this.tod)),e=this.tod-t,n=gd[t],i=gd[t+1],r=p=>fi(n[p],i[p],e),a=(p,g)=>g.copy(n[p]).lerp(i[p],e),o=this.u,l=ui((this.cloud-.45)/.5,0,1),c=Math.max(r("lamps"),l*.75*(1+this.rain*.3)),h=l*(this.night?.45:.8),u=this.tmp||(this.tmp=se("#000"));u.copy($1).lerp(X1,ui(this.tod-.9,0,1)*.92).multiplyScalar(1-.25*this.rain),a("a",o.uA.value).lerp(u,h*.9),a("b",o.uB.value).lerp(u,h),a("c",o.uC.value).lerp(u,h*.8),a("sun",o.uSunC.value);let f=ui((c-.6)/.4,0,1),d=this.sunPos.set(...[0,1,2].map(p=>fi(n.pos[p],i.pos[p],e)));o.uSun.value.copy(d).normalize(),this.sun.color.copy(o.uSunC.value).lerp(se("#eef4ff"),l*.7),this.sun.intensity=r("si")*(1-l*.62*(1-ui(this.tod-1,0,1))),this.sun.shadow.intensity=fi(1,this.night?.62:.42,l),this.hemi.color.copy(a("h1",u)),this.hemi.groundColor.copy(a("h2",u)),this.hemi.intensity=r("hi")*(1+l*.25)+this.flash*2.2,this.scene.fog.color.copy(a("fog",u)).lerp(o.uC.value,.5),this.scene.fog.near=fi(110,45,this.rain),this.scene.fog.far=fi(330,230,this.rain),this.r.toneMappingExposure=r("exp"),this.scene.environmentIntensity=r("env")*(1-.15*l),this.lamps=c,this.over=l,o.uCloud.value=this.cloud,o.uRain.value=this.rain,o.uWet.value=this.wet,o.uLamp.value=c,o.uOver.value=l,o.uFlash.value=this.flash,o.uRoof.value=(1-ui((c-.75)/.2,0,1))*(1-.85*l)*(.66-.32*c)}shade(t,e){let n=this.u.uSun.value,i=23/Math.max(n.y,.2),r=(a,o,l)=>{let c=ui((l-a)/(o-a),0,1);return c*c*(3-2*c)};return Math.max(r(62.4,66.8,Math.abs(t+n.x*i)),r(42.4,46.8,Math.abs(e+n.z*i)))*this.u.uRoof.value}reflections(){let t=new Ti(this.r),e=new cn,n=new _t(new Ri(300,20),new we({color:"#2c4a26"}));if(e.add(this.sky.clone(),n),n.rotation.x=-Math.PI/2,n.position.y=-2,this.lamps>.5)for(let[r,a]of[[-70,-55],[70,-55],[-70,55],[70,55]]){let o=new _t(new ci(9),new we({color:se("#fff").multiplyScalar(9*this.lamps)}));o.position.set(r,42,a),e.add(o)}let i=this.env;this.env=t.fromScene(e,.02),this.scene.environment=this.env.texture,i?.dispose(),t.dispose()}makeRain(){let t=(n,i)=>{let r=new Ji;return r.setAttribute("position",new Jt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("sd",new Dn(Float32Array.from({length:n*3},Math.random),3)),r.instanceCount=n,r.boundingSphere=new Ke(new D,1e5),r},e=(n,i)=>new Ue({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:n,fragmentShader:i,fog:!1});this.drops=new _t(t(4200),e("attribute vec3 sd; uniform float uT,uRain; varying float a; varying vec2 q; void main(){ float D=9.+34.*sd.z*sd.z, h=projectionMatrix[1][1]/D, y=mod(sd.y*2.6-uT*(16.+4.*sd.x)*h,2.6)-1.3, ln=(.34+.3*uRain)*h; vec4 c=projectionMatrix*vec4(0.,0.,-D,1.); y+=position.y*ln; float x=(fract(sd.x*7.+floor((sd.y*2.6-uT*(16.+4.*sd.x)*h)/2.6)*.37)*2.4-1.2)+y*.055; q=position.xy; a=(.20+.16*uRain)*mix(1.,.55,sd.z); gl_Position=vec4((vec2(x+position.x*(.0007+.006/D),y))*c.w,c.z,c.w); }","varying float a; varying vec2 q; uniform float uLamp; void main(){ gl_FragColor=vec4(mix(vec3(.62,.67,.74),vec3(.80,.86,.96),uLamp),a*(1.-abs(q.x))*sin(q.y*3.1416)); }")),this.splash=new _t(t(800),e("attribute vec3 sd; uniform float uT,uRain; uniform vec3 uFocus; varying float l; varying vec2 q; float h(float n){return fract(sin(n)*43758.5453);} void main(){ float k=uT*2.6+sd.x*9.; l=fract(k); float c=floor(k)+sd.y*913.; vec2 o=(vec2(h(c),h(c+7.3))-.5)*vec2(58.,40.); q=position.xy*vec2(1.,2.)-vec2(0.,1.); float r=(.02+.085*l)*(1.+uRain*.4); gl_Position=projectionMatrix*viewMatrix*vec4(uFocus.x+o.x+q.x*r,.014,uFocus.z+o.y+q.y*r,1.); }","varying float l; varying vec2 q; uniform float uRain; void main(){ float d=length(q), a=smoothstep(.55,.8,d)*smoothstep(1.,.86,d)+(1.-smoothstep(0.,.3,d))*step(l,.25); gl_FragColor=vec4(vec3(.86,.91,.98),a*(1.-l)*.46); }"));for(let n of[this.drops,this.splash])n.frustumCulled=!1,n.renderOrder=5,n.visible=!1,this.scene.add(n)}makeGrass(){let e=[],n=[];for(let a=0;a<5;a++){let o=a*2.4,l=.028*(a%3),c=Math.cos(o)*l,h=Math.sin(o)*l,u=.0052,f=.018;e.push(c-Math.sin(o)*u,0,h+Math.cos(o)*u,c+Math.sin(o)*u,0,h-Math.cos(o)*u,c+Math.cos(o)*f,1,h+Math.sin(o)*f),n.push(0,0,1)}let i=new Ji;i.setAttribute("position",new Jt(e,3)),i.setAttribute("normal",new Jt(e.map((a,o)=>o%3===1?1:0),3)),i.setAttribute("sd",new Dn(Float32Array.from({length:9e3*4},Math.random),4)),i.instanceCount=9e3,i.boundingSphere=new Ke(new D,1e5);let r=new Ze({color:"#ffffff",side:ue});r.onBeforeCompile=a=>{Object.assign(a.uniforms,this.u),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 sd; uniform vec3 uFocus; uniform float uT; varying vec3 vG; float ln(float d){return step(abs(d),.06);}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`
      vec2 S=vec2(13.,11.), w=mod(sd.xy*S-uFocus.xz,S)-S*.5+uFocus.xz; vec2 e=abs(w-uFocus.xz)/(S*.5); float f=1.-smoothstep(.7,1.,max(e.x,e.y)), a=sd.z*6.283, h=(.026+.022*sd.w)*f; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 transformed=vec3(0.); transformed.xz=w+R*position.xz*f; transformed.y=position.y*h; transformed.x+=position.y*sin(uT*2.+w.x*1.7)*.006;
      vec2 b=abs(w); float line=max(max(ln(b.x-${52.5.toFixed(1)}),ln(b.y-${34 .toFixed(1)})),ln(w.x)); line=max(line,max(ln(b.x-${(52.5-16.5).toFixed(1)})*step(b.y,20.2),ln(b.y-20.16)*step(${(52.5-16.5).toFixed(1)},b.x))); line=max(line,max(ln(b.x-${(52.5-5.5).toFixed(1)})*step(b.y,9.2),ln(b.y-9.16)*step(${(52.5-5.5).toFixed(1)},b.x))); line=max(line,ln(length(w)-9.15)); line=max(line,ln(length(vec2(b.x-${(52.5-11).toFixed(1)},w.y))-9.15)*step(b.x,${(52.5-16.5).toFixed(1)})); line*=step(b.x,${(52.5+.1).toFixed(1)})*step(b.y,${(34+.1).toFixed(1)});
      float band=smoothstep(-.12,.12,sin((w.x+${52.5.toFixed(1)})*3.14159/5.25)); vG=mix(vec3(.070,.160,.028),vec3(.205,.40,.075),position.y)*mix(.8,1.13,band)*(.8+.4*sd.w); vG=mix(vG,vec3(.72,.76,.70),line*.85);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal), nonPerturbedNormal=normal;").replace("#include <map_fragment>","diffuseColor.rgb=vG;")},this.blades=new _t(i,r),this.blades.frustumCulled=!1,this.blades.receiveShadow=!0,this.blades.visible=!1,this.scene.add(this.blades)}glows(t){let e=new Ji;e.setAttribute("position",new Jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("at",new Dn(new Float32Array(t.flat()),4)),e.instanceCount=t.length;let n=new Ue({uniforms:{...this.u,map:{value:K1()}},transparent:!0,depthWrite:!1,fog:!1,blending:Sr,vertexShader:"attribute vec4 at; uniform float uRain; varying vec2 q; void main(){ q=position.xy*.5+.5; vec4 v=viewMatrix*vec4(at.xyz,1.); v.xy+=position.xy*vec2(1.5,1.)*at.w*(1.+uRain*.5); v.z+=1.5; gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 q; uniform sampler2D map; uniform float uLamp,uRain; void main(){ gl_FragColor=vec4(vec3(.82,.9,1.)*texture2D(map,q).a*smoothstep(.3,1.,uLamp)*(.62+.3*uRain),1.); }"}),i=new _t(e,n);return i.frustumCulled=!1,i.renderOrder=4,this.scene.add(i),i}makeRays(t){let n=[],i=[];for(let o=0;o<46;o++){let l=t[o%t.length],c=(Math.random()-.5)*l[3];n.push(l[0]+Math.cos(l[2])*c,l[1]-Math.sin(l[2])*c,l[2],Math.random())}let r=new Ji;r.setAttribute("position",new Jt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("at",new Dn(new Float32Array(n),4)),r.instanceCount=46;let a=new Ue({uniforms:this.u,transparent:!0,depthWrite:!1,fog:!1,blending:Sr,side:ue,vertexShader:`attribute vec4 at; uniform vec3 uSun; uniform float uT,uLamp; varying vec2 q; varying float a;
      void main(){ q=vec2(position.x,position.y); vec3 top=vec3(at.x,22.6,at.y), dir=mix(-normalize(uSun),normalize(vec3(-at.x*.8,-24.,-at.y*.8)),step(.7,uLamp)); float len=mix(27.,21.,step(.7,uLamp)); vec3 p=top+dir*len*position.y, V=normalize(cameraPosition-p), side=normalize(cross(dir,V)); p+=side*position.x*(1.1+2.6*at.w)*(.5+position.y*.9);
        a=(.35+.65*at.w)*(.7+.3*sin(uT*.35+at.w*40.)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying vec2 q; varying float a; uniform vec3 uSunC; uniform float uLamp,uOver,uRain; void main(){ float e=1.-q.x*q.x, f=smoothstep(0.,.06,q.y)*pow(1.-q.y,1.25), night=step(.7,uLamp); gl_FragColor=vec4(mix(uSunC,vec3(.80,.90,1.),night)*e*e*f*a*mix(.15*(1.-uOver),.060+.05*uRain,night),1.); }"});this.rays=new _t(r,a),this.rays.frustumCulled=!1,this.rays.renderOrder=3,this.scene.add(this.rays)}makeBits(){let t=this.bitN=420,e=new xe(1,1),n=new Ze({side:ue});this.bits=new Ai(e,n,t),this.bits.frustumCulled=!1,this.bits.instanceMatrix.setUsage(zf),this.bits.setColorAt(0,se("#fff")),this.bits.count=0,this.scene.add(this.bits),this.bit=Array.from({length:t},()=>({life:0})),this.bitAt=0,this.bitO=new ze}burst(t,e,n,i,r,a=[0,0]){let o=t==="paper",l=o?300:t==="slide"?26:12,c=()=>Math.random()-.5;for(let h=0;h<l;h++){let u=this.bit[this.bitAt=(this.bitAt+1)%this.bitN];u.life=o?5+Math.random()*4:.7+Math.random()*.5,u.paper=o,u.s=o?.08+Math.random()*.08:.018+Math.random()*.035,o?(u.x=e+c()*26,u.y=n+Math.random()*11,u.z=i+c()*46,u.vx=c()*3,u.vy=1+Math.random()*3,u.vz=c()*3):(u.x=e+c()*.2,u.y=.04,u.z=i+c()*.2,u.vx=a[0]*(.4+Math.random())+c()*1.6,u.vy=1+Math.random()*2.2,u.vz=a[1]*(.4+Math.random())+c()*1.6),u.c=se(r[Math.random()*r.length|0]),u.r=Math.random()*6,u.w=3+Math.random()*8}}moveBits(t){let e=0,n=this.bitO,i=this.bits;for(let r of this.bit)if(!(r.life<=0)){if(r.life-=t,r.y>.03){let a=r.paper?1.9:.5;r.vx-=r.vx*a*t,r.vz-=r.vz*a*t,r.vy+=(r.paper?-2.4-r.vy*1.6:-9.8)*t,r.x+=(r.vx+(r.paper?Math.sin(r.r+r.life*3)*.7:0))*t,r.y=Math.max(.03,r.y+r.vy*t),r.z+=r.vz*t,r.r+=r.w*t}n.position.set(r.x,r.y,r.z),n.rotation.set(r.y>.03?r.r:Math.PI/2,r.r*.7,0),n.scale.set(r.s,r.s*(r.paper?1.5:2.6),1).multiplyScalar(Math.min(1,r.life*3)),n.updateMatrix(),i.setMatrixAt(e,n.matrix),i.setColorAt(e,r.c),e++}(e||i.count)&&(i.count=e,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0),i.visible=e>0}update(t,e,n,i){this.t+=t,this.moveBits(t);let r=this.u;r.uT.value=this.t;let a=t/5;this.cloud+=ui(this.goal[0]-this.cloud,-a,a),this.rain+=ui(this.goal[1]-this.rain,-a,a),this.wet+=ui(Math.min(1,this.rain*1.6)-this.wet,-t/40,t/9),this.fresh&&Math.abs(this.goal[0]-this.cloud)+Math.abs(this.goal[1]-this.rain)<.01&&(this.fresh=!1,this.reflections()),this.flash=Math.max(0,this.flash-t*3.5),this.rain>.8&&Math.random()<t/17&&(this.flash=1,this.onThunder?.()),this.apply(),r.uFocus.value.copy(e),this.drops.visible=this.splash.visible=this.rain>.02,this.drops.geometry.instanceCount=Math.round(4200*this.rain),this.splash.geometry.instanceCount=Math.round(800*this.rain),this.blades.visible=!i,this.sky.position.set(n.x,0,n.z)}},Ro=class{constructor(t){this.r=t,this.on=!0,this.cam=new Hs(-1,1,1,-1,0,1),this.scene=new cn,this.quad=new _t(new xe(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.size=new ht,this.rt=[0,1].map(()=>new ln(4,4,{depthBuffer:!1}));let e="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",n=(i,r,a)=>new Ue({uniforms:i,vertexShader:e,fragmentShader:"varying vec2 v; uniform sampler2D t; uniform vec2 s; "+r,depthTest:!1,depthWrite:!1,toneMapped:!1,...a});this.down=n({t:{value:null},s:{value:new ht}},"void main(){ gl_FragColor=.25*(texture2D(t,v+s)+texture2D(t,v-s)+texture2D(t,v+s*vec2(1.,-1.))+texture2D(t,v+s*vec2(-1.,1.))); }"),this.blur=n({t:{value:null},s:{value:new ht}},"void main(){ gl_FragColor=texture2D(t,v)*.227+(texture2D(t,v+s*1.385)+texture2D(t,v-s*1.385))*.316+(texture2D(t,v+s*3.23)+texture2D(t,v-s*3.23))*.0703; }"),this.out=n({t:{value:null},f:{value:null},s:{value:new ht},k:{value:new D(.55,.5,0)},warm:{value:0}},`uniform sampler2D f; uniform vec3 k; uniform float warm; void main(){ vec3 b=texture2D(t,v).rgb, c=texture2D(f,v).rgb; vec2 q=abs(v-.5)*2.;
      float e=mix(smoothstep(.62,1.,q.y),smoothstep(.34,1.02,length(q*vec2(.80,.92))),k.z)*k.y; c=mix(c,b,e); // lens: sharp in the middle, soft around it
      c+=max(b-.62,0.)*k.x*2.1*(1.-c*.45); // light spills over
      float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.13); // richer colour
      c=mix(c,c*c*(3.-2.*c),.22); // film curve: deeper darks, gentle highlights
      c+=mix(vec3(-.010,.002,.026),vec3(.028,.010,-.020)*(1.+warm),smoothstep(.12,.75,l))*(1.-l*.35); // cool shadows, warm light
      c*=1.-smoothstep(.72,1.5,length(q))*.30; gl_FragColor=vec4(c,1.); }`,{})}render(t,e,n=0,i=1,r=0){let a=this.r;if(a.render(t,e),!this.on)return;let o=a.getDrawingBufferSize(this.size),l=o.x,c=o.y;if(this.full?.image.width!==l||this.full.image.height!==c){this.full?.dispose(),this.full=new ja(l,c),this.full.minFilter=this.full.magFilter=qe;for(let m of this.rt)m.setSize(Math.max(1,l>>2),Math.max(1,c>>2))}a.copyFramebufferToTexture(this.full);let h=a.autoClear,u=a.shadowMap.autoUpdate,f=a.shadowMap.needsUpdate;a.autoClear=!1,a.shadowMap.autoUpdate=!1,a.shadowMap.needsUpdate=!1;let d=(m,x,_,y,v)=>{m.uniforms.t.value=x,m.uniforms.s.value.set(_,y),this.quad.material=m,a.setRenderTarget(v),a.render(this.scene,this.cam)},[p,g]=this.rt;d(this.down,this.full,1/l,1/c,p),d(this.blur,p.texture,4/l,0,g),d(this.blur,g.texture,0,4/c,p),d(this.blur,p.texture,9/l,0,g),d(this.blur,g.texture,0,9/c,p),this.out.uniforms.k.value.set(.2+.42*i,fi(.5,.92,n),n),this.out.uniforms.f.value=this.full,this.out.uniforms.warm.value=r,d(this.out,p.texture,0,0,null),a.autoClear=h,a.shadowMap.autoUpdate=u,a.shadowMap.needsUpdate=f}dispose(){this.full?.dispose(),this.rt.forEach(t=>t.dispose())}};var On=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},qn=(s,t={})=>{let e=new $n(s);return e.colorSpace=t.data?Rn:Re,t.repeat&&(e.wrapS=e.wrapT=$i),e.anisotropy=t.aniso??8,e},xd=(s,t,e)=>Math.max(t,Math.min(e,s)),Co=7,Te=()=>(Co=Co*16807%2147483647,Co/2147483647),Io=class{constructor(t,e,n){this.scene=t,this.t=0,this.excite=.15,this.u={uTime:{value:0},uExcite:{value:.15}},Co=7;let i=this.air=new Ao(t,e,n.time,n.weather),r=this.sun=i.sun;this.sunPos=i.sunPos,r.castShadow=!0,r.shadow.mapSize.set(n.shadow||2048,n.shadow||2048),Object.assign(r.shadow.camera,{left:-34,right:34,top:26,bottom:-26,near:20,far:150}),r.shadow.bias=-4e-4,r.shadow.normalBias=.035,r.shadow.radius=2.6,this.pitch(t,e),this.goals(t),this.ads(n),this.stands(t,n),this.boards(t),this.ballMesh(t)}paintPitch(t,e,n,i){let r=new ln(4096,2816,{depthBuffer:!1,generateMipmaps:!0,minFilter:Cn,magFilter:qe,anisotropy:8}),a=h=>h.toFixed(3),o=new Ue({depthTest:!1,uniforms:{n:{value:e}},vertexShader:`varying vec2 p; void main(){ p=position.xy*vec2(${a(n/2)},${a(i/2)}); gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 p; uniform sampler2D n;
      const float L=${a(52.5)}, W=${a(34)}; float N(vec2 q){ return texture2D(n,q).r; } float H(vec2 q){ return fract(sin(dot(floor(q),vec2(12.99,78.23)))*43758.55); }
      float bx(vec2 q,vec2 b){ vec2 d=abs(q)-b; return abs(length(max(d,0.))+min(max(d.x,d.y),0.)); } float edge(float v){ return smoothstep(-.045,.045,v); }
      void main(){ vec2 a=abs(p); float wob=(N(p*.031)-.5)*.09, in_=step(a.x,L+3.2)*step(a.y,W+2.6);
        float s1=edge(sin((p.x+wob+L)*3.14159/5.25)), s2=edge(sin((p.y+wob+W)*3.14159/6.8)); s1=mix(.5,s1,in_);
        float big=N(p*.0071+.3), mid=N(p*.043+.7), fine=N(p*.27), grain=H(p*31.), fib=N(p*vec2(1.9,.23)+.4);
        vec3 c=mix(vec3(.092,.232,.040),vec3(.140,.290,.050),big*.75+mid*.25); c=mix(c,c*vec3(1.28,1.06,.75),smoothstep(.55,.85,mid)*.32); c*=.80+.20*fine+.16*(fib-.5)+.20*(grain-.5)+.12;
        c*=mix(1.,mix(.955,1.045,s2),in_);
        float g=length(vec2(max(L-2.2-a.x,0.)*.95+max(a.x-L-.2,0.)*3.,p.y*.72)), k=length(vec2(a.x-(L-11.),p.y)), t=(a.x<7.?length(p*vec2(1.,.8)):9.); // goalmouth, penalty spot, centre
        float wear=smoothstep(4.6,.4,g+(fine-.5)*4.2)*.50+smoothstep(1.5,.1,k+(fine-.5)*1.1)*.5+smoothstep(2.6,0.,t+(fine-.5)*2.4)*.34+smoothstep(.62,.9,fine)*smoothstep(26.,8.,length(vec2(a.x-(L-4.),p.y)))*.12; float line_=smoothstep(.9,.0,abs(a.y-W-1.5))*step(0.,p.x*sign(p.y))*.4*smoothstep(.3,.7,fine); wear=clamp((wear+line_)*(.62+.6*grain*fib+.25*fine),0.,.86);
        c=mix(c,mix(vec3(.180,.200,.062),vec3(.270,.235,.105),grain),wear);
        float d=min(bx(p,vec2(L,W)),a.y<W?a.x:9.); d=min(d,abs(length(p)-9.15)); d=min(d,length(p)-.11); d=min(d,bx(vec2(a.x-L+8.25,p.y),vec2(8.25,20.16))); d=min(d,bx(vec2(a.x-L+2.75,p.y),vec2(2.75,9.16))); d=min(d,k-.11); if(a.x<L-16.5) d=min(d,abs(k-9.15)); if(a.x<L&&a.y<W) d=min(d,abs(length(a-vec2(L,W))-1.));
        float line=(1.-smoothstep(.045,.085,d))*(.80+.22*fib-.32*wear*grain); c=mix(c,vec3(.80,.83,.77),clamp(line,0.,.95));
        float out_=max(smoothstep(L+4.4,L+4.5,a.x),smoothstep(W+3.6,W+3.7,a.y)); c=mix(c,vec3(.030,.052,.040)*(.86+.28*grain),out_); // dark matting in front of the boards
        gl_FragColor=vec4(sqrt(c),mix(s1,.5,max(out_,line))); }`}),l=new _t(new xe(2,2),o),c=new cn;return l.frustumCulled=!1,c.add(l),t.setRenderTarget(r),t.render(c,new Bs),t.setRenderTarget(null),o.dispose(),l.geometry.dispose(),r}pitch(t,e){let i=2*52.5+24,r=88,a=On(1024,1024,d=>{d.fillStyle="#3f6b2b",d.fillRect(0,0,1024,1024);for(let p=0;p<52e3;p++){let g=Te()*1024,m=Te()*1024,x=7+Te()*13,_=82+Te()*30,y=38+Te()*22,v=17+p/52e3*22+Te()*16;d.strokeStyle=`hsla(${_},${y}%,${v}%,.5)`,d.lineWidth=1.2+Te()*1.3;for(let[S,M]of[[0,0],[1024,0],[0,1024],[-1024,0],[0,-1024]])g+S<-21||g+S>1045||m+M<-21||m+M>1045||(d.beginPath(),d.moveTo(g+S,m+M),d.lineTo(g+S+(Te()-.5)*3,m+M-x),d.stroke())}}),o=(On(1,1,p=>p.drawImage(a,0,0,1,1)).getContext("2d").getImageData(0,0,1,1).data[1]/255)**2.2,l=qn(a,{repeat:!0,aniso:4});l.repeat.set(46,32);let c=qn(On(64,64,d=>{let p=d.createImageData(64,64);for(let g=0;g<4096;g++){for(let m=0;m<3;m++)p.data[g*4+m]=Te()*255;p.data[g*4+3]=255}d.putImageData(p,0,0)}),{repeat:!0,aniso:1});c.colorSpace=Rn;let h=this.paint=this.paintPitch(e,this.air.noise,i,r),u=new Ze({map:l});u.onBeforeCompile=d=>{d.uniforms.nz={value:c},d.uniforms.paint={value:h.texture},Object.assign(d.uniforms,this.air.u),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position.xy;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vP; uniform sampler2D nz,uNoise,paint; uniform float uT,uWet,uRain,uLamp,uOver,uCloud,uRoof; uniform vec3 uA,uB,uC,uSun,uSunC; float roof(){ vec2 q=abs(vec2(vP.x,-vP.y)+uSun.xz*(23./max(uSun.y,.2))); return max(smoothstep(62.4,66.8,q.x),smoothstep(42.4,46.8,q.y))*uRoof; }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=1.-roof();`).replace("#include <map_fragment>",`
      vec4 pt=texture2D(paint,vP/vec2(${i.toFixed(1)},${r.toFixed(1)})+.5); vec3 gc=pt.rgb*pt.rgb, toCam=cameraPosition-vec3(vP.x,0.,-vP.y); float far_=length(toCam), near_=1.-smoothstep(9.,34.,far_);
      float bent=(pt.a*2.-1.)*toCam.z/length(toCam.xz); gc*=1.+bent*vec3(.225,.20,.17); // the stripes: grass bent towards the camera looks darker, grass bent away looks lighter
      float blade=mix(texture2D(map,vMapUv).g,texture2D(map,vMapUv*.237+vec2(.3,.7)).g,.36)*${(1/o).toFixed(3)}; gc*=mix(1.,min(blade,1.65),.80); if(near_>.01){ float tn=texture2D(map,vMapUv*3.3).g; gc*=mix(1.,.42+${(.58/o).toFixed(3)}*tn,near_*.62); gc*=1.+near_*clamp((tn-texture2D(map,vMapUv*3.3+normalize(vec2(uSun.x,-uSun.z))*.0035).g)*5.,-.38,.5); } // single blades catch the light on the side of the sun
      gc*=mix(1.,.80,uWet);
      if(uOver<1.&&uLamp<.9){ float sh=smoothstep(.70-uCloud*.5,.86-uCloud*.4,texture2D(uNoise,vP*.0042+uT*vec2(.006,.003)).r)*(1.-uOver)*(1.-smoothstep(.5,.9,uLamp)); gc*=1.-sh*.30; } // shadows of passing clouds
      diffuseColor.rgb*=gc;`).replace("#include <opaque_fragment>",`
      { vec3 wp=vec3(vP.x,0.,-vP.y), Vw=normalize(cameraPosition-wp); float pud=uWet>.01?uWet*smoothstep(.50,.74,texture2D(uNoise,vP*.021).r):0., rough=mix(.42,.09,uWet)*(1.-.6*pud); // pud: where water stands, which is smooth
        vec2 nn=(texture2D(nz,vP*.297).rg-.5)*rough; vec3 Nw=normalize(vec3(nn.x,1.,nn.y)); float ndv=max(dot(Vw,Nw),0.), fr=.03+.97*pow(1.-ndv,4.5); vec3 R=reflect(-Vw,Nw); R.y=abs(R.y);
        vec3 sky=mix(uC,uB,smoothstep(0.,.35,R.y)); vec2 hz=wp.xz-Vw.xz*(25./max(Vw.y,.05)); float gl=uLamp<.05?0.:(exp(-pow((abs(hz.y)-50.)*.10,2.))*smoothstep(76.,48.,abs(hz.x))+exp(-pow((abs(hz.x)-70.)*.10,2.))*smoothstep(54.,30.,abs(hz.y)))*uLamp; float sp=pow(max(dot(R,uSun),0.),mix(18.,90.,uWet));
        float wet=mix(.10,.40,uWet)+pud*.34; outgoingLight+=sky*fr*wet*mix(.55,.9,uWet)+vec3(.88,.94,1.)*(.6+1.6*abs(nn.x+nn.y)/rough)*(1.-exp(-9.*gl*(fr*2.4+.09)*wet*mix(.35,.8,uWet)))*.1+uSunC*sp*(1.-uOver*.85)*(1.-roof())*(.05+.35*uWet)*(1.-.8*smoothstep(.8,1.,uLamp)); }
      #include <opaque_fragment>`)};let f=new _t(new xe(i,r),u);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,t.add(f);for(let d of[-52.5,52.5])for(let p of[-34,34]){let g=new _t(new Ir(.02,.02,1.5,6),new Ee({color:"#f3f4f6"}));g.position.set(d,.75,p);let m=new _t(new xe(.42,.3,4,1),new Ee({color:"#10b981",side:ue}));m.position.set(-Math.sign(d)*.21,.58,0),g.add(m),t.add(g)}}goals(t){let e=new Ee({color:"#ffffff",roughness:.35}),n=new Ee({color:"#cfd6dd",roughness:.5});this.nets=[];let i=qn(On(64,64,o=>{o.clearRect(0,0,64,64),o.strokeStyle="rgba(255,255,255,1)",o.lineWidth=9,o.strokeRect(0,0,64,64)}),{repeat:!0,aniso:8});i.generateMipmaps=!0;let r=(o,l,c,h)=>{let u=new D().subVectors(l,o),f=new _t(new Ir(c,c,u.length(),14),h);f.position.copy(o).addScaledVector(u,.5),f.quaternion.setFromUnitVectors(new D(0,1,0),u.normalize()),f.castShadow=!0,t.add(f)},a=(o,l,c)=>new D(o,l,c);for(let o of[-1,1]){let l=o*52.5,c=1.1,h=o*(52.5+2),u=o*(52.5+c);for(let y of[-3.66-.06,3.66+.06])r(a(l,0,y),a(l,2.44+.12,y),.06,e),r(a(l,2.44+.04,y),a(u,2.44+.02,y),.022,n),r(a(u,2.44+.02,y),a(h,.02,y),.022,n),r(a(l,.02,y),a(h,.02,y),.022,n);r(a(l,2.44+.06,-3.66-.12),a(l,2.44+.06,3.66+.12),.06,e),r(a(h,.02,-3.66),a(h,.02,3.66),.022,n),r(a(u,2.44+.02,-3.66),a(u,2.44+.02,3.66),.022,n);let f=36,d=18,p=new xe(1,1,f,d),g=p.attributes.position,m=p.attributes.uv;for(let y=0;y<=d;y++)for(let v=0;v<=f;v++){let S=y*(f+1)+v,M=-3.66+2*3.66*v/f,T=y/d,R,w;if(T<.3)R=52.5+c*T/.3,w=2.44+.03;else{let b=(T-.3)/.7;R=52.5+c+(2-c)*b,w=2.44*(1-b)+.02}g.setXYZ(S,R*o,w,M),m.setXY(S,M/.12,T*3.55/.12)}let x=new Ee({map:i,transparent:!0,alphaTest:.05,opacity:.85,side:ue,depthWrite:!1,roughness:.9}),_=new _t(p,x);_.renderOrder=2,t.add(_),this.nets.push({s:o,G:p,base:g.array.slice(),hit:null});for(let y of[-3.66,3.66]){let v=new Ie;v.setAttribute("position",new Jt([l,0,y,l,2.44,y,u,2.44,y,l,0,y,u,2.44,y,h,0,y],3));let S=(T,R)=>[T/.12,R/.12];v.setAttribute("uv",new Jt([...S(0,0),...S(0,2.44),...S(c,2.44),...S(0,0),...S(c,2.44),...S(2,0)],2)),v.computeVertexNormals();let M=new _t(v,x);M.renderOrder=2,t.add(M)}}}netHit(t){let e=this.nets.find(n=>n.s===Math.sign(t.x));e&&(e.hit={t:0,y:t.y,z:t.z,a:xd(t.v*.05,.35,1.05)})}stands(t,e){let n=[];this.board2(e);let i=[],r=26,a=(C,k,N,G,z,H=0)=>({len:C,x:k,z:N,ry:G,big:z,grow:H}),o=(C,k)=>a(5.7,C*61.25,k*(34+7.75),k<0?-C*Math.PI/4:-C*Math.PI*.75,0,2),l=[o(-1,-1),o(1,-1),o(-1,1),o(1,1),a(118,0,-34-9.5,0,1),a(118,0,34+9.5,Math.PI,0),a(80,-52.5-11,0,Math.PI/2,0),a(80,52.5+11,0,-Math.PI/2,0)],c=qn(On(1024,256,C=>{let k=["#f1c9a5","#d9a47a","#a86f45","#6b4327","#e8b98f"],N=["#1a1410","#3a2618","#6b4a2a","#c9a35c","#8a8a8a"],G=(z,...H)=>{C.beginPath(),C[z](...H),C.fill()};for(let z=0;z<16;z++){let H=z%8*128+64,P=(z/8|0)*128,j=z%4===3,it=z%4===1,ft=k[z%5],Pt=N[z*3%5],jt=J=>{C.lineCap=C.lineJoin="round",C.lineWidth=17,C.strokeStyle="#e4e4e4",C.beginPath(),C.moveTo(J[0],J[1]),C.lineTo(J[2],J[3]),C.stroke(),C.lineWidth=12,C.strokeStyle=ft,C.beginPath(),C.moveTo(J[2],J[3]),C.lineTo(J[4],J[5]),C.stroke()};C.fillStyle="#232a3c",G("roundRect",H-27,P+108,54,22,6),C.fillStyle="#fff",G("roundRect",H-31,P+56,62,62,[20,20,8,8]);let Z=C.createLinearGradient(H-31,0,H+31,0);Z.addColorStop(0,"rgba(0,0,0,.20)"),Z.addColorStop(.4,"rgba(0,0,0,0)"),Z.addColorStop(1,"rgba(0,0,0,.26)"),C.fillStyle=Z,G("roundRect",H-31,P+56,62,62,[20,20,8,8]);for(let J of[-1,1])jt(j?[H+J*26,P+66,H+J*40,P+40,H+J*36,P+10]:it?[H+J*27,P+68,H+J*34,P+92,H+J*7,P+78]:[H+J*28,P+68,H+J*34,P+94,H+J*16,P+112]);if(C.fillStyle=ft,C.fillRect(H-7,P+46,14,14),G("ellipse",H,P+34,16,19,0,0,7),C.fillStyle=Pt,G("ellipse",H,P+25,17,14,0,Math.PI,0),z%3===0&&(C.fillRect(H-17,P+24,5,20),C.fillRect(H+12,P+24,5,20)),C.fillStyle="rgba(20,12,8,.55)",C.fillRect(H-8,P+33,4,3),C.fillRect(H+4,P+33,4,3),z%5===2){C.fillStyle="#fff",C.fillRect(H-20,P+52,40,10),C.fillStyle="rgba(0,0,0,.35)";for(let J=0;J<4;J++)C.fillRect(H-20+J*11,P+52,5,10)}}}),{aniso:4}),h=l.reduce((C,k)=>C+r*Math.floor((k.len+k.grow*18)/.62),40),u=new xe(.86,.98),f=new Ze({map:c,alphaTest:.5,side:ue}),d=this.u;f.onBeforeCompile=C=>{Object.assign(C.uniforms,d,{uLamp:this.air.u.uLamp}),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute float seat; uniform float uTime,uExcite; varying float vTint, vSpark; varying vec2 vU;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float id=floor(seat*16.); vMapUv=(uv+vec2(mod(id,8.),floor(id/8.)))*vec2(.125,.5);`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=fract(seat*917.3)*6.283; transformed.y+=max(0.,sin(uTime*(5.+3.*fract(seat*71.))+ph))*uExcite*.34; transformed.x+=sin(uTime*1.3+ph)*.03; vU=uv; vSpark=step(.99935,fract(sin(floor(uTime*7.)+seat*9173.)*4375.5)); vTint=smoothstep(.02,.32,uv.y)*(1.-smoothstep(.40,.46,uv.y));`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying float vTint, vSpark; varying vec2 vU; uniform float uLamp;`).replace("#include <opaque_fragment>",`outgoingLight*=1.45+.15*uLamp; outgoingLight+=vSpark*step(.6,uLamp)*smoothstep(.13,.02,length(vU-vec2(.5,.62)))*vec3(6.); // the floodlights reach the stands, and now and then a camera flashes
#include <opaque_fragment>`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(vec3(1.),vColor,smoothstep(.45,.75,min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b)))*.82;")};let p=new Ai(u,f,h),g=new Float32Array(h),m=new Xt,x=new Dt,_=0,y=[e.home,e.home,e.home,e.home,"#c3cad6","#5c6b86",e.home],v=[e.away,e.away,e.away,"#5c6b86"],S=new Ze({color:"#8792a8"}),M=new Dt(e.home).lerp(new Dt("#28335a"),.35),T=new Ee({color:"#59667c",roughness:.85,side:ue}),R=new Ze({color:"#7d8aa3"}),w=[R,R,R,new Ze({color:"#1d2438",emissive:"#2a3350"}),R,R],b=new Ze({map:qn(On(256,330,C=>{C.fillStyle="#3b465e",C.fillRect(0,0,256,330),C.fillStyle="#333d54";for(let N=0;N<170;N+=21)C.fillRect(0,N,256,2);let k=C.createLinearGradient(0,196,0,262);k.addColorStop(0,"#ffe2b0"),k.addColorStop(1,"#8b7a6c"),C.fillStyle="#1c2335",C.fillRect(0,186,256,86),C.fillStyle=k;for(let N=0;N<3;N++)C.fillRect(30+N*68,194,60,70);C.fillStyle="#222b40";for(let[N,G]of[[52,40],[78,34],[130,38],[196,42],[214,36]])C.beginPath(),C.arc(N,264-G,6,0,7),C.fill(),C.fillRect(N-8,270-G,16,G-6);C.fillStyle="#4d5a76",C.fillRect(0,0,20,330),C.fillStyle="#28324a",C.fillRect(20,0,5,330)}),{repeat:!0}),side:ue});for(let C of l){let k=new vn;k.position.set(C.x,0,C.z),k.rotation.y=C.ry;let N=[],G=[],z=1.1,H=0,P=Y=>(C.len+C.grow*-Y)/2,j=(Y,at,pt,St)=>{let X=P(H),lt=-X,Ut=[0,St===at?0:1,St===at?1:0];N.push(lt,Y,at,X,Y,at,X,pt,St,lt,Y,at,X,pt,St,lt,pt,St);for(let U=0;U<6;U++)G.push(...Ut)};{let Y=this.ribbon.clone(),at=2*P(0);Y.repeat.set(at/40,1);let pt=new _t(new xe(at,1.1),new Ze({map:Y}));pt.position.set(0,.55,.05),k.add(pt)}j(0,0,1.1,0);for(let Y=0;Y<r;Y++){let at=.34+Y*.012+(Y===12?2.4:0),pt=(Y===12?1.6:.86)*(C.grow?Math.SQRT1_2:1);j(z,H,z,H-pt),H-=pt;for(let St=0,X=P(H),lt=Math.floor(2*X/.62);St<lt;St++){let Ut=-X+.31+St*.62;if(!C.grow&&Math.abs((Ut+200)%15-7.5)<.6||Te()<.012)continue;m.makeRotationY(C.ry);let le=Ut+(Te()-.5)*.12,Nt=H+.42;m.setPosition(C.x+le*Math.cos(C.ry)+Nt*Math.sin(C.ry),z+.5,C.z-le*Math.sin(C.ry)+Nt*Math.cos(C.ry)),p.setMatrixAt(_,m),g[_]=Te();let Kt=C.x>0&&C.len<100&&Ut>8;x.set((Kt?v:y)[Te()*(Kt?4:7)|0]),Te()<.1&&x.setHSL(Te(),.35,.45),x.multiplyScalar(1.08-.5*(Y/r)**1.5-.12*Te()),p.setColorAt(_,x),_++}if(j(z,H,z+at,H),Y===12){let St=this.ribbon.clone(),X=2*P(H)+.3;St.repeat.set(X/74,1),this.boardTex.push(St);let lt=new _t(new xe(X,at),new Ze({map:St,emissive:"#ffffff",emissiveMap:St,emissiveIntensity:.55}));lt.position.set(0,z+at/2,H+.06),k.add(lt)}z+=at}let it=new Ie;it.setAttribute("position",new Jt(N,3)),it.setAttribute("normal",new Jt(G,3)),S.side=ue,S.onBeforeCompile=Y=>{Y.uniforms.uSeat={value:M},Y.uniforms.uLamp=this.air.u.uLamp,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vS; varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=position; vR=abs(normal.z);`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vS; varying float vR; uniform vec3 uSeat; uniform float uLamp;`).replace("#include <color_fragment>","float up_=smoothstep(2.,14.,vS.y), se=step(.16,fract(vS.x/.62))*step(1.12,vS.y)*vR; diffuseColor.rgb=mix(diffuseColor.rgb,uSeat,se)*(1.-.38*up_)*(1.4+.2*uLamp);")},k.add(new _t(it,S));let ft=2*P(H)+.6,Pt=new xe(ft,9),jt=Pt.attributes.uv;for(let Y=0;Y<jt.count;Y++)jt.setX(Y,jt.getX(Y)*Math.round(ft/7));let Z=new _t(Pt,b);if(Z.position.set(0,z+3.5,H-.2),k.add(Z),!C.grow&&C.len<100)for(let Y of[0]){let at=new _t(new xe(17,6),this.screen);at.position.set(Y,z+3.9,H+.4),k.add(at);let pt=new _t(new xe(17.8,6.8),new we({color:"#0a0f1e"}));pt.position.set(Y,z+3.9,H+.3),k.add(pt)}if(C.z<30)for(let Y=0;Y<(C.grow?2:C.len/9);Y++){let at=2+Te()*20,pt=-at*.9*(C.grow?.7:1),St=(Te()-.5)*1.8*P(pt),X=C.x>0&&C.len<100&&St>8;n.push([C.x+St*Math.cos(C.ry)+pt*Math.sin(C.ry),3.3+at*.5+(at>12?2.4:0),C.z-St*Math.sin(C.ry)+pt*Math.cos(C.ry),C.ry,X?e.away:Te()<.6?e.home:"#f2f4fa"])}let J=new _t(new yn(C.len+4,.5,C.grow?16:23),w);if(C.grow){let Y=J.geometry.attributes.position;for(let at=0;at<Y.count;at++)Y.getZ(at)<0&&Y.setX(at,Math.sign(Y.getX(at))*(P(H)+1))}J.position.set(0,z+8,H+(C.grow?7.3:10.5)),J.rotation.x=.07,k.add(J);let dt=new _t(new yn(C.grow?9:C.len+4,1.5,.3),new Ee({color:e.home,roughness:.5}));dt.position.set(0,z+7.4,H+(C.grow?15.4:22)),k.add(dt);{let Y=this.lamp=this.lamp||new we({color:"#ffffff",fog:!1});if(!C.grow)for(let at=-4;at<=4;at++){let pt=new _t(new yn(5.2,.7,.3),Y);pt.position.set(at*C.len/9.4,z+6.3,H+22.1),k.add(pt),C.ry!==Math.PI&&i.push([C.x+pt.position.x*Math.cos(C.ry)+pt.position.z*Math.sin(C.ry),z+6.3,C.z-pt.position.x*Math.sin(C.ry)+pt.position.z*Math.cos(C.ry),9])}}C.z>30&&(this.lid=this.lid||[]).push(J,dt,Z,...k.children.filter(Y=>Y.material===this.lamp)),t.add(k)}for(let[C,k,N,G,z]of[[15,-50,50,-34-7.4,0],[9,-28,28,-52.5-8.6,1.5708],[9,-28,28,52.5+8.6,-1.5708]])for(let H=0;H<C;H++){let P=k+(N-k)*(H+.5)/C+(Te()-.5)*3;m.makeRotationY(z),z?m.setPosition(G,.72,P):m.setPosition(P,.72,G),p.setMatrixAt(_,m),g[_]=Math.floor(Te()*4)*.25+.01,p.setColorAt(_,x.set(H%3?"#d7ff3a":"#ff8a2b")),_++}this.makeFlags(t,n),p.count=_,u.setAttribute("seat",new Dn(g,1)),p.frustumCulled=!1,t.add(p),this.crowd=p,this.glow=this.air.glows(i),this.air.makeRays([[0,-44.6,0,112],[-64.6,0,Math.PI/2,76],[64.6,0,Math.PI/2,76]]);let I=new _t(new xe(400,400),new Ee({color:"#27303b",roughness:1}));I.rotation.x=-Math.PI/2,I.position.y=-.05,t.add(I)}ads(t){let e=["TOUCHLINE XI","PLAY THE DATA",t.homeName.toUpperCase(),"READ THE GAME","EVERY PASS COUNTS",t.awayName.toUpperCase()],n=i=>`850 ${i}px "TXI Display", "Arial Narrow", Arial, sans-serif`;this.board=qn(On(4096,64,i=>{i.fillStyle="#1e2746",i.fillRect(0,0,4096,64),i.font=n(46),i.textBaseline="middle",e.forEach((r,a)=>{let o=a*683,l=a%3<2?a%3?"#1e2746":"#5566a8":a===2?t.home:t.away;i.fillStyle=l,i.fillRect(o,0,683,64),i.fillStyle=dn(l),i.textAlign="center",i.fillText(r,o+341,34)})}),{repeat:!0,aniso:8}),this.ribbon=qn(On(2048,80,i=>{i.fillStyle="#141a30",i.fillRect(0,0,2048,80),i.fillStyle=t.home,i.fillRect(0,22,2048,40),i.fillStyle=dn(t.home),i.font=n(32),i.textAlign="center",i.textBaseline="middle";for(let r=0;r<4;r++)i.fillText(r%2?"TOUCHLINE XI":e[2],r*512+256,43)}),{repeat:!0,aniso:4}),this.boardTex=[]}makeFlags(t,e){let n=new xe(1.9,1.15,8,1),i=new Ze({side:ue}),r=new Ai(n,i,e.length),a=new Xt,o=new Dt;e.forEach(([l,c,h,u,f],d)=>{a.makeRotationY(u+d%5*.12-.24),a.setPosition(l,c,h),r.setMatrixAt(d,a),r.setColorAt(d,o.set(f))}),i.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u,{uLamp:this.air.u.uLamp}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uExcite; varying float vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float id=float(gl_InstanceID), f=uv.x, w=uTime*(4.+mod(id,3.))+id*2.1; vW=cos(f*6.-w); transformed.z+=sin(f*6.-w)*.22*f; transformed.y+=sin(w*.45)*(.22+.5*uExcite)-f*.12; transformed.x+=sin(w*.45+1.)*.5;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vW; uniform float uLamp;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=(.80+.2*vW)*(1.+.5*uLamp);`)},r.frustumCulled=!1,t.add(r)}board2(t){let e=On(1024,360,()=>{});this.scr={c:e,opt:t,t:qn(e,{aniso:4})},this.screen=new we({map:this.scr.t,fog:!1}),this.score([0,0])}score([t,e],n=""){let{c:i,opt:r,t:a}=this.scr,o=i.getContext("2d"),l=(u,f=850)=>`${f} ${u}px "TXI Display", "Arial Narrow", Arial, sans-serif`,c=o.createLinearGradient(0,0,1024,0);c.addColorStop(0,"#1c2650"),c.addColorStop(1,"#3a2d5c"),o.fillStyle=c,o.fillRect(0,0,1024,360),o.fillStyle=r.home,o.fillRect(0,0,26,360),o.fillStyle=r.away,o.fillRect(998,0,26,360),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.font=l(190),o.fillText(`${t} - ${e}`,512,150);let h=(u,f,d,p)=>{o.font=l(p);let g=o.measureText(u).width;o.font=l(Math.min(p,p*300/g)),o.fillText(u,f,d)};h(r.homeName.toUpperCase(),190,145,70),h(r.awayName.toUpperCase(),834,145,70),o.fillStyle="#c9d3ff",o.font=l(54,750),o.fillText(n||"TOUCHLINE XI",512,300),a.needsUpdate=!0}boards(t){let e=this.board,n=(i,r,a,o)=>{let l=e.clone();l.repeat.set(i/62,1),l.needsUpdate=!0,this.boardTex.push(l);let c=new _t(new yn(i,.92,.12),[0,1,2,3,4,5].map(h=>h===4?new Ee({map:l,emissive:"#ffffff",emissiveMap:l,emissiveIntensity:.85,roughness:.6}):new Ee({color:"#0b1220"})));c.position.set(r,.46,a),c.rotation.y=o,c.castShadow=!1,t.add(c)};n(2*52.5+8,0,-34-4.6,0),n(2*52.5+8,0,34+4.6,Math.PI),n(76,-52.5-5.4,0,Math.PI/2),n(76,52.5+5.4,0,-Math.PI/2)}ballMesh(t){let e=new so(1,0).attributes.position,n=[];for(let l=0;l<e.count;l++){let c=new D().fromBufferAttribute(e,l);n.some(h=>h.distanceTo(c)<.1)||n.push(c.normalize())}let i=[];for(let l=0;l<e.count;l+=3)i.push(new D().fromBufferAttribute(e,l).add(new D().fromBufferAttribute(e,l+1)).add(new D().fromBufferAttribute(e,l+2)).normalize());let r=512,a=256,o=On(r,a,l=>{let c=l.createImageData(r,a),h=new D;for(let u=0;u<a;u++)for(let f=0;f<r;f++){let d=u/a*Math.PI,p=f/r*2*Math.PI;h.set(-Math.cos(p)*Math.sin(d),Math.cos(d),Math.sin(p)*Math.sin(d));let g=-1,m=-1,x=!1;for(let S of n){let M=h.dot(S)*1;M>g?(m=g,g=M,x=!0):M>m&&(m=M)}for(let S of i){let M=h.dot(S)*.9855;M>g?(m=g,g=M,x=!1):M>m&&(m=M)}let _=Math.min(1,(g-m)/.012),y=x?[22,26,34]:[244,246,248],v=(u*r+f)*4;for(let S=0;S<3;S++)c.data[v+S]=y[S]*(x?1:.55+.45*_);c.data[v+3]=255}l.putImageData(c,0,0)});this.ball=new _t(new ci(.11,28,20),new Ee({map:qn(o),roughness:.42})),this.ball.castShadow=!0,t.add(this.ball),this.spot=new _t(new Ri(.16,16),new we({color:"#000",transparent:!0,opacity:.32,depthWrite:!1})),this.spot.rotation.x=-Math.PI/2,this.spot.position.y=.012,t.add(this.spot)}shadows(t){this.soft||(this.soft=[.42,.17].map(r=>{let a=qn(On(64,64,c=>{let h=c.createRadialGradient(32,32,2,32,32,32);h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.5,"rgba(0,0,0,.42)"),h.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=h,c.fillRect(0,0,64,64)}),{aniso:1}),o=new xe(1,1);o.rotateX(-Math.PI/2);let l=new Ai(o,new we({map:a,transparent:!0,opacity:r,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),96);return l.frustumCulled=!1,l.renderOrder=1,this.scene.add(l),l}));let e=this.air.lamps>.72,n=[0,0],i=(r,a,o,l,c,h)=>{let u=Math.cos(h),f=Math.sin(h);this.soft[r].instanceMatrix.array.set([u*c,0,f*c,0,0,1,0,0,-f*l,0,u*l,0,a,.016,o,1],n[r]++*16)};for(let r of t){if(!r.root.visible)continue;let{x:a,z:o}=r.root.position;if(r.uSh&&(r.uSh.value=this.air.shade(a,o)),i(0,a,o,.75,.75,0),e)for(let[l,c]of[[-68,-48],[68,-48],[-68,48],[68,48]]){let h=a-l,u=o-c,f=Math.hypot(h,u),d=xd(1.8*f/24,1.4,5),p=Math.atan2(u,h);i(1,a+h/f*d*.46,o+u/f*d*.46,.55,d,p)}}this.soft.forEach((r,a)=>{r.count=n[a],r.instanceMatrix.needsUpdate=!0})}update(t,e,n,i,r){this.t+=t,this.u.uTime.value=this.t,this.u.uExcite.value+=(this.excite-this.u.uExcite.value)*Math.min(1,t*2.5);for(let l of this.boardTex)l.offset.x=this.t*.012%1;this.ball.position.copy(e),this.spot.position.set(e.x,.012,e.z),this.spot.material.opacity=.34/(1+e.y*.8),this.spot.scale.setScalar(1+e.y*.25);let a=i.position.z>41||i.position.y>15;if(this.lid[0].visible===a)for(let l of this.lid)l.visible=!a;this.air.update(t,n,i.position,i.position.y>4.5);let o=this.air.lamps;this.lamp.color.setRGB(.25+2.5*o,.27+2.65*o,.3+2.8*o),this.shadows(r),this.sun.target.position.set(n.x,0,n.z),this.sun.position.copy(this.sunPos).add(this.sun.target.position);for(let l of this.nets)if(l.hit){let c=l.hit,h=l.G.attributes.position;c.t+=t;for(let u=0;u<h.count;u++){let f=l.base[u*3+1],d=l.base[u*3+2],p=Math.sqrt((f-c.y)**2+(d-c.z)**2),g=c.a*Math.exp(-c.t*1.9)*Math.exp(-p*p/2.2)*(.6+.4*Math.cos(c.t*11-p*2.4))*Math.min(1,c.t*16)+.16*c.a*Math.exp(-c.t*1.5)*Math.sin(c.t*13-p*4)*Math.min(1,c.t*6/(p+.3));h.array[u*3]=l.base[u*3]+l.s*g*Math.min(1,(2.75-f)*1.6)*Math.min(1,f*3+.25)}h.needsUpdate=!0,c.t>2.6&&(h.array.set(l.base),l.hit=null)}}};var en=(s,t)=>s+Math.random()*(t-s),vd=[[[7,1],[7,.5],[9,.5],[7,1],[4,1],[0,1],[4,1],[7,2]],[[0,.5],[0,.5],[4,1],[7,1],[4,1],[5,.5],[4,.5],[2,1],[0,2]],[[7,1.5],[5,.5],[4,1],[5,1],[7,1.5],[9,.5],[7,2]]],Z1=[0,1,2,2.5,3,4,4.5,5,5.5,6],Lo=class{constructor(){this.muted=!1,this.next=9,this.ex=0;try{let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=t.sampleRate*4,n=(h,u)=>{let f=t.createGain();return f.gain.value=h,f.connect(u),f},i=(h,u)=>{let f=t.createBuffer(1,h,t.sampleRate),d=f.getChannelData(0);return u(d),f};this.white=i(e,h=>{for(let u=0;u<e;u++)h[u]=Math.random()*2-1}),this.noise=i(e,h=>{let u=0;for(let f=0;f<e;f++)u=u*.97+(Math.random()*2-1)*.12,h[f]=u});let r=t.createDynamicsCompressor();r.threshold.value=-16,r.ratio.value=5,r.connect(t.destination),this.out=n(.6,r);let a=t.createConvolver(),o=t.sampleRate*2.4,l=t.createBuffer(2,o,t.sampleRate);for(let h=0;h<2;h++){let u=l.getChannelData(h);for(let f=0;f<o;f++)u[f]=(Math.random()*2-1)*(1-f/o)**3.2*(f<900?f/900:1)}a.buffer=l,a.connect(n(.5,this.out)),this.hall=n(1,a),this.hall.connect(this.out);let c=(h,u,f,d,p)=>{let g=t.createBufferSource(),m=t.createBiquadFilter(),x=n(0,p);return g.buffer=h,g.loop=!0,g.playbackRate.value=en(.92,1.08),m.type=u,m.frequency.value=f,m.Q.value=d,g.connect(m).connect(x),g.start(0,en(0,3)),{g:x.gain,f:m.frequency}};this.bed=[[320,.7,1],[640,.6,.8],[1250,.8,.34],[2600,.7,.12]].map(([h,u,f])=>({...c(this.noise,"bandpass",h,u,this.out),v:f,f0:h})),this.wet=[c(this.white,"highpass",2600,.3,this.out),c(this.white,"bandpass",900,.4,this.out),c(this.noise,"lowpass",240,.5,this.out)]}catch{this.c=null}}crowd(t,e=.016,n=0){if(!this.c)return;let i=this.c.currentTime;if(this.tick=(this.tick||0)-e,!(this.tick>0)){this.tick=.12,this.wave=(this.wave??1)*.9+en(.75,1.25)*.1;for(let r of this.bed)r.g.setTargetAtTime(r.v*(.34+t*t*1.7)*this.wave*en(.92,1.08),i,.25),r.f.setTargetAtTime(r.f0*(1+t*.35),i,.4);this.wet[0].g.setTargetAtTime(n*.032,i,.6),this.wet[1].g.setTargetAtTime(n*n*.046,i,.6),this.wet[2].g.setTargetAtTime(n*n*.3,i,.6),this.next-=.12,this.next<0&&t<.55&&(this.next=en(16,34),Math.random()<.62?this.song():this.claps())}}burst(t,e,n,i,r="bandpass",a={}){if(!this.c)return;let o=this.c,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain(),u=o.currentTime+(a.at||0);l.buffer=a.white?this.white:this.noise,c.type=r,c.frequency.setValueAtTime(t,u),a.to&&c.frequency.exponentialRampToValueAtTime(a.to,u+i),c.Q.value=e,h.gain.setValueAtTime(a.rise?1e-4:n,u),a.rise&&h.gain.exponentialRampToValueAtTime(n,u+a.rise),h.gain.exponentialRampToValueAtTime(8e-4,u+i),l.connect(c).connect(h).connect(a.hall?this.hall:this.out),l.start(u,en(0,2.5)),l.stop(u+i+.05)}tone(t,e,n,i,r="sine",a={}){if(!this.c)return;let o=this.c,l=o.createOscillator(),c=o.createGain(),h=o.currentTime+n;return l.type=r,l.frequency.setValueAtTime(t,h),a.to&&l.frequency.exponentialRampToValueAtTime(a.to,h+(a.glide||i)),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(e,h+(a.rise??.005)),a.hold?(c.gain.setValueAtTime(e,h+i-Math.min(.05,i*.3)),c.gain.linearRampToValueAtTime(1e-4,h+i)):c.gain.exponentialRampToValueAtTime(5e-4,h+i),l.connect(c).connect(a.hall?this.hall:this.out),l.start(h),l.stop(h+i+.05),l}choir(t,e=.05,n=9,i=1){if(!this.c)return;let r=this.c,a=r.currentTime+.05,o=r.createGain();o.gain.value=e;let l=[[i?720:430,4],[i?1180:780,6],[2600,5]].map(([h,u],f)=>{let d=r.createBiquadFilter();d.type="bandpass",d.frequency.value=h,d.Q.value=u;let p=r.createGain();return p.gain.value=[1,.6,.2][f],d.connect(p).connect(o),d});o.connect(this.hall);let c=0;for(let h=0;h<n;h++){let u=r.createOscillator(),f=r.createGain(),d=en(-28,28),p=en(0,.07),g=h%4===3?2:1;u.type="sawtooth",u.detune.value=d,f.gain.value=0;for(let[m,x,_,y]of t){let v=a+x+p;u.frequency.setValueAtTime(m*g,v),y&&u.frequency.linearRampToValueAtTime(y*g,v+_),f.gain.setTargetAtTime(1/g,v,.04),f.gain.setTargetAtTime(0,v+_*.86,.05),c=Math.max(c,x+_)}u.connect(f),l.forEach(m=>f.connect(m)),u.start(a),u.stop(a+c+.5)}}hands(t,e=.2){for(let n=0;n<9;n++)this.burst(en(1100,2100),1.4,e*en(.4,1),.07,"bandpass",{at:t+en(0,.045),white:!0,hall:n<3})}drum(t,e=.5){this.tone(118,e,t,.34,"sine",{to:52,glide:.12,hall:!0}),this.burst(300,.7,e*.4,.06,"lowpass",{at:t})}song(){let t=vd[Math.random()*vd.length|0],e=en(.4,.48),n=110*2**((Math.random()*5|0)/12);for(let i=0;i<2;i++){let r=i*8*e,a=t.map(([o,l])=>{let c=[n*2**(o/12),r,l*e];return r+=l*e,c});this.choir(a,.085,10,i)}for(let i=0;i<16;i+=2)this.drum(i*e+.05,.3);for(let i=1;i<16;i+=2)this.hands(i*e+.05,.16)}claps(){for(let e=0;e<2;e++)Z1.forEach(n=>{this.hands((e*8+n)*.36,.16),n%2===0&&this.drum((e*8+n)*.36,.34)});this.choir([[147,16*.36*.98,.7,131]],.07,9)}kick(t){let e=Math.min(1,t/28);this.tone(170+60*e,.7+.9*e,0,.13,"sine",{to:58,glide:.06}),this.burst(1500+1400*e,.8,.3+.7*e,.03,"bandpass",{white:!0}),this.burst(260,.7,.7+1.2*e,.09,"lowpass")}net(){this.burst(3200,.6,1,.34,"bandpass",{white:!0,to:1500}),this.burst(700,.7,1.2,.2)}post(){for(let[t,e,n]of[[523,.3,.9],[1289,.16,.6],[2417,.1,.35],[3810,.05,.2]])this.tone(t,e,0,n,"sine",{hall:!0});this.burst(900,1,.5,.05)}whistle(t){let e=Math.max(1,Math.round(t));for(let n=0;n<e;n++){let i=t<1?.24:n===e-1?.75:.26,r=n*.42;for(let a=0;a<i;a+=.028)this.tone(a*71%2<1?2920:3110,.11,r+a,.034,"sine",{hold:!0,rise:.004});this.tone(2980,.06,r,i,"triangle",{hold:!0,hall:!0}),this.burst(3e3,5,.05,i,"bandpass",{at:r,white:!0})}}goal(){this.burst(620,.4,2.4,4.6,"bandpass",{rise:.35,to:900,hall:!0}),this.burst(1700,.5,.7,3.8,"bandpass",{rise:.3,white:!1}),this.choir([[196,0,1.4,294],[294,1.4,1.6,262]],.16,14);for(let t=0;t<9;t++)this.drum(1.6+t*.4,.5);for(let t=0;t<18;t++)this.hands(1.8+t*.2,.12);this.next=en(6,9)}ooh(){this.choir([[233,0,.32,262],[262,.32,.75,165]],.11,13,0),this.burst(520,.6,1.1,1.1,"bandpass",{rise:.12,hall:!0})}boo(){this.choir([[124,0,1.7,112]],.12,14,0),this.burst(260,.6,.9,1.8,"bandpass",{rise:.3})}thunder(){let t=en(.5,1.8);this.burst(900,.4,.5,.35,"lowpass",{at:t,to:200}),this.burst(150,.5,2.6,4.2,"lowpass",{at:t+.08,to:45,hall:!0}),this.burst(80,.7,2,3.4,"lowpass",{at:t+.9})}overture(t){if(!this.c)return;let e=t.at(-1);for(let[n,i]of[[55,0],[82.4,0],[110,t[1]||0],[130.8,t[1]||0],[164.8,t[2]||0],[196,t[3]||0]])for(let r of[-1,1])this.tone(n*(1+r*.003),.045,i,e-i+.8,"sawtooth",{rise:1.2,hall:!0});t.forEach((n,i)=>{this.drum(n,.8),this.drum(n+.16,.45),i&&this.burst(4200,.5,.3,.9,"highpass",{at:n,white:!0,hall:!0})}),this.burst(1800,.6,.3,1.4,"bandpass",{at:e-1.4,rise:1.3,white:!0})}toggle(){return this.muted=!this.muted,this.c&&(this.out.gain.value=this.muted?0:.6),this.muted}stop(){this.c?.close?.()}};var zo="var(--hm)",Uo="var(--am)",kh=["var(--hd)","var(--ad)"],J1="#dfe8ee",Po="#ff8a4c",yd="#ffe04a",Ph=(s,t)=>t?Math.round(100*s/t)+"%":"-",is=(s,t)=>t?`${s}/${t}`:"0",Dh=s=>s?String(Math.round(s)):"0",Md=s=>s.toFixed(1),Li=s=>s.toFixed(2),bd=s=>(s*3.6).toFixed(1);function as(s,t){let e=s.st,n;return s.gk?n=6.4+(e.xgf-e.conc)*.9+e.saves*.22+e.claim*.08-(e.pass>3?Math.max(0,.6-e.passOk/e.pass):0):(n=6+e.goals*1+e.assists*.65+(e.xg-e.goals)*-.25+e.xa*.7+e.key*.08+e.prog*.05+e.progC*.06+e.boxP*.05+e.dribbles*.07+e.tackles*.14+e.inter*.07+e.blk*.15+e.clr*.05+e.rec*.02+e.pressW*.03+e.aeW*.03-e.past*.07-e.disp*.09-e.mis*.06-e.fouls*.06+e.fouled*.05-e.yellow*.35-e.red*1.2+(e.pass>3?(e.passOk/e.pass-.8)*1.6:0),s.cat==="DEF"&&(n+=t===0?.5:-t*.14)),Math.max(3.5,Math.min(10,6+(n-6)*.85))}var nn=(s,t,e,n)=>({h:s,tip:t,v:e,t:n||((i,r,a)=>Dh(e(i,r,a)))}),Bn=(s,t,e,n)=>nn(s,t,i=>i[e]+i[n]*.001,i=>is(i[e],i[n])),Kr=(s,t,e,n)=>nn(s,t,i=>i[n]?i[e]/i[n]:-1,i=>Ph(i[e],i[n])),Ht=(s,t,e)=>nn(s,t,n=>n[e]),Lh={Summary:[nn("Rating","Out of 10, from everything he did in the match",(s,t,e)=>e,(s,t,e)=>Md(e)),Ht("Goals","Goals scored","goals"),Ht("Assists","Last pass before a goal","assists"),Ht("Shots","All attempts at goal","shots"),Kr("Pass %","Share of his passes that found a team-mate","passOk","pass"),Ht("Key passes","Passes that led straight to a shot","key"),Ht("Dribbles","Opponents taken on and beaten","dribbles"),Ht("Tackles","Tackles that won the ball or knocked it loose","tackles"),Ht("Intercept.","Opponents' passes he cut out","inter"),Bn("Duels","One-against-one contests won, out of all he was in","duW","duA"),Ht("Fouls","Fouls committed","fouls"),Ht("Touches","Times he took the ball under control","touches")],Passing:[Bn("Passes","Completed passes out of all passes","passOk","pass"),Kr("Accuracy","Share of passes that found a team-mate","passOk","pass"),Bn("Forward","Passes played towards the opponent's goal","fwdOk","fwd"),Bn("Long","Lofted passes of more than 25 m","longOk","longA"),Bn("Crosses","Balls into the box from the wing","crossOk","crossA"),Bn("Through","Passes into the space behind the defence","thrOk","thrA"),Ht("Progressive","Completed passes that brought the ball at least 9 m closer to goal, or into the box","prog"),Ht("Final third","Completed passes into the last third of the pitch","f3"),Ht("Into box","Completed passes into the penalty area","boxP"),Ht("Key","Passes that led straight to a shot","key"),nn("xA","Expected assists: how good the chances were that he set up",s=>s.xa,s=>Li(s.xa)),Ht("Assists","Last pass before a goal","assists")],Attacking:[Ht("Goals","Goals scored","goals"),nn("xG","Expected goals: how many an average player would score from his shots",s=>s.xg,s=>Li(s.xg)),Ht("Shots","All attempts at goal","shots"),Ht("On target","Shots that went in or needed a save","sot"),Ht("Big chances","Shots with at least a 30% chance of a goal","big"),Ht("Headers","Shots with the head","headS"),Bn("Dribbles","Opponents beaten, out of those he took on","dribbles","drbA"),Ht("Carries","Runs of 3 m or more with the ball","carry"),nn("Carry m","Metres run with the ball",s=>s.carryD),Ht("Prog. carries","Carries that brought the ball at least 9 m closer to goal","progC"),Ht("Box touches","Touches in the opponent's penalty area","boxT"),Ht("Offside","Times caught offside","off")],Defending:[Bn("Tackles","Tackles won out of tackles tried","tackles","tkA"),Kr("Tackle %","Share of his tackles that won the ball","tackles","tkA"),Ht("Beaten","Times an opponent went past him","past"),Ht("Intercept.","Opponents' passes he cut out","inter"),Ht("Blocks","Shots he got in the way of","blk"),Ht("Clearances","Balls sent away from danger","clr"),Ht("Recoveries","Times he won back a ball that belonged to nobody or to the opponent","rec"),Ht("Pressures","Times he closed down the man on the ball","press"),Ht("Press won","Pressures after which his team had the ball within 4 seconds","pressW"),Bn("Duels","One-against-one contests won, out of all he was in","duW","duA"),Bn("Aerial","Headers won against an opponent","aeW","aeA")],"Ball losses and fouls":[Ht("Touches","Times he took the ball under control","touches"),Ht("Lost","Times his team lost the ball through him","lost"),Ht("Tackled","Times the ball was taken off him","disp"),Ht("Bad touches","Passes to him that he failed to control","mis"),Ht("Fouls","Fouls committed","fouls"),Ht("Fouled","Fouls won","fouled"),Ht("Yellow","Yellow cards","yellow"),Ht("Red","Red cards","red"),Ht("Offside","Times caught offside","off")],Running:[nn("Distance","Kilometres covered in this match",s=>s.dist,s=>Li(s.dist/1e3)+" km"),nn("Fast running","Metres at 20 to 25 km/h",s=>s.hsr,s=>Dh(s.hsr)+" m"),nn("Sprinting","Metres above 25 km/h",s=>s.sprD,s=>Dh(s.sprD)+" m"),Ht("Sprints","Number of runs above 25 km/h","spr"),nn("Top speed","Fastest moment, in km/h",s=>s.top,s=>bd(s.top)),nn("Energy left","Stamina at the end",(s,t)=>t.sta,(s,t)=>Math.round(t.sta*100)+"%")],Goalkeeping:[Ht("Faced","Shots on target against him","faced"),Ht("Saves","Shots saved","saves"),Kr("Save %","Share of shots on target saved","saves","faced"),Ht("Conceded","Goals let in from shots","conc"),nn("xG faced","How many goals those shots on target were worth",s=>s.xgf,s=>Li(s.xgf)),nn("Prevented","Expected goals faced minus goals conceded. Above zero: he saved more than an average keeper",s=>s.xgf-s.conc,s=>Li(s.xgf-s.conc)),Ht("Claims","High balls caught","claim"),Bn("Passes","Completed passes out of all passes","passOk","pass"),Kr("Pass %","Share of passes that found a team-mate","passOk","pass")]};function Fo(s,t,e,n){let i="Summary",r=-1,a=0,o=!0,l=null,c=t.all.map(g=>({p:g,r:as(g,t.score[1-g.team])})),h=new Map(t.all.map((g,m)=>[g,m])),u=()=>c.filter(({p:g})=>(r<0||g.team===r)&&(i!=="Goalkeeping"||g.gk)).sort((g,m)=>{let x=Lh[i][a].v,_=x(m.p.st,m.p,m.r)-x(g.p.st,g.p,g.r);return(o?_:-_)||m.r-g.r}),f=()=>{let g=Lh[i];s.innerHTML=`<div class="stb"><div role="tablist" aria-label="Statistics">${Object.keys(Lh).map(m=>`<button role="tab" data-g="${m}" aria-selected="${m===i}">${m}</button>`).join("")}</div><div><select class="sel" aria-label="Team">${["Both teams",...e].map((m,x)=>`<option value="${x-1}" ${r===x-1?"selected":""}>${gt(m)}</option>`).join("")}</select><button class="link" data-csv>Download all as CSV</button></div></div>
      <div class="tw"><table class="big"><thead><tr><th>Player</th>${g.map((m,x)=>`<th aria-sort="${x===a?o?"descending":"ascending":"none"}"><button data-s="${x}" data-tip="${gt(m.tip)}">${m.h}</button></th>`).join("")}</tr></thead><tbody>${u().map(({p:m,r:x})=>`<tr tabindex="0" role="button" data-p="${h.get(m)}" class="${m===l?"on":""}"><td><i style="background:${m.team?Uo:zo}"></i>${gt(m.name)} <small>${m.label}</small></td>${g.map((_,y)=>`<td class="${y===a?"s":""}">${_.t(m.st,m,x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`},d=g=>{l=t.all[+g.dataset.p],s.querySelectorAll("tr.on").forEach(m=>m.classList.remove("on")),g.classList.add("on"),n?.(l,c.find(m=>m.p===l).r)};s.onclick=g=>{let m=g.target.closest("button"),x=g.target.closest("tr[data-p]");if(m?.dataset.g)i=m.dataset.g,a=0,o=!0,f();else if(m?.dataset.s){let _=+m.dataset.s;o=_===a?!o:!0,a=_,f()}else m&&"csv"in m.dataset?j1(t,e,c):x&&d(x)},s.onkeydown=g=>{let m=g.target.closest("tr[data-p]");m&&g.target===m&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),d(m))},s.onchange=g=>{r=+g.target.value,f()},f();let p=[...c].sort((g,m)=>m.r-g.r)[0];return n&&d(s.querySelector(`[data-p="${h.get(p.p)}"]`)),p}function j1(s,t,e){let n=Object.keys(s.all[0].st).filter(l=>typeof s.all[0].st[l]=="number"),i=l=>/[",\n]/.test(l)?`"${l.replace(/"/g,'""')}"`:l,r={pass:"passes",passOk:"passes_completed",fwd:"forward_passes",fwdOk:"forward_completed",longA:"long_passes",longOk:"long_completed",crossA:"crosses",crossOk:"crosses_completed",thrA:"through_balls",thrOk:"through_completed",prog:"progressive_passes",f3:"passes_into_final_third",boxP:"passes_into_box",key:"key_passes",sot:"shots_on_target",big:"big_chances",headS:"headed_shots",drbA:"dribbles_tried",dribbles:"dribbles_won",carry:"carries",carryD:"carry_metres",progC:"progressive_carries",disp:"dispossessed",mis:"bad_touches",lost:"possession_lost",boxT:"touches_in_box",tkA:"tackles_tried",tackles:"tackles_won",past:"dribbled_past",inter:"interceptions",blk:"blocks",clr:"clearances",rec:"recoveries",press:"pressures",pressW:"pressures_won",duA:"duels",duW:"duels_won",aeA:"aerial_duels",aeW:"aerial_won",off:"offsides",dist:"distance_m",hsr:"fast_running_m",sprD:"sprint_m",spr:"sprints",top:"top_speed_ms",faced:"shots_on_target_faced",conc:"goals_conceded",xgf:"xg_faced",claim:"high_claims",yellow:"yellow_cards"},a=[["club","player","position","rating",...n.map(l=>r[l]||l)].join(","),...e.map(({p:l,r:c})=>[i(t[l.team]),i(l.name),l.label,c.toFixed(2),...n.map(h=>+l.st[h].toFixed(2))].join(","))].join(`
`),o=document.createElement("a");o.href=URL.createObjectURL(new Blob(["\uFEFF"+a],{type:"text/csv"})),o.download=`${t[0]} v ${t[1]} player stats.csv`,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),2e3)}var pn=6,sn=s=>(s+52.5)*pn,$e=s=>(s+34)*pn,ss=2*52.5*pn,rs=68*pn,ko=(s,t)=>`<svg viewBox="-6 -6 ${ss+12} ${rs+12}" role="img" aria-label="${gt(s)}"><rect width="${ss}" height="${rs}" fill="#1e2746"/><g fill="none" stroke="#5d6a9c" stroke-width="1.5"><rect width="${ss}" height="${rs}"/><path d="M${ss/2} 0V${rs}"/><circle cx="${ss/2}" cy="${rs/2}" r="${9.15*pn}"/><rect y="${$e(-20.16)}" width="${16.5*pn}" height="${40.32*pn}"/><rect x="${sn(52.5-16.5)}" y="${$e(-20.16)}" width="${16.5*pn}" height="${40.32*pn}"/><rect y="${$e(-9.16)}" width="${5.5*pn}" height="${18.32*pn}"/><rect x="${sn(52.5-5.5)}" y="${$e(-9.16)}" width="${5.5*pn}" height="${18.32*pn}"/></g>${t}</svg>`;function Q1(s){let t=Math.max(...s.st.heat,1),e=ss/24,n=rs/16,i="";for(let r=0;r<24;r++)for(let a=0;a<16;a++){let o=s.st.heat[r*16+a]/t;o>.02&&(i+=`<rect x="${r*e}" y="${a*n}" width="${e}" height="${n}" fill="${kh[s.team]}" fill-opacity="${(.1+o*.85).toFixed(2)}"/>`)}return ko(`Where ${s.name} played`,i)}var Do={tackles:["Tackle won","M-7 0L0 -7L7 0L0 7Z"],inter:["Interception","M0 -7L7 6L-7 6Z"],blk:["Block","M-6 -6H6V6H-6Z"],clr:["Clearance","M-2 -7H2V-2H7V2H2V7H-2V2H-7V-2H-2Z"],fouls:["Foul","M-6 -4L-4 -6L0 -2L4 -6L6 -4L2 0L6 4L4 6L0 2L-4 6L-6 4L-2 0Z"]},ty={goal:"goal",saved:"saved",off:"off target",blocked:"blocked",post:"hit the post"};function No(s,t,e,n,i){let r=n.st,a=kh[n.team],o=t.passes.filter(f=>f.p===n),l=t.shots.filter(f=>f.p===n),c=o.sort((f,d)=>f.key||0-(d.key||0)).map(f=>{let d=f.key?yd:f.ok?J1:Po;return`<g data-tip="${gt(`${f.min}' ${{pass:"Pass",through:"Through ball",long:"Long ball",cross:"Cross"}[f.type]||"Pass"}${f.to?" to "+f.to.name:", lost"}${f.key?", led to a shot":""}`)}"><line x1="${sn(f.x)}" y1="${$e(f.z)}" x2="${sn(f.tx)}" y2="${$e(f.tz)}" stroke="transparent" stroke-width="10"/><line x1="${sn(f.x)}" y1="${$e(f.z)}" x2="${sn(f.tx)}" y2="${$e(f.tz)}" stroke="${d}" stroke-width="2.4" ${f.ok?"":'stroke-dasharray="6 5"'}/><circle cx="${sn(f.tx)}" cy="${$e(f.tz)}" r="4" fill="${d}"/></g>`}).join(""),h=r.def.map(([f,d,p])=>`<path d="${Do[f][1]}" transform="translate(${sn(d)} ${$e(p)})" fill="${f==="fouls"?Po:"#cbd5e1"}" data-tip="${Do[f][0]}"/>`).join("")+l.map(f=>`<circle cx="${sn(f.u)}" cy="${$e(f.w)}" r="${5+Math.sqrt(f.xg)*15}" fill="${a}" fill-opacity="${f.res==="goal"?1:.25}" stroke="${f.res==="goal"?"#fff":a}" stroke-width="2" data-tip="${gt(`${f.min}' shot, ${ty[f.res]}: ${Math.round(f.xg*100)}% chance`)}"/>`).join(""),u=n.gk?[["Saves",is(r.saves,r.faced)],["Goals prevented",Li(r.xgf-r.conc)],["High balls caught",r.claim],["Passes",is(r.passOk,r.pass)]]:[["Passes",`${is(r.passOk,r.pass)} (${Ph(r.passOk,r.pass)})`],["Key passes",r.key],["Expected goals",Li(r.xg)],["Dribbles won",is(r.dribbles,r.drbA)],["Tackles won",is(r.tackles,r.tkA)],["Duels won",`${is(r.duW,r.duA)} (${Ph(r.duW,r.duA)})`],["Ball won back",r.rec],["Ball lost",r.lost]];u.push(["Distance",Li(r.dist/1e3)+" km"],["Top speed",bd(r.top)+" km/h"]),s.innerHTML=`<div class="pp"><div class="ph"><b style="background:${n.team?Uo:zo}">${Md(i)}</b><div><h4>${gt(n.full||n.name)}</h4><p>${gt(e[n.team])}, ${n.label}${r.goals?`, ${r.goals} goal${r.goals>1?"s":""}`:""}${r.assists?`, ${r.assists} assist${r.assists>1?"s":""}`:""}</p></div></div><dl>${u.map(([f,d])=>`<div><dt>${f}</dt><dd>${d}</dd></div>`).join("")}</dl>
    <div class="maps"><figure><figcaption><b>Passes</b><span class="lg"><i style="background:#7f8b95"></i>Found a team-mate <i style="background:${Po}"></i>Lost (dashed) <i style="background:${yd}"></i>Led to a shot</span></figcaption>${ko("Passes by "+n.name,c||_d("No passes"))}</figure>
    <figure><figcaption><b>Shots and defending</b><span class="lg">${[...new Set(r.def.map(f=>f[0]))].map(f=>`<svg viewBox="-9 -9 18 18"><path d="${Do[f][1]}" fill="${f==="fouls"?Po:"#5b6285"}"/></svg>${Do[f][0]} `).join("")}${l.length?`<i style="background:${a}"></i>Shot`:""}</span></figcaption>${ko("Shots and defensive actions by "+n.name,h||_d("Nothing to show"))}</figure>
    <figure><figcaption><b>Where he played</b><span class="lg">Brighter: more time there</span></figcaption>${Q1(n)}</figure></div><p class="cap">All three maps show his team attacking from left to right.</p></div>`}var _d=s=>`<text x="${ss/2}" y="${rs/2+6}" text-anchor="middle" fill="#94a3b8" font-size="20">${s}</text>`;function wd(s,t,e){let n=s.teams[t],i=kh[t],r=n.squad.map(c=>{let h=c.st.pos;return h.length?[h.reduce((u,f)=>u+f[0],0)/h.length,h.reduce((u,f)=>u+f[1],0)/h.length]:null}),a={};for(let c of s.passes)if(c.ok&&c.team===t){let h=[c.p.k,c.to.k].sort((u,f)=>u-f).join();a[h]=(a[h]||0)+1}let o=Object.entries(a).filter(([,c])=>c>1).sort((c,h)=>c[1]-h[1]),l=Math.max(...o.map(c=>c[1]),1);return ko(`Passing network of ${e}`,o.map(([c,h])=>{let[u,f]=c.split(",").map(Number),d=r[u],p=r[f];return d&&p?`<line x1="${sn(d[0])}" y1="${$e(d[1])}" x2="${sn(p[0])}" y2="${$e(p[1])}" stroke="${i}" stroke-opacity="${(.25+.6*h/l).toFixed(2)}" stroke-width="${(1+7*h/l).toFixed(1)}" data-tip="${gt(`${n.squad[u].name} and ${n.squad[f].name}: ${h} passes`)}"/>`:""}).join("")+r.map((c,h)=>{if(!c)return"";let u=n.squad[h];return`<g data-tip="${gt(`${u.name}: ${u.st.touches} touches, ${u.st.passOk} of ${u.st.pass} passes`)}"><circle cx="${sn(c[0])}" cy="${$e(c[1])}" r="${11+Math.min(u.st.touches,24)*.45}" fill="#1e2746" stroke="${i}" stroke-width="3"/><text x="${sn(c[0])}" y="${$e(c[1])+6}" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">${u.num??""}</text><text x="${sn(c[0])}" y="${$e(c[1])+36}" text-anchor="middle" fill="#cbd5e1" font-size="13">${gt(u.name)}</text></g>`}).join(""))}function ey(s){let[t,e]=s.teams,n=[t.stats,e.stats],i=u=>s.teams.map(f=>f.squad.reduce((d,p)=>d+p.st[u],0)),r=t.poss/Math.max(1,t.poss+e.poss),a=(u,f)=>[0,1].map(d=>100*u[d]/Math.max(1,f[d])),o=u=>[n[0][u],n[1][u]],l=n[0].f3T+n[1].f3T,c=[0,1].map(u=>n[1-u].buildP/Math.max(1,n[u].highD)),h=(u,f,d="",p=0,g="")=>({n:u,v:f,u:d,d:p,tip:g});return[["Attack",[h("Possession",[r*100,100-r*100],"%"),h("Shots",o("shots")),h("On target",o("sot")),h("Expected goals",o("xg"),"",2,"How many goals an average team would score from these shots"),h("Big chances",i("big"),"",0,"Shots with at least a 30% chance of a goal"),h("Touches in the box",i("boxT")),h("Field tilt",[l?100*n[0].f3T/l:50,l?100*n[1].f3T/l:50],"%",0,"Share of all final-third touches: who played in the other team's end"),h("Dribbles won",i("dribbles")),h("Corners",o("corners")),h("Offsides",o("off"))]],["Passing",[h("Passes",o("pass")),h("Pass accuracy",a(o("passOk"),o("pass")),"%"),h("Progressive passes",i("prog"),"",0,"Completed passes that brought the ball at least 9 m closer to goal"),h("Passes into the box",i("boxP")),h("Crosses completed",i("crossOk")),h("Through balls completed",i("thrOk")),h("Long balls completed",i("longOk"))]],["Defending",[h("Tackles won",o("tackles")),h("Tackle success",a(i("tackles"),i("tkA")),"%"),h("Interceptions",o("inter")),h("Blocks",i("blk")),h("Clearances",i("clr")),h("Ball won back",i("rec")),h("Duels won",a(i("duW"),i("duA")),"%"),h("Headers won",i("aeW")),h("Passes allowed per defensive action",c,"",1,"PPDA. Lower means harder pressing high up the pitch"),h("Saves",o("saves")),h("Fouls",o("fouls")),h("Yellow cards",o("yellow")),h("Red cards",o("red")),h("Distance run",i("dist").map(u=>u/1e3)," km",1)]]]}var Oo=s=>ey(s).map(([t,e])=>`<h4>${t}</h4>${e.map(({n,v:[i,r],u:a,d:o,tip:l})=>`<div class="st" ${l?`tabindex="0" data-tip="${gt(l)}"`:""}><b>${i.toFixed(o)}${a}</b><span>${n}</span><b>${r.toFixed(o)}${a}</b><div><i style="flex:${i+1e-4}"></i><i style="flex:${r+1e-4}"></i></div></div>`).join("")}`).join("");var Sd={controls:"easy",cam:"tv",quality:"auto",sound:!0,hints:!0,names:!0,map:!0,feed:!0,replay:!0,tour:!0,fx:!0},os=()=>{try{return{...Sd,...JSON.parse(localStorage.getItem("txi-settings")||"{}")}}catch{return{...Sd}}},Zr=(s,t)=>{try{localStorage.setItem("txi-settings",JSON.stringify({...os(),[s]:t}))}catch{}},zh=s=>{try{return!!localStorage.getItem("txi-seen-"+s)}catch{return!0}},Bo=s=>{if(zh(s))return!1;try{return localStorage.setItem("txi-seen-"+s,"1"),!0}catch{return!1}};var Fe=(s,t,e,n)=>({code:s,cap:t,label:e,act:n}),Ho=Fe("ShiftLeft","Shift","Sprint","sprint"),ls={easy:{att:[Fe("KeyJ","J","Pass","pass"),Fe("KeyK","K","Shoot","shoot"),Fe("KeyL","L","Through","through"),Ho],def:[Fe("KeyJ","J","Win ball","win"),Fe("KeyK","K","Slide","slide"),Fe("KeyL","L","Change player","switch"),Ho]},full:{att:[Fe("KeyJ","J","Pass","pass"),Fe("KeyK","K","Shoot","shoot"),Fe("KeyI","I","Through","through"),Fe("KeyL","L","Long ball","lob"),Fe("KeyU","U","Placed shot","finesse"),Fe("KeyE","E","Skill","skill"),Ho],def:[Fe("KeyJ","J","Stay close","contain"),Fe("KeyK","K","Tackle","tackle"),Fe("KeyI","I","Call help","second"),Fe("KeyL","L","Slide","slide"),Fe("KeyQ","Q","Change player","switch"),Ho]}},Uh={Space:"KeyK",ShiftRight:"ShiftLeft"},Fh={0:"KeyJ",1:"KeyK",2:"KeyL",3:"KeyI",4:"KeyQ",5:"KeyU",7:"ShiftLeft",11:"KeyE"},ny=[["move",null,"Arrow keys","Move your player. He has the yellow ring.",(s,t)=>t.live,s=>Math.hypot(s.match.control.x,s.match.control.z)>.2],["pass","pass","","Point at a team-mate and tap to pass. The white ring shows who gets it.",(s,t)=>t.own,0],["win","win","Hold ","Your player runs to the ball and takes it.",(s,t)=>t.foe,0],["shoot","shoot","Hold ","The goal is close. Let go to shoot.",(s,t)=>t.own&&t.goal<25,0],["switch","switch","","Too far away? Take over the player nearest to the ball.",(s,t)=>t.foe&&t.far>13,0],["sprint","sprint","Hold ","Run faster. He gets tired, so do not hold it all the time.",(s,t)=>t.own,0]],Ed={padHud(){let s=this.match,t=s.control,e=this.attacking(),n=ls[this.set.controls][e?"att":"def"],i=this.$(".txg-pad"),r=this.set.controls+e;this.padKey!==r&&(this.padKey=r,i.className=`txg-pad ${e?"att":"def"} ${this.set.controls}`,i.innerHTML=`<b>${e?"You have the ball":"Win it back"}</b><div>${n.map(a=>`<button tabindex="-1" data-code="${a.code}" data-act="${a.act}"><kbd>${a.cap}</kbd><span>${a.label}</span></button>`).join("")}</div>`),i.classList.toggle("off",!this.set.hints)},padPress(){let s=this.held?this.power():0;this.$(".txg-pad").querySelectorAll("button").forEach(t=>{t.classList.toggle("dn",!!this.keys[t.dataset.code]),t.style.setProperty("--p",this.held?.k===t.dataset.act?s:0)})},tips(s){let t=this.match,e=t.control,n=this.$(".txg-tip"),i=this.tip;if(!e?.player||!this.set.hints||this.cfg.test)return;if(i){i.age+=s;let c=i.def[1]?this.did===i.def[1]:i.def[5](this);c&&Bo("tip-"+i.def[0]),(c||i.age>7||t.phase!=="live")&&(this.tip=null,this.tipWait=c?1.5:6,n.classList.remove("on"));return}if(this.did=null,(this.tipWait=(this.tipWait??1)-s)>0||this.speed>1)return;let r=t.ball,a=e.player,o={live:t.phase==="live"&&!e.setPiece,own:r.owner===a&&!a.act,foe:!!r.owner&&r.owner.team!==e.team,goal:Math.hypot(52.5*t.teams[e.team].side-a.x,a.z),far:Math.hypot(r.x-a.x,r.z-a.z)},l=ls[this.set.controls][this.attacking()?"att":"def"];if(o.live)for(let c of ny){let h=c[1]&&l.find(u=>u.act===c[1]);if(!(c[1]&&!h||zh("tip-"+c[0])||!c[4](this,o))){this.tip={def:c,age:0},n.innerHTML=`<strong>${c[1]?c[2]:""}<kbd>${h?h.cap:c[2]}</kbd></strong><p>${c[3]}</p>`,n.classList.add("on");return}}}};var iy=[["Predict","Pick two clubs. The big percentages show who is likely to win. Click a player to see his ratings, or drag him to change the team."],["Play","Watch that match in 3D, or control one of the teams yourself. It takes about six minutes."],["Learn","After the match you see what decided it, every player's numbers and where he was on the pitch."]],sy=[["Draft","Build your own team from random clubs and play a season with it."],["Season","See how the real league table will probably end."],["The model","Follow one match through the machine, step by step."],["Accuracy","See how often the predictions were right."]],ry=["Q W E|U I","A S D|J K L","Shift|Space"],ay={W:1,A:1,S:1,D:1},Td=s=>({W:"Up",A:"Left",S:"Down",D:"Right",...Object.fromEntries(s.map(t=>[t.cap,t.label])),Space:s.find(t=>t.cap==="K").label}),Ad=(s,t,e)=>`<section class="kb"><h3>${s}</h3>${ry.map(n=>`<div>${n.split("|").map(i=>`<span>${i.split(" ").map(r=>`<b class="${t[r]?ay[r]?"mv":"on":""} ${r.length>1?"wide":""}"><kbd>${r}</kbd>${t[r]||""}</b>`).join("")}</span>`).join("")}</div>`).join("")}<p>${e}</p></section>`,oy=[["cam","Camera",[["tv","TV"],["close","Pitchside"],["player","Behind the player"],["top","From above"]]],["quality","Graphics",[["auto","Automatic"],["high","Best looking"],["low","Fastest"]]],["sound","Sound",1],["hints","Show the buttons and tips during the match",1],["names","Show the name of the player on the ball",1],["map","Show the map",1],["feed","Show the commentary",1],["replay","Replay after a goal",1],["tour","Stadium tour before kick-off",1],["fx","Glow and blur",1]],ly={how:()=>`<ol class="how">${iy.map(([s,t])=>`<li><h3>${s}</h3><p>${t}</p></li>`).join("")}</ol><dl class="more">${sy.map(([s,t])=>`<div><dt>${s}</dt><dd>${t}</dd></div>`).join("")}</dl>`,keys:()=>{let s=os(),t=ls[s.controls],e=s.controls==="easy";return`<div class="opt"><label><span>Controls</span><select class="sel" data-k="controls"><option value="easy" ${e?"selected":""}>Easy: four keys</option><option value="full" ${e?"":"selected"}>All moves: seven keys</option></select></label></div><div class="kbs">${Ad("You have the ball",Td(t.att),"Hold a pass or shot key longer for more power.")}${Ad("They have the ball",Td(t.def),e?"Hold J: your player runs to the ball and tackles by himself.":"Hold J to stay in front of him, then press K when the ball is close.")}</div><p class="note">The arrow keys also move the player. You can click the round buttons on the screen too. <b>P</b> pauses, <b>Tab</b> opens the statistics. A game controller works too: plug it in and press a button.</p>`},set:()=>{let s=os();return`<div class="opt">${oy.map(([t,e,n])=>n===1?`<label><span>${e}</span><input type="checkbox" data-k="${t}" ${s[t]?"checked":""}></label>`:`<label><span>${e}</span><select class="sel" data-k="${t}">${n.map(([i,r])=>`<option value="${i}" ${s[t]===i?"selected":""}>${r}</option>`).join("")}</select></label>`).join("")}</div><p class="note">Weather can be changed below the picture during a match. Match length, difficulty and kick-off time are on the Play page. Your choices are remembered on this computer.</p>`}};function Vo(s="how",t){let e=document.createElement("dialog");e.className="hlp",e.setAttribute("aria-label","Help and settings"),document.fullscreenElement?document.fullscreenElement.append(e):document.body.append(e);let n=i=>{e.innerHTML=`<header><div role="tablist">${[["how","How it works"],["keys","Controls"],["set","Settings"]].map(([r,a])=>`<button role="tab" data-t="${r}" aria-selected="${r===i}">${a}</button>`).join("")}</div><button class="btn" data-close>${i==="how"?"Start":"Done"}</button></header><div class="hlp-b">${ly[i]()}</div>`};e.onclick=i=>{let r=i.target.closest("button");i.target===e||r&&"close"in r.dataset?e.close():r?.dataset.t&&(n(r.dataset.t),e.querySelector("[aria-selected=true]").focus())},e.onchange=i=>Zr(i.target.dataset.k,i.target.type==="checkbox"?i.target.checked:i.target.value)||i.target.dataset.k==="controls"&&(n("keys"),e.querySelector("[data-k=controls]").focus()),e.onkeydown=i=>i.stopPropagation(),e.onclose=()=>{e.remove(),t?.()},n(s),e.showModal()}var Me=(s,t,e)=>s+(t-s)*e,Jr=(s,t,e)=>Math.max(t,Math.min(e,s)),cy=s=>s*s*(3-2*s),Yn=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Nh={clear:"Clear",cloudy:"Cloudy",light:"Light rain",heavy:"Heavy rain",auto:"Changing"},nr=[3.8,3,2.7,2.7,1.7],hy={day:"Afternoon",sunset:"Sunset",night:"Night"},Rd={startTour(){let s=this.match,t=s.teams.map(e=>[...e.players].filter(n=>!n.gk).sort((n,i)=>i.ovr-n.ovr)[0]);this.intro={t:0,i:-1,star:t},this.$(".txg-view").classList.add("tour"),this.sound.overture(nr.reduce((e,n)=>[...e,e.at(-1)+n],[0]))},endTour(){if(!this.intro)return;this.intro=null,this.$(".txg-view").classList.remove("tour");for(let t of this.actors)t.root.visible=!0;this.$(".txg-tour").innerHTML="",this.wipe(),this.snap(),this.opening()},tourMove(s){let t=this.intro,e=this.camera,n=this.$(".txg-tour");t.t+=s;let i=t.t,r=0;for(;r<nr.length&&i>nr[r];)i-=nr[r++];if(r>=nr.length){this.endTour();return}let a=i/nr[r],o=cy(a),l=this.camP,c=this.camT;if(r!==t.i){t.i=r,r&&this.wipe();let h=t.star[r-2];for(let f of this.actors)f.root.visible=!h||f===h.model||f.root.position.distanceTo(h.model.root.position)>4;let u=this.cfg;n.innerHTML=r===0?`<div class="tr-t"><em>${hy[u.time]||""}, ${(Nh[u.weather]||"Clear").toLowerCase()}</em><strong>${Yn(u.clubs[0])}<i>v</i>${Yn(u.clubs[1])}</strong></div>`:h?`<div class="tr-p" style="--c:${this.colours[h.team]}"><b>${h.ovr}</b><div><em>Player to watch</em><strong>${Yn(h.name)}</strong><span>${Yn(this.match.teams[h.team].name)}</span></div></div>`:""}if(r===0)l.set(Me(47,20,a),Me(9.5,5.5,o),Me(29,24,a)),c.set(Me(-14,-22,a),Me(4.5,3.6,o),Me(-22,-20,a)),e.fov=46;else if(r===1)l.set(Me(-34,-14,a),Me(.7,1.5,o),Me(25,21,a)),c.set(Me(-6,14,a),Me(3.4,2.2,o),-26),e.fov=40;else if(r<4){let h=t.star[r-2],u=h.model.root.position,f=h.yaw+Me(-.75,-.25,a),d=Me(3.3,2.5,o);l.set(u.x+Math.cos(f)*d,1.35,u.z+Math.sin(f)*d),c.set(u.x-Math.sin(f)*.35,Me(1.1,1.3,o),u.z+Math.cos(f)*.35),e.fov=32}else l.set(0,Me(3,17,o),Me(20,61,o)),c.set(0,.8,Me(-4,-1,o)),e.fov=Me(40,16.5,o);e.position.copy(l),e.lookAt(c),e.updateProjectionMatrix(),this.fov=e.fov},record(s){if(this.clock=(this.clock||0)+s,this.clipT>0&&(this.clipT-=s)<=0){let n=this.rec;this.rec=[],n.length>40&&(this.clips.push({F:n,goal:this.goalAt,sd:this.goalSd,e:this.goalE}),this.clips.length>8&&this.clips.shift());return}if(this.match.phase!=="live"&&!(this.clipT>0)||this.clock-(this.rec.at(-1)?.t??-1)<.02)return;let t=this.models.length,e=this.rec.length>230?this.rec.shift():{b:[0,0,0],q:[0,0,0,1],p:new Float32Array(t*3),m:this.models.map(n=>new Float32Array(n.skel.boneMatrices.length))};e.t=this.clock,e.b[0]=this.bx,e.b[1]=this.by,e.b[2]=this.bz,this.stadium.ball.quaternion.toArray(e.q);for(let n=0;n<t;n++){let i=this.models[n],r=i.root;e.p[n*3]=r.position.x,e.p[n*3+1]=r.position.z,e.p[n*3+2]=r.rotation.y,e.m[n].set(i.skel.boneMatrices)}this.rec.push(e)},startReplay(s=this.clips.slice(-1),t){this.dead||this.replay||!s.length||(this.endCine(),this.cardT=0,this.$(".txg-goal").classList.remove("on"),this.$(".txg-view").classList.add("rp"),this.replay={list:[...s],part:-1,then:t},this.nextPart(),this.$(".txg-replay").hidden=!1)},nextPart(){let s=this.replay;if(++s.part>1&&(s.part=0,s.list.shift(),!s.list.length)){this.endReplay();return}let t=s.list[0],e=t.F[0].t,n=t.F.at(-1).t;s.t=Math.max(e,t.goal-(s.part?1:2.8)),s.end=Math.min(n,t.goal+(s.part?.62:.4)),s.rate=s.part?.34:.9,this.$(".txg-replay").innerHTML=`REPLAY <b>${Yn(t.e.p.name)} ${t.e.min}'</b> <small>press any key to skip</small>`,this.wipe()},endReplay(){let s=this.replay;s&&(this.replay=null,this.$(".txg-replay").hidden=!0,this.$(".txg-view").classList.remove("rp"),this.wipe(),this.models.forEach(t=>t.root.visible=!0),this.snap(),s.then?.())},drawReplay(s){let t=this.replay,e=t.list[0];if(t.t+=s*t.rate,t.t>=t.end)return this.nextPart(),this.replay?this.drawReplay(0):void 0;let n=0;for(;n<e.F.length-2&&e.F[n+1].t<=t.t;)n++;let i=e.F[n],r=e.F[n+1],a=Jr((t.t-i.t)/(r.t-i.t||1),0,1),o=i.b.map((u,f)=>Me(u,r.b[f],a)),l=(u,f)=>u+(((f-u)%6.2832+9.4248)%6.2832-3.1416)*a;this.models.forEach((u,f)=>{let d=f*3,p=u.root;p.position.set(Me(i.p[d],r.p[d],a),0,Me(i.p[d+1],r.p[d+1],a)),p.rotation.y=l(i.p[d+2],r.p[d+2]);let g=u.skel.boneMatrices,m=i.m[f],x=r.m[f];for(let _=0;_<g.length;_++)g[_]=m[_]+(x[_]-m[_])*a}),this.stadium.ball.quaternion.fromArray(i.q);let c=this.camera,h=o[0];t.part?(c.position.set(e.sd*(52.5+6.8),2.7,Jr(o[2]*.4,-5,5)+4.6),c.lookAt(Me(h,e.sd*52.5,.25),1.1,o[2]),c.fov=38):(c.position.set(Me(h,e.sd*38,.5),3,Jr(o[2]+13,6,32)),c.lookAt(h,.9,o[2]),c.fov=32),c.updateProjectionMatrix();for(let u of this.models){let f=u.root.position;u.root.visible=(f.x-c.position.x)**2+(f.z-c.position.z)**2>7,u.tag.visible=!1}this.stadium.update(s,this.tmpB.set(...o),{x:Jr(h,-36,36),z:Jr(o[2]*.6,-14,14)},c,this.actors),this.lods();for(let u of[this.ring,this.ring2,this.passArrow,this.aimDot])u.visible=!1;this.names([]),this.sound.crowd(.4,s,this.stadium.air.rain),this.post.render(this.scene,c,1,this.stadium.air.lamps)},fullTime(){let s=this.match,t=this.cfg.clubs,[e,n]=s.teams.map(p=>p.stats),i=s.teams[0].poss/Math.max(1,s.teams[0].poss+s.teams[1].poss),r=s.all.map(p=>({p,r:as(p,s.score[1-p.team])})).sort((p,g)=>g.r-p.r)[0],a=this.$(".txg-ft"),o=(p,g)=>Math.round(100*p/Math.max(1,g)),l=p=>s.events.filter(g=>g.type==="goal"&&g.team===p).map(g=>`<li>${Yn(g.p.name)} ${g.min}'${g.own?" (own goal)":""}</li>`).join(""),c=[["Possession",Math.round(i*100),100-Math.round(i*100),"%"],["Shots",e.shots,n.shots],["On target",e.sot,n.sot],["Passes that arrived",o(e.passOk,e.pass),o(n.passOk,n.pass),"%"],["Tackles won",e.tackles,n.tackles],["Saves",e.saves,n.saves],["Corners",e.corners,n.corners],["Fouls",e.fouls,n.fouls],["Yellow cards",e.yellow,n.yellow],...e.red+n.red?[["Red cards",e.red,n.red]]:[]],h=r.p.st;a.innerHTML=`<header><div><strong>${Yn(t[0])}</strong><ul>${l(0)}</ul></div><b><em>Full time</em>${s.score[0]}-${s.score[1]}</b><div><strong>${Yn(t[1])}</strong><ul>${l(1)}</ul></div></header>
      <div class="ft-b"><section class="ft-m" style="--c:${this.colours[r.p.team]}"><div class="gc-c"><b>${r.r.toFixed(1)}</b><small>${Yn(r.p.pos||r.p.label)}</small><canvas width="300" height="370"></canvas></div><em>Player of the match</em><strong>${Yn(r.p.name)}</strong><p>${r.p.gk?`${h.saves} saves`:[[h.goals,"goal"],[h.assists,"assist"],[h.tackles,"tackle"],[h.key,"key pass"]].filter(p=>p[0]).slice(0,3).map(([p,g])=>`${p} ${g}${p>1?g==="key pass"?"es":"s":""}`).join(", ")}</p></section>
      <section class="ft-s">${c.map(([p,g,m,x=""])=>`<div><b class="${g>m?"w":""}">${g}${x}</b><span>${p}</span><b class="${m>g?"w":""}">${m}${x}</b><p><i style="flex:${g+.001}"></i><i style="flex:${m+.001}"></i></p></div>`).join("")}</section></div>
      <footer>${this.clips.length?"<button data-goals>Watch the goals</button>":""}<button class="go" data-report>Full report</button><button data-again>Play again</button><button data-leave>Leave</button></footer>`;let u=()=>{a.classList.add("on"),this.$(".txg-view").classList.add("ftv"),a.querySelector("[data-report]").focus({preventScroll:!0})};this.shootPortrait(r.p,a.querySelector("canvas")),u();let f=(p,g)=>{let m=a.querySelector(p);m&&(m.onclick=g)},d=p=>()=>{document.fullscreenElement&&document.exitFullscreen(),setTimeout(p,document.fullscreenElement?150:0)};f("[data-goals]",()=>{a.classList.remove("on"),this.$(".txg-view").classList.remove("ftv"),this.startReplay(this.clips,u)}),f("[data-report]",d(()=>this.cfg.toReport?.())),f("[data-again]",()=>this.cfg.onAgain?.()),f("[data-leave]",d(()=>this.cfg.onExit?.()))}};var ir="var(--hm)",sr="var(--am)",Hn=s=>Math.round(s*100)+"%",Kn=s=>s.toFixed(2);function uy(s,t,e,n){let[i,r]=s.teams,a=e.map(gt),[o,l]=[i.stats,r.stats],c=s.score,h=i.poss/Math.max(1,i.poss+r.poss),u=[],f=o.xg-l.xg,d=c[0]===c[1]?-1:c[0]>c[1]?0:1,p=t[0]>t[1]?0:1,g=Math.abs(f)<.35?-1:f>0?0:1;d<0?u.push(g<0?`A fair draw: both sides created about the same (${Kn(o.xg)} v ${Kn(l.xg)} expected goals).`:`${a[g]} made the better chances but could not turn them into a win.`):g===d?u.push(`${a[d]} deserved it. Their chances were worth ${Kn(s.teams[d].stats.xg)} goals, against ${Kn(s.teams[1-d].stats.xg)} for ${a[1-d]}.`):g<0?u.push(`A close game decided by finishing: the chances were almost equal (${Kn(o.xg)} v ${Kn(l.xg)}).`):u.push(`${a[d]} won against the run of play. ${a[1-d]} created more (${Kn(s.teams[1-d].stats.xg)} v ${Kn(s.teams[d].stats.xg)}) and would win this one more often than not.`);let m=rr(t,[0,0],0,n);d>=0&&d!==p&&m[d?2:0]<.34?u.push(`An upset: before kick-off the model gave ${a[d]} only ${Hn(m[d?2:0])}.`):d===p&&u.push(`The model expected this: ${a[d]} were favourites at ${Hn(m[d?2:0])}.`);for(let _ of[0,1]){let y=s.teams[_],v=y.stats,S=s.shots.filter(R=>R.team===_),M=S.filter(R=>Math.hypot(52.5-R.u,R.w)>18).length;S.length>=5&&M/S.length>.55&&u.push(`${a[_]} shot from too far out: ${M} of ${S.length} shots came from more than 18 m. Work the ball into the box.`),y.stats.pass>25&&v.passOk/v.pass<.74&&u.push(`${a[_]} gave the ball away too easily (${Hn(v.passOk/v.pass)} of passes found a team-mate). Offer shorter options.`);let T=s.teams[1-_].players.find(R=>R.gk);T.st.saves>=5&&u.push(`${gt(T.name)} kept ${a[1-_]} in it with ${T.st.saves} saves.`)}if(Math.abs(h-.5)>.08){let _=h>.5?0:1;u.push(`${a[_]} had ${Hn(_?1-h:h)} of the ball${d===_?"":d<0?" but no winner to show for it":", but having the ball is not the same as creating chances"}.`)}let x=s.shots.filter(_=>_.res==="goal"&&_.set);return x.length&&u.push(`Set pieces mattered: ${x.length} goal${x.length>1?"s":""} came from ${[...new Set(x.map(_=>"a "+_.set.toLowerCase()))].join(" and ")}.`),u.slice(0,6)}var Cd={goal:"Goal",saved:"Saved",off:"Off target",blocked:"Blocked",post:"Hit the post"};function fy(s,t){let n=(2*52.5+4)*7,i=504,r=h=>(h+52.5+2)*7,a=h=>(h+34+2)*7,o='fill="none" stroke="#5d6a9c" stroke-width="1.5"',l=h=>`<rect x="${r(h>0?52.5-16.5:-52.5)}" y="${a(-20.16)}" width="${16.5*7}" height="${40.32*7}" ${o}/><rect x="${r(h>0?52.5-5.5:-52.5)}" y="${a(-9.16)}" width="${5.5*7}" height="${18.32*7}" ${o}/><rect x="${h>0?r(52.5):r(-52.5)-8}" y="${a(-3.66)}" width="8" height="${7.32*7}" fill="#cbd5e1"/>`,c=[...s.shots].sort((h,u)=>u.xg-h.xg).map(h=>{let u=h.team?-1:1,f=5+Math.sqrt(h.xg)*19,d=h.team?"var(--ad)":"var(--hd)",p=h.res==="goal";return`<circle cx="${r(h.u*u)}" cy="${a(h.w*u)}" r="${f.toFixed(1)}" fill="${d}" fill-opacity="${p?1:.22}" stroke="${p?"#fff":d}" stroke-width="2" tabindex="0" data-tip="${gt(`${h.min}' ${h.p.name} (${t[h.team]}): ${Cd[h.res]}. ${Hn(h.xg)} chance${h.head?", header":""}${h.set?", "+h.set.toLowerCase():""}`)}"/>`}).join("");return`<svg viewBox="0 0 ${n} ${i}" role="img" aria-label="Shot map"><rect width="${n}" height="${i}" fill="#1e2746"/><rect x="${r(-52.5)}" y="${a(-34)}" width="${2*52.5*7}" height="${476}" ${o}/><line x1="${r(0)}" x2="${r(0)}" y1="${a(-34)}" y2="${a(34)}" stroke="#5d6a9c" stroke-width="1.5"/><circle cx="${r(0)}" cy="${a(0)}" r="${9.15*7}" ${o}/>${l(1)}${l(-1)}${c}<text x="${r(-52.5)+10}" y="${a(34)-12}" fill="#94a3b8" font-size="16">${gt(t[1])} attack this way</text><text x="${r(52.5)-10}" y="${a(34)-12}" fill="#94a3b8" font-size="16" text-anchor="end">${gt(t[0])} attack this way</text></svg>`}function dy(s,t){let l=Math.max(1,Math.ceil(Math.max(s.teams[0].stats.xg,s.teams[1].stats.xg)*1.1*2)/2),c=d=>38+d/90*602,h=d=>270-d/l*254,u="";for(let d=0;d<=l+1e-6;d+=l>3?1:.5)u+=`<line x1="38" x2="640" y1="${h(d)}" y2="${h(d)}" stroke="#d5d9ec"/><text x="30" y="${h(d)+4}" fill="#5b6285" font-size="13" text-anchor="end">${d}</text>`;for(let d of[0,15,30,45,60,75,90])u+=`<text x="${c(d)}" y="291" fill="#5b6285" font-size="13" text-anchor="middle">${d}'</text>`;let f=[];for(let d of[0,1]){let p=0,g=`M${c(0)} ${h(0)}`,m="";for(let x of s.shots.filter(_=>_.team===d))g+=`H${c(x.min).toFixed(1)}`,p+=x.xg,g+=`V${h(p).toFixed(1)}`,m+=`<circle cx="${c(x.min)}" cy="${h(p)}" r="${x.res==="goal"?7:4}" fill="${x.res==="goal"?d?sr:ir:"#f3f4fb"}" stroke="${x.res==="goal"?"#1e2746":d?sr:ir}" stroke-width="2" tabindex="0" data-tip="${gt(`${x.min}' ${x.p.name}: ${Cd[x.res]}, ${Hn(x.xg)} chance. Total ${Kn(p)}`)}"/>`;u+=`<path d="${g}H${c(90)}" fill="none" stroke="${d?sr:ir}" stroke-width="2.5"/>${m}`,f.push([h(p),d,p])}if(Math.abs(f[0][0]-f[1][0])<18){let d=f[0][0]<=f[1][0]?0:1,p=(f[0][0]+f[1][0])/2;f[d][0]=p-9,f[1-d][0]=p+9}for(let[d,p,g]of f)u+=`<circle cx="${c(90)+10}" cy="${d}" r="5" fill="${p?sr:ir}"/><text x="${c(90)+20}" y="${d+5}" fill="#1e2746" font-size="15" font-weight="650">${gt(t[p])} ${Kn(g)}</text>`;return`<svg viewBox="0 0 760 300" role="img" aria-label="Expected goals over time">${u}</svg>`}function Id(s,t,e){let n=e.clubs,i=t.events.filter(h=>h.type==="goal"),r=rr(e.lam,[0,0],0,e.probs),a={sum:"Summary",team:"Team numbers",ply:"Players",map:"Maps"};s.innerHTML=`<div class="rep"><header><h2><span class="c">${gt(n[0])}</span><span class="s">${t.score[0]}-${t.score[1]}</span><span class="c">${gt(n[1])}</span></h2></header><p class="gl">${i.map(h=>`${gt(h.p?.name||"")} ${h.min}'${h.own?" (own goal)":""}`).join(", ")||"No goals"}. <b class="potm"></b></p>
  <div class="tabs" role="tablist">${Object.entries(a).map(([h,u])=>`<button role="tab" data-tab="${h}" aria-selected="${h==="sum"}">${u}</button>`).join("")}</div>
  <div data-pane="sum" class="two"><section class="card"><h3>What decided it</h3><ul class="ins">${uy(t,e.lam,n,e.probs).slice(0,4).map(h=>`<li>${h}</li>`).join("")}</ul></section>
  <section class="card"><h3>Best players</h3><ol class="bestp">${t.all.map(h=>({p:h,r:as(h,t.score[1-h.team])})).sort((h,u)=>u.r-h.r).slice(0,3).map(({p:h,r:u})=>`<li><b style="background:${h.team?sr:ir}">${u.toFixed(1)}</b><span>${gt(h.name)}<small>${gt(n[h.team])}${h.st.goals?`, ${h.st.goals} goal${h.st.goals>1?"s":""}`:""}${h.st.assists?`, ${h.st.assists} assist${h.st.assists>1?"s":""}`:""}</small></span></li>`).join("")}</ol></section>
  <section class="card"><h3>Was it a normal result?</h3><p class="lead">Before kick-off: ${gt(n[0])} ${Hn(r[0])}, draw ${Hn(r[1])}, ${gt(n[1])} ${Hn(r[2])}.</p><button class="btn" data-many style="margin-top:18px">Play it 30 more times</button><div class="many" aria-live="polite"></div></section></div>
  <div data-pane="team" class="stack" hidden><section class="card"><div class="key"><span style="--c:${ir}">${gt(n[0])}</span><span style="--c:${sr}">${gt(n[1])}</span></div><div class="tcol">${Oo(t)}</div></section><section class="card race"><h3>How the chances built up</h3><p class="sub">The line jumps with every shot. A bigger jump means a better chance. Large dots are goals.</p>${dy(t,n)}</section></div>
  <section data-pane="ply" class="card" hidden><p class="sub">Choose a player to see his maps below. Hover over a heading to see what it means.</p><div class="stt"></div><div class="ppg"></div></section>
  <div data-pane="map" class="stack" hidden><section class="card"><h3>Every shot</h3><p class="sub">Bigger circle: better chance. Filled: goal.</p>${fy(t,n)}</section>
  <section class="card"><h3>Who passed to whom</h3><p class="sub">Thicker line: more passes between those two. Both teams attack from left to right.</p><div class="two">${[0,1].map(h=>`<figure><figcaption><b>${gt(n[h])}</b></figcaption>${wd(t,h,n[h])}</figure>`).join("")}</div></section></div></div>`,s.querySelector(".tabs").onclick=h=>{let u=h.target.dataset.tab;u&&(s.querySelectorAll("[data-tab]").forEach(f=>f.setAttribute("aria-selected",f.dataset.tab===u)),s.querySelectorAll("[data-pane]").forEach(f=>f.hidden=f.dataset.pane!==u))},cs(s);let o=s.querySelector(".ppg"),l=Fo(s.querySelector(".stt"),t,n,(h,u)=>No(o,t,n,h,u));s.querySelector(".potm").textContent=`Player of the match: ${l.p.name} (${l.r.toFixed(1)}).`;let c=s.querySelector("[data-many]");c.onclick=async()=>{c.disabled=!0;let h=s.querySelector(".many"),u=30,f=[];for(let d=0;d<u&&h.isConnected;d++){let p=new tr({home:e.home,away:e.away,seed:e.seed*977+d*7919+13>>>0,minutes:6});for(;p.phase!=="over";){for(let g=0;g<900&&p.phase!=="over";g++)p.step(),p.outbox.length=0;await new Promise(g=>setTimeout(g,0))}f.push(p.score),py(h,f,u,n,t.score,r)}c.remove()}}function py(s,t,e,n,i,r){let a=t.length,o=[t.filter(d=>d[0]>d[1]).length,t.filter(d=>d[0]===d[1]).length,t.filter(d=>d[0]<d[1]).length],l=[0,1].map(d=>t.reduce((p,g)=>p+g[d],0)/a),c=Math.sign(i[0]-i[1]),h=c>0?0:c<0?2:1,u={};t.forEach(d=>u[d.join("-")]=(u[d.join("-")]||0)+1);let f=Object.entries(u).sort((d,p)=>p[1]-d[1]).slice(0,3);s.innerHTML=`<table><thead><tr><th></th><th>${gt(n[0])} win</th><th>Draw</th><th>${gt(n[1])} win</th></tr></thead><tbody><tr><td>3D matches (${a}${a<e?` of ${e}`:""})</td>${o.map(d=>`<td><b>${Hn(d/a)}</b></td>`).join("")}</tr><tr><td>Statistical model</td>${r.map(d=>`<td>${Hn(d)}</td>`).join("")}</tr></tbody></table><p>Average score ${l[0].toFixed(1)}-${l[1].toFixed(1)}. Most common: ${f.map(([d,p])=>`${d} (${p}x)`).join(", ")}.${a===e?` The same outcome as your match came up ${o[h]} times in ${e}.`:""}</p>`}function cs(s,t=document.body){let e=document.querySelector(".txtip");e||(e=document.createElement("div"),e.className="txtip");let n=()=>e.style.opacity=0,i=r=>{e.parentNode!==t&&t.append(e);let a=r.getBoundingClientRect();e.textContent=r.dataset.tip,e.style.opacity=1;let o=e.offsetWidth;e.style.left=Math.max(8,Math.min(innerWidth-o-8,a.left+a.width/2-o/2))+"px",e.style.top=Math.max(8,a.top-e.offsetHeight-8)+"px"};s.addEventListener("pointerover",r=>r.target.dataset?.tip?i(r.target):n()),s.addEventListener("focusin",r=>r.target.dataset?.tip?i(r.target):n()),s.addEventListener("pointerleave",n),s.addEventListener("focusout",n)}var ve=(s,t,e)=>Math.max(t,Math.min(e,s)),jr=(s,t,e)=>s+(t-s)*e,Go=(s,t,e)=>{let n=(t-s)%6.28318;return n>3.14159&&(n-=6.28318),n<-3.14159&&(n+=6.28318),s+n*e},Oh=s=>(s%=6.28318,s>3.14159?s-6.28318:s<-3.14159?s+6.28318:s),gt=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),hs=null;async function Hh(s){return await document.fonts.load('800 60px "TXI Display"',"\xD810\u0161").catch(()=>{}),hs||(hs=new Mo(window.TXI_BODY)),await hs.loadTextures(s),hs}var Wo=[[1.5,2048,1,9,1],[1.25,2048,1,9,1],[1,2048,1,9,1],[1,1024,1,6,1],[1,1024,2,5,0],[.85,1024,2,4,0],[.7,1024,3,3,0],[.55,512,4,2,0]],Ld={get:()=>{try{return Math.min(Wo.length-1,+localStorage.getItem("txi-quality")||0)}catch{return 0}},set:s=>{try{localStorage.setItem("txi-quality",s)}catch{}}},Qr=class{constructor(t,e){this.root=t,this.cfg=e,this.speed=1,this.paused=!1,this.set=os(),this.cam=this.set.cam==="tv"&&e.side!=null?"play":this.set.cam,this.keys={},this.acc=0,this.rec=[],this.replay=null,this.feed=[],this.held=null,this.dead=!1}async start(){let{root:t,cfg:e}=this;t.innerHTML=gy(e),t.classList.add("txg"),this.$=h=>t.querySelector(h);let n=h=>this.$(".txg-load p").textContent=h;await new Promise(h=>setTimeout(h,30));try{this.renderer=new Vs({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.test})}catch{throw new Error("This browser could not start 3D graphics (WebGL). Turn on hardware acceleration in the browser settings, or try Chrome or Edge.")}let i=this.renderer;i.toneMapping=Nr,i.shadowMap.enabled=!0,i.shadowMap.type=uo,this.post=new Ro(i),this.clips=[],this.ratio=Math.min(window.devicePixelRatio||1,1.5),i.setPixelRatio(this.ratio),this.$(".txg-view").prepend(i.domElement),this.scene=new cn,this.camera=new Ce(26,16/9,.3,700),this.camP=new D(0,24,64),this.camT=new D(0,0,0),this.fov=26,this.kits=qr(e.clubs[0],e.clubs[1],e.homeKit),this.gk=[Yr(...this.kits,0),Yr(...this.kits,1)],this.colours=this.kits.map(Xn),n("Building the stadium"),await Bh(),this.stadium=new Io(this.scene,i,{time:e.time,weather:e.weather==="auto"?"clear":e.weather,home:this.kits[0].shirt,home2:this.kits[0].trim,away:this.kits[1].shirt,homeName:e.clubs[0],awayName:e.clubs[1]}),n("Loading the players"),await Bh();let r=await Hh(i);if(this.dead)return;this.match=new tr({home:e.home,away:e.away,seed:e.seed,minutes:e.minutes,level:e.level});let a=this.match;this.models=[];for(let h=0;h<120&&!a.dead?.placed;h++)a.step();a.outbox.length=0;for(let h of a.all){if(h.k%4===0&&(n(`Dressing the players: ${a.teams[h.team].name}`),await Bh(),this.dead))return;let u=h.gk?this.gk[h.team]:this.kits[h.team],f=To(h.src||h,h.gk,u),d=r.createPlayer(f,Xr({...u,boots:f.boots,boots2:f.boots2},h.name,h.num,r.clothAO));this.scene.add(d.root),this.models.push(d),h.model=d,this.scene.add(d.tag=my(u,h.num))}let o={shirt:"#111827",trim:"#facc15",shorts:"#111827",socks:"#111827",pattern:""};this.ref=r.createPlayer({skin:0,tint:[.95,.88,.82],hair:"short04",hairColor:"#2b1b12",beard:0,trim:o.trim,scale:1.02,shape:{}},Xr(o,"","",r.clothAO)),this.scene.add(this.ref.root),this.refS={x:-6,z:-8,yaw:0,v:0},this.cardMesh=new _t(new xe(.11,.16),new we({color:"#ffd21f",side:ue})),this.cardMesh.visible=!1,this.scene.add(this.cardMesh),this.ring=new _t(new zr(.42,.54,40),new we({color:"#facc15",transparent:!0,opacity:.95,depthWrite:!1,side:ue})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.02,this.ring.visible=!1,this.scene.add(this.ring),this.ring2=new _t(new zr(.5,.58,40),new we({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1})),this.ring2.rotation.x=-Math.PI/2,this.aimDot=new _t(new ci(.17,16,12),new we({color:"#facc15",transparent:!0,opacity:.85,depthTest:!1}));let l=new we({color:"#ffffff",transparent:!0,opacity:.6,depthWrite:!1,side:ue}),c=h=>new _t(h.rotateX(-Math.PI/2),l);this.passArrow=new vn,this.passArrow.add(c(new xe(1,.13)),c(new ro(new Lr([[0,.34],[.62,0],[0,-.34]].map(h=>new ht(...h))))));for(let h of[this.ring2,this.aimDot,this.passArrow])h.visible=!1,this.scene.add(h);if(e.side!=null&&(a.control={team:e.side,player:a.teams[e.side].players[9],x:0,z:0,sprint:!1}),this.ballQ=new Ln,this.ballV=new D,this.sound=new Lo,this.actors=[...this.models,this.ref],this.stadium.air.onThunder=()=>this.sound.thunder(),this.skyT=30,this.bind(),this.apply(),this.resize(),n("Kick-off"),this.camera.position.copy(this.camP),this.tick(.001,!0),await i.compileAsync?.(this.scene,this.camera).catch(()=>{}),this.$(".txg-load").remove(),this.$(".txg-ctl").inert=!1,this.set.tour&&!e.test?this.startTour():this.opening(),this.last=performance.now(),!e.test){let h={high:0,low:5}[this.set.quality]??Ld.get();h&&this.quality(h),this.loop()}}opening(){this.sound.whistle(1),this.say("Kick-off. "+(this.cfg.side==null?"Sit back and watch, or press 4x to speed up.":"You control the player with the yellow ring."))}loop=()=>{if(this.dead)return;this.raf=requestAnimationFrame(this.loop);let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,!document.hidden&&(this.tick(e),this.adapt(e))};adapt(t){if(this.ft=(this.ft??.0166)*.95+t*.05,this.adaptT=(this.adaptT||0)+t,this.adaptT<1.5||(this.adaptT=0,this.$(".txg-fps").textContent=`${Math.round(1/this.ft)} fps`,this.set.quality!=="auto"))return;let e=Wo.length-1,n=this.q??0,i=n;this.ft>.0203?i=Math.min(e,n+(this.ft>.03?2:1)):this.ft<.0178&&n>0&&(this.calm=(this.calm||0)+1)>4&&(i=n-1,this.calm=0),this.ft>.0178&&(this.calm=0),i!==n&&(this.quality(i),Ld.set(i))}quality(t){let[e,n,i,,r]=Wo[this.q=t],a=this.stadium.sun.shadow;this.ratio=Math.min(window.devicePixelRatio||1,e),this.renderer.setPixelRatio(this.ratio),a.mapSize.x!==n&&(a.mapSize.set(n,n),a.map?.dispose(),a.map=null),this.post.on=!!r&&this.set.fx,this.stadium.air.rays.visible=this.post.on,this.shadowEvery=i,this.renderer.shadowMap.autoUpdate=i===1,this.renderer.shadowMap.needsUpdate=!0}tick(t,e){let n=this.match,i=!this.paused&&!this.replay&&!this.intro,r=0;if(i){this.input(),n.control&&this.tips(t),this.acc+=t*this.speed*(this.tip?.3:1);let d=this.speed>1?14:4;for(;this.acc>=Et&&r<d&&n.phase!=="stopped";)n.step(),this.acc-=Et,r++,this.consume();r===d&&(this.acc=0)}if(this.replay){this.drawReplay(t);return}let a=ve(this.acc/Et,0,1),o=n.ball,[l,c,h]=this.ballAt(a),u=i?t*this.speed*(this.tip?.3:1):this.intro&&!this.paused?t:0;i&&this.weather(t);for(let d of n.all)this.pose(d,a,u,l,h);this.netDue>0&&(this.netDue-=u,(Math.abs(l)>52.5+1.3||this.netDue<=0)&&(this.netDue=0,this.stadium.netHit({x:l,y:Math.max(c,.5),z:h,v:12}),this.sound.net())),this.poseRef(u,l,h);let f=this.ballV.set(l-(this.bx??l),c-(this.by??c),h-(this.bz??h));if(f.length()<3){let d=Math.hypot(f.x,f.z);if(d>1e-4){let p=new Ln().setFromAxisAngle(new D(f.z/d,0,-f.x/d),d/.11);this.stadium.ball.quaternion.premultiply(p)}}this.bx=l,this.by=c,this.bz=h,this.intro&&!this.paused&&this.tourMove(t),this.intro||this.cameraMove(e?9:t,l,c,h),this.stadium.excite=this.intro?.5:n.phase==="over"?.6:this.goalT>0?1:ve(.1+(Math.abs(l)-25)/50,.1,.55)+(o.shot?.35:0),this.goalT=Math.max(0,(this.goalT||0)-u),this.stadium.update(t,this.tmpB?this.tmpB.set(l,c,h):this.tmpB=new D(l,c,h),{x:ve(this.camT.x,-36,36),z:ve(this.camT.z*.6,-14,14)},this.camera,this.actors),this.lods();for(let d of n.all){let p=d.model.tag;p.visible=this.cam==="top",p.position.set(d.model.root.position.x,2.2,d.model.root.position.z)}this.marks(),this.shadowEvery>1&&(this.fr=(this.fr||0)+1)%this.shadowEvery===0&&(this.renderer.shadowMap.needsUpdate=!0),i&&this.record(u),this.sound.crowd(this.stadium.u.uExcite.value,t,this.stadium.air.rain),this.portrait&&this.takePortrait(t),this.cardT>0&&(this.cardT-=u)<=0&&(this.$(".txg-goal").classList.remove("on"),this.speed<=2&&!this.cfg.test&&this.set.replay&&this.startReplay()),this.post.render(this.scene,this.camera,this.close=(this.close||0)+((this.cine?.on||this.intro?.i>0?1:0)-(this.close||0))*Math.min(1,t*5),this.stadium.air.lamps,this.stadium.air.tod===1?1:0),this.hudT=(this.hudT||0)+t,(this.hudT>.1||e)&&(this.hudT=0,this.hud())}ballAt(t){let e=this.match.ball,n=e.hit?.t===this.match.t?e.hit:null,i=[e.px??e.x,e.py??e.y,e.pz??e.z],r=[e.x,e.y,e.z];if(!n||n.f<=0||n.f>=1)return i.map((o,l)=>jr(o,r[l],t));let a=[n.x,n.y,n.z];return t<n.f?i.map((o,l)=>jr(o,a[l],t/n.f)):a.map((o,l)=>jr(o,r[l],(t-n.f)/(1-n.f)))}contact(t,e,n,i,r){let a=this.match,o=a.ball,l=t.model,c=a.t-Et+e*Et,h=t.hit,[u,f,d]=this.ballAt(e);if(t.slide||t.tk||t.down||t.act?.kind==="throwin")return null;let p=(k,N)=>{let G=Math.hypot(k,N)||1,z=Math.cos(l.root.rotation.y),H=Math.sin(l.root.rotation.y);return[(z*k-H*N)/G,(H*k+z*N)/G]},g=()=>(t.ph-t.pph+1.5)%1-.5,m=k=>Math.abs(k-.42)<.25?1:0,x=t.act;if(h&&h!==l.hit){l.hit=h,l.hitAt=this.local(l,h.x,h.y,h.z,n,i);let k=l.foot;l.hitFoot=x?.foot?x.foot==="L"?0:1:o.owner===t&&t.tau<.2?m(t.ph):k,l.hitDir=x?p(-(x.look?.x-n||0),-(x.look?.z-i||0)):o.owner===t&&Math.hypot(h.vx,h.vz)<2.5?p(-t.vx,-t.vz):p(h.vx,h.vz)}if(h&&!t.hands&&c-h.t<.13&&h.part!=="chest")return{part:h.part,at:l.hitAt,w:1-Vt(.02,.13,c-h.t),from:l.hitDir,foot:l.hitFoot};if(t.hands&&x?.kind!=="punt")return{part:"hands",at:this.local(l,u,f,d,n,i),w:1,from:[0,0]};if(x&&!x.done&&x.foot){let k=Vt(.14,0,x.c-x.t+(1-e)*Et-Et);return{at:this.local(l,u,f,d,n,i),w:k,from:p(-(x.look?.x-n||0),-(x.look?.z-i||0)),foot:x.foot==="L"?0:1}}if(o.owner===t){if(r<.8||o.spot)return null;let k=r<3.6||t.move?.5:1,N=t.pph+g()*e,G=k-(N-(t.foot==="L"?.92:.42)+2)%k,z=G*Et/Math.max(g(),.004);return z<.14?{at:this.local(l,u,f,d,n,i),w:Vt(.14,0,z),from:p(-t.vx,-t.vz),foot:m((N+G)%1)}:null}if(o.owner||o.held||a.phase!=="live"||t.cool>0||o.last===t&&o.kickAge<.3||o.shot&&!o.shot.done&&t.team===o.shot.team)return null;let _=t.gk&&o.shot&&!o.shot.done;if(t.dive&&!_)return null;let y=u-n,v=d-i,S=o.vx-t.vx,M=o.vz-t.vz,T=S*S+M*M;if(y*y+v*v>(_?120:25)||T<1)return null;let R=-(y*S+v*M)/T,w=Math.hypot(y+S*R,v+M*R),b=w<.38?R-Math.sqrt((.1444-w*w)/T):R,I=Math.max(.11,f+o.vy*b-4.9*b*b);if(b<-.03||b>.26||w>(_?2.6:.85)||I>2.6)return null;let C=_&&(t.dive||I>.5)?"hands":I>1.45?"head":I<1?"foot":null;return!C||C==="head"&&t!==o.target&&t.jumpAt<a.t?null:{part:C,at:this.local(l,n+y+S*b,I,i+v+M*b,n,i),w:Vt(.26,.05,b),from:p(S,M)}}kicking(t,e,n,i,r,a){let o=t.model,l=o.k;if(!l)return null;let c=this.match,h=l.A;if(t.down||t.slide||t.dive||t.tk||!h.done&&t.act!==h)return o.k=null;let u=(f,d)=>{let p=Math.cos(o.root.rotation.y),g=Math.sin(o.root.rotation.y);return[p*f-g*d,g*f+p*d]};if(h.done){if(l.hit)l.t+=n;else{let f=t.hit;if(l.hit=1,l.t=0,f&&(l.at=this.local(o,f.x,f.y,f.z,i,r),Math.hypot(f.vx,f.vz)>2&&(l.dir=u(f.vx+t.vx,f.vz+t.vz))),!l.at||!l.dir)return o.k=null}if(l.t>.44)return o.k=null}else{let[f,d,p]=this.ballAt(e);l.t=Math.min(0,h.t-Et+e*Et-h.c),l.at=this.local(o,f,d,p,i,r),l.dir=u((h.look?.x??i+1)-f,(h.look?.z??r)-p)}return{...l,vel:u(t.vx,t.vz).map(f=>f/o.scale),wind:h.c,foot:h.foot==="L"?0:1}}pose(t,e,n,i,r){let a=t.model,o=jr(t.px_,t.x,e),l=jr(t.pz_,t.z,e),c=Go(t.pyaw??t.yaw,t.yaw,e),h=Math.hypot(t.vx,t.vz);a.root.position.set(o,0,l),a.root.rotation.y=Math.PI/2-c;let u=t.pph+((t.ph-t.pph+1.5)%1-.5)*e;u-=Math.floor(u);let f=t.dive,d=this.match,p=null;if(f){let y=ve(f.T,.15,.36),v=Math.max(0,1-(f.T-f.t)/y);p={k:f.flat?0:v<1?v:1+ve((f.t-f.T)/.4,0,1),side:-Math.sign(f.dz)*Math.sign(Math.cos(c)||1),h:ve(f.h/2.4,0,1)},f.t>f.T+.75&&(f.up||(f.up=1,a.play("getup",{rate:1.7,fadeIn:.25,fadeOut:.3})),p.out=ve((f.t-f.T-.75)/.3,0,1)),f.flat&&(p=null)}let g=d.phase==="dead"&&d.dead.scorer&&!d.dead.placed&&t.team===d.dead.scorer.team,m=d.phase==="dead"&&d.dead.type==="throw"&&d.dead.taker===t&&Math.hypot(t.x-d.dead.x,t.z-d.dead.z)<.9,x=this.kicking(t,e,n,o,l,h),_=x?null:this.contact(t,e,o,l,h);a.foot=_?_.foot??a.foot:void 0,a.update({x:o,z:l,yaw:a.root.rotation.y,phase:u,reach:_,kick:x,floor:!!t.slide||t.down,tackle:t.tk?t.tk.t+e*Et:0,ball:t.tk?this.local(a,i,this.match.ball.y,r,o,l):null,stumble:t.stumT>=0?(t.stumT+=n)+.001:0,speed:f||t.slide?0:h,moveYaw:h>.6?-Oh(Math.atan2(t.vz,t.vx)-c):0,look:-Oh(Math.atan2(r-l,i-o)-c),lookDown:d.ball.owner===t&&!t.hands?.28:.04,dt:n,accel:t.acc||0,turn:(t.turn||0)/Et,ready:t.gk&&Math.abs(i-o)<34&&!f?.75:t.team!==(d.ball.owner?.team??-1)&&d.ball.owner&&Math.hypot(i-o,r-l)<5?.5:0,dive:p,arms:g?1.15:m?2.7:t.hands?0:t.catchT>0?2.5:0,hold:t.hands||m}),t.catchT>0&&(t.catchT-=n),t.stumT>1&&(t.stumT=void 0)}local(t,e,n,i,r,a){let o=Math.cos(t.root.rotation.y),l=Math.sin(t.root.rotation.y),c=e-r,h=i-a,u=t.scale;return[(o*c-l*h)/u,n/u,(l*c+o*h)/u]}poseRef(t,e,n){let i=this.refS,r=this.match.dead,a=this.match.phase==="dead"&&r.card&&!r.placed?r.by:null;a&&(e=a.x,n=a.z);let o=a?e+(i.x<e?-1.5:1.5):ve(e*.86-7,-44,44),l=a?n+.7:ve(n*.55-9,-26,26),c=o-i.x,h=l-i.z,u=Math.hypot(c,h),f=a?Math.min(7.5,u*2.2):u>2.5?Math.min(6.4,u*.7):0;i.v+=ve(f-i.v,-6*t,5*t),u>.1&&(i.x+=c/u*i.v*t,i.z+=h/u*i.v*t);for(let g of this.match.all){let m=i.x-g.x,x=i.z-g.z,_=Math.hypot(m,x);_<.75&&_>0&&(i.x=g.x+m/_*.75,i.z=g.z+x/_*.75)}let d=i.v>1.2?Math.atan2(h,c):Math.atan2(n-i.z,e-i.x);i.yaw=Go(i.yaw,d,Math.min(1,t*6)),this.ref.root.position.set(i.x,0,i.z),this.ref.root.rotation.y=Math.PI/2-i.yaw,this.ref.update({speed:i.v,moveYaw:0,look:-Oh(Math.atan2(n-i.z,e-i.x)-i.yaw),dt:t,armUp:this.up=ve((this.up||0)+(a&&r.t>1.1?4:-4)*t,0,1)});let p=this.cardMesh;if(p.visible=this.up>.4,p.visible){r.card&&p.material.color.set(r.card==="red"||r.card==="second"&&r.t>2.3?"#e3132b":"#ffd21f");let g=this.ref.pose,m=hs.b.handR*3;p.position.set(g.p[m],g.p[m+1]+.2,g.p[m+2]+.03).applyMatrix4(this.ref.root.matrixWorld),p.quaternion.copy(this.camera.quaternion)}}lods(){let t=this.camera.position,e=26/this.camera.fov;this.models.map(i=>[i,i.root.position.distanceTo(t)/e]).sort((i,r)=>i[1]-r[1]).forEach(([i,r],a)=>i.setLod(r<24&&a<Wo[this.q??0][3]?0:1)),this.ref.setLod(1)}scorer(t){let e=this.match,n=t.p,i=t.own,r=as(n,e.score[1-n.team]),a=this.$(".txg-goal");this.cine={kind:"goal",p:n,t:0,end:5},this.$(".txg-view").classList.add("cine"),a.classList.remove("on"),a.style.cssText=`--c:${this.colours[n.team]};--ct:${dn(this.colours[n.team])}`,a.innerHTML=`<div class="gc-c"><b>${n.ovr}</b><small>${gt(n.pos||n.label)}</small><canvas width="300" height="370"></canvas></div><div class="gc-t"><em>${i?"Own goal":"Goal"}, ${t.min}'</em><strong>${gt(n.name)}</strong><span>${gt(e.teams[n.team].name)}</span><dl><div><dt>Match rating</dt><dd>${r.toFixed(1)}</dd></div>${i?"":`<div><dt>Goals today</dt><dd>${n.st.goals}</dd></div><div><dt>Shots</dt><dd>${n.st.shots}</dd></div>`}</dl>${t.assist?`<p>Assist: <b>${gt(t.assist.name)}</b></p>`:""}</div>`,this.portrait={p:n,canvas:a.querySelector("canvas"),wait:1}}booked(t){let e=this.$(".txg-book"),n=t.card!=="yellow";this.cine={kind:"card",p:t.p,t:0,end:3.5},e.classList.remove("on"),e.innerHTML=`<i class="${n?"red":""}"></i><div><em>${{yellow:"Yellow card",second:"Second yellow, sent off",red:"Red card, sent off"}[t.card]}</em><strong>${gt(t.p.name)}</strong></div>`,setTimeout(()=>!this.dead&&e.classList.add("on"),900/this.speed),setTimeout(()=>e.classList.remove("on"),4600/this.speed)}takePortrait(t){let e=this.portrait;(e.wait-=t*this.speed)>0||(this.portrait=null,this.shootPortrait(e.p,e.canvas),this.$(".txg-goal").classList.add("on"),this.cardT=4.3)}shootPortrait(t,e){t.model.root.updateMatrixWorld(!0);let n=t.model,i=n.root.rotation.y,r=hs.b.head*3,a=n.pose.p,o=new D(a[r],a[r+1]+.06,a[r+2]+.04).applyMatrix4(n.root.matrixWorld),l=this.pc||(this.pc=new Ce(16,this.camera.aspect,.3,300)),c=3.1,h=this.renderer.domElement,u=e.getContext("2d"),f=h.height,d=f*300/370,p=this.scene.background;l.aspect=this.camera.aspect,l.updateProjectionMatrix(),l.position.set(o.x+Math.sin(i-.3)*c,o.y+.05,o.z+Math.cos(i-.3)*c),l.lookAt(o.x,o.y-.1,o.z),n.setLod(0),l.layers.set(5),n.root.traverse(g=>g.layers.enable(5)),this.scene.traverse(g=>g.isLight&&g.layers.enable(5)),this.scene.background=new Dt(this.colours[t.team]).lerp(new Dt("#27315c"),.45),this.renderer.render(this.scene,l),this.scene.background=p,n.root.traverse(g=>g.layers.disable(5)),u.drawImage(h,(h.width-d)/2,0,d,f,0,0,300,370)}endCine(){this.cine=null,this.$(".txg-view").classList.remove("cine"),this.match?.all.forEach(t=>t.model&&(t.model.root.visible=!0))}cineMove(t){let e=this.cine;if(!e)return!1;e.t+=t*this.speed;let n=this.match.dead;if(e.t>e.end||this.speed>2||this.match.phase!=="dead"||n.placed||this.cam==="top"||this.cam==="free")return this.endCine(),this.snap(),!0;if(e.t<(e.kind==="goal"?.8:.7))return!1;let i=e.p.model.root.position,r=this.camera,a=!e.on;e.on=!0;let o,l,c,h,u,f,d;if(e.kind==="goal"){let g=(e.yaw=Go(e.yaw??e.p.yaw,e.p.yaw,Math.min(1,t*2)))+.45;o=i.x+Math.cos(g)*5,c=i.z+Math.sin(g)*5,l=1.5,h=i.x-Math.sin(g)*.8,u=1.2,f=i.z+Math.cos(g)*.8,d=32}else{let g=this.refS;a&&Math.hypot(g.x-i.x,g.z-i.z)>4&&(g.x=i.x+4*(Math.sign(g.x-i.x)||1),g.z=i.z+.7);let m=i.x+ve(g.x-i.x,-1.6,1.6)/2,x=i.z;o=m+.6,c=x+5.6,l=1.75,h=m,u=1.4,f=x,d=34}this.$(".txg-view").classList.add("cine");for(let g of this.match.all)if(g!==e.p){let m=g.model.root.position;g.model.root.visible=!((m.x-o)**2+(m.z-c)**2<6||e.kind==="card"&&m.z>Math.max(i.z,this.refS.z)+.5&&Math.abs(m.x-h)<3.4&&m.z<c+1)}let p=a?1:1-Math.exp(-t*6);return this.camP.lerp(this.tP.set(o,l,c),p),this.camT.lerp(this.tT.set(h,u,f),p),r.position.copy(this.camP),r.lookAt(this.camT),r.fov=this.fov=d,r.updateProjectionMatrix(),!0}cameraMove(t,e,n,i){if(t<9&&this.cineMove(t))return;let r=this.match,a=this.cam,o=1-Math.exp(-t*(a==="close"?3.2:2.6)),l=this.tP||(this.tP=new D),c=this.tT||(this.tT=new D),h=24,u=ve(r.ball.vx*.25,-5,5),f=ve((Math.abs(e)-26)/18,0,1);if(a==="tv"||a==="play"){let g=a==="play"?1:0;c.set(ve(e+u,-40,40),.6,i*.55-1),l.set(ve(e*.86+u*.5,-38,38),17.5-g,61),h=(g?16:16.5)-f*2}else if(a==="close")c.set(ve(e+u,-50,50),1,i*.94),l.set(ve(e*.95,-46,46),6.4,ve(i+21,12,41)),h=27;else if(a==="player"){let g=this.follow(),m=g.model.root.position,x=this.camYaw=Go(this.camYaw??g.yaw,Math.atan2(i-m.z,e-m.x),Math.min(1,t*1.6));l.set(m.x-Math.cos(x)*6.2,2.7,m.z-Math.sin(x)*6.2),c.set(m.x+Math.cos(x)*7,1.1,m.z+Math.sin(x)*7),h=48}else if(a==="top")c.set(e*.25,0,i*.1),l.set(e*.25,92,i*.1+9),h=43;else if(a==="free"){let g=this.freeCam||(this.freeCam={a:.6,e:.35,d:26});c.set(e,.8,i),l.set(e+Math.sin(g.a)*Math.cos(g.e)*g.d,.8+Math.sin(g.e)*g.d,i+Math.cos(g.a)*Math.cos(g.e)*g.d),h=34}this.camP.lerp(l,o),this.camT.lerp(c,Math.min(1,o*1.25)),this.fov+=(h-this.fov)*o;let d=this.camera;d.position.copy(this.camP),d.lookAt(this.camT);let p=d.aspect<1.2?1.2/d.aspect:1;Math.abs(d.fov-this.fov*p)>.01&&(d.fov=Math.min(75,this.fov*p),d.updateProjectionMatrix());for(let{root:g}of this.models)g.visible=(g.position.x-d.position.x)**2+(g.position.z-d.position.z)**2>7}follow(){let t=this.match;return t.control?.player?t.control.player:(t.ball.owner&&(this.fol=t.ball.owner),this.fol||t.teams[0].players[9])}snap(){this.cameraMove(9,this.match.ball.x,.1,this.match.ball.z)}consume(){let t=this.match,e=hs.clips;for(let n of t.outbox){let i=n.p?.model;if(n.type==="act"){let r=n.p?.act;if(n.foot&&r&&n.kind!=="throw"){let a=r.look?Math.hypot(r.look.x-n.p.x,r.look.z-n.p.z):10,o=n.kind==="shot";i.k={A:r,t:-1,style:o?r.how==="finesse"?"finesse":r.how==="chip"?"loft":"drive":n.kind==="heel"?"heel":n.kind==="pass"?a>26?"drive":"side":"loft",power:o?r.how==="finesse"?.75:1:n.kind==="pass"?Math.min(.75,.2+a/50):.9,lift:r.high?.16:0}}else n.kind==="throwin"?i.play("throw",{from:.35,to:1,rate:1.3,fadeIn:.1}):n.kind==="jump"?i.play("jump",{from:.52,to:1.05,rate:1.25,fadeIn:.1,fadeOut:.3}):n.kind==="slide"&&(this.stadium.air.burst("slide",n.p.x,0,n.p.z,["#3f7a24","#5b9a35","#5a4126"],[n.p.vx*.5,n.p.vz*.5]),!0)?i.play("slide",{from:.3,to:.83,rate:1.7,fadeIn:.12,hold:.32,next:["slideup",{rate:1.05,fadeIn:.05,fadeOut:.2}]}):n.kind==="stumble"?n.p.stumT=0:n.kind==="fall"?i.play("fall",{from:.95,to:1.55,rate:1.5,fadeIn:.16,hold:.45,next:["getup",{rate:1.6,fadeIn:.08,fadeOut:.25}]}):n.kind==="catch"?n.p.catchT=.5:n.kind==="feint"&&(i.sway=.3*(Math.sign(Math.sin((n.p.move?.dir??0)-n.p.yaw))||1))}else if(n.type==="beaten")i.play("hit",{rate:.9,fadeIn:.1,fadeOut:.25});else if(n.type==="kick"){if(this.sound.kick(n.v),n.p&&n.v>15&&this.speed<=2){let r=t.ball,a=n.p.hit||r;this.stadium.air.burst("grass",a.x,0,a.z,["#3f7a24","#5b9a35","#6b4d2c"],[r.vx*.09,r.vz*.09])}}else n.type==="net"?(this.netDue=0,this.stadium.netHit(n),this.sound.net()):n.type==="cut"?(this.wipe(),this.cutNow=!0):this.story(n)}if(t.outbox.length=0,this.cutNow){this.cutNow=!1;for(let n of t.all)n.model.stop(.01);this.snap()}}finished(){this.dead||(this.cfg.onEnd?.(this.match,this),this.fullTime())}weather(t){let e=this.stadium.air,n={day:.7,sunset:.95}[this.cfg.time]||0;if(e.tod={day:0,sunset:1}[this.cfg.time]??2,e.tod+=n*ve(this.match.live/this.match.playTime,0,1),this.cfg.weather!=="auto"||(this.skyT-=t)>0)return;this.skyT=45+Math.random()*30;let i=["clear","cloudy","light","heavy"],r=this.skyI||0;this.skyI=r===0?1:r===3?2:r+(Math.random()<.6?1:-1),e.set(i[this.skyI])}setSky(t){this.cfg.weather=t,er[t]?this.stadium.air.set(t):this.skyT=0}wipe(){let t=this.$(".txg-wipe");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}say(t,e=""){let n=this.$(".txg-feed"),i=document.createElement("div");for(i.className=e,i.innerHTML=t,n.prepend(i);n.children.length>3;)n.lastChild.remove();setTimeout(()=>i.remove(),7e3)}story(t){let e=this.match,n=o=>gt(e.teams[o].name),i=o=>`<b>${gt(o.name)}</b>`,r=`<i>${t.min}'</i> `,a=o=>Math.round(o*100)+"%";t.type==="goal"?(this.goalT=6,this.netDue=1.2,this.stadium.score(t.score,`${t.min}' ${t.own?"Own goal":t.p.name}`),this.stadium.air.burst("paper",Math.sign(e.ball.x)*44,2.5,0,[this.colours[t.team],this.colours[t.team],"#ffffff","#ffd83d"]),this.clipT=.75,this.goalAt=this.clock||0,this.goalSd=Math.sign(e.ball.x)||1,this.goalE=t,this.sound.goal(),this.banner(t),this.scorer(t),this.say(`${r}<b>GOAL!</b> ${t.own?`Own goal by ${i(t.p)}`:i(t.p)}, ${n(t.team)}. ${t.score[0]}-${t.score[1]}.${t.shot?` A chance like that goes in ${a(t.shot.xg)} of the time.`:""}`,"goal")):t.type==="save"?(this.sound.ooh(),this.say(`${r}${i(t.p)} ${t.hold?"holds":"saves"} from ${i(t.shot.p)} (${a(t.shot.xg)} chance).`)):t.type==="post"?(this.sound.post(),this.say(`${r}Off the woodwork!`)):t.type==="shot"?setTimeout(()=>{t.shot.res==="off"&&!this.dead&&(this.sound.ooh(),this.say(`${r}${i(t.p)} misses from ${Math.round(t.d)} m (${a(t.xg)} chance).`))},1300/this.speed):t.type==="tackle"?Math.random()<.5&&this.say(`${r}${i(t.p)} wins the ball from ${i(t.on)}.`):t.type==="foul"?(this.sound.whistle(.4),t.card&&t.p.team&&this.sound.boo(),this.say(`${r}${t.pen?"<b>Penalty!</b> ":""}Foul by ${i(t.p)} on ${i(t.on)}.${t.card?` <span class="card ${t.card==="yellow"?"":"red"}"></span> ${{yellow:"Yellow card.",second:"Second yellow card. He is sent off!",red:"Red card!"}[t.card]}`:""}`),t.card&&this.booked(t)):t.type==="offside"?(this.sound.whistle(.4),this.say(`${r}Offside, ${i(t.p)}.`)):t.type==="corner"?this.say(`${r}Corner to ${n(t.team)}.`):t.type==="half"?(this.sound.whistle(2),this.say(`Half-time: ${n(0)} ${e.score[0]}-${e.score[1]} ${n(1)}. The teams change ends.`),this.$(".txg-flash").classList.remove("goal"),this.flash("HALF-TIME",`${e.score[0]} - ${e.score[1]}`)):t.type==="full"&&(this.sound.whistle(3),this.$(".txg-flash").classList.remove("goal"),this.flash("FULL-TIME",`${e.score[0]} - ${e.score[1]}`),setTimeout(()=>this.finished(),this.cfg.test?0:2600))}banner(t){this.$(".txg-flash").classList.add("goal"),this.flash(t.own?"OWN GOAL":"GOAL",`${gt(t.p.name)} ${t.min}'`,this.colours[t.team])}flash(t,e,n){let i=this.$(".txg-flash");i.innerHTML=`<strong>${t}</strong><span>${e}</span>`,i.style.setProperty("--c",n||"#ffe04a"),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}hud(){let t=this.match,e=this.$;e(".txg-s0").textContent=t.score[0],e(".txg-s1").textContent=t.score[1],e(".txg-min").textContent=t.phase==="over"?"FT":`${Math.max(1,t.minute)}'`;let n=t.control?.player||t.ball.owner||(t.ball.passFrom?.team===t.ball.target?.team?t.ball.target:null);if(n&&(n!==this.card||n.st.yellow!==this.cardY)){this.card=n,this.cardY=n.st.yellow;let d=n.src||n,p=d.face||[],g=n.gk,m=g?["DIV","HAN","KIC","REF","SPD","POS"]:["PAC","SHO","PAS","DRI","DEF","PHY"];e(".txg-card").innerHTML=`<div class="ov" style="--c:${this.colours[n.team]};--ct:${dn(this.colours[n.team])}">${n.ovr}<small>${n.label}</small></div><div><b>${gt(n.name)}</b>${"<s></s>".repeat(n.st.yellow&&!n.out?1:0)}<div class="six">${m.map((x,_)=>`<span>${x}<b>${p[_]??"-"}</b></span>`).join("")}</div></div>`}t.control&&(this.padHud(),t.control.setPiece&&!this.spSaid&&(this.spSaid=!0,this.say(`${t.control.setPiece==="penalty"?"Penalty":"Free kick"}: aim with the up and down keys, hold K for power, let go to shoot.`)),t.control.setPiece||(this.spSaid=!1)),n&&(e(".txg-sta").style.width=`${Math.round(n.sta*100)}%`),["h","a"].forEach((d,p)=>{let g=t.teams[p].stats.red,m=e(`.txg-rc.${d}`);+m.dataset.n!==g&&(m.dataset.n=g,m.innerHTML="<s></s>".repeat(g))});let i=t.teams.map(d=>d.stats.red),r=this.cfg.lam.map((d,p)=>d*.8**i[p]*1.35**i[1-p]),a=rr(r,t.score,ve(t.live/t.playTime,0,1),this.cfg.probs);["h","d","a"].forEach((d,p)=>{let g=e(`.txg-odds .${d}`);g.style.flexGrow=Math.max(a[p],.02),g.textContent=a[p]>.09?Math.round(a[p]*100)+"%":""});let o=e(".txg-radar"),l=o.getContext("2d"),c=o.width,h=o.height,u=d=>(d+52.5+2)/(2*52.5+4)*c,f=d=>(d+34+2)/72*h;l.clearRect(0,0,c,h),l.fillStyle="rgba(30,39,70,.72)",l.fillRect(0,0,c,h),l.strokeStyle="rgba(255,255,255,.45)",l.lineWidth=1.5,l.strokeRect(u(-52.5),f(-34),u(52.5)-u(-52.5),f(34)-f(-34)),l.beginPath(),l.moveTo(u(0),f(-34)),l.lineTo(u(0),f(34)),l.stroke(),l.beginPath(),l.arc(u(0),f(0),9.15/(2*52.5+4)*c,0,7),l.stroke();for(let d of[-1,1])l.strokeRect(u(d>0?52.5-16.5:-52.5),f(-20.16),u(16.5)-u(0),f(20.16)-f(-20.16));for(let d of t.all)d.out||(l.beginPath(),l.arc(u(d.x),f(d.z),d===t.control?.player?7:5,0,7),l.fillStyle=d.gk?this.gk[d.team].shirt:this.colours[d.team],l.fill(),l.strokeStyle=d===t.control?.player?"#facc15":"rgba(255,255,255,.85)",l.lineWidth=d===t.control?.player?3:1.2,l.stroke());l.beginPath(),l.arc(u(t.ball.x),f(t.ball.z),3.6,0,7),l.fillStyle="#fff",l.fill(),l.strokeStyle="#000",l.lineWidth=1,l.stroke()}bind(){let t=this.root,e=(l,c,h,u)=>{l.addEventListener(c,h,u),(this.offs=this.offs||[]).push(()=>l.removeEventListener(c,h,u))};e(window,"resize",()=>this.resize()),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.$(".txg-view")),e(document,"fullscreenchange",()=>setTimeout(()=>this.resize(),60));let n=l=>/INPUT|SELECT|TEXTAREA/.test(l.target.tagName)&&l.target.type!=="range",i=/^(Arrow|Space|Key[WASDJKLIUEQP]|Shift|Escape|Tab)/;e(window,"keydown",l=>{if(!(n(l)||!t.isConnected||t.offsetParent===null)){if(i.test(l.code)&&l.code!=="Escape"&&l.preventDefault(),this.replay){this.endReplay();return}if(this.intro){l.repeat||this.endTour();return}l.repeat||(this.keys[l.code]=!0,l.code==="KeyP"&&this.toggle(),l.code==="Tab"&&this.showStats(),this.match.control&&this.keyDown(l.code))}}),e(window,"keyup",l=>{this.keys[l.code]=!1,this.keyUp(l.code)}),e(window,"blur",()=>{this.keys={},this.held=null}),e(this.$("[data-camsel]"),"change",l=>{let c=l.target.value;Zr("cam",c),this.setCam(c==="tv"&&this.match.control?"play":c),l.target.blur()}),e(this.$("[data-sky]"),"change",l=>{this.setSky(l.target.value),l.target.blur()}),e(this.$("[data-help]"),"click",()=>this.help()),t.querySelectorAll("[data-spd]").forEach(l=>e(l,"click",()=>{this.speed=+l.dataset.spd,t.querySelectorAll("[data-spd]").forEach(c=>c.classList.toggle("on",c===l))}));let r=this.$(".txg-pad");if(r){e(r,"pointerdown",l=>{let c=l.target.closest("button");c&&(l.preventDefault(),l.stopPropagation(),this.padDown=c.dataset.code,this.keyDown(this.padDown))});for(let l of["pointerup","pointercancel"])e(window,l,()=>{this.padDown&&this.keyUp(this.padDown),this.padDown=null})}e(this.$(".txg-pause"),"click",()=>this.toggle()),e(this.$("[data-stats]"),"click",()=>this.showStats()),e(this.$(".txg-skip"),"click",()=>this.skip()),e(this.$(".txg-mute"),"click",l=>{let c=this.sound.toggle();Zr("sound",!c),l.currentTarget.textContent=c?"Sound off":"Sound on"}),e(this.$(".txg-full"),"click",()=>document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?.()),e(this.$(".txg-exit"),"click",()=>{document.fullscreenElement&&document.exitFullscreen(),this.cfg.onExit?.()});let a=this.$(".txg-view"),o=null;e(a,"pointerdown",l=>{if(this.replay){this.endReplay();return}if(this.intro){this.endTour();return}this.cam==="free"&&(o=[l.clientX,l.clientY])}),e(window,"pointermove",l=>{if(!o)return;let c=this.freeCam;c.a-=(l.clientX-o[0])*.006,c.e=ve(c.e+(l.clientY-o[1])*.005,.06,1.45),o=[l.clientX,l.clientY]}),e(window,"pointerup",()=>o=null),e(a,"wheel",l=>{this.cam==="free"&&(l.preventDefault(),this.freeCam.d=ve(this.freeCam.d*(1+Math.sign(l.deltaY)*.1),5,70))},{passive:!1}),this.setCam(this.cam)}setCam(t){this.cam=t,this.$("[data-camsel]").value=t==="play"?"tv":t,this.endCine(),this.match&&this.snap()}help(t="keys"){let e=this.paused;e||this.toggle(),Vo(t,()=>{this.dead||(!e&&this.paused&&this.toggle(),this.apply())})}apply(){let t=this.set=os(),e=this.$,n=(i,r)=>e(i)?.classList.toggle("off",!r);this.held=null,n(".txg-radar",t.map),n(".txg-feed",t.feed),this.sound.muted===t.sound&&(this.sound.toggle(),e(".txg-mute").textContent=t.sound?"Sound on":"Sound off"),this.quality(t.quality==="auto"?this.q??0:{high:0,low:5}[t.quality])}toggle(){this.paused=!this.paused,this.$(".txg-pause").textContent=this.paused?"Resume":"Pause"}attacking(){let t=this.match,e=t.ball,n=t.control.team;return!!t.control.setPiece||(t.phase==="dead"&&!e.owner&&t.dead?t.dead.team===n:e.owner?e.owner.team===n:e.target?e.target.team===n:e.last?.team===n)}acts(){return ls[this.set.controls][this.attacking()?"att":"def"]}keyDown(t){t=Uh[t]||t,this.keys[t]=!0;let e=this.acts().find(n=>n.code===t);e&&this.press(e.act)}keyUp(t){t=Uh[t]||t,this.keys[t]=!1;let e=this.held&&ls[this.set.controls].att.find(n=>n.code===t);e&&this.letGo(e.act)}press(t){let e=this.match.control;this.did=t,t==="switch"?this.match.switchPlayer():t==="skill"||t==="tackle"||t==="slide"?e[t]=!0:t in{pass:1,shoot:1,through:1,lob:1,finesse:1}&&(this.held={k:t,t:performance.now()})}power(){return this.held?ve((performance.now()-this.held.t)/850,.05,1):0}letGo(t){let e=this.match?.control,n=this.held;if(!e||!n||n.k!==t)return;let i=this.power();t==="shoot"&&this.set.controls==="easy"&&(i=.45+.35*i),this.held=null,t==="shoot"||t==="finesse"?e.shot={power:i,how:t==="finesse"?"finesse":"power"}:e.kick={kind:t,power:Math.max(0,i-.15)/.85}}input(){let t=this.match.control;if(!t)return;let e=this.keys,n=(e.ArrowRight||e.KeyD?1:0)-(e.ArrowLeft||e.KeyA?1:0),i=(e.ArrowDown||e.KeyS?1:0)-(e.ArrowUp||e.KeyW?1:0),r=this.acts(),a=c=>r.some(h=>h.act===c&&e[h.code]),o=navigator.getGamepads?.()[0];if(o){Math.hypot(o.axes[0],o.axes[1])>.22&&(n=o.axes[0],i=o.axes[1]);let c=this.pad=this.pad||{},h=this.set.controls==="easy";for(let u in Fh){let f=!!o.buttons[u]?.pressed,d=h&&u==="3"?"KeyL":Fh[u];f&&!c[u]?this.keyDown(d):!f&&c[u]&&this.keyUp(d),c[u]=f}}if(this.cam==="player"){let c=t.player,h=this.camYaw??c.yaw,u=-i,f=n;n=Math.cos(h)*u-Math.sin(h)*f,i=Math.sin(h)*u+Math.cos(h)*f}this.attacking()||(this.held=null),this.held&&performance.now()-this.held.t>1150&&this.letGo(this.held.k),t.x=n,t.z=i,t.sprint=a("sprint"),t.contain=a("contain"),t.second=a("second"),t.win=a("win"),t.held=this.held?.k,t.heldPower=Math.max(0,this.power()-.15)/.85}marks(){let t=this.match,e=t.control,n=t.ball,i=!!e&&!!e.player&&!this.cine?.on&&(t.phase==="live"||e.setPiece),r=t.phase==="live"&&!this.cine?.on;if(this.ring.visible=i,this.ring2.visible=this.aimDot.visible=this.passArrow.visible=!1,e&&this.padPress(),i){this.ringOn!==e.player&&(this.ringOn=e.player,this.ringT=1),this.ringT=Math.max(0,this.ringT-.05),this.ring.scale.setScalar(1+1.6*this.ringT**2);let g=e.player.model.root.position;this.ring.position.set(g.x,.02,g.z)}let a=n.owner,o=!a&&n.shot&&!n.shot.done?n.shot.p:null,l=a?.act&&!a.act.done?a.act:null,c=i?e.player:null,h=null,u=null,f=i&&this.held&&(this.held.k==="shoot"||this.held.k==="finesse");if(f){let g=t.teams[e.team];u=e.setPiece?{tz:(Math.abs(e.z)>.15?Math.sign(e.z):0)*3.66*(.55+.32*Math.min(1,Math.abs(e.z))),ty:.3+this.power()*2}:t.shotAim(c,g,{power:this.power(),how:this.held.k}),u.x=g.side*(52.5-.1),Math.abs(c.x-u.x)>40&&(u=null)}else r&&l?.kind==="shot"&&l.look?u={x:l.look.x,tz:l.look.z,ty:0}:i&&e.aim&&this.attacking()?h=e.aim:r&&(h=a?a.turnTo?.o.to||l?.foot&&n.passTo||null:n.target&&n.passFrom?.team===n.target.team?n.target:null);let d=a||(h&&i&&h===e.aim?c:null),p=g=>g.model.root.position;if(u&&d&&(this.point(p(d),u.x,u.tz,.2,"#ffd83d"),f&&(this.aimDot.visible=!0,this.aimDot.position.set(u.x,u.ty,u.tz))),h){let g=p(h);this.ring2.visible=!0,this.ring2.position.set(g.x,.02,g.z),this.point(d?p(d):{x:this.bx,z:this.bz},g.x,g.z,.75,"#ffffff")}this.names([c&&[c,"me"],r&&(a||o)&&(a||o)!==c&&[a||o,"has"],r&&h&&h!==c&&h!==a&&[h,"to"]])}point(t,e,n,i,r){let a=e-t.x,o=n-t.z,l=Math.hypot(a,o),c=l-.6-i;if(c<.7)return;let h=this.passArrow,[u,f]=h.children;h.visible=!0,h.position.set(t.x+a/l*.6,.026,t.z+o/l*.6),h.rotation.set(0,-Math.atan2(o,a),0),u.scale.set(c-.5,1,1),u.position.x=(c-.5)/2,f.position.x=c-.5,u.material.color.set(r)}names(t){let e=this.tags||(this.tags=[...this.root.querySelectorAll(".txg-nm")]),n=this.v3||(this.v3=new D),i=e[0].parentElement.clientWidth,r=e[0].parentElement.clientHeight;e.forEach((a,o)=>{let[l,c]=this.set.names&&this.cam!=="top"&&!this.intro&&t[o]||[],h=!!l&&l.model.root.visible;if(h&&(n.copy(l.model.root.position),n.y=2.12*l.model.scale,n.project(this.camera),h=n.z<1&&Math.abs(n.x)<1&&Math.abs(n.y)<1),!h){a.on!==0&&(a.on=0,a.style.opacity=0);return}(a.who!==l||a.kind!==c)&&(a.who=l,a.kind=c,a.className=`txg-nm ${c}`,a.firstChild.textContent=l.name,a.style.setProperty("--c",this.colours[l.team])),a.on!==1&&(a.on=1,a.style.opacity=1);let u=(n.x+1)/2*i,f=(1-n.y)/2*r;for(let d of e.slice(0,o))d.on&&Math.abs(d.X-u)<95&&Math.abs(d.Y-f)<30&&(f=d.Y-33);a.X=u,a.Y=f,a.style.transform=`translate(${u}px,${f}px)`})}showStats(){let t=this.$(".txg-stats");if(t.hidden){this.wasPaused=this.paused,this.paused||this.toggle(),t.hidden=!1;let n=this.cfg.clubs;t.innerHTML=`<div class="rep"><header><h2>${gt(n[0])} ${this.match.score[0]}-${this.match.score[1]} ${gt(n[1])}, ${Math.max(1,this.match.minute)}'</h2><button data-x>Back to the match</button></header><div class="live"><section class="card"><div class="key"><span style="--c:${zo}">${gt(n[0])}</span><span style="--c:${Uo}">${gt(n[1])}</span></div>${Oo(this.match)}</section><section class="card"><div class="stt"></div><div class="ppg"></div></section></div></div>`;let i=t.querySelector(".ppg");Fo(t.querySelector(".stt"),this.match,n,(r,a)=>No(i,this.match,n,r,a)),cs(t),t.querySelector("[data-x]").onclick=()=>this.showStats(),t.querySelector("[data-x]").focus()}else t.hidden=!0,t.innerHTML="",!this.wasPaused&&this.paused&&this.toggle()}skip(){this.match.phase!=="over"&&(this.endReplay(),this.endTour(),this.match.control=null,this.match.finish(),this.match.emit("skipped"),this.match.outbox.length=0,this.hud(),this.finished())}resize(){let t=this.$(".txg-view");if(!t||!this.renderer)return;let e=Math.max(320,t.clientWidth),n=Math.max(200,t.clientHeight);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.fov+=.001}dispose(){this.dead=!0,cancelAnimationFrame(this.raf),this.offs?.forEach(t=>t()),this.ro?.disconnect(),this.sound?.stop(),this.models?.forEach(t=>t.dispose()),this.ref?.dispose(),this.post?.dispose(),this.scene?.traverse(t=>{t.geometry?.dispose?.(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose?.(),e.dispose?.()})}),this.renderer?.dispose(),this.renderer?.forceContextLoss?.(),this.root.innerHTML=""}};Object.assign(Qr.prototype,Rd,Ed);function my(s,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=parseInt(s.shirt.slice(1,3),16)*.3+parseInt(s.shirt.slice(3,5),16)*.59+parseInt(s.shirt.slice(5,7),16)*.11>150;n.beginPath(),n.arc(48,48,43,0,7),n.fillStyle=s.shirt,n.fill(),n.lineWidth=6,n.strokeStyle=i?"#0f172a":"#ffffff",n.stroke(),n.fillStyle=i?"#0f172a":"#ffffff",n.font="800 48px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(t,48,51);let r=new $n(e);r.colorSpace=Re;let a=new _t(new xe(2.9,2.9),new we({map:r,transparent:!0,depthTest:!1,toneMapped:!1,fog:!1}));return a.rotation.x=-Math.PI/2,a.renderOrder=5,a.visible=!1,a}var Bh=()=>new Promise(s=>setTimeout(s,0)),Pd=s=>{let t=[],e=Math.exp(-s);for(let n=0;n<9;n++)t.push(e),e*=s/(n+1);return t};function rr(s,t,e,n){let i=(o,l)=>{let c=Pd(Math.max(1e-4,s[0]*(1-l))),h=Pd(Math.max(1e-4,s[1]*(1-l))),u=[0,0,0];for(let f=0;f<9;f++)for(let d=0;d<9;d++){let p=o[0]+f-o[1]-d;u[p>0?0:p<0?2:1]+=c[f]*h[d]}return u},r=i(t,e);if(n){let o=i([0,0],0);r=r.map((l,c)=>l*(n[c]/o[c])**(1-e))}let a=r[0]+r[1]+r[2];return r.map(o=>o/a)}function gy(s){let t={"Your XI":"YOU","Man City":"MCI","Man United":"MUN","Aston Villa":"AVL","Crystal Palace":"CRY","Nott'm Forest":"NFO","Real Madrid":"RMA","Real Betis":"BET","Real Sociedad":"RSO","AC Milan":"MIL","Bayer Leverkusen":"B04","Borussia Dortmund":"BVB","Bayern M\xFCnchen":"FCB","Union Berlin":"FCU"},e=n=>gt(t[n]||n.replace(/^(FC|RC|SC|SV|CA|VfB|TSG|RB|1\. FC|1\. FSV)\s/,"").slice(0,3).toUpperCase());return`<div class="txg-view"><div class="txg-load"><b>${gt(s.clubs[0])} v ${gt(s.clubs[1])}</b><p>Starting</p></div><div class="txg-wipe"></div><div class="txg-tour"></div>
  <div class="txg-top"><div class="txg-score"><span class="tm h">${e(s.clubs[0])}<u class="txg-rc h" data-n="0"></u></span><b class="txg-s0">0</b><i>-</i><b class="txg-s1">0</b><span class="tm a"><u class="txg-rc a" data-n="0"></u>${e(s.clubs[1])}</span><em class="txg-min">1'</em></div><div class="txg-odds" title="Live chance: home win, draw, away win"><u class="h"></u><u class="d"></u><u class="a"></u></div></div>
  <div class="txg-nm" aria-hidden="true"><b></b></div><div class="txg-nm" aria-hidden="true"><b></b></div><div class="txg-nm" aria-hidden="true"><b></b></div><div class="txg-feed" aria-live="polite"></div><div class="txg-flash"></div><div class="txg-goal"></div><div class="txg-book"></div><div class="txg-replay" hidden></div><div class="txg-ft"></div>
  <div class="txg-bl"><div class="txg-card"></div><div class="txg-bar" title="Energy left"><div class="txg-sta"></div></div></div><canvas class="txg-radar" width="320" height="216" aria-label="Map of the pitch"></canvas>
  ${s.side!=null?'<div class="txg-pad"></div><div class="txg-tip" role="status"></div>':""}<div class="txg-stats" hidden></div></div>
  <div class="txg-ctl" inert><div><label>Camera <select data-camsel>${[["tv","TV"],["close","Pitchside"],["player","Behind the player"],["top","From above"],["free","Free (drag)"]].map(([n,i])=>`<option value="${n}">${i}</option>`).join("")}</select></label><label>Weather <select data-sky>${Object.entries(Nh).map(([n,i])=>`<option value="${n}" ${n===(s.weather||"clear")?"selected":""}>${i}</option>`).join("")}</select></label><span role="group" aria-label="Speed">${[1,2,4].map(n=>`<button data-spd="${n}" class="${n===1?"on":""}">${n}x</button>`).join("")}</span></div><div><button class="txg-pause">Pause</button><button data-stats>Statistics</button><button class="txg-skip">Skip to end</button><button class="txg-mute">Sound on</button><button data-help>Settings</button><button class="txg-full">Full screen</button><button class="txg-exit">Leave match</button><span class="txg-fps" title="Frames per second"></span></div></div>`}var ta={c:.253,home:.198,slope:.055},Vh=(s,t)=>{let e=s.filter(t);return e.reduce((n,i)=>n+i.r,0)/e.length};function Dd(s,t){let e=mi[t],n=s.map((i,r)=>({r:i.ovr+Math.min(0,aa(i,e.labels[r])),c:e.cats[r]}));return{att:Vh(n,i=>i.c==="MID"||i.c==="FWD"),def:Vh(n,i=>i.c==="DEF"||i.c==="GK"),ovr:Vh(n,()=>!0)}}var Wh=(s,t)=>[Math.exp(ta.c+ta.home+ta.slope*(s.att-t.def)),Math.exp(ta.c+ta.slope*(t.att-s.def))];function kd(s,t=Math.random){let e=Math.exp(-s),n=0,i=t();for(;i>e;)n++,i*=t();return n}function zd(s,t=Math.random){let e=s.map(a=>({...a,w:0,d:0,l:0,gf:0,ga:0,pts:0})),n=[],i=(a,o,l)=>{a.gf+=o,a.ga+=l,o>l?(a.w++,a.pts+=3):o===l?(a.d++,a.pts++):a.l++};for(let a=0;a<e.length;a++)for(let o=0;o<e.length;o++)if(a!==o){let l=Wh(e[a],e[o]),c=[kd(l[0],t),kd(l[1],t)];i(e[a],c[0],c[1]),i(e[o],c[1],c[0]),(!a||!o)&&n.push({home:!a,opp:e[a||o].name,gf:c[a?1:0],ga:c[a?0:1]})}for(let a=n.length-1;a>0;a--){let o=Math.floor(t()*(a+1));[n[a],n[o]]=[n[o],n[a]]}let r=[...e].sort((a,o)=>o.pts-a.pts||o.gf-o.ga-(a.gf-a.ga)||o.gf-a.gf);return{me:e[0],pos:r.indexOf(e[0])+1,table:r,games:n}}var Gh={Easy:[3,!0],Normal:[1,!0],Hard:[0,!1]};function Ud(s,t,e){let n={league:"England",formation:"4-3-3",level:"Normal"},i=null,r=!1,a=()=>mi[n.formation],o=(y,v,S)=>`<button data-set="${y}" data-v="${v}" class="${v===S?"on":""}">${v}</button>`,l=()=>{i={xi:Array(11).fill(null)},s.innerHTML=`<div class="dr two"><section class="card"><h2>Build a team that never loses</h2><p class="lead">Spin the wheel, take one player from the club it lands on, and repeat until your team is full. Then see if it can go unbeaten.</p><h3>League</h3><div class="opts">${["England","Spain","Italy","Germany","All four"].map(y=>o("league",y,n.league)).join("")}</div><h3>Formation</h3><div class="opts">${Object.keys(mi).map(y=>o("formation",y,n.formation)).join("")}</div><h3>Difficulty</h3><div class="opts">${Object.keys(Gh).map(y=>o("level",y,n.level)).join("")}</div><p class="sub">${{Easy:"Three re-spins.",Normal:"One re-spin.",Hard:"No re-spins, ratings hidden until the end."}[n.level]}</p><button class="btn big" data-start>Start draft</button></section><section class="card">${d()}</section></div>`,s.querySelectorAll("[data-set]").forEach(y=>y.onclick=()=>{n[y.dataset.set]=y.dataset.v,l()}),s.querySelector("[data-start]").onclick=()=>{i={xi:Array(11).fill(null),respin:Gh[n.level][0],show:Gh[n.level][1],club:null,used:new Set},p()}},c=()=>n.league==="All four"?Object.keys(t.clubs):t.leagueClubs(n.league),h=()=>a().labels.map((y,v)=>i.xi[v]?-1:v).filter(y=>y>=0),u=y=>h().map(v=>[v,aa(y,a().labels[v])]).filter(v=>v[1]>-9).sort((v,S)=>S[1]-v[1]),f=y=>t.clubs[y].players.filter(v=>!i.used.has(v.id)&&u(v).length),d=()=>`<div class="dp">${a().coords.map(([y,v],S)=>{let M=i.xi[S];return`<div class="${M?"full":""}" style="left:${v}%;top:${96-y*1.12}%"><b>${M?i.show||i.done?M.ovr:"?":a().labels[S]}</b><span>${M?gt(M.name):""}</span></div>`}).join("")}</div>`;async function p(){if(r)return;r=!0;let y=c().filter(T=>f(T).length),v=y[Math.floor(Math.random()*y.length)];g('<div class="reel" aria-live="polite"><span></span></div>');let S=s.querySelector(".reel span");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let T=0;T<16;T++){let R=y[Math.floor(Math.random()*y.length)];if(S.textContent=R,S.style.setProperty("--c",Xn(Nn(R))),await new Promise(w=>setTimeout(w,40+T*T*.9)),!S.isConnected){r=!1;return}}i.club=v,r=!1,m()}function g(y){s.innerHTML=`<div class="dr two"><section class="card"><h3>Your XI <small>${11-h().length} of 11</small></h3>${d()}</section><section class="card side">${y}</section></div>`}function m(){let y=i.club,v=Xn(Nn(y)),S=f(y);g(`<div class="clb" style="--c:${v};--ct:${dn(v)}"><h2>${gt(y)}</h2><button data-re ${i.respin?"":"disabled"}>Spin again (${i.respin} left)</button></div><p class="sub">Pick one player. The buttons show where he fits.</p><div class="plist">${S.map(M=>`<div class="pl"><b class="o">${i.show?M.ovr:"?"}</b><div><strong>${gt(M.name)}</strong><small>${M.pos}${M.alt.length?", "+M.alt.join(", "):""}${M.styles.length?`. ${M.styles.slice(0,2).map(T=>gt(T.name)).join(", ")}`:""}</small></div><span>${u(M).slice(0,3).map(([T])=>`<button data-p="${M.id}" data-i="${T}">${a().labels[T]}</button>`).join("")}</span></div>`).join("")}</div>`),s.querySelector("[data-re]").onclick=()=>{i.respin--,p()},s.querySelectorAll("[data-p]").forEach(M=>M.onclick=()=>{let T=t.byId.get(M.dataset.p);i.xi[+M.dataset.i]=T,i.used.add(T.id),h().length?p():x()})}function x(){i.done=!0;let y=Dd(i.xi,n.formation);g(`<h2>Your team is ready</h2><div class="kpi"><div><b>${y.att.toFixed(0)}</b>Attack and midfield</div><div><b>${y.def.toFixed(0)}</b>Defence and keeper</div></div><p class="sub">Next: every club in the league plays every other club home and away. Your team replaces the weakest club.</p><button class="btn" data-sim>Play the season</button> <button class="link" data-new>Start again</button>`),s.querySelector("[data-sim]").onclick=()=>_(y),s.querySelector("[data-new]").onclick=l}function _(y){let v=n.league==="All four"?"England":n.league,S=t.leagueClubs(v).map(P=>({name:P,...Dd(t.lineup(P,"4-3-3"),"4-3-3")})).sort((P,j)=>j.ovr-P.ovr).slice(0,-1),M=[{name:"Your XI",...y},...S],T=zd(M),R=500,w=Array.from({length:R},()=>zd(M)),b=T.me,I=T.games.length,C=P=>{let j=w.filter(P).length;return j===0?`<${(100/R).toFixed(1)}%`:(100*j/R).toFixed(j<R/20?1:0)+"%"},k=w.map(P=>P.me.pts).sort((P,j)=>P-j),N=i.xi.map((P,j)=>({p:P,w:{GK:0,DEF:.12,MID:.55,FWD:1.5}[a().cats[j]]*(P.a.fin/75)**3})),G=N.reduce((P,j)=>P+j.w,0),z=new Map;for(let P=0;P<b.gf;P++){let j=Math.random()*G,it=N.find(ft=>(j-=ft.w)<=0)||N[10];z.set(it.p,(z.get(it.p)||0)+1)}let H=b.l===0&&b.d===0?"A perfect season. Every game won.":b.l===0?"Unbeaten. The record books will remember this team.":T.pos===1?"Champions.":T.pos<=4?"A Champions League place.":T.pos>M.length-3?"Relegated.":"A mid-table season.";s.innerHTML=`<div class="dr"><section class="card hero2"><div class="rec">${b.w}-${b.d}-${b.l}</div><h2>${H}</h2><p>${b.pts} points, ${T.pos}${["th","st","nd","rd"][T.pos%10<4&&~~(T.pos%100/10)!==1?T.pos%10:0]} place, ${b.gf} scored, ${b.ga} conceded in ${I} games.</p><button class="btn" data-again>Play the season again</button> <button class="link" data-new>New draft</button></section>
    <div class="two"><section class="card"><h3>Is that what this team is worth?</h3><p class="sub">The same season played ${R} times.</p><div class="kpi"><div><b>${k[R/2]}</b>typical points</div><div><b>${k[R*.1]}-${k[R*.9]}</b>usual range</div><div><b>${C(P=>P.pos===1)}</b>win the league</div><div><b>${C(P=>P.me.l===0)}</b>go unbeaten</div><div><b>${C(P=>P.me.w===I)}</b>win all ${I}</div></div><p class="sub">Goals come from squad ratings and chance. A one-point gap between attack and defence changes expected goals by about 5%.</p><h3>Top scorers</h3><ol class="sco">${[...z].sort((P,j)=>j[1]-P[1]).slice(0,5).map(([P,j])=>`<li>${gt(P.name)} <b>${j}</b></li>`).join("")}</ol></section>
    <section class="card"><h3>Final table</h3><div class="tw"><table><thead><tr><th>#</th><th>Club</th><th>W-D-L</th><th>GD</th><th>Pts</th></tr></thead><tbody>${T.table.map((P,j)=>`<tr class="${P===b?"on":""}"><td>${j+1}</td><td>${gt(P.name)}</td><td>${P.w}-${P.d}-${P.l}</td><td>${P.gf-P.ga>0?"+":""}${P.gf-P.ga}</td><td><b>${P.pts}</b></td></tr>`).join("")}</tbody></table></div></section></div>
    <section class="card"><h3>Every game</h3><p class="sub">Choose any fixture to play it as a 3D match. It is a new match, so the score can be different.</p><div class="games">${T.games.map((P,j)=>`<button data-g="${j}" ><span class="wdl ${P.gf>P.ga?"W":P.gf===P.ga?"D":"L"}">${P.gf>P.ga?"W":P.gf===P.ga?"D":"L"}</span><b>${P.gf}-${P.ga}</b><span class="o">${gt(P.opp)} (${P.home?"H":"A"})</span></button>`).join("")}</div></section></div>`,s.querySelector("[data-again]").onclick=()=>_(y),s.querySelector("[data-new]").onclick=l,s.querySelectorAll("[data-g]").forEach(P=>P.onclick=()=>{let j=T.games[+P.dataset.g],it=M.find(Pt=>Pt.name===j.opp),ft=j.home?Wh(y,it):Wh(it,y);e({xi:i.xi,formation:n.formation,opp:j.opp,home:j.home,lam:ft})}),s.scrollIntoView({block:"start"})}l()}var ea={c:-.215,home:.07,att:.066,def:-.012,gk:-.032},xy=.36,vy={"4-3-3":.005,"4-2-3-1":.088,"3-4-2-1":.004,"4-4-2":-.122,"3-5-2":.025},yy={"4-3-3":.074,"4-2-3-1":.099,"3-4-2-1":-.069,"4-4-2":-.149,"3-5-2":.045},$h=(s,t)=>{let e=s.filter(n=>t(n.slot.cat));return e.reduce((n,i)=>n+i.ovr,0)/e.length};function Fd(s,t,e,n){let i=(r,a,o,l)=>{let c=ea.c+ea.home*l+ea.att*($h(a.players,h=>h==="MID"||h==="FWD")-78)+ea.def*($h(o.players,h=>h==="DEF")-78)+ea.gk*($h(o.players,h=>h==="GK")-80)+(vy[a.formation]??0)+(yy[o.formation]??0);return Math.max(-2.6,Math.min(2.6,(Math.log(r)-c)/xy))};return[i(s,e,n,1),i(t,n,e,0)]}var $o=class extends cn{constructor(){super();let t=new yn;t.deleteAttribute("uv");let e=new Ee({side:ke}),n=new Ee,i=new ho(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new _t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new _t(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new _t(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new _t(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new _t(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new _t(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new _t(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new _t(t,ar(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new _t(t,ar(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let p=new _t(t,ar(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new _t(t,ar(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new _t(t,ar(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let x=new _t(t,ar(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ar(s){let t=new we;return t.color.setScalar(s),t}var _y=s=>.8+.52*s-.0156*s*s,Xh=class{async start(){let t=this.r=new Vs({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.toneMapping=Nr,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=ih,this.el=t.domElement;let e=this.scene=new cn;e.environment=new Ti(t).fromScene(new $o,.04).texture,e.environmentIntensity=.5,e.add(new $s("#eaf2ff","#8a8f96",.9));let n=this.key=new Zi("#fff4e2",3.1),i=this.rim=new Zi("#dfeaff",2.2);return n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-1.6,right:1.6,top:2.2,bottom:-1}),n.shadow.bias=-6e-4,n.shadow.normalBias=.02,e.add(n,n.target,i,i.target),this.floor=new _t(new Ri(3,48),new ao({opacity:.3})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,e.add(this.floor),this.cam=new Ce(20,1,.1,40),this.kit=await Hh(t),this}dress(t,e,n){this.m&&(this.scene.remove(this.m.root),this.m.dispose());let i=t.pos==="GK",r=n||Nn(t.club),a=i?Yr(r,r,0):r,o=To(t,i,a);this.m=this.kit.createPlayer(o,Xr({...a,boots:o.boots,boots2:o.boots2},t.name,e,this.kit.clothAO)),this.scene.add(this.m.root),this.x=0,this.v=0,this.ph=.1,this.hands=i,this.h=(t.h||181)/100;for(let l=0;l<20;l++)this.step(.05,0)}step(t,e){this.v+=(e-this.v)*Math.min(1,t*5),this.x+=this.v*t,this.ph=(this.ph+this.v*t/_y(this.v))%1;let n=this.m;n.root.position.set(this.x,0,0),n.root.rotation.y=Math.PI/2,n.update({x:this.x,z:0,yaw:Math.PI/2,phase:this.ph,speed:this.v,moveYaw:0,look:this.look||0,dt:t})}pose(t,e){this.m.root.position.set(this.x=0,0,0),this.m.v=t;for(let n=0;n<40;n++)this.m.update({phase:e,speed:t,moveYaw:0,look:this.look||0,dt:.05})}draw(t,e,n,{fov:i=20,y:r=.93,fill:a=1.22,sun:o=5}={}){let l=this.r,c=n,h=Math.max(this.h,1.8)*a,u=h/2/Math.tan(i*Math.PI/360),f=this.cam;(this.el.width!==t||this.el.height!==e)&&l.setSize(t,e,!1),f.fov=i,f.aspect=t/e,f.updateProjectionMatrix(),f.position.set(this.x+Math.cos(c)*u,r+.12,Math.sin(c)*u),f.lookAt(this.x,r,0),this.floor.position.set(this.x,.002,0);for(let[d,p,g,m]of[[this.key,.7,o,o>9?2.4:4],[this.rim,Math.PI+.5,3,4]])d.position.set(this.x+Math.cos(c+p)*m,g,Math.sin(c+p)*m),d.target.position.set(this.x,.9,0);l.render(this.scene,f)}},Nd=null,Xo=()=>Nd||=new Xh().start().catch(s=>{throw Nd=null,s});var My=["Pace","Shooting","Passing","Dribbling","Defending","Physical"],by=["Diving","Handling","Kicking","Reflexes","Speed","Positioning"],wy={Pace:{acc:"Acceleration",pac:"Sprint speed"},Shooting:{fin:"Finishing",pos:"Movement in the box",shp:"Shot power",lng:"Long shots",pen:"Penalties"},Passing:{pas:"Short passing",lpa:"Long passing",vis:"Vision",crs:"Crossing",crv:"Curve",fk:"Free kicks"},Dribbling:{dri:"Dribbling",ctl:"Ball control",agi:"Agility",bal:"Balance",rea:"Reactions",com:"Composure"},Defending:{tck:"Tackling",int:"Interceptions",awr:"Awareness",hea:"Heading"},Physical:{str:"Strength",sta:"Stamina",jmp:"Jumping",agg:"Aggression"}},Sy={Goalkeeping:{gkDiv:"Diving",gkHan:"Handling",gkRef:"Reflexes",gkPos:"Positioning",gkKic:"Kicking"},"With the ball":{pas:"Short passing",lpa:"Long passing",ctl:"Ball control",com:"Composure"},Physical:{acc:"Acceleration",jmp:"Jumping",str:"Strength",rea:"Reactions"}},or={GK:"goalkeepers",CB:"centre-backs",LB:"full-backs",RB:"full-backs",LWB:"full-backs",RWB:"full-backs",CDM:"holding midfielders",CM:"central midfielders",CAM:"attacking midfielders",LM:"wide players",RM:"wide players",LW:"wide players",RW:"wide players",ST:"strikers",CF:"strikers"},Pi={GK:"Goalkeeper",LB:"Left-back",RB:"Right-back",CB:"Centre-back",LCB:"Left centre-back",RCB:"Right centre-back",LWB:"Left wing-back",RWB:"Right wing-back",CDM:"Holding midfielder",LDM:"Holding midfielder, left",RDM:"Holding midfielder, right",CM:"Central midfielder",LCM:"Central midfielder, left",RCM:"Central midfielder, right",CAM:"Attacking midfielder",LAM:"Attacking midfielder, left",RAM:"Attacking midfielder, right",LM:"Left midfielder",RM:"Right midfielder",LW:"Left winger",RW:"Right winger",ST:"Striker",LS:"Striker, left",RS:"Striker, right",CF:"Second striker"},Ey=(s,t)=>[...s.byId.values()].filter(e=>or[e.pos]===or[t.pos]&&s.clubs[e.club].league===s.clubs[t.club].league);function Od(s,t,e){let n=s.length-1;return n<1?50:Math.round(100*s.filter(i=>e(i)<t).length/n)}function Ty(s,t,e){let i=(a,o,l=92)=>{let c=o/6*2*Math.PI-Math.PI/2;return[Math.cos(c)*l*a/100,Math.sin(c)*l*a/100]},r=a=>a.map((o,l)=>i(o,l).map(c=>c.toFixed(1)).join()).join(" ");return`<svg viewBox="-150 -118 300 236" role="img" aria-label="Six main ratings">${[25,50,75,100].map(a=>`<polygon points="${r(Array(6).fill(a))}" class="g"/>`).join("")}${e?`<polygon points="${r(e)}" class="b"/>`:""}<polygon points="${r(t)}" class="a"/>${s.map((a,o)=>{let[l,c]=i(100,o,105);return`<text x="${l.toFixed(1)}" y="${(c+4).toFixed(1)}" text-anchor="${Math.abs(l)<5?"middle":l>0?"start":"end"}">${a}</text>`}).join("")}</svg>`}function Bd(s){let t=s.i,e="main",n=null,i=.55,r="stand",a=0,o=!0,l=null,c=0,h=null,u=document.createElement("dialog");u.className="ply",document.body.append(u);let f=S=>u.querySelector(S),d=()=>u.close();u.onclose=()=>{o=!1,cancelAnimationFrame(a),u.remove()},u.onclick=S=>{S.target===u&&d()},u.onkeydown=S=>{/SELECT|INPUT/.test(S.target.tagName)||(S.key==="ArrowRight"&&p(1),S.key==="ArrowLeft"&&p(-1))};let p=S=>{t=(t+S+s.list.length)%s.list.length,n=null,m(),y()},g=(S,M)=>`<span role="img" aria-label="${S} out of 5">${"\u2605".repeat(S)}<i>${"\u2605".repeat(5-S)}</i></span>`;function m(S){let{p:M,slot:T,kit:R}=s.list[t],w=R||Nn(M.club),b=M.pos==="GK",I=b?Sy:wy,C=b?by:My,k=Ey(s.db,M),N=X=>k.reduce((lt,Ut)=>lt+Ut.a[X],0)/k.length,G=M.dob?Math.floor((Date.now()-new Date(M.dob))/315576e5):null,z=Xn(w),H=n&&s.db.byId.get(n),P=S?f(".ply-b").scrollTop:0,j=Object.values(I).flatMap(Object.entries).map(([X,lt])=>({n:lt,v:M.a[X],b:Od(k,M.a[X],Ut=>Ut.a[X])})),it=[...j].sort((X,lt)=>lt.b-X.b||lt.v-X.v),ft=Eo(M),Pt=(X,lt,Ut,U)=>{let le=X==="skin"||X==="colour";return`<div class="lk"><span>${Ut}</span>${fd[X].map(Nt=>`<button data-look="${lt}" data-v="${Nt}" aria-pressed="${ft[lt]===Nt}" ${le?`class="sw" style="background:${Ah[Nt]}" aria-label="${U(Nt)}"`:""}>${le?"":U(Nt)}</button>`).join("")}</div>`};u.setAttribute("aria-label",M.full),u.style.cssText=`--n:${M.name.length};--c:${z};--ct:${dn(z)}`;let jt=Pi[M.pos]+(T&&!Pi[T].startsWith(Pi[M.pos])&&!Pi[T].endsWith(Pi[M.pos].toLowerCase())?`, plays here as ${Pi[T].toLowerCase()}`:""),Z=X=>X[0].toLowerCase()+X.slice(1),J=or[M.pos].replace(/s$/,""),dt=X=>`<b class="${X>=80?"r1":X>=70?"r2":X>=60?"r3":"r4"}">${X}</b>`,Y=s.list.filter(X=>X.p.pos==="GK"===b&&X.p!==M),at=s.onSwap?s.list.map((X,lt)=>({...X,q:lt})).filter(X=>X.q!==t&&X.side===s.list[t].side):[],pt={main:()=>`<div class="six6">${C.map((X,lt)=>`<div>${dt(M.face[lt])}${X}</div>`).join("")}</div>
        <dl class="facts">${[["Age",G],["Height",M.h&&`${M.h} cm`],["Country",M.nat&&gt(M.nat)],["Strong foot",M.foot==="L"?"Left":"Right"],["Weak foot",g(M.wf)],["Skill moves",g(M.sm)],["Also plays",M.alt.map(X=>Pi[X]||X).join(", ")]].filter(X=>X[1]).map(([X,lt])=>`<div><dt>${X}</dt><dd>${lt}</dd></div>`).join("")}</dl>
        <div class="good"><section><h3>Strong points</h3><ul>${it.slice(0,3).map(X=>`<li>${dt(X.v)}${X.n}</li>`).join("")}</ul></section><section><h3>Weak points</h3><ul>${it.slice(-3).reverse().map(X=>`<li>${dt(X.v)}${X.n}</li>`).join("")}</ul></section></div>
        <p class="lead">${it[0].b>99?`No other ${J} in his league is better at ${Z(it[0].n)}.`:`He is better at ${Z(it[0].n)} than ${it[0].b}% of the ${or[M.pos]} in his league.`}</p>${M.est?'<p class="note">He is not in the ratings file yet. These numbers are the average for his position at this club.</p>':""}`,all:()=>`<div class="grp">${Object.entries(I).map(([X,lt])=>`<section><h3>${X}</h3>${Object.entries(lt).map(([Ut,U])=>`<div class="ab" data-tip="Better than ${Od(k,M.a[Ut],le=>le.a[Ut])}% of ${or[M.pos]} in his league"><span>${U}</span>${dt(M.a[Ut])}<div><i style="width:${M.a[Ut]}%"></i><u style="left:${N(Ut).toFixed(1)}%"></u></div></div>`).join("")}</section>`).join("")}</div><p class="note">The small mark on each bar is the average of the ${or[M.pos]} in his league.</p>`,styles:()=>M.styles.length?`<ul class="psl">${M.styles.map(X=>`<li class="${X.plus?"plus":""}"><b>${gt(X.name)}${X.plus?"+":""}</b>${gt(X.text)}</li>`).join("")}</ul>${M.styles.some(X=>X.plus)?'<p class="note">A plus means he is one of the best at it.</p>':""}`:'<p class="lead">He has no special play styles.</p>',cmp:()=>`<label class="field">Compare with<select class="sel" data-cmp><option value="">Choose a player</option>${Y.map(X=>`<option value="${X.p.id}" ${n===X.p.id?"selected":""}>${gt(X.p.name)} (${X.p.club})</option>`).join("")}</select></label><div class="cmp">${Ty(C,M.face,H?.face)}${H?`<div class="vs"><div><span></span><b>${gt(M.name)}</b><b>${gt(H.name)}</b></div>${[["Overall",M.ovr,H.ovr],...C.map((X,lt)=>[X,M.face[lt],H.face[lt]])].map(([X,lt,Ut])=>`<div><span>${X}</span><b class="${lt>=Ut?"w":""}">${lt}</b><b class="${Ut>=lt?"w":""}">${Ut}</b></div>`).join("")}</div>`:""}</div>`,swap:()=>`<p class="lead">Who should take his place? They change positions, and the prediction updates.</p><ul class="mates">${at.map(X=>`<li><button data-swap="${X.q}">${dt(X.p.ovr)}<span>${gt(X.p.name)}<small>${Pi[X.slot]}</small></span></button></li>`).join("")}</ul>`,look:()=>`${Pt("skin",0,"Skin",X=>"Shade "+X)}${Pt("hair",1,"Hair",X=>dd[X])}${Pt("colour",2,"Hair colour",X=>({k:"Black",d:"Dark brown",m:"Brown",y:"Blond",r:"Red",g:"Grey"})[X])}${Pt("beard",3,"Beard",X=>["None","Stubble","Full"][+X])}<p class="note">This only changes how he looks in 3D on this computer.</p>`},St=[["main","Overview"],["all","All ratings"],["styles","Play styles"],["cmp","Compare"],...at.length?[["swap","Swap position"]]:[],["look","Looks"]];pt[e]||(e="main"),u.innerHTML=`<div class="ply-l"><div class="ply-n" aria-hidden="true">${gt(M.name)}</div><div class="ply-v"><p>Loading him in 3D</p></div>
      <div class="ply-o"><b>${M.ovr}</b><span>${M.pos}</span></div><div class="ply-m">${[["stand","Stand"],["run","Run"],["kick",b?"Goal kick":"Shoot"]].map(([X,lt])=>`<button data-act="${X}" aria-pressed="${X===r}">${lt}</button>`).join("")}<small>Drag to turn him</small></div></div>
    <div class="ply-r"><nav><button data-go="-1" aria-label="Previous player">\u2190</button><button data-go="1" aria-label="Next player">\u2192</button><span>${t+1} of ${s.list.length}</span><button class="btn" data-close>Close</button></nav>
      <h2>${gt(M.full)}</h2><p class="who">${gt(M.club)}. ${jt}</p><div class="tabs" role="tablist">${St.map(([X,lt])=>`<button role="tab" data-tab="${X}" aria-selected="${X===e}">${lt}</button>`).join("")}</div>
      <div class="ply-b" tabindex="-1">${pt[e]()}</div></div>`,f(".ply-b").scrollTop=P,f(".tabs [aria-selected=true]").scrollIntoView({block:"nearest",inline:"center"}),l&&_(),cs(u,u),u.querySelectorAll("[data-go]").forEach(X=>X.onclick=()=>p(+X.dataset.go)),f("[data-close]").onclick=d,u.querySelectorAll("[data-tab]").forEach(X=>X.onclick=()=>{e=X.dataset.tab,m(),f("[aria-selected=true]").focus({preventScroll:!0})}),e==="cmp"&&(f("[data-cmp]").onchange=X=>{n=X.target.value||null,m(),f("[data-cmp]").focus()}),u.querySelectorAll("[data-swap]").forEach(X=>X.onclick=()=>{d(),s.onSwap(t,+X.dataset.swap)}),u.querySelectorAll("[data-act]").forEach(X=>X.onclick=()=>{r=X.dataset.act,u.querySelectorAll("[data-act]").forEach(lt=>lt.setAttribute("aria-pressed",lt===X)),l&&(l.m.stop(.1),r==="kick"&&x())}),u.querySelectorAll("[data-look]").forEach(X=>X.onclick=()=>{let lt=Eo(M).split("");lt[+X.dataset.look]=X.dataset.v,md(M.id,lt.join("")),m(!0),y(),s.onLook?.()})}let x=()=>{let S=l.kit.clips.kickD.contact/30;l.m.play("kickD",{from:Math.max(0,S-.55),to:S+.4,rate:.9,fadeIn:.15,hold:.1,fadeOut:.4})};function _(){let S=f(".ply-v");S.replaceChildren(l.el),l.el.style.cssText="",S.onpointerdown=M=>{h={x:M.clientX,t:i},S.setPointerCapture(M.pointerId)},S.onpointermove=M=>{h&&(i=h.t+(M.clientX-h.x)*.01)},S.onpointerup=S.onpointercancel=()=>h=null}function y(){if(!l)return;let{p:S,num:M,kit:T}=s.list[t];l.look=0,l.dress(S,M,T)}let v=S=>{if(!o)return;a=requestAnimationFrame(v);let M=Math.min(.05,(S-(c||S))/1e3);c=S;let T=f(".ply-v"),R=Math.min(devicePixelRatio||1,1.5);l.step(M,r==="run"?6:0),T.clientWidth&&l.draw(Math.round(T.clientWidth*R),Math.round(T.clientHeight*R),i)};return m(),u.showModal(),f(".ply-b").focus({preventScroll:!0}),s.bodies().then(Xo).then(S=>{o&&(l=S,_(),y(),a=requestAnimationFrame(v))}).catch(S=>{console.error(S);let M=f(".ply-v p");M&&(M.textContent="3D is not available in this browser. All his numbers are on the right.")}),u}var Hd=new sa(window.TXI_PLAYERS),us=null;function Kh(){return window.TXI_BODY?Promise.resolve():new Promise((s,t)=>{let e=document.createElement("script");e.src="assets/body3d.js",e.onload=s,e.onerror=()=>t(new Error("The file assets/body3d.js is missing. Keep the assets folder next to index.html.")),document.head.append(e)})}async function Vd(s,t,e,n){Yh(),t.innerHTML="",Rh(e.clubs[0],e.clubs[1],e.homeKit);let i=e.seed??Math.random()*2**31|0,r=[0,1].map(h=>ru(e.clubs[h],e.lineups[h],e.formations[h],{style:e.styles?.[h]})),a=Math.log((e.minutes||6)/6),o=Fd(...e.lam,r[0],r[1]).map(h=>h-a/.36);r[0].edge=o[0],r[1].edge=o[1];let l={...e,home:r[0],away:r[1],seed:i,onExit:()=>{Yh(),n?.()},onEnd:h=>Id(t,h,l),toReport:()=>t.scrollIntoView({behavior:"smooth",block:"start"}),onAgain:()=>Vd(s,t,e,n)},c=us=new Qr(s,l);try{s.innerHTML='<p class="txg-wait">Loading the 3D match</p>',await Kh(),us===c&&await c.start()}catch(h){console.error(h),c.dispose(),us===c&&(us=null),s.innerHTML=`<p class="txg-wait">${gt(h.message)}</p>`}return c}function Yh(){us&&(us.dispose(),us=null)}var qh=0;async function Ay(s){let t=++qh;s.forEach(e=>e.canvas.classList.remove("on"));try{await Kh();let e=await Xo();if(t!==qh||document.querySelector("dialog.ply[open]"))return;for(let[n,{canvas:i,p:r,num:a,kit:o}]of s.entries()){let l=i.clientHeight,c=Math.min(devicePixelRatio||1,1.5),h=Math.round(l*c),u=Math.round(h*.56);if(e.look=n?-.35:.35,e.dress(r,a,o),e.pose(6.5,n?.62:.12),e.draw(u,h,n?.62:-.62,{fill:1.16,y:.9,sun:14}),i.width=u,i.height=h,i.getContext("2d").drawImage(e.el,0,0),i.classList.add("on"),await new Promise(f=>setTimeout(f)),t!==qh)return}}catch(e){console.warn("No 3D poster:",e.message)}}var Ry=s=>Bd({db:Hd,bodies:Kh,...s});return Jd(Cy);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
