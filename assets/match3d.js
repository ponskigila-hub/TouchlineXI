/* TouchlineXI 3D match. Source: match3d/src. Includes three.js (MIT). */
var TXI=(()=>{var wo=Object.defineProperty;var $d=Object.getOwnPropertyDescriptor;var Xd=Object.getOwnPropertyNames;var qd=Object.prototype.hasOwnProperty;var Yd=(s,t)=>{for(var e in t)wo(s,e,{get:t[e],enumerable:!0})},Kd=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Xd(t))!qd.call(s,i)&&i!==e&&wo(s,i,{get:()=>t[i],enumerable:!(n=$d(t,i))||n.enumerable});return s};var Zd=s=>Kd(wo({},"__esModule",{value:!0}),s);var ry={};Yd(ry,{FORMATIONS:()=>ni,SHIRT:()=>So,STYLES:()=>Or,assign:()=>Eo,clubKit:()=>Sn,db:()=>Bd,esc:()=>ht,firstTime:()=>Ed,inkOn:()=>ln,kitColour:()=>kn,leave:()=>lh,liveOdds:()=>Ys,matchKits:()=>Ar,mountDraft:()=>Ud,openHelp:()=>go,paint:()=>Xc,play:()=>Hd,poster:()=>iy,showPlayer:()=>sy,tips:()=>Zi});var ni={"4-3-3":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[46,23],[42,50],[46,77],[70,17],[75,50],[70,83]],labels:["GK","LB","LCB","RCB","RB","LCM","CDM","RCM","LW","ST","RW"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","FWD","FWD","FWD"],links:[[1,5],[2,6],[3,6],[4,7],[5,8],[6,5],[6,7],[6,9],[5,9],[7,9],[7,10]],shotMod:.6,defMod:.1},"4-2-3-1":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[39,35],[39,65],[58,17],[59,50],[58,83],[75,50]],labels:["GK","LB","LCB","RCB","RB","LDM","RDM","LAM","CAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,5],[2,5],[3,6],[4,6],[5,6],[5,7],[5,8],[6,8],[6,9],[7,10],[8,10],[9,10]],shotMod:.3,defMod:-.15},"3-4-2-1":{coords:[[8,50],[22,24],[20,50],[22,76],[42,13],[40,38],[40,62],[42,87],[60,33],[60,67],[75,50]],labels:["GK","LCB","CB","RCB","LWB","LCM","RCM","RWB","LAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,4],[1,5],[2,5],[2,6],[3,6],[3,7],[4,8],[5,8],[6,9],[7,9],[8,10],[9,10]],shotMod:.4,defMod:-.2},"4-4-2":{coords:[[8,50],[24,14],[22,38],[22,62],[24,86],[46,15],[44,39],[44,61],[46,85],[72,34],[72,66]],labels:["GK","LB","LCB","RCB","RB","LM","LCM","RCM","RM","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,5],[2,6],[3,7],[4,8],[5,9],[6,7],[6,9],[7,10],[8,10],[9,10]],shotMod:.1,defMod:-.25},"3-5-2":{coords:[[8,50],[22,24],[20,50],[22,76],[44,13],[41,34],[37,50],[41,66],[44,87],[72,34],[72,66]],labels:["GK","LCB","CB","RCB","LWB","LCM","CDM","RCM","RWB","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,4],[2,6],[3,8],[6,5],[6,7],[4,9],[5,9],[7,10],[8,10],[9,10]],shotMod:.2,defMod:-.3}},So={GK:1,RB:2,RWB:2,LB:3,LWB:3,LCB:5,RCB:4,CB:6,CDM:6,LDM:6,RDM:8,LCM:8,RCM:10,CAM:10,LM:11,RM:7,LW:11,RW:7,LAM:11,RAM:7,ST:9,LS:9,RS:14},vh={GK:"GK",CB:"DEF",LB:"DEF",RB:"DEF",LWB:"DEF",RWB:"DEF",CDM:"MID",CM:"MID",CAM:"MID",LM:"MID",RM:"MID",LW:"FWD",RW:"FWD",ST:"FWD",CF:"FWD"},Jd={GK:["GK"],LB:["LB","LWB"],RB:["RB","RWB"],LCB:["CB"],RCB:["CB"],CB:["CB"],LWB:["LWB","LB","LM"],RWB:["RWB","RB","RM"],LCM:["CM","CDM","CAM"],RCM:["CM","CAM","CDM"],CDM:["CDM","CM"],LDM:["CDM","CM"],RDM:["CM","CDM"],CAM:["CAM","CM","CF"],LAM:["LM","LW","CAM"],RAM:["RM","RW","CAM"],LM:["LM","LW"],RM:["RM","RW"],LW:["LW","LM"],RW:["RW","RM"],ST:["ST","CF"],LS:["ST","CF","LW"],RS:["ST","CF","RW"]},Or={"Finesse Shot":["Bends shots into the corners",{crv:6,fin:2}],"Low Driven Shot":["Hard, low finishes",{fin:3,shp:3}],"Power Shot":["Strikes the ball very hard",{shp:8}],"Chip Shot":["Lifts it over the keeper",{fin:2,com:3}],"Precision Header":["Dangerous in the air",{hea:7}],Acrobatic:["Volleys and awkward finishes",{fin:2,agi:3}],Gamechanger:["Produces the unexpected finish",{fin:3,crv:4,com:3}],"Dead Ball":["Set-piece specialist",{fk:8,crs:2,crv:3}],"Incisive Pass":["Splits defences with through balls",{vis:4,pas:3}],"Pinged Pass":["Fast, accurate ground passes",{pas:4,lpa:2}],"Long Ball Pass":["Accurate over distance",{lpa:7}],"Tiki Taka":["Quick one-touch passing",{pas:4,ctl:2}],"Whipped Pass":["Whips in dangerous crosses",{crs:7}],Inventive:["Creative, disguised passes",{vis:5,crv:2}],Jockey:["Shepherds attackers well",{tck:3,agi:2}],Block:["Gets in the way of shots",{int:4}],Intercept:["Reads and cuts out passes",{int:6}],Anticipate:["Wins the ball standing up",{tck:5}],"Slide Tackle":["Clean, long slide tackles",{tck:4}],"Aerial Fortress":["Dominates aerial duels",{hea:4,jmp:5}],Technical:["Controlled dribbling at speed",{dri:5}],Rapid:["Very fast with the ball",{dri:2,pac:3}],"First Touch":["Kills the ball instantly",{ctl:6}],Trickster:["Beats defenders with skills",{dri:5,agi:2}],"Press Proven":["Keeps the ball under pressure",{com:5,str:2,ctl:2}],"Quick Step":["Explosive first yards",{acc:6}],Relentless:["Does not tire",{sta:8}],"Long Throw":["Launches throw-ins",{}],Bruiser:["Wins physical duels",{str:6}],Enforcer:["Strong shoulder-to-shoulder",{str:5,tck:2}],"Far Throw":["Starts attacks with long throws",{gkKic:4}],Footwork:["Saves with the feet",{gkRef:4}],"Cross Claimer":["Comes for crosses",{gkPos:5}],"Rush Out":["Quick off the line",{gkPos:3,acc:4}],"Far Reach":["Reaches the far corners",{gkDiv:5}],Deflector:["Pushes shots to safety",{gkDiv:2,gkRef:3}]};function jd(s){return s?s.split(",").map(t=>t.trim()).filter(Boolean).map(t=>{let e=t.endsWith("+"),n=e?t.slice(0,-1).trim():t;return{name:n,plus:e,text:(Or[n]||["Special ability"])[0]}}):[]}var Nr=class{constructor(t){this.cols=t.cols,this.xi=t.xi,this.clubs={},this.byId=new Map;for(let[e,n]of Object.entries(t.clubs)){let i=n.players.map(r=>{let a={id:r[0],name:r[1],full:r[2],pos:r[3],alt:r[4]?r[4].split(" "):[],nat:r[5],foot:r[6],wf:r[7],sm:r[8],dob:r[9],h:r[10],styles:jd(r[11]),look:r[12],ovr:r[13],face:r[14],a:Object.fromEntries(t.cols.map((o,l)=>[o,r[15][l]])),est:!!r[16],club:e,cat:vh[r[3]]||"MID"};return this.byId.set(a.id,a),a});this.clubs[e]={name:e,league:n.league,players:i}}}leagueClubs(t){return Object.values(this.clubs).filter(e=>e.league===t).map(e=>e.name).sort()}lineup(t,e){let n=this.clubs[t],i=this.xi[t],r=i&&i.length===11?i.map(a=>this.byId.get(a)):n.players;return Eo(r,e)}};function Br(s,t){let e=Jd[t],n=e.indexOf(s.pos);if(t==="GK")return s.pos==="GK"?0:-60;if(s.pos==="GK")return-60;let i,r=s.alt.findIndex(a=>e.includes(a));if(n===0)i=0;else if(n>0)i=-1.5*n;else if(r>=0)i=-2.5;else{let a=vh[e[0]];i=-8-7*Math.abs(["DEF","MID","FWD"].indexOf(a)-["DEF","MID","FWD"].indexOf(s.cat))}return/^L/.test(t)&&s.foot==="L"&&(i+=t==="LW"?.2:.8),/^R/.test(t)&&s.foot==="R"&&(i+=t==="RW"?.2:.8),i}function Eo(s,t){let e=ni[t].labels,n=[],i=new Set,r=(a,o)=>a.ovr+Br(a,e[o])*1.6;e.forEach((a,o)=>{let l=null;for(let c of s)!i.has(c)&&(!l||r(c,o)>r(l,o))&&(l=c);i.add(l),n.push(l)});for(let a=!0,o=0;a&&o<60;o++){a=!1;for(let l=0;l<11;l++){for(let c=l+1;c<11;c++)r(n[c],l)+r(n[l],c)>r(n[l],l)+r(n[c],c)+1e-6&&([n[l],n[c]]=[n[c],n[l]],a=!0);for(let c of s)!n.includes(c)&&r(c,l)>r(n[l],l)+1e-6&&(n[l]=c,a=!0)}}return n}function Qd(s){let t={...s.a};for(let e of s.styles){let n=(Or[e.name]||[0,{}])[1];for(let i in n)t[i]=Math.min(99,t[i]+n[i]*(e.plus?1.6:1))}return t}function yh(s,t,e,n={}){let i=ni[e],r=new Set;return{name:s,formation:e,style:n.style,edge:n.edge||0,players:t.map((a,o)=>{let l=So[i.labels[o]];for(;r.has(l);)l++;return r.add(l),{id:a.id,name:a.name,full:a.full,num:l,pos:a.pos,cat:a.cat,foot:a.foot,wf:a.wf,h:a.h||181,ovr:a.ovr,look:a.look,src:a,a:Qd(a),slot:{px:i.coords[o][0],py:i.coords[o][1],cat:i.cats[o],label:i.labels[o]}}})}}var tf=0,_h=1,ef=2;var Oa=1,_c=2,Wn=3,ui=0,Ce=1,fe=2,ci=0,gs=1,ga=2,Mh=3,bh=4,Mc=5,Xn=100,nf=101,sf=102,rf=103,af=104,of=200,bc=201,lf=202,cf=203,al=204,hr=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,xf=213,vf=214,ol=0,ll=1,cl=2,_s=3,hl=4,ul=5,dl=6,fl=7,wc=0,yf=1,_f=2,hi=0,Mf=1,bf=2,wf=3,yr=4,Sf=5,Ef=6,Tf=7,wh="attached",Sc="detached",Lu=300,Ms=301,bs=302,pl=303,ml=304,Ba=306,Li=1e3,Ii=1001,gl=1002,Be=1003,Af=1004;var Hr=1005;var Qe=1006,To=1007;var qn=1008;var Zn=1009,Du=1010,ku=1011,ur=1012,Ec=1013,Di=1014,gn=1015,_r=1016,Tc=1017,Ac=1018,ws=1020,Uu=35902,zu=1021,Fu=1022,rn=1023,Nu=1024,Ou=1025,xs=1026,Ss=1027,Rc=1028,Cc=1029,Bu=1030,Pc=1031;var Ic=1033,ua=33776,da=33777,fa=33778,pa=33779,xl=35840,vl=35841,yl=35842,_l=35843,Ml=36196,bl=37492,wl=37496,Sl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,kl=37818,Ul=37819,zl=37820,Fl=37821,ma=36492,Nl=36494,Ol=36495,Hu=36283,Bl=36284,Hl=36285,Vl=36286;var xa=2300,Gl=2301,Ao=2302,Sh=2400,Eh=2401,Th=2402;var Rf=3200,Cf=3201;var Lc=0,Pf=1,mn="",be="srgb",Ds="srgb-linear",Ha="linear",oe="srgb";var ts=7680;var Ah=519,If=512,Lf=513,Df=514,Vu=515,kf=516,Uf=517,zf=518,Ff=519,Rh=35044;var Ch="300 es",Yn=2e3,va=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,Wl=180/Math.PI;function ks(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[s&255]+De[s>>8&255]+De[s>>16&255]+De[s>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Xe(s,t,e){return Math.max(t,Math.min(e,s))}function Nf(s,t){return(s%t+t)%t}function Co(s,t,e){return(1-e)*s+e*t}function Qs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Dt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],p=i[0],m=i[3],x=i[6],v=i[1],y=i[4],_=i[7],T=i[2],M=i[5],w=i[8];return r[0]=a*p+o*v+l*T,r[3]=a*m+o*y+l*M,r[6]=a*x+o*_+l*w,r[1]=c*p+h*v+u*T,r[4]=c*m+h*y+u*M,r[7]=c*x+h*_+u*w,r[2]=d*p+f*v+g*T,r[5]=d*m+f*y+g*M,r[8]=d*x+f*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=u*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Po.makeScale(t,e)),this}rotate(t){return this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Po=new Ht;function Gu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Of(){let s=dr("canvas");return s.style.display="block",s}var Ph={};function or(s){s in Ph||(Ph[s]=!0,console.warn(s))}function Bf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Hf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vf(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mn?Ha:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ih=[.64,.33,.3,.6,.15,.06],Lh=[.2126,.7152,.0722],Dh=[.3127,.329],kh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Ds]:{primaries:Ih,whitePoint:Dh,transfer:Ha,toXYZ:kh,fromXYZ:Uh,luminanceCoefficients:Lh,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:Ih,whitePoint:Dh,transfer:oe,toXYZ:kh,fromXYZ:Uh,luminanceCoefficients:Lh,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});var es,$l=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=dr("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gf=0,ya=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Io(i[a].image)):r.push(Io(i[a]))}else r=Io(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$l.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wf=0,Ue=class s extends di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ii,i=Ii,r=Qe,a=qn,o=rn,l=Zn,c=s.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ks(),this.name="",this.source=new ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Lu;Ue.DEFAULT_ANISOTROPY=1;var ee=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],p=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,T=(x+1)/2,M=(h+d)/4,w=(u+p)/4,R=(g+m)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=w/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=w/r,i=R/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-p)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ya(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_a=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=p;return}if(u!==p||l!==d||c!==f||h!==g){let m=1-o,x=l*d+c*f+h*g+u*p,v=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let T=Math.sqrt(y),M=Math.atan2(T,x*v);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T}let _=o*v;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+p*_,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lo=new I,zh=new vn,Pn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),Gr.subVectors(this.max,tr),ns.subVectors(t.a,tr),is.subVectors(t.b,tr),ss.subVectors(t.c,tr),ii.subVectors(is,ns),si.subVectors(ss,is),bi.subVectors(ns,ss);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-bi.z,bi.y,ii.z,0,-ii.x,si.z,0,-si.x,bi.z,0,-bi.x,-ii.y,ii.x,0,-si.y,si.x,0,-bi.y,bi.x,0];return!Do(e,ns,is,ss,Gr)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,ns,is,ss,Gr))?!1:(Wr.crossVectors(ii,si),e=[Wr.x,Wr.y,Wr.z],Do(e,ns,is,ss,Gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new I,new I,new I,new I,new I,new I,new I,new I],dn=new I,Vr=new Pn,ns=new I,is=new I,ss=new I,ii=new I,si=new I,bi=new I,tr=new I,Gr=new I,Wr=new I,wi=new I;function Do(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wi.fromArray(s,r);let o=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $f=new Pn,er=new I,ko=new I,He=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$f.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(er,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(ko)),this.expandByPoint(er.copy(t.center).sub(ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new I,Uo=new I,$r=new I,ri=new I,zo=new I,Xr=new I,Fo=new I,Ma=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uo.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(Uo);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=ri.dot(this.direction),l=-ri.dot($r),c=ri.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let p=1/h;u*=p,d*=p,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Uo).addScaledVector($r,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){zo.subVectors(e,t),Xr.subVectors(n,t),Fo.crossVectors(zo,Xr);let a=this.direction.dot(Fo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,t);let l=o*this.direction.dot(Xr.crossVectors(ri,Xr));if(l<0)return null;let c=o*this.direction.dot(zo.cross(ri));if(c<0||l+c>a)return null;let h=-o*ri.dot(Fo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,g,p,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,p,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,p,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=g,x[11]=p,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,p=c*u;e[0]=d+p*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,p=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,qf)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ai.crossVectors(n,Je),ai.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ai.crossVectors(n,Je)),ai.normalize(),qr.crossVectors(Je,ai),i[0]=ai.x,i[4]=qr.x,i[8]=Je.x,i[1]=ai.y,i[5]=qr.y,i[9]=Je.y,i[2]=ai.z,i[6]=qr.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],p=n[6],m=n[10],x=n[14],v=n[3],y=n[7],_=n[11],T=n[15],M=i[0],w=i[4],R=i[8],S=i[12],b=i[1],C=i[5],D=i[9],N=i[13],O=i[2],X=i[6],H=i[10],tt=i[14],L=i[3],K=i[7],et=i[11],ft=i[15];return r[0]=a*M+o*b+l*O+c*L,r[4]=a*w+o*C+l*X+c*K,r[8]=a*R+o*D+l*H+c*et,r[12]=a*S+o*N+l*tt+c*ft,r[1]=h*M+u*b+d*O+f*L,r[5]=h*w+u*C+d*X+f*K,r[9]=h*R+u*D+d*H+f*et,r[13]=h*S+u*N+d*tt+f*ft,r[2]=g*M+p*b+m*O+x*L,r[6]=g*w+p*C+m*X+x*K,r[10]=g*R+p*D+m*H+x*et,r[14]=g*S+p*N+m*tt+x*ft,r[3]=v*M+y*b+_*O+T*L,r[7]=v*w+y*C+_*X+T*K,r[11]=v*R+y*D+_*H+T*et,r[15]=v*S+y*N+_*tt+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],p=t[7],m=t[11],x=t[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+p*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+x*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],p=t[13],m=t[14],x=t[15],v=u*m*c-p*d*c+p*l*f-o*m*f-u*l*x+o*d*x,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*x-a*d*x,_=h*p*c-g*u*c+g*o*f-a*p*f-h*o*x+a*u*x,T=g*u*l-h*p*l-g*o*d+a*p*d+h*o*m-a*u*m,M=e*v+n*y+i*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=v*w,t[1]=(p*d*r-u*m*r-p*i*f+n*m*f+u*i*x-n*d*x)*w,t[2]=(o*m*r-p*l*r+p*i*c-n*m*c-o*i*x+n*l*x)*w,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*w,t[4]=y*w,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*x+e*d*x)*w,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*x-e*l*x)*w,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*w,t[8]=_*w,t[9]=(g*u*r-h*p*r-g*n*f+e*p*f+h*n*x-e*u*x)*w,t[10]=(a*p*r-g*o*r+g*n*c-e*p*c-a*n*x+e*o*x)*w,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*w,t[12]=T*w,t[13]=(h*p*i-g*u*i+g*n*d-e*p*d-h*n*m+e*u*m)*w,t[14]=(g*o*i-a*p*i-g*n*l+e*p*l+a*n*m-e*o*m)*w,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,p=a*h,m=a*u,x=o*u,v=l*c,y=l*h,_=l*u,T=n.x,M=n.y,w=n.z;return i[0]=(1-(p+x))*T,i[1]=(f+_)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(f-_)*M,i[5]=(1-(d+x))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(g+y)*w,i[9]=(m-v)*w,i[10]=(1-(d+p))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=rs.set(i[0],i[1],i[2]).length(),a=rs.set(i[4],i[5],i[6]).length(),o=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);let c=1/r,h=1/a,u=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Yn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(o===Yn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===va)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Yn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h,g,p;if(o===Yn)g=(a+r)*u,p=-2*u;else if(o===va)g=r*u,p=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=p,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new I,fn=new qt,Xf=new I(0,0,0),qf=new I(1,1,1),ai=new I,qr=new I,Je=new I,Fh=new qt,Nh=new vn,yn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yf=0,Oh=new I,as=new vn,Hn=new qt,Yr=new I,nr=new I,Kf=new I,Zf=new vn,Bh=new I(1,0,0),Hh=new I(0,1,0),Vh=new I(0,0,1),Gh={type:"added"},Jf={type:"removed"},os={type:"childadded",child:null},No={type:"childremoved",child:null},ze=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new yn,n=new vn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Ht}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Vh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(nr,Yr,this.up):Hn.lookAt(Yr,nr,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),as.setFromRotationMatrix(Hn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ze.DEFAULT_UP=new I(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new I,Vn=new I,Oo=new I,Gn=new I,ls=new I,cs=new I,Wh=new I,Bo=new I,Ho=new I,Vo=new I,Go=new ee,Wo=new ee,$o=new ee,Ci=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pn.subVectors(i,e),Vn.subVectors(n,e),Oo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(Vn),l=pn.dot(Oo),c=Vn.dot(Vn),h=Vn.dot(Oo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Go.setScalar(0),Wo.setScalar(0),$o.setScalar(0),Go.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Vn.subVectors(t,e),pn.cross(Vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),pn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ls.subVectors(i,n),cs.subVectors(r,n),Bo.subVectors(t,n);let l=ls.dot(Bo),c=cs.dot(Bo);if(l<=0&&c<=0)return e.copy(n);Ho.subVectors(t,i);let h=ls.dot(Ho),u=cs.dot(Ho);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ls,a);Vo.subVectors(t,r);let f=ls.dot(Vo),g=cs.dot(Vo);if(g>=0&&f<=g)return e.copy(r);let p=f*c-l*g;if(p<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(cs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Wh.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Wh,o);let x=1/(m+p+d);return a=p*x,o=d*x,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Xo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Nf(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){let n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return te.fromWorkingColorSpace(ke.copy(this),t),Math.round(Xe(ke.r*255,0,255))*65536+Math.round(Xe(ke.g*255,0,255))*256+Math.round(Xe(ke.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(ke.copy(this),e);let n=ke.r,i=ke.g,r=ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=be){te.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,i=ke.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Kr);let n=Co(oi.h,Kr.h,e),i=Co(oi.s,Kr.s,e),r=Co(oi.l,Kr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new At;At.NAMES=Wu;var jf=0,Jn=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ks(),this.name="",this.blending=gs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=hr,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==hr&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},we=class extends Jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new I,Zr=new Dt,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rh&&(t.usage=this.usage),t}};var wa=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sa=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qf=0,sn=new qt,qo=new ze,hs=new I,je=new Pn,ir=new Pn,Re=new I,Ee=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Sa:wa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(je.min,ir.min),je.expandByPoint(Re),Re.addVectors(je.max,ir.max),je.expandByPoint(Re)):(je.expandByPoint(ir.min),je.expandByPoint(ir.max))}je.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Re.add(hs)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;let c=new I,h=new I,u=new I,d=new Dt,f=new Dt,g=new Dt,p=new I,m=new I;function x(R,S,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[R].add(p),o[S].add(p),o[b].add(p),l[R].add(m),l[S].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){let b=v[R],C=b.start,D=b.count;for(let N=C,O=C+D;N<O;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new I,_=new I,T=new I,M=new I;function w(R){T.fromBufferAttribute(i,R),M.copy(T);let S=o[R];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(M,S);let C=_.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,S=v.length;R<S;++R){let b=v[R],C=b.start,D=b.count;for(let N=C,O=C+D;N<O;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),p=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*h;for(let x=0;x<h;x++)d[g++]=c[f++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new qt,Si=new Ma,Jr=new He,Xh=new I,jr=new I,Qr=new I,ta=new I,Yo=new I,ea=new I,qh=new I,na=new I,Mt=class extends ze{constructor(t=new Ee,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Yo.fromBufferAttribute(u,t),a?ea.addScaledVector(Yo,h):ea.addScaledVector(Yo.sub(e),h))}e.add(ea)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Jr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Jr,Xh)===null||Si.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&($h.copy(r).invert(),Si.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let m=d[g],x=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let M=o.getX(_),w=o.getX(_+1),R=o.getX(_+2);i=ia(this,x,t,n,c,h,u,M,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let m=g,x=p;m<x;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=ia(this,a,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,p=d.length;g<p;g++){let m=d[g],x=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let M=_,w=_+1,R=_+2;i=ia(this,x,t,n,c,h,u,M,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let m=g,x=p;m<x;m+=3){let v=m,y=m+1,_=m+2;i=ia(this,a,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function tp(s,t,e,n,i,r,a,o){let l;if(t.side===Ce?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ui,o),l===null)return null;na.copy(o),na.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:s}}function ia(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,jr),s.getVertexPosition(l,Qr),s.getVertexPosition(c,ta);let h=tp(s,t,e,n,jr,Qr,ta,qh);if(h){let u=new I;Ci.getBarycoord(qh,jr,Qr,ta,u),i&&(h.uv=Ci.getInterpolatedAttribute(i,o,l,c,u,new Dt)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,u,new Dt)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Ci.getNormal(jr,Qr,ta,d.normal),h.face=d,h.barycoord=u}return h}var an=class s extends Ee{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(p,m,x,v,y,_,T,M,w,R,S){let b=_/w,C=T/R,D=_/2,N=T/2,O=M/2,X=w+1,H=R+1,tt=0,L=0,K=new I;for(let et=0;et<H;et++){let ft=et*C-N;for(let Rt=0;Rt<X;Rt++){let Yt=Rt*b-D;K[p]=Yt*v,K[m]=ft*y,K[x]=O,c.push(K.x,K.y,K.z),K[p]=0,K[m]=0,K[x]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(Rt/w),u.push(1-et/R),tt+=1}}for(let et=0;et<R;et++)for(let ft=0;ft<w;ft++){let Rt=d+ft+X*et,Yt=d+ft+X*(et+1),q=d+(ft+1)+X*(et+1),nt=d+(ft+1)+X*et;l.push(Rt,Yt,nt),l.push(Yt,q,nt),L+=6}o.addGroup(f,L,S),f+=L,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(s){let t={};for(let e=0;e<s.length;e++){let n=Es(s[e]);for(let i in n)t[i]=n[i]}return t}function ep(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $u(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var np={clone:Es,merge:Oe},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ea=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new I,Yh=new Dt,Kh=new Dt,Se=class extends Ea{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wl*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,Kh),e.subVectors(Kh,Yh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,ds=1,Yl=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Se(us,ds,t,e);i.layers=this.layers,this.add(i);let r=new Se(us,ds,t,e);r.layers=this.layers,this.add(r);let a=new Se(us,ds,t,e);a.layers=this.layers,this.add(a);let o=new Se(us,ds,t,e);o.layers=this.layers,this.add(o);let l=new Se(us,ds,t,e);l.layers=this.layers,this.add(l);let c=new Se(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Ue{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kl=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new an(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:ci});r.uniforms.tEquirect.value=e;let a=new Mt(i,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=Qe),new Yl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ko=new I,rp=new I,ap=new Ht,$n=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ko.subVectors(n,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ko),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ap.getNormalMatrix(t),i=this.coplanarPoint(Ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new He,sa=new I,fr=class{constructor(t=new $n,e=new $n,n=new $n,i=new $n,r=new $n,a=new $n){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],p=i[10],m=i[11],x=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-x).normalize(),n[1].setComponents(l+r,d+c,m+f,_+x).normalize(),n[2].setComponents(l+a,d+h,m+g,_+v).normalize(),n[3].setComponents(l-a,d-h,m-g,_-v).normalize(),n[4].setComponents(l-o,d-u,m-p,_-y).normalize(),e===Yn)n[5].setComponents(l+o,d+u,m+p,_+y).normalize();else if(e===va)n[5].setComponents(o,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sa.x=i.normal.x>0?t.max.x:t.min.x,sa.y=i.normal.y>0?t.max.y:t.min.y,sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function op(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],p=u[f];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++d,u[d]=p)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let p=u[f];s.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ie=class s extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],p=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-v,0),p.push(0,0,1),m.push(y/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let y=v+c*x,_=v+c*(x+1),T=v+1+c*(x+1),M=v+1+c*x;f.push(y,_,M),f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,am=`struct PhysicalMaterial {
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
}`,om=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,I0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,k0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:dp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:xp,begin_vertex:vp,beginnormal_vertex:yp,bsdfs:_p,iridescence_fragment:Mp,bumpmap_pars_fragment:bp,clipping_planes_fragment:wp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Pp,common:Ip,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:kp,displacementmap_vertex:Up,emissivemap_fragment:zp,emissivemap_pars_fragment:Fp,colorspace_fragment:Np,colorspace_pars_fragment:Op,envmap_fragment:Bp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Vp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:tm,envmap_vertex:Wp,fog_vertex:$p,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:Zp,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:jp,lights_pars_begin:Qp,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:fm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:xm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:ym,morphinstance_vertex:_m,morphcolor_vertex:Mm,morphnormal_vertex:bm,morphtarget_pars_vertex:wm,morphtarget_vertex:Sm,normal_fragment_begin:Em,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:km,opaque_fragment:Um,packing:zm,premultiplied_alpha_fragment:Fm,project_vertex:Nm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Wm,shadowmap_vertex:$m,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Km,skinnormal_vertex:Zm,specularmap_fragment:Jm,specularmap_pars_fragment:jm,tonemapping_fragment:Qm,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:a0,background_vert:o0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:d0,depth_vert:f0,depth_frag:p0,distanceRGBA_vert:m0,distanceRGBA_frag:g0,equirect_vert:x0,equirect_frag:v0,linedashed_vert:y0,linedashed_frag:_0,meshbasic_vert:M0,meshbasic_frag:b0,meshlambert_vert:w0,meshlambert_frag:S0,meshmatcap_vert:E0,meshmatcap_frag:T0,meshnormal_vert:A0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:P0,meshphysical_vert:I0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:k0,points_vert:U0,points_frag:z0,shadow_vert:F0,shadow_frag:N0,sprite_vert:O0,sprite_frag:B0},at={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Rn={basic:{uniforms:Oe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Oe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new At(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Oe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Oe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Oe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new At(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Oe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Oe([at.points,at.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Oe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Oe([at.common,at.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Oe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Oe([at.sprite,at.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Oe([at.common,at.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Oe([at.lights,at.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Rn.physical={uniforms:Oe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var ra={r:0,b:0,g:0},Ti=new yn,H0=new qt;function V0(s,t,e,n,i,r,a){let o=new At(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function p(v){let y=!1,_=g(v);_===null?x(o,l):_&&_.isColor&&(x(_,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Ba)?(h===void 0&&(h=new Mt(new an(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Es(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ti.copy(y.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H0.makeRotationFromEuler(Ti)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Mt(new Ie(2,2),new Ve({name:"BackgroundMaterial",uniforms:Es(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function x(v,y){v.getRGB(ra,$u(s)),n.buffers.color.setClear(ra.r,ra.g,ra.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,x(o,l)},render:p,addToRenderList:m}}function G0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(b,C,D,N,O){let X=!1,H=u(N,D,C);r!==H&&(r=H,c(r.object)),X=f(b,N,D,O),X&&g(b,N,D,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(b,C,D,N),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,D){let N=D.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let X=O[C.id];X===void 0&&(X={},O[C.id]=X);let H=X[N];return H===void 0&&(H=d(l()),X[N]=H),H}function d(b){let C=[],D=[],N=[];for(let O=0;O<e;O++)C[O]=0,D[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,C,D,N){let O=r.attributes,X=C.attributes,H=0,tt=D.getAttributes();for(let L in tt)if(tt[L].location>=0){let et=O[L],ft=X[L];if(ft===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),et===void 0||et.attribute!==ft||ft&&et.data!==ft.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(b,C,D,N){let O={},X=C.attributes,H=0,tt=D.getAttributes();for(let L in tt)if(tt[L].location>=0){let et=X[L];et===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(et=b.instanceColor));let ft={};ft.attribute=et,et&&et.data&&(ft.data=et.data),O[L]=ft,H++}r.attributes=O,r.attributesNum=H,r.index=N}function p(){let b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function m(b){x(b,0)}function x(b,C){let D=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;D[b]=1,N[b]===0&&(s.enableVertexAttribArray(b),N[b]=1),O[b]!==C&&(s.vertexAttribDivisor(b,C),O[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==b[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function y(b,C,D,N,O,X,H){H===!0?s.vertexAttribIPointer(b,C,D,O,X):s.vertexAttribPointer(b,C,D,N,O,X)}function _(b,C,D,N){p();let O=N.attributes,X=D.getAttributes(),H=C.defaultAttributeValues;for(let tt in X){let L=X[tt];if(L.location>=0){let K=O[tt];if(K===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let et=K.normalized,ft=K.itemSize,Rt=t.get(K);if(Rt===void 0)continue;let Yt=Rt.buffer,q=Rt.type,nt=Rt.bytesPerElement,xt=q===s.INT||q===s.UNSIGNED_INT||K.gpuType===Ec;if(K.isInterleavedBufferAttribute){let rt=K.data,Ct=rt.stride,kt=K.offset;if(rt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<L.locationSize;Xt++)x(L.location+Xt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Xt=0;Xt<L.locationSize;Xt++)m(L.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let Xt=0;Xt<L.locationSize;Xt++)y(L.location+Xt,ft/L.locationSize,q,et,Ct*nt,(kt+ft/L.locationSize*Xt)*nt,xt)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<L.locationSize;rt++)x(L.location+rt,K.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<L.locationSize;rt++)m(L.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let rt=0;rt<L.locationSize;rt++)y(L.location+rt,ft/L.locationSize,q,et,ft*nt,ft/L.locationSize*rt*nt,xt)}}else if(H!==void 0){let et=H[tt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(L.location,et);break;case 3:s.vertexAttrib3fv(L.location,et);break;case 4:s.vertexAttrib4fv(L.location,et);break;default:s.vertexAttrib1fv(L.location,et)}}}}v()}function T(){R();for(let b in n){let C=n[b];for(let D in C){let N=C[D];for(let O in N)h(N[O].object),delete N[O];delete C[D]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let N=C[D];for(let O in N)h(N[O].object),delete N[O];delete C[D]}delete n[b.id]}function w(b){for(let C in n){let D=n[C];if(D[b.id]===void 0)continue;let N=D[b.id];for(let O in N)h(N[O].object),delete N[O];delete D[b.id]}}function R(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:p,enableAttribute:m,disableUnusedAttributes:v}}function W0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let p=0;p<u;p++)g+=h[p]*d[p];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==rn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let R=w===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Zn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==gn&&!R)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:p,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function X0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new $n,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=x.clippingState||null;l.value=_,_=h(g,d,y,f);for(let T=0;T!==y;++T)_[T]=e[T];x.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let p=u!==null?u.length:0,m=null;if(p!==0){if(m=l.value,g!==!0||m===null){let x=f+p*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,_=f;y!==p;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function q0(s){let t=new WeakMap;function e(a,o){return o===pl?a.mapping=Ms:o===ml&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pl||o===ml)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Kl(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ts=class extends Ea{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,Zh=[.125,.215,.35,.446,.526,.582],Pi=20,Zo=new Ts,Jh=new At,Jo=null,jo=0,Qo=0,tl=!1,Ri=(1+Math.sqrt(5))/2,fs=1/Ri,jh=[new I(-Ri,fs,0),new I(Ri,fs,0),new I(-fs,0,Ri),new I(fs,0,Ri),new I(0,Ri,-fs),new I(0,Ri,fs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],fi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Jo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jo,jo,Qo),this._renderer.xr.enabled=tl,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:_r,format:rn,colorSpace:Ds,depthBuffer:!1},i=Qh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y0(r)),this._blurMaterial=K0(r,t,e)}return i}_compileMaterial(t){let e=new Mt(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,n,i){let o=new Se(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jh),h.toneMapping=hi,h.autoClear=!1;let f=new we({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new Mt(new an,f),p=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,p=!0):(f.color.copy(Jh),p=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(o.up.set(0,l[x],0),o.lookAt(c[x],0,0)):v===1?(o.up.set(0,0,l[x]),o.lookAt(0,c[x],0)):(o.up.set(0,l[x],0),o.lookAt(0,0,c[x]));let y=this._cubeSize;aa(i,v*y,x>2?y:0,y,y),h.setRenderTarget(i),p&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ms||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jh[(i-r-1)%jh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),p=r/g,m=isFinite(r)?1+Math.floor(h*p):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let x=[],v=0;for(let w=0;w<Pi;++w){let R=w/p,S=Math.exp(-R*R/2);x.push(S),w===0?v+=S:w<m&&(v+=2*S)}for(let w=0;w<x.length;w++)x[w]=x[w]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=x,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[i],T=3*_*(i>y-ms?i-y+ms:0),M=4*(this._cubeSize-_);aa(e,T,M,3*_,2*_),l.setRenderTarget(e),l.render(u,Zo)}};function Y0(s){let t=[],e=[],n=[],i=s,r=s-ms+1+Zh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-ms?l=Zh[a-s+ms-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,p=3,m=2,x=1,v=new Float32Array(p*g*f),y=new Float32Array(m*g*f),_=new Float32Array(x*g*f);for(let M=0;M<f;M++){let w=M%3*2/3-1,R=M>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(S,p*g*M),y.set(d,m*g*M);let b=[M,M,M,M,M,M];_.set(b,x*g*M)}let T=new Ee;T.setAttribute("position",new _e(v,p)),T.setAttribute("uv",new _e(y,m)),T.setAttribute("faceIndex",new _e(_,x)),t.push(T),i>ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qh(s,t,e){let n=new xn(s,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function K0(s,t,e){let n=new Float32Array(Pi),i=new I(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function tu(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function eu(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function Z0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===pl||l===ml,h=l===Ms||l===bs;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new fi(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new fi(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function j0(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let p=d.morphAttributes[g];for(let m=0,x=p.length;m<x;m++)t.remove(p[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let p=f[g];for(let m=0,x=p.length;m<x;m++)t.update(p[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,p=0;if(f!==null){let v=f.array;p=f.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],M=v[y+1],w=v[y+2];d.push(T,M,M,w,w,T)}}else if(g!==void 0){let v=g.array;p=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,M=y+1,w=y+2;d.push(T,M,M,w,w,T)}}else return;let m=new(Gu(d)?Sa:wa)(d,1);m.version=p;let x=r.get(u);x&&t.remove(x),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Q0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x];e.update(m,n,1)}function u(d,f,g,p){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d.length;x++)c(d[x]/a,f[x],p[x]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,p,0,g);let x=0;for(let v=0;v<g;v++)x+=f[v]*p[v];e.update(x,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function eg(s,t,e){let n=new WeakMap,i=new ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),p===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),w=new _a(M,_,T,u);w.type=gn,w.needsUpdate=!0;let R=y*4;for(let b=0;b<u;b++){let C=m[b],D=x[b],N=v[b],O=_*T*4*b;for(let X=0;X<C.count;X++){let H=X*R;f===!0&&(i.fromBufferAttribute(C,X),M[O+H+0]=i.x,M[O+H+1]=i.y,M[O+H+2]=i.z,M[O+H+3]=0),g===!0&&(i.fromBufferAttribute(D,X),M[O+H+4]=i.x,M[O+H+5]=i.y,M[O+H+6]=i.z,M[O+H+7]=0),p===!0&&(i.fromBufferAttribute(N,X),M[O+H+8]=i.x,M[O+H+9]=i.y,M[O+H+10]=i.z,M[O+H+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new Dt(_,T)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ng(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Aa=class extends Ue{constructor(t,e,n,i,r,a,o,l,c,h=xs){if(h!==xs&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xs&&(n=Di),n===void 0&&h===Ss&&(n=ws),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Be,this.minFilter=l!==void 0?l:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qu=new Ue,nu=new Aa(1,1),Yu=new _a,Ku=new ql,Zu=new Ta,iu=[],su=[],ru=new Float32Array(16),au=new Float32Array(9),ou=new Float32Array(4);function Us(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=iu[i];if(r===void 0&&(r=new Float32Array(i),iu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Va(s,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;ou.set(n),s.uniformMatrix2fv(this.addr,!1,ou),Ae(e,n)}}function lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;au.set(n),s.uniformMatrix3fv(this.addr,!1,au),Ae(e,n)}}function cg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;ru.set(n),s.uniformMatrix4fv(this.addr,!1,ru),Ae(e,n)}}function hg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function vg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(nu.compareFunction=Vu,r=nu):r=qu,e.setTexture2D(t||r,i)}function yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ku,i)}function _g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Zu,i)}function Mg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yu,i)}function bg(s){switch(s){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return Mg}}function wg(s,t){s.uniform1fv(this.addr,t)}function Sg(s,t){let e=Us(t,this.size,2);s.uniform2fv(this.addr,e)}function Eg(s,t){let e=Us(t,this.size,3);s.uniform3fv(this.addr,e)}function Tg(s,t){let e=Us(t,this.size,4);s.uniform4fv(this.addr,e)}function Ag(s,t){let e=Us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rg(s,t){let e=Us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Cg(s,t){let e=Us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pg(s,t){s.uniform1iv(this.addr,t)}function Ig(s,t){s.uniform2iv(this.addr,t)}function Lg(s,t){s.uniform3iv(this.addr,t)}function Dg(s,t){s.uniform4iv(this.addr,t)}function kg(s,t){s.uniform1uiv(this.addr,t)}function Ug(s,t){s.uniform2uiv(this.addr,t)}function zg(s,t){s.uniform3uiv(this.addr,t)}function Fg(s,t){s.uniform4uiv(this.addr,t)}function Ng(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||qu,r[a])}function Og(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ku,r[a])}function Bg(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Zu,r[a])}function Hg(s,t,e){let n=this.cache,i=t.length,r=Va(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function Vg(s){switch(s){case 5126:return wg;case 35664:return Sg;case 35665:return Eg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return kg;case 36294:return Ug;case 36295:return zg;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Hg}}var Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},Jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},el=/(\w+)(\])?(\[|\.)?/g;function lu(s,t){s.seq.push(t),s.map[t.id]=t}function Gg(s,t,e){let n=s.name,i=n.length;for(el.lastIndex=0;;){let r=el.exec(n),a=el.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){lu(e,c===void 0?new Zl(o,s,t):new Jl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new jl(o),lu(e,u)),e=u}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Gg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function cu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Wg=37297,$g=0;function Xg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hu=new Ht;function qg(s){te._getMatrix(hu,te.workingColorSpace,s);let t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Ha:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function uu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Xg(s.getShaderSource(t),a)}else return i}function Yg(s,t){let e=qg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kg(s,t){let e;switch(t){case Mf:e="Linear";break;case bf:e="Reinhard";break;case wf:e="Cineon";break;case yr:e="ACESFilmic";break;case Ef:e="AgX";break;case Tf:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oa=new I;function Zg(){te.getLuminanceCoefficients(oa);let s=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function jg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function lr(s){return s!==""}function du(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(s){return s.replace(tx,nx)}var ex=new Map;function nx(s,t){let e=$t[t];if(e===void 0){let n=ex.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(s){return s.replace(ix,sx)}function sx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function mu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function rx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Oa?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function ax(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ox(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function lx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case yf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function cx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rx(e),c=ax(e),h=ox(e),u=lx(e),d=cx(e),f=Jg(e),g=jg(r),p=i.createProgram(),m,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),x.length>0&&(x+=`
`)):(m=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),x=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?$t.tonemapping_pars_fragment:"",e.toneMapping!==hi?Kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),a=Ql(a),a=du(a,e),a=fu(a,e),o=Ql(o),o=du(o,e),o=fu(o,e),a=pu(a),o=pu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=v+m+a,_=v+x+o,T=cu(i,i.VERTEX_SHADER,y),M=cu(i,i.FRAGMENT_SHADER,_);i.attachShader(p,T),i.attachShader(p,M),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p).trim(),N=i.getShaderInfoLog(T).trim(),O=i.getShaderInfoLog(M).trim(),X=!0,H=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,T,M);else{let tt=uu(i,T,"vertex"),L=uu(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+tt+`
`+L)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||O==="")&&(H=!1);H&&(C.diagnostics={runnable:X,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:x}})}i.deleteShader(T),i.deleteShader(M),R=new ys(i,p),S=Qg(i,p)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(p,Wg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$g++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=M,this}var ux=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ec(t),e.set(t,n)),n}},ec=class{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}};function dx(s,t,e,n,i,r,a){let o=new ba,l=new tc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,C,D,N){let O=D.fog,X=N.geometry,H=S.isMeshStandardMaterial?D.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),L=tt&&tt.mapping===Ba?tt.image.height:null,K=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=et!==void 0?et.length:0,Rt=0;X.morphAttributes.position!==void 0&&(Rt=1),X.morphAttributes.normal!==void 0&&(Rt=2),X.morphAttributes.color!==void 0&&(Rt=3);let Yt,q,nt,xt;if(K){let ae=Rn[K];Yt=ae.vertexShader,q=ae.fragmentShader}else Yt=S.vertexShader,q=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),xt=l.getFragmentShaderID(S);let rt=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),kt=N.isInstancedMesh===!0,Xt=N.isBatchedMesh===!0,$=!!S.map,gt=!!S.matcap,Kt=!!tt,U=!!S.aoMap,Pe=!!S.lightMap,Gt=!!S.bumpMap,Jt=!!S.normalMap,It=!!S.displacementMap,he=!!S.emissiveMap,Pt=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,B=S.clearcoat>0,J=S.dispersion>0,Q=S.iridescence>0,Z=S.sheen>0,Et=S.transmission>0,ct=E&&!!S.anisotropyMap,vt=B&&!!S.clearcoatMap,Qt=B&&!!S.clearcoatNormalMap,it=B&&!!S.clearcoatRoughnessMap,yt=Q&&!!S.iridescenceMap,Lt=Q&&!!S.iridescenceThicknessMap,Ut=Z&&!!S.sheenColorMap,_t=Z&&!!S.sheenRoughnessMap,jt=!!S.specularMap,Wt=!!S.specularColorMap,le=!!S.specularIntensityMap,k=Et&&!!S.transmissionMap,lt=Et&&!!S.thicknessMap,W=!!S.gradientMap,j=!!S.alphaMap,pt=S.alphaTest>0,ut=!!S.alphaHash,Ot=!!S.extensions,ve=hi;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ve=s.toneMapping);let Le={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:q,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&N._colorsTexture!==null,instancing:kt,instancingColor:kt&&N.instanceColor!==null,instancingMorph:kt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ds,alphaToCoverage:!!S.alphaToCoverage,map:$,matcap:gt,envMap:Kt,envMapMode:Kt&&tt.mapping,envMapCubeUVHeight:L,aoMap:U,lightMap:Pe,bumpMap:Gt,normalMap:Jt,displacementMap:d&&It,emissiveMap:he,normalMapObjectSpace:Jt&&S.normalMapType===Pf,normalMapTangentSpace:Jt&&S.normalMapType===Lc,metalnessMap:Pt,roughnessMap:P,anisotropy:E,anisotropyMap:ct,clearcoat:B,clearcoatMap:vt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:it,dispersion:J,iridescence:Q,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:Z,sheenColorMap:Ut,sheenRoughnessMap:_t,specularMap:jt,specularColorMap:Wt,specularIntensityMap:le,transmission:Et,transmissionMap:k,thicknessMap:lt,gradientMap:W,opaque:S.transparent===!1&&S.blending===gs&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:pt,alphaHash:ut,combine:S.combine,mapUv:$&&p(S.map.channel),aoMapUv:U&&p(S.aoMap.channel),lightMapUv:Pe&&p(S.lightMap.channel),bumpMapUv:Gt&&p(S.bumpMap.channel),normalMapUv:Jt&&p(S.normalMap.channel),displacementMapUv:It&&p(S.displacementMap.channel),emissiveMapUv:he&&p(S.emissiveMap.channel),metalnessMapUv:Pt&&p(S.metalnessMap.channel),roughnessMapUv:P&&p(S.roughnessMap.channel),anisotropyMapUv:ct&&p(S.anisotropyMap.channel),clearcoatMapUv:vt&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&p(S.sheenRoughnessMap.channel),specularMapUv:jt&&p(S.specularMap.channel),specularColorMapUv:Wt&&p(S.specularColorMap.channel),specularIntensityMapUv:le&&p(S.specularIntensityMap.channel),transmissionMapUv:k&&p(S.transmissionMap.channel),thicknessMapUv:lt&&p(S.thicknessMap.channel),alphaMapUv:j&&p(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Jt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&($||j),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:$&&S.map.isVideoTexture===!0&&te.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&te.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===fe,flipSided:S.side===Ce,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function x(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let b=g[S.type],C;if(b){let D=Rn[b];C=np.clone(D.uniforms)}else C=S.uniforms;return C}function T(S,b){let C;for(let D=0,N=h.length;D<N;D++){let O=h[D];if(O.cacheKey===b){C=O,++C.usedTimes;break}}return C===void 0&&(C=new hx(s,b,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:R}}function fx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function px(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function gu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,p,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:p,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=f,x.groupOrder=g,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function o(u,d,f,g,p,m){let x=a(u,d,f,g,p,m);f.transmission>0?n.push(x):f.transparent===!0?i.push(x):e.push(x)}function l(u,d,f,g,p,m){let x=a(u,d,f,g,p,m);f.transmission>0?n.unshift(x):f.transparent===!0?i.unshift(x):e.unshift(x)}function c(u,d){e.length>1&&e.sort(u||px),n.length>1&&n.sort(d||gu),i.length>1&&i.sort(d||gu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function mx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new xu,s.set(n,[a])):i>=r.length?(a=new xu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function gx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new At};break;case"SpotLight":e={position:new I,direction:new I,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function xx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var vx=0;function yx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _x(s){let t=new gx,e=xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new qt,a=new qt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,p=0,m=0,x=0,v=0,y=0,_=0,T=0,M=0,w=0;c.sort(yx);for(let S=0,b=c.length;S<b;S++){let C=c[S],D=C.color,N=C.intensity,O=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*N,u+=D.g*N,d+=D.b*N;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],N);w++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,L=e.get(C);L.shadowIntensity=tt.intensity,L.shadowBias=tt.bias,L.shadowNormalBias=tt.normalBias,L.shadowRadius=tt.radius,L.shadowMapSize=tt.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=H,f++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(D).multiplyScalar(N),H.distance=O,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[p]=H;let tt=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,tt.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[p]=tt.matrix,C.castShadow){let L=e.get(C);L.shadowIntensity=tt.intensity,L.shadowBias=tt.bias,L.shadowNormalBias=tt.normalBias,L.shadowRadius=tt.radius,L.shadowMapSize=tt.mapSize,n.spotShadow[p]=L,n.spotShadowMap[p]=X,_++}p++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(D).multiplyScalar(N),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let tt=C.shadow,L=e.get(C);L.shadowIntensity=tt.intensity,L.shadowBias=tt.bias,L.shadowNormalBias=tt.normalBias,L.shadowRadius=tt.radius,L.shadowMapSize=tt.mapSize,L.shadowCameraNear=tt.camera.near,L.shadowCameraFar=tt.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(N),H.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[x]=H,x++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==p||R.rectAreaLength!==m||R.hemiLength!==x||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=p,n.rectArea.length=m,n.point.length=g,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,R.directionalLength=f,R.pointLength=g,R.spotLength=p,R.rectAreaLength=m,R.hemiLength=x,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=w,n.version=vx++)}function l(c,h){let u=0,d=0,f=0,g=0,p=0,m=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let y=c[x];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function vu(s){let t=new _x(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Mx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new vu(s),t.set(i,[o])):r>=a.length?(o=new vu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nc=class extends Jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`;function Sx(s,t,e){let n=new fr,i=new Dt,r=new Dt,a=new ee,o=new nc({depthPacking:Cf}),l=new ic,c={},h=e.maxTextureSize,u={[ui]:Ce,[Ce]:ui,[fe]:fe},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:bx,fragmentShader:wx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let x=this.type;this.render=function(M,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ci),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=x!==Wn&&this.type===Wn,O=x===Wn&&this.type!==Wn;for(let X=0,H=M.length;X<H;X++){let tt=M[X],L=tt.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let K=L.getFrameExtents();if(i.multiply(K),r.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,L.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,L.mapSize.y=r.y)),L.map===null||N===!0||O===!0){let ft=this.type!==Wn?{minFilter:Be,magFilter:Be}:{};L.map!==null&&L.map.dispose(),L.map=new xn(i.x,i.y,ft),L.map.texture.name=tt.name+".shadowMap",L.camera.updateProjectionMatrix()}s.setRenderTarget(L.map),s.clear();let et=L.getViewportCount();for(let ft=0;ft<et;ft++){let Rt=L.getViewport(ft);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),D.viewport(a),L.updateMatrices(tt,ft),n=L.getFrustum(),_(w,R,L.camera,tt,this.type)}L.isPointLightShadow!==!0&&this.type===Wn&&v(L,R),L.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,C)};function v(M,w){let R=t.update(p);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xn(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,R,d,p,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,R,f,p,null)}function y(M,w,R,S){let b=null,C=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=b.uuid,N=w.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let X=O[N];X===void 0&&(X=b.clone(),O[N]=X,w.addEventListener("dispose",T)),b=X}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Wn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=R}return b}function _(M,w,R,S,b){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Wn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let N=t.update(M),O=M.material;if(Array.isArray(O)){let X=N.groups;for(let H=0,tt=X.length;H<tt;H++){let L=X[H],K=O[L.materialIndex];if(K&&K.visible){let et=y(M,K,S,b);M.onBeforeShadow(s,M,w,R,N,et,L),s.renderBufferDirect(R,null,N,et,M,L),M.onAfterShadow(s,M,w,R,N,et,L)}}}else if(O.visible){let X=y(M,O,S,b);M.onBeforeShadow(s,M,w,R,N,X,null),s.renderBufferDirect(R,null,N,X,M,null),M.onAfterShadow(s,M,w,R,N,X,null)}}let D=M.children;for(let N=0,O=D.length;N<O;N++)_(D[N],w,R,S,b)}function T(M){M.target.removeEventListener("dispose",T);for(let R in c){let S=c[R],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Ex={[ol]:ll,[cl]:dl,[hl]:fl,[_s]:ul,[ll]:ol,[dl]:cl,[fl]:hl,[ul]:_s};function Tx(s,t){function e(){let k=!1,lt=new ee,W=null,j=new ee(0,0,0,0);return{setMask:function(pt){W!==pt&&!k&&(s.colorMask(pt,pt,pt,pt),W=pt)},setLocked:function(pt){k=pt},setClear:function(pt,ut,Ot,ve,Le){Le===!0&&(pt*=ve,ut*=ve,Ot*=ve),lt.set(pt,ut,Ot,ve),j.equals(lt)===!1&&(s.clearColor(pt,ut,Ot,ve),j.copy(lt))},reset:function(){k=!1,W=null,j.set(-1,0,0,0)}}}function n(){let k=!1,lt=!1,W=null,j=null,pt=null;return{setReversed:function(ut){if(lt!==ut){let Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let ve=pt;pt=null,this.setClear(ve)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?rt(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(ut){W!==ut&&!k&&(s.depthMask(ut),W=ut)},setFunc:function(ut){if(lt&&(ut=Ex[ut]),j!==ut){switch(ut){case ol:s.depthFunc(s.NEVER);break;case ll:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case hl:s.depthFunc(s.EQUAL);break;case ul:s.depthFunc(s.GEQUAL);break;case dl:s.depthFunc(s.GREATER);break;case fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ut}},setLocked:function(ut){k=ut},setClear:function(ut){pt!==ut&&(lt&&(ut=1-ut),s.clearDepth(ut),pt=ut)},reset:function(){k=!1,W=null,j=null,pt=null,lt=!1}}}function i(){let k=!1,lt=null,W=null,j=null,pt=null,ut=null,Ot=null,ve=null,Le=null;return{setTest:function(ae){k||(ae?rt(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(ae){lt!==ae&&!k&&(s.stencilMask(ae),lt=ae)},setFunc:function(ae,hn,Fn){(W!==ae||j!==hn||pt!==Fn)&&(s.stencilFunc(ae,hn,Fn),W=ae,j=hn,pt=Fn)},setOp:function(ae,hn,Fn){(ut!==ae||Ot!==hn||ve!==Fn)&&(s.stencilOp(ae,hn,Fn),ut=ae,Ot=hn,ve=Fn)},setLocked:function(ae){k=ae},setClear:function(ae){Le!==ae&&(s.clearStencil(ae),Le=ae)},reset:function(){k=!1,lt=null,W=null,j=null,pt=null,ut=null,Ot=null,ve=null,Le=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,p=!1,m=null,x=null,v=null,y=null,_=null,T=null,M=null,w=new At(0,0,0),R=0,S=!1,b=null,C=null,D=null,N=null,O=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(L)[1]),H=tt>=1):L.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),H=tt>=2);let K=null,et={},ft=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),Yt=new ee().fromArray(ft),q=new ee().fromArray(Rt);function nt(k,lt,W,j){let pt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(k,ut),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<W;Ot++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(lt+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return ut}let xt={};xt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(_s),Gt(!1),Jt(_h),rt(s.CULL_FACE),U(ci);function rt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Ct(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function kt(k,lt){return u[k]!==lt?(s.bindFramebuffer(k,lt),u[k]=lt,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function Xt(k,lt){let W=f,j=!1;if(k){W=d.get(lt),W===void 0&&(W=[],d.set(lt,W));let pt=k.textures;if(W.length!==pt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Ot=pt.length;ut<Ot;ut++)W[ut]=s.COLOR_ATTACHMENT0+ut;W.length=pt.length,j=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,j=!0);j&&s.drawBuffers(W)}function $(k){return g!==k?(s.useProgram(k),g=k,!0):!1}let gt={[Xn]:s.FUNC_ADD,[nf]:s.FUNC_SUBTRACT,[sf]:s.FUNC_REVERSE_SUBTRACT};gt[rf]=s.MIN,gt[af]=s.MAX;let Kt={[of]:s.ZERO,[bc]:s.ONE,[lf]:s.SRC_COLOR,[al]:s.SRC_ALPHA,[pf]:s.SRC_ALPHA_SATURATE,[df]:s.DST_COLOR,[hf]:s.DST_ALPHA,[cf]:s.ONE_MINUS_SRC_COLOR,[hr]:s.ONE_MINUS_SRC_ALPHA,[ff]:s.ONE_MINUS_DST_COLOR,[uf]:s.ONE_MINUS_DST_ALPHA,[mf]:s.CONSTANT_COLOR,[gf]:s.ONE_MINUS_CONSTANT_COLOR,[xf]:s.CONSTANT_ALPHA,[vf]:s.ONE_MINUS_CONSTANT_ALPHA};function U(k,lt,W,j,pt,ut,Ot,ve,Le,ae){if(k===ci){p===!0&&(Ct(s.BLEND),p=!1);return}if(p===!1&&(rt(s.BLEND),p=!0),k!==Mc){if(k!==m||ae!==S){if((x!==Xn||_!==Xn)&&(s.blendEquation(s.FUNC_ADD),x=Xn,_=Xn),ae)switch(k){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ga:s.blendFunc(s.ONE,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ga:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,T=null,M=null,w.set(0,0,0),R=0,m=k,S=ae}return}pt=pt||lt,ut=ut||W,Ot=Ot||j,(lt!==x||pt!==_)&&(s.blendEquationSeparate(gt[lt],gt[pt]),x=lt,_=pt),(W!==v||j!==y||ut!==T||Ot!==M)&&(s.blendFuncSeparate(Kt[W],Kt[j],Kt[ut],Kt[Ot]),v=W,y=j,T=ut,M=Ot),(ve.equals(w)===!1||Le!==R)&&(s.blendColor(ve.r,ve.g,ve.b,Le),w.copy(ve),R=Le),m=k,S=!1}function Pe(k,lt){k.side===fe?Ct(s.CULL_FACE):rt(s.CULL_FACE);let W=k.side===Ce;lt&&(W=!W),Gt(W),k.blending===gs&&k.transparent===!1?U(ci):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let j=k.stencilWrite;o.setTest(j),j&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),he(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(k){b!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),b=k)}function Jt(k){k!==tf?(rt(s.CULL_FACE),k!==C&&(k===_h?s.cullFace(s.BACK):k===ef?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),C=k}function It(k){k!==D&&(H&&s.lineWidth(k),D=k)}function he(k,lt,W){k?(rt(s.POLYGON_OFFSET_FILL),(N!==lt||O!==W)&&(s.polygonOffset(lt,W),N=lt,O=W)):Ct(s.POLYGON_OFFSET_FILL)}function Pt(k){k?rt(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function P(k){k===void 0&&(k=s.TEXTURE0+X-1),K!==k&&(s.activeTexture(k),K=k)}function E(k,lt,W){W===void 0&&(K===null?W=s.TEXTURE0+X-1:W=K);let j=et[W];j===void 0&&(j={type:void 0,texture:void 0},et[W]=j),(j.type!==k||j.texture!==lt)&&(K!==W&&(s.activeTexture(W),K=W),s.bindTexture(k,lt||xt[k]),j.type=k,j.texture=lt)}function B(){let k=et[K];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(k){Yt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Yt.copy(k))}function _t(k){q.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function jt(k,lt){let W=c.get(lt);W===void 0&&(W=new WeakMap,c.set(lt,W));let j=W.get(k);j===void 0&&(j=s.getUniformBlockIndex(lt,k.name),W.set(k,j))}function Wt(k,lt){let j=c.get(lt).get(k);l.get(lt)!==j&&(s.uniformBlockBinding(lt,j,k.__bindingPointIndex),l.set(lt,j))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,et={},u={},d=new WeakMap,f=[],g=null,p=!1,m=null,x=null,v=null,y=null,_=null,T=null,M=null,w=new At(0,0,0),R=0,S=!1,b=null,C=null,D=null,N=null,O=null,Yt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Ct,bindFramebuffer:kt,drawBuffers:Xt,useProgram:$,setBlending:U,setMaterial:Pe,setFlipSided:Gt,setCullFace:Jt,setLineWidth:It,setPolygonOffset:he,setScissorTest:Pt,activeTexture:P,bindTexture:E,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:yt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:Wt,texStorage2D:Qt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ct,compressedTexSubImage3D:vt,scissor:Ut,viewport:_t,reset:le}}function yu(s,t,e,n){let i=Ax(n);switch(e){case zu:return s*t;case Nu:return s*t;case Ou:return s*t*2;case Rc:return s*t/i.components*i.byteLength;case Cc:return s*t/i.components*i.byteLength;case Bu:return s*t*2/i.components*i.byteLength;case Pc:return s*t*2/i.components*i.byteLength;case Fu:return s*t*3/i.components*i.byteLength;case rn:return s*t*4/i.components*i.byteLength;case Ic:return s*t*4/i.components*i.byteLength;case ua:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vl:case _l:return Math.max(s,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(s,8)*Math.max(t,8)/2;case Ml:case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ma:case Nl:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hu:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hl:case Vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ax(s){switch(s){case Zn:case Du:return{byteLength:1,components:1};case ur:case ku:case _r:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case Di:case Ec:case gn:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Rx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):dr("canvas")}function p(P,E,B){let J=1,Q=Pt(P);if((Q.width>B||Q.height>B)&&(J=B/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(J*Q.width),Et=Math.floor(J*Q.height);u===void 0&&(u=g(Z,Et));let ct=E?g(Z,Et):u;return ct.width=Z,ct.height=Et,ct.getContext("2d").drawImage(P,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Et+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function x(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,E,B,J,Q=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=E;if(E===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8)),E===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),E===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8)),E===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),E===s.RGBA){let Et=Q?Ha:te.getTransfer(J);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=Et===oe?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,E){let B;return P?E===null||E===Di||E===ws?B=s.DEPTH24_STENCIL8:E===gn?B=s.DEPTH32F_STENCIL8:E===ur&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Di||E===ws?B=s.DEPTH_COMPONENT24:E===gn?B=s.DEPTH_COMPONENT32F:E===ur&&(B=s.DEPTH_COMPONENT16),B}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Be&&P.minFilter!==Qe?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function M(P){let E=P.target;E.removeEventListener("dispose",M),R(E),E.isVideoTexture&&h.delete(E)}function w(P){let E=P.target;E.removeEventListener("dispose",w),b(E)}function R(P){let E=n.get(P);if(E.__webglInit===void 0)return;let B=P.source,J=d.get(B);if(J){let Q=J[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(P),Object.keys(J).length===0&&d.delete(B)}n.remove(P)}function S(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let B=P.source,J=d.get(B);delete J[E.__cacheKey],a.memory.textures--}function b(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let Q=0;Q<E.__webglFramebuffer[J].length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[J][Q]);else s.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)s.deleteFramebuffer(E.__webglFramebuffer[J]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let B=P.textures;for(let J=0,Q=B.length;J<Q;J++){let Z=n.get(B[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(P)}let C=0;function D(){C=0}function N(){let P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function O(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function X(P,E){let B=n.get(P);if(P.isVideoTexture&&It(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,P,E);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+E)}function H(P,E){let B=n.get(P);if(P.version>0&&B.__version!==P.version){q(B,P,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+E)}function tt(P,E){let B=n.get(P);if(P.version>0&&B.__version!==P.version){q(B,P,E);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+E)}function L(P,E){let B=n.get(P);if(P.version>0&&B.__version!==P.version){nt(B,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+E)}let K={[Li]:s.REPEAT,[Ii]:s.CLAMP_TO_EDGE,[gl]:s.MIRRORED_REPEAT},et={[Be]:s.NEAREST,[Af]:s.NEAREST_MIPMAP_NEAREST,[Hr]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[To]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},ft={[If]:s.NEVER,[Ff]:s.ALWAYS,[Lf]:s.LESS,[Vu]:s.LEQUAL,[Df]:s.EQUAL,[zf]:s.GEQUAL,[kf]:s.GREATER,[Uf]:s.NOTEQUAL};function Rt(P,E){if(E.type===gn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Qe||E.magFilter===To||E.magFilter===Hr||E.magFilter===qn||E.minFilter===Qe||E.minFilter===To||E.minFilter===Hr||E.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,K[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,K[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,K[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,et[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,et[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Be||E.minFilter!==Hr&&E.minFilter!==qn||E.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Yt(P,E){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",M));let J=E.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let Z=O(E);if(Z!==P.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Z].usedTimes++;let Et=Q[P.__cacheKey];Et!==void 0&&(Q[P.__cacheKey].usedTimes--,Et.usedTimes===0&&S(E)),P.__cacheKey=Z,P.__webglTexture=Q[Z].texture}return B}function q(P,E,B){let J=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=s.TEXTURE_3D);let Q=Yt(P,E),Z=E.source;e.bindTexture(J,P.__webglTexture,s.TEXTURE0+B);let Et=n.get(Z);if(Z.version!==Et.__version||Q===!0){e.activeTexture(s.TEXTURE0+B);let ct=te.getPrimaries(te.workingColorSpace),vt=E.colorSpace===mn?null:te.getPrimaries(E.colorSpace),Qt=E.colorSpace===mn||ct===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let it=p(E.image,!1,i.maxTextureSize);it=he(E,it);let yt=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),Ut=y(E.internalFormat,yt,Lt,E.colorSpace,E.isVideoTexture);Rt(J,E);let _t,jt=E.mipmaps,Wt=E.isVideoTexture!==!0,le=Et.__version===void 0||Q===!0,k=Z.dataReady,lt=T(E,it);if(E.isDepthTexture)Ut=_(E.format===Ss,E.type),le&&(Wt?e.texStorage2D(s.TEXTURE_2D,1,Ut,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Ut,it.width,it.height,0,yt,Lt,null));else if(E.isDataTexture)if(jt.length>0){Wt&&le&&e.texStorage2D(s.TEXTURE_2D,lt,Ut,jt[0].width,jt[0].height);for(let W=0,j=jt.length;W<j;W++)_t=jt[W],Wt?k&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t.width,_t.height,yt,Lt,_t.data):e.texImage2D(s.TEXTURE_2D,W,Ut,_t.width,_t.height,0,yt,Lt,_t.data);E.generateMipmaps=!1}else Wt?(le&&e.texStorage2D(s.TEXTURE_2D,lt,Ut,it.width,it.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,yt,Lt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,it.width,it.height,0,yt,Lt,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Wt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Ut,jt[0].width,jt[0].height,it.depth);for(let W=0,j=jt.length;W<j;W++)if(_t=jt[W],E.format!==rn)if(yt!==null)if(Wt){if(k)if(E.layerUpdates.size>0){let pt=yu(_t.width,_t.height,E.format,E.type);for(let ut of E.layerUpdates){let Ot=_t.data.subarray(ut*pt/_t.data.BYTES_PER_ELEMENT,(ut+1)*pt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ut,_t.width,_t.height,1,yt,Ot)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,it.depth,yt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Ut,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,it.depth,yt,Lt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Ut,_t.width,_t.height,it.depth,0,yt,Lt,_t.data)}else{Wt&&le&&e.texStorage2D(s.TEXTURE_2D,lt,Ut,jt[0].width,jt[0].height);for(let W=0,j=jt.length;W<j;W++)_t=jt[W],E.format!==rn?yt!==null?Wt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?k&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t.width,_t.height,yt,Lt,_t.data):e.texImage2D(s.TEXTURE_2D,W,Ut,_t.width,_t.height,0,yt,Lt,_t.data)}else if(E.isDataArrayTexture)if(Wt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Ut,it.width,it.height,it.depth),k)if(E.layerUpdates.size>0){let W=yu(it.width,it.height,E.format,E.type);for(let j of E.layerUpdates){let pt=it.data.subarray(j*W/it.data.BYTES_PER_ELEMENT,(j+1)*W/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,yt,Lt,pt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Lt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,it.width,it.height,it.depth,0,yt,Lt,it.data);else if(E.isData3DTexture)Wt?(le&&e.texStorage3D(s.TEXTURE_3D,lt,Ut,it.width,it.height,it.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Lt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,it.width,it.height,it.depth,0,yt,Lt,it.data);else if(E.isFramebufferTexture){if(le)if(Wt)e.texStorage2D(s.TEXTURE_2D,lt,Ut,it.width,it.height);else{let W=it.width,j=it.height;for(let pt=0;pt<lt;pt++)e.texImage2D(s.TEXTURE_2D,pt,Ut,W,j,0,yt,Lt,null),W>>=1,j>>=1}}else if(jt.length>0){if(Wt&&le){let W=Pt(jt[0]);e.texStorage2D(s.TEXTURE_2D,lt,Ut,W.width,W.height)}for(let W=0,j=jt.length;W<j;W++)_t=jt[W],Wt?k&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,yt,Lt,_t):e.texImage2D(s.TEXTURE_2D,W,Ut,yt,Lt,_t);E.generateMipmaps=!1}else if(Wt){if(le){let W=Pt(it);e.texStorage2D(s.TEXTURE_2D,lt,Ut,W.width,W.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Lt,it)}else e.texImage2D(s.TEXTURE_2D,0,Ut,yt,Lt,it);m(E)&&x(J),Et.__version=Z.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function nt(P,E,B){if(E.image.length!==6)return;let J=Yt(P,E),Q=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+B);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+B);let Et=te.getPrimaries(te.workingColorSpace),ct=E.colorSpace===mn?null:te.getPrimaries(E.colorSpace),vt=E.colorSpace===mn||Et===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Qt=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let j=0;j<6;j++)!Qt&&!it?yt[j]=p(E.image[j],!0,i.maxCubemapSize):yt[j]=it?E.image[j].image:E.image[j],yt[j]=he(E,yt[j]);let Lt=yt[0],Ut=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),jt=y(E.internalFormat,Ut,_t,E.colorSpace),Wt=E.isVideoTexture!==!0,le=Z.__version===void 0||J===!0,k=Q.dataReady,lt=T(E,Lt);Rt(s.TEXTURE_CUBE_MAP,E);let W;if(Qt){Wt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,jt,Lt.width,Lt.height);for(let j=0;j<6;j++){W=yt[j].mipmaps;for(let pt=0;pt<W.length;pt++){let ut=W[pt];E.format!==rn?Ut!==null?Wt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,jt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ut,_t,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,jt,ut.width,ut.height,0,Ut,_t,ut.data)}}}else{if(W=E.mipmaps,Wt&&le){W.length>0&&lt++;let j=Pt(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,jt,j.width,j.height)}for(let j=0;j<6;j++)if(it){Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,yt[j].width,yt[j].height,Ut,_t,yt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,jt,yt[j].width,yt[j].height,0,Ut,_t,yt[j].data);for(let pt=0;pt<W.length;pt++){let Ot=W[pt].image[j].image;Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ot.width,Ot.height,Ut,_t,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,jt,Ot.width,Ot.height,0,Ut,_t,Ot.data)}}else{Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut,_t,yt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,jt,Ut,_t,yt[j]);for(let pt=0;pt<W.length;pt++){let ut=W[pt];Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ut,_t,ut.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,jt,Ut,_t,ut.image[j])}}}m(E)&&x(s.TEXTURE_CUBE_MAP),Z.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,B,J,Q,Z){let Et=r.convert(B.format,B.colorSpace),ct=r.convert(B.type),vt=y(B.internalFormat,Et,ct,B.colorSpace),Qt=n.get(E),it=n.get(B);if(it.__renderTarget=E,!Qt.__hasExternalTextures){let yt=Math.max(1,E.width>>Z),Lt=Math.max(1,E.height>>Z);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,vt,yt,Lt,E.depth,0,Et,ct,null):e.texImage2D(Q,Z,vt,yt,Lt,0,Et,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Jt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Q,it.__webglTexture,0,Gt(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Q,it.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(P,E,B){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let J=E.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=_(E.stencilBuffer,Q),Et=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Gt(E);Jt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Z,E.width,E.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,P)}else{let J=E.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],Et=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),vt=y(Z.internalFormat,Et,ct,Z.colorSpace),Qt=Gt(E);B&&Jt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,vt,E.width,E.height):Jt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,vt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,vt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let Q=J.__webglTexture,Z=Gt(E);if(E.depthTexture.format===xs)Jt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Ss)Jt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function kt(P){let E=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=J}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ct(E.__webglFramebuffer,P)}else if(B){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=s.createRenderbuffer(),rt(E.__webglDepthbuffer[J],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),rt(E.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(P,E,B){let J=n.get(P);E!==void 0&&xt(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&kt(P)}function $(P){let E=P.texture,B=n.get(P),J=n.get(E);P.addEventListener("dispose",w);let Q=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Et=Q.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=E.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[ct]=[];for(let vt=0;vt<E.mipmaps.length;vt++)B.__webglFramebuffer[ct][vt]=s.createFramebuffer()}else B.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)B.__webglFramebuffer[ct]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Et)for(let ct=0,vt=Q.length;ct<vt;ct++){let Qt=n.get(Q[ct]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Jt(P)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){let vt=Q[ct];B.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ct]);let Qt=r.convert(vt.format,vt.colorSpace),it=r.convert(vt.type),yt=y(vt.internalFormat,Qt,it,vt.colorSpace,P.isXRRenderTarget===!0),Lt=Gt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,yt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,B.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)xt(B.__webglFramebuffer[ct][vt],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt);else xt(B.__webglFramebuffer[ct],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(E)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ct=0,vt=Q.length;ct<vt;ct++){let Qt=Q[ct],it=n.get(Qt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),Rt(s.TEXTURE_2D,Qt),xt(B.__webglFramebuffer,P,Qt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(Qt)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),Rt(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)xt(B.__webglFramebuffer[vt],P,E,s.COLOR_ATTACHMENT0,ct,vt);else xt(B.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,ct,0);m(E)&&x(ct),e.unbindTexture()}P.depthBuffer&&kt(P)}function gt(P){let E=P.textures;for(let B=0,J=E.length;B<J;B++){let Q=E[B];if(m(Q)){let Z=v(P),Et=n.get(Q).__webglTexture;e.bindTexture(Z,Et),x(Z),e.unbindTexture()}}}let Kt=[],U=[];function Pe(P){if(P.samples>0){if(Jt(P)===!1){let E=P.textures,B=P.width,J=P.height,Q=s.COLOR_BUFFER_BIT,Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(P),ct=E.length>1;if(ct)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);let Qt=n.get(E[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,B,J,0,0,B,J,Q,s.NEAREST),l===!0&&(Kt.length=0,U.length=0,Kt.push(s.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Kt.push(Z),U.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);let Qt=n.get(E[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Gt(P){return Math.min(i.maxSamples,P.samples)}function Jt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function It(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function he(P,E){let B=P.colorSpace,J=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Ds&&B!==mn&&(te.getTransfer(B)===oe?(J!==rn||Q!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=tt,this.setTextureCube=L,this.rebindTextures=Xt,this.setupRenderTarget=$,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Jt}function Cx(s,t){function e(n,i=mn){let r,a=te.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===Tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return s.BYTE;if(n===ku)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===Ec)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===_r)return s.HALF_FLOAT;if(n===zu)return s.ALPHA;if(n===Fu)return s.RGB;if(n===rn)return s.RGBA;if(n===Nu)return s.LUMINANCE;if(n===Ou)return s.LUMINANCE_ALPHA;if(n===xs)return s.DEPTH_COMPONENT;if(n===Ss)return s.DEPTH_STENCIL;if(n===Rc)return s.RED;if(n===Cc)return s.RED_INTEGER;if(n===Bu)return s.RG;if(n===Pc)return s.RG_INTEGER;if(n===Ic)return s.RGBA_INTEGER;if(n===ua||n===da||n===fa||n===pa)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===yl||n===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===bl)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===kl||n===Ul||n===zl||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===Nl||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hu||n===Bl||n===Hl||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var sc=class extends Se{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Cn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,n),x=this._getHandJoint(c,p);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ue,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:Ix,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends di{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,p=new rc,m=e.getContextAttributes(),x=null,v=null,y=[],_=[],T=new Dt,M=null,w=new Se;w.viewport=new ee;let R=new Se;R.viewport=new ee;let S=[w,R],b=new sc,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let nt=y[q];return nt===void 0&&(nt=new cr,y[q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(q){let nt=y[q];return nt===void 0&&(nt=new cr,y[q]=nt),nt.getGripSpace()},this.getHand=function(q){let nt=y[q];return nt===void 0&&(nt=new cr,y[q]=nt),nt.getHandSpace()};function N(q){let nt=_.indexOf(q.inputSource);if(nt===-1)return;let xt=y[nt];xt!==void 0&&(xt.update(q.inputSource,q.frame,c||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",X);for(let q=0;q<y.length;q++){let nt=_[q];nt!==null&&(_[q]=null,y[q].disconnect(nt))}C=null,D=null,p.reset(),t.setRenderTarget(x),f=null,d=null,u=null,i=null,v=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new xn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,xt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Ss:xs,xt=m.stencil?ws:Di);let Ct={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ct),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new xn(d.textureWidth,d.textureHeight,{format:rn,type:Zn,depthTexture:new Aa(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(q){for(let nt=0;nt<q.removed.length;nt++){let xt=q.removed[nt],rt=_.indexOf(xt);rt>=0&&(_[rt]=null,y[rt].disconnect(xt))}for(let nt=0;nt<q.added.length;nt++){let xt=q.added[nt],rt=_.indexOf(xt);if(rt===-1){for(let kt=0;kt<y.length;kt++)if(kt>=_.length){_.push(xt),rt=kt;break}else if(_[kt]===null){_[kt]=xt,rt=kt;break}if(rt===-1)break}let Ct=y[rt];Ct&&Ct.connect(xt)}}let H=new I,tt=new I;function L(q,nt,xt){H.setFromMatrixPosition(nt.matrixWorld),tt.setFromMatrixPosition(xt.matrixWorld);let rt=H.distanceTo(tt),Ct=nt.projectionMatrix.elements,kt=xt.projectionMatrix.elements,Xt=Ct[14]/(Ct[10]-1),$=Ct[14]/(Ct[10]+1),gt=(Ct[9]+1)/Ct[5],Kt=(Ct[9]-1)/Ct[5],U=(Ct[8]-1)/Ct[0],Pe=(kt[8]+1)/kt[0],Gt=Xt*U,Jt=Xt*Pe,It=rt/(-U+Pe),he=It*-U;if(nt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(he),q.translateZ(It),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ct[10]===-1)q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Pt=Xt+It,P=$+It,E=Gt-he,B=Jt+(rt-he),J=gt*$/P*Pt,Q=Kt*$/P*Pt;q.projectionMatrix.makePerspective(E,B,J,Q,Pt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,nt){nt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(nt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let nt=q.near,xt=q.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),b.near=R.near=w.near=nt,b.far=R.far=w.far=xt,(C!==b.near||D!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,D=b.far),w.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,b.layers.mask=w.layers.mask|R.layers.mask;let rt=q.parent,Ct=b.cameras;K(b,rt);for(let kt=0;kt<Ct.length;kt++)K(Ct[kt],rt);Ct.length===2?L(b,w,R):b.projectionMatrix.copy(w.projectionMatrix),et(q,b,rt)};function et(q,nt,xt){xt===null?q.matrix.copy(nt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(nt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(b)};let ft=null;function Rt(q,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let rt=!1;xt.length!==b.cameras.length&&(b.cameras.length=0,rt=!0);for(let kt=0;kt<xt.length;kt++){let Xt=xt[kt],$=null;if(f!==null)$=f.getViewport(Xt);else{let Kt=u.getViewSubImage(d,Xt);$=Kt.viewport,kt===0&&(t.setRenderTargetTextures(v,Kt.colorTexture,d.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(v))}let gt=S[kt];gt===void 0&&(gt=new Se,gt.layers.enable(kt),gt.viewport=new ee,S[kt]=gt),gt.matrix.fromArray(Xt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Xt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set($.x,$.y,$.width,$.height),kt===0&&(b.matrix.copy(gt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),rt===!0&&b.cameras.push(gt)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let kt=u.getDepthInformation(xt[0]);kt&&kt.isValid&&kt.texture&&p.init(t,kt,i.renderState)}}for(let xt=0;xt<y.length;xt++){let rt=_[xt],Ct=y[xt];rt!==null&&Ct!==void 0&&Ct.update(rt,nt,c||a)}ft&&ft(q,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Yt=new Xu;Yt.setAnimationLoop(Rt),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}},Ai=new yn,Dx=new qt;function kx(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,$u(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,v,y,_){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),p(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Ce&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Ce&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Ai.copy(_),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(Ai)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ce&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function p(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ux(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),T=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],_=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,w=_.length;M<w;M++){let R=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=R.length;S<b;S++){let C=R[S];if(f(C,M,S,T)===!0){let D=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],O=0;for(let X=0;X<N.length;X++){let H=N[X],tt=p(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,D+O,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,O),O+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,_,T){let M=v.value,w=y+"_"+_;if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:T[w]=M.clone(),!0;{let R=T[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[w]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(v){let y=v.uniforms,_=0,T=16;for(let w=0,R=y.length;w<R;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,C=S.length;b<C;b++){let D=S[b],N=Array.isArray(D.value)?D.value:[D.value];for(let O=0,X=N.length;O<X;O++){let H=N[O],tt=p(H),L=_%T,K=L%tt.boundary,et=L+K;_+=K,et!==0&&T-et<tt.storage&&(_+=T-et),D.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=tt.storage}}}let M=_%T;return M>0&&(_+=T-M),v.__size=_,v.__cache={},this}function p(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:x}}var As=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),p=new Int32Array(4),m=null,x=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=hi,this.toneMappingExposure=1;let _=this,T=!1,M=0,w=0,R=null,S=-1,b=null,C=new ee,D=new ee,N=null,O=new At(0),X=0,H=e.width,tt=e.height,L=1,K=null,et=null,ft=new ee(0,0,H,tt),Rt=new ee(0,0,H,tt),Yt=!1,q=new fr,nt=!1,xt=!1,rt=new qt,Ct=new qt,kt=new I,Xt=new ee,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Kt(){return R===null?L:1}let U=n;function Pe(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){let z="webgl2";if(U=Pe(z,A),U===null)throw Pe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Gt,Jt,It,he,Pt,P,E,B,J,Q,Z,Et,ct,vt,Qt,it,yt,Lt,Ut,_t,jt,Wt,le,k;function lt(){Gt=new J0(U),Gt.init(),Wt=new Cx(U,Gt),Jt=new $0(U,Gt,t,Wt),It=new Tx(U,Gt),Jt.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),he=new tg(U),Pt=new fx,P=new Rx(U,Gt,It,Pt,Jt,Wt,he),E=new q0(_),B=new Z0(_),J=new op(U),le=new G0(U,J),Q=new j0(U,J,he,le),Z=new ng(U,Q,J,he),Ut=new eg(U,Jt,P),it=new X0(Pt),Et=new dx(_,E,B,Gt,Jt,le,it),ct=new kx(_,Pt),vt=new mx,Qt=new Mx(Gt),Lt=new V0(_,E,B,It,Z,f,l),yt=new Sx(_,Z,Jt),k=new Ux(U,he,Jt,It),_t=new W0(U,Gt,he),jt=new Q0(U,Gt,he),he.programs=Et.programs,_.capabilities=Jt,_.extensions=Gt,_.properties=Pt,_.renderLists=vt,_.shadowMap=yt,_.state=It,_.info=he}lt();let W=new ac(_,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(A){A!==void 0&&(L=A,this.setSize(H,tt,!1))},this.getSize=function(A){return A.set(H,tt)},this.setSize=function(A,z,V=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,tt=z,e.width=Math.floor(A*L),e.height=Math.floor(z*L),V===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(H*L,tt*L).floor()},this.setDrawingBufferSize=function(A,z,V){H=A,tt=z,L=V,e.width=Math.floor(A*V),e.height=Math.floor(z*V),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,z,V,G){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,z,V,G),It.viewport(C.copy(ft).multiplyScalar(L).round())},this.getScissor=function(A){return A.copy(Rt)},this.setScissor=function(A,z,V,G){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,z,V,G),It.scissor(D.copy(Rt).multiplyScalar(L).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(A){It.setScissorTest(Yt=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(A=!0,z=!0,V=!0){let G=0;if(A){let F=!1;if(R!==null){let st=R.texture.format;F=st===Ic||st===Pc||st===Cc}if(F){let st=R.texture.type,dt=st===Zn||st===Di||st===ur||st===ws||st===Tc||st===Ac,bt=Lt.getClearColor(),wt=Lt.getClearAlpha(),zt=bt.r,Bt=bt.g,St=bt.b;dt?(g[0]=zt,g[1]=Bt,g[2]=St,g[3]=wt,U.clearBufferuiv(U.COLOR,0,g)):(p[0]=zt,p[1]=Bt,p[2]=St,p[3]=wt,U.clearBufferiv(U.COLOR,0,p))}else G|=U.COLOR_BUFFER_BIT}z&&(G|=U.DEPTH_BUFFER_BIT),V&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),vt.dispose(),Qt.dispose(),Pt.dispose(),E.dispose(),B.dispose(),Z.dispose(),le.dispose(),k.dispose(),Et.dispose(),W.dispose(),W.removeEventListener("sessionstart",hh),W.removeEventListener("sessionend",uh),Mi.stop()};function j(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=he.autoReset,z=yt.enabled,V=yt.autoUpdate,G=yt.needsUpdate,F=yt.type;lt(),he.autoReset=A,yt.enabled=z,yt.autoUpdate=V,yt.needsUpdate=G,yt.type=F}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ot(A){let z=A.target;z.removeEventListener("dispose",Ot),ve(z)}function ve(A){Le(A),Pt.remove(A)}function Le(A){let z=Pt.get(A).programs;z!==void 0&&(z.forEach(function(V){Et.releaseProgram(V)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,V,G,F,st){z===null&&(z=$);let dt=F.isMesh&&F.matrixWorld.determinant()<0,bt=Vd(A,z,V,G,F);It.setMaterial(G,dt);let wt=V.index,zt=1;if(G.wireframe===!0){if(wt=Q.getWireframeAttribute(V),wt===void 0)return;zt=2}let Bt=V.drawRange,St=V.attributes.position,ne=Bt.start*zt,ce=(Bt.start+Bt.count)*zt;st!==null&&(ne=Math.max(ne,st.start*zt),ce=Math.min(ce,(st.start+st.count)*zt)),wt!==null?(ne=Math.max(ne,0),ce=Math.min(ce,wt.count)):St!=null&&(ne=Math.max(ne,0),ce=Math.min(ce,St.count));let ue=ce-ne;if(ue<0||ue===1/0)return;le.setup(F,G,bt,V,wt);let We,ie=_t;if(wt!==null&&(We=J.get(wt),ie=jt,ie.setIndex(We)),F.isMesh)G.wireframe===!0?(It.setLineWidth(G.wireframeLinewidth*Kt()),ie.setMode(U.LINES)):ie.setMode(U.TRIANGLES);else if(F.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),It.setLineWidth(Tt*Kt()),F.isLineSegments?ie.setMode(U.LINES):F.isLineLoop?ie.setMode(U.LINE_LOOP):ie.setMode(U.LINE_STRIP)}else F.isPoints?ie.setMode(U.POINTS):F.isSprite&&ie.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ie.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ie.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Tt=F._multiDrawStarts,Nn=F._multiDrawCounts,se=F._multiDrawCount,un=wt?J.get(wt).bytesPerElement:1,Qi=Pt.get(G).currentProgram.getUniforms();for(let Ze=0;Ze<se;Ze++)Qi.setValue(U,"_gl_DrawID",Ze),ie.render(Tt[Ze]/un,Nn[Ze])}else if(F.isInstancedMesh)ie.renderInstances(ne,ue,F.count);else if(V.isInstancedBufferGeometry){let Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Nn=Math.min(V.instanceCount,Tt);ie.renderInstances(ne,ue,Nn)}else ie.render(ne,ue)};function ae(A,z,V){A.transparent===!0&&A.side===fe&&A.forceSinglePass===!1?(A.side=Ce,A.needsUpdate=!0,Fr(A,z,V),A.side=ui,A.needsUpdate=!0,Fr(A,z,V),A.side=fe):Fr(A,z,V)}this.compile=function(A,z,V=null){V===null&&(V=A),x=Qt.get(V),x.init(z),y.push(x),V.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(x.pushLight(F),F.castShadow&&x.pushShadow(F))}),A!==V&&A.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(x.pushLight(F),F.castShadow&&x.pushShadow(F))}),x.setupLights();let G=new Set;return A.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let bt=st[dt];ae(bt,V,F),G.add(bt)}else ae(st,V,F),G.add(st)}),y.pop(),x=null,G},this.compileAsync=function(A,z,V=null){let G=this.compile(A,z,V);return new Promise(F=>{function st(){if(G.forEach(function(dt){Pt.get(dt).currentProgram.isReady()&&G.delete(dt)}),G.size===0){F(A);return}setTimeout(st,10)}Gt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let hn=null;function Fn(A){hn&&hn(A)}function hh(){Mi.stop()}function uh(){Mi.start()}let Mi=new Xu;Mi.setAnimationLoop(Fn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(A){hn=A,W.setAnimationLoop(A),A===null?Mi.stop():Mi.start()},W.addEventListener("sessionstart",hh),W.addEventListener("sessionend",uh),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(z),z=W.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,z,R),x=Qt.get(A,y.length),x.init(z),y.push(x),Ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),q.setFromProjectionMatrix(Ct),xt=this.localClippingEnabled,nt=it.init(this.clippingPlanes,xt),m=vt.get(A,v.length),m.init(),v.push(m),W.enabled===!0&&W.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&bo(st,z,-1/0,_.sortObjects)}bo(A,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,et),gt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,gt&&Lt.addToRenderList(m,A),this.info.render.frame++,nt===!0&&it.beginShadows();let V=x.state.shadowsArray;yt.render(V,A,z),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(x.setupLights(),z.isArrayCamera){let st=z.cameras;if(F.length>0)for(let dt=0,bt=st.length;dt<bt;dt++){let wt=st[dt];fh(G,F,A,wt)}gt&&Lt.render(A);for(let dt=0,bt=st.length;dt<bt;dt++){let wt=st[dt];dh(m,A,wt,wt.viewport)}}else F.length>0&&fh(G,F,A,z),gt&&Lt.render(A),dh(m,A,z);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,z),le.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(x=y[y.length-1],nt===!0&&it.setGlobalState(_.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function bo(A,z,V,G){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){G&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct);let dt=Z.update(A),bt=A.material;bt.visible&&m.push(A,dt,bt,V,Xt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){let dt=Z.update(A),bt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Xt.copy(dt.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(Ct)),Array.isArray(bt)){let wt=dt.groups;for(let zt=0,Bt=wt.length;zt<Bt;zt++){let St=wt[zt],ne=bt[St.materialIndex];ne&&ne.visible&&m.push(A,dt,ne,V,Xt.z,St)}}else bt.visible&&m.push(A,dt,bt,V,Xt.z,null)}}let st=A.children;for(let dt=0,bt=st.length;dt<bt;dt++)bo(st[dt],z,V,G)}function dh(A,z,V,G){let F=A.opaque,st=A.transmissive,dt=A.transparent;x.setupLightsView(V),nt===!0&&it.setGlobalState(_.clippingPlanes,V),G&&It.viewport(C.copy(G)),F.length>0&&zr(F,z,V),st.length>0&&zr(st,z,V),dt.length>0&&zr(dt,z,V),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function fh(A,z,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[G.id]===void 0&&(x.state.transmissionRenderTarget[G.id]=new xn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?_r:Zn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let st=x.state.transmissionRenderTarget[G.id],dt=G.viewport||C;st.setSize(dt.z,dt.w);let bt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(O),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),gt&&Lt.render(V);let wt=_.toneMapping;_.toneMapping=hi;let zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),x.setupLightsView(G),nt===!0&&it.setGlobalState(_.clippingPlanes,G),zr(A,V,G),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let St=0,ne=z.length;St<ne;St++){let ce=z[St],ue=ce.object,We=ce.geometry,ie=ce.material,Tt=ce.group;if(ie.side===fe&&ue.layers.test(G.layers)){let Nn=ie.side;ie.side=Ce,ie.needsUpdate=!0,ph(ue,V,G,We,ie,Tt),ie.side=Nn,ie.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}_.setRenderTarget(bt),_.setClearColor(O,X),zt!==void 0&&(G.viewport=zt),_.toneMapping=wt}function zr(A,z,V){let G=z.isScene===!0?z.overrideMaterial:null;for(let F=0,st=A.length;F<st;F++){let dt=A[F],bt=dt.object,wt=dt.geometry,zt=G===null?dt.material:G,Bt=dt.group;bt.layers.test(V.layers)&&ph(bt,z,V,wt,zt,Bt)}}function ph(A,z,V,G,F,st){A.onBeforeRender(_,z,V,G,F,st),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),F.onBeforeRender(_,z,V,G,A,st),F.transparent===!0&&F.side===fe&&F.forceSinglePass===!1?(F.side=Ce,F.needsUpdate=!0,_.renderBufferDirect(V,z,G,F,A,st),F.side=ui,F.needsUpdate=!0,_.renderBufferDirect(V,z,G,F,A,st),F.side=fe):_.renderBufferDirect(V,z,G,F,A,st),A.onAfterRender(_,z,V,G,F,st)}function Fr(A,z,V){z.isScene!==!0&&(z=$);let G=Pt.get(A),F=x.state.lights,st=x.state.shadowsArray,dt=F.state.version,bt=Et.getParameters(A,F.state,st,z,V),wt=Et.getProgramCacheKey(bt),zt=G.programs;G.environment=A.isMeshStandardMaterial?z.environment:null,G.fog=z.fog,G.envMap=(A.isMeshStandardMaterial?B:E).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",Ot),zt=new Map,G.programs=zt);let Bt=zt.get(wt);if(Bt!==void 0){if(G.currentProgram===Bt&&G.lightsStateVersion===dt)return gh(A,bt),Bt}else bt.uniforms=Et.getUniforms(A),A.onBeforeCompile(bt,_),Bt=Et.acquireProgram(bt,wt),zt.set(wt,Bt),G.uniforms=bt.uniforms;let St=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(St.clippingPlanes=it.uniform),gh(A,bt),G.needsLights=Wd(A),G.lightsStateVersion=dt,G.needsLights&&(St.ambientLightColor.value=F.state.ambient,St.lightProbe.value=F.state.probe,St.directionalLights.value=F.state.directional,St.directionalLightShadows.value=F.state.directionalShadow,St.spotLights.value=F.state.spot,St.spotLightShadows.value=F.state.spotShadow,St.rectAreaLights.value=F.state.rectArea,St.ltc_1.value=F.state.rectAreaLTC1,St.ltc_2.value=F.state.rectAreaLTC2,St.pointLights.value=F.state.point,St.pointLightShadows.value=F.state.pointShadow,St.hemisphereLights.value=F.state.hemi,St.directionalShadowMap.value=F.state.directionalShadowMap,St.directionalShadowMatrix.value=F.state.directionalShadowMatrix,St.spotShadowMap.value=F.state.spotShadowMap,St.spotLightMatrix.value=F.state.spotLightMatrix,St.spotLightMap.value=F.state.spotLightMap,St.pointShadowMap.value=F.state.pointShadowMap,St.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Bt,G.uniformsList=null,Bt}function mh(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=ys.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function gh(A,z){let V=Pt.get(A);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.batchingColor=z.batchingColor,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.instancingMorph=z.instancingMorph,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function Vd(A,z,V,G,F){z.isScene!==!0&&(z=$),P.resetTextureUnits();let st=z.fog,dt=G.isMeshStandardMaterial?z.environment:null,bt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ds,wt=(G.isMeshStandardMaterial?B:E).get(G.envMap||dt),zt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Bt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),St=!!V.morphAttributes.position,ne=!!V.morphAttributes.normal,ce=!!V.morphAttributes.color,ue=hi;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ue=_.toneMapping);let We=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ie=We!==void 0?We.length:0,Tt=Pt.get(G),Nn=x.state.lights;if(nt===!0&&(xt===!0||A!==b)){let nn=A===b&&G.id===S;it.setState(G,A,nn)}let se=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Nn.state.version||Tt.outputColorSpace!==bt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==wt||G.fog===!0&&Tt.fog!==st||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==zt||Tt.vertexTangents!==Bt||Tt.morphTargets!==St||Tt.morphNormals!==ne||Tt.morphColors!==ce||Tt.toneMapping!==ue||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=G.version);let un=Tt.currentProgram;se===!0&&(un=Fr(G,z,F));let Qi=!1,Ze=!1,Js=!1,de=un.getUniforms(),An=Tt.uniforms;if(It.useProgram(un.program)&&(Qi=!0,Ze=!0,Js=!0),G.id!==S&&(S=G.id,Ze=!0),Qi||b!==A){It.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),Hf(rt),Vf(rt),de.setValue(U,"projectionMatrix",rt)):de.setValue(U,"projectionMatrix",A.projectionMatrix),de.setValue(U,"viewMatrix",A.matrixWorldInverse);let ti=de.map.cameraPosition;ti!==void 0&&ti.setValue(U,kt.setFromMatrixPosition(A.matrixWorld)),Jt.logarithmicDepthBuffer&&de.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Ze=!0,Js=!0)}if(F.isSkinnedMesh){de.setOptional(U,F,"bindMatrix"),de.setOptional(U,F,"bindMatrixInverse");let nn=F.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),de.setValue(U,"boneTexture",nn.boneTexture,P))}F.isBatchedMesh&&(de.setOptional(U,F,"batchingTexture"),de.setValue(U,"batchingTexture",F._matricesTexture,P),de.setOptional(U,F,"batchingIdTexture"),de.setValue(U,"batchingIdTexture",F._indirectTexture,P),de.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&de.setValue(U,"batchingColorTexture",F._colorsTexture,P));let js=V.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&Ut.update(F,V,un),(Ze||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,de.setValue(U,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(An.envMap.value=wt,An.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&z.environment!==null&&(An.envMapIntensity.value=z.environmentIntensity),Ze&&(de.setValue(U,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&Gd(An,Js),st&&G.fog===!0&&ct.refreshFogUniforms(An,st),ct.refreshMaterialUniforms(An,G,L,tt,x.state.transmissionRenderTarget[A.id]),ys.upload(U,mh(Tt),An,P)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ys.upload(U,mh(Tt),An,P),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(U,"center",F.center),de.setValue(U,"modelViewMatrix",F.modelViewMatrix),de.setValue(U,"normalMatrix",F.normalMatrix),de.setValue(U,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let nn=G.uniformsGroups;for(let ti=0,ei=nn.length;ti<ei;ti++){let xh=nn[ti];k.update(xh,un),k.bind(xh,un)}}return un}function Gd(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Wd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,V){Pt.get(A.texture).__webglTexture=z,Pt.get(A.depthTexture).__webglTexture=V;let G=Pt.get(A);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){let V=Pt.get(A);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,V=0){R=A,M=z,w=V;let G=!0,F=null,st=!1,dt=!1;if(A){let wt=Pt.get(A);if(wt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(wt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(wt.__hasExternalTextures)P.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let St=A.depthTexture;if(wt.__boundDepthTexture!==St){if(St!==null&&Pt.has(St)&&(A.width!==St.image.width||A.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(dt=!0);let Bt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?F=Bt[z][V]:F=Bt[z],st=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?F=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?F=Bt[V]:F=Bt,C.copy(A.viewport),D.copy(A.scissor),N=A.scissorTest}else C.copy(ft).multiplyScalar(L).floor(),D.copy(Rt).multiplyScalar(L).floor(),N=Yt;if(It.bindFramebuffer(U.FRAMEBUFFER,F)&&G&&It.drawBuffers(A,F),It.viewport(C),It.scissor(D),It.setScissorTest(N),st){let wt=Pt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt.__webglTexture,V)}else if(dt){let wt=Pt.get(A.texture),zt=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,V||0,zt)}S=-1},this.readRenderTargetPixels=function(A,z,V,G,F,st,dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){It.bindFramebuffer(U.FRAMEBUFFER,bt);try{let wt=A.texture,zt=wt.format,Bt=wt.type;if(!Jt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-G&&V>=0&&V<=A.height-F&&U.readPixels(z,V,G,F,Wt.convert(zt),Wt.convert(Bt),st)}finally{let wt=R!==null?Pt.get(R).__webglFramebuffer:null;It.bindFramebuffer(U.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,z,V,G,F,st,dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let wt=A.texture,zt=wt.format,Bt=wt.type;if(!Jt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-G&&V>=0&&V<=A.height-F){It.bindFramebuffer(U.FRAMEBUFFER,bt);let St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,st.byteLength,U.STREAM_READ),U.readPixels(z,V,G,F,Wt.convert(zt),Wt.convert(Bt),0);let ne=R!==null?Pt.get(R).__webglFramebuffer:null;It.bindFramebuffer(U.FRAMEBUFFER,ne);let ce=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bf(U,ce,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,st),U.deleteBuffer(St),U.deleteSync(ce),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,V=0){A.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);let G=Math.pow(2,-V),F=Math.floor(A.image.width*G),st=Math.floor(A.image.height*G),dt=z!==null?z.x:0,bt=z!==null?z.y:0;P.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,dt,bt,F,st),It.unbindTexture()},this.copyTextureToTexture=function(A,z,V=null,G=null,F=0){A.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1],z=arguments[2],F=arguments[3]||0,V=null);let st,dt,bt,wt,zt,Bt,St,ne,ce,ue=A.isCompressedTexture?A.mipmaps[F]:A.image;V!==null?(st=V.max.x-V.min.x,dt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,wt=V.min.x,zt=V.min.y,Bt=V.isBox3?V.min.z:0):(st=ue.width,dt=ue.height,bt=ue.depth||1,wt=0,zt=0,Bt=0),G!==null?(St=G.x,ne=G.y,ce=G.z):(St=0,ne=0,ce=0);let We=Wt.convert(z.format),ie=Wt.convert(z.type),Tt;z.isData3DTexture?(P.setTexture3D(z,0),Tt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Tt=U.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Tt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Nn=U.getParameter(U.UNPACK_ROW_LENGTH),se=U.getParameter(U.UNPACK_IMAGE_HEIGHT),un=U.getParameter(U.UNPACK_SKIP_PIXELS),Qi=U.getParameter(U.UNPACK_SKIP_ROWS),Ze=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt);let Js=A.isDataArrayTexture||A.isData3DTexture,de=z.isDataArrayTexture||z.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let An=Pt.get(A),js=Pt.get(z),nn=Pt.get(An.__renderTarget),ti=Pt.get(js.__renderTarget);It.bindFramebuffer(U.READ_FRAMEBUFFER,nn.__webglFramebuffer),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<bt;ei++)Js&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,F,Bt+ei),A.isDepthTexture?(de&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,F,ce+ei),U.blitFramebuffer(wt,zt,st,dt,St,ne,st,dt,U.DEPTH_BUFFER_BIT,U.NEAREST)):de?U.copyTexSubImage3D(Tt,F,St,ne,ce+ei,wt,zt,st,dt):U.copyTexSubImage2D(Tt,F,St,ne,ce+ei,wt,zt,st,dt);It.bindFramebuffer(U.READ_FRAMEBUFFER,null),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else de?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Tt,F,St,ne,ce,st,dt,bt,We,ie,ue.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,F,St,ne,ce,st,dt,bt,We,ue.data):U.texSubImage3D(Tt,F,St,ne,ce,st,dt,bt,We,ie,ue):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,St,ne,st,dt,We,ie,ue.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,St,ne,ue.width,ue.height,We,ue.data):U.texSubImage2D(U.TEXTURE_2D,F,St,ne,st,dt,We,ie,ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),U.pixelStorei(U.UNPACK_SKIP_PIXELS,un),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze),F===0&&z.generateMipmaps&&U.generateMipmap(Tt),It.unbindTexture()},this.copyTextureToTexture3D=function(A,z,V=null,G=null,F=0){return A.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,A=arguments[2],z=arguments[3],F=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,V,G,F)},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),It.unbindTexture()},this.resetState=function(){M=0,w=0,R=null,It.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Ra=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_n=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _u=new I,Mu=new ee,bu=new ee,zx=new I,wu=new qt,la=new I,nl=new He,Su=new qt,il=new Ma,Ca=class extends Mt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new He),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(i),t.ray.intersectsSphere(nl)!==!1&&(Su.copy(i).invert(),il.copy(t.ray).applyMatrix4(Su),!(this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,il)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ee,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sc?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Mu.fromBufferAttribute(i.attributes.skinIndex,t),bu.fromBufferAttribute(i.attributes.skinWeight,t),_u.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=bu.getComponent(r);if(a!==0){let o=Mu.getComponent(r);wu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(zx.copy(_u).applyMatrix4(wu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},pr=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rs=class extends Ue{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Be,h=Be,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eu=new qt,Fx=new qt,Pa=class s{constructor(t=[],e=[]){this.uuid=ks(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Fx;Eu.multiplyMatrices(o,e[r]),Eu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Rs(e,t,t,rn,gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new pr),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},In=class extends _e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new qt,Tu=new qt,ca=[],Au=new Pn,Nx=new qt,sr=new Mt,rr=new He,mr=class extends Mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Au.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new He),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),rr.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ps),Tu.multiplyMatrices(n,ps),sr.matrixWorld=Tu,sr.raycast(t,ca);for(let a=0,o=ca.length;a<o;a++){let l=ca[a];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(i*this.count),i,this.count,Rc,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ia=class extends Ue{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Be,this.minFilter=Be,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ln=class extends Ue{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class s extends Ee{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cs=class s extends Ee{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,p=[],m=n/2,x=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function v(){let _=new I,T=new I,M=0,w=(e-t)/n;for(let R=0;R<=r;R++){let S=[],b=R/r,C=b*(e-t)+t;for(let D=0;D<=i;D++){let N=D/i,O=N*l+o,X=Math.sin(O),H=Math.cos(O);T.x=C*X,T.y=-b*n+m,T.z=C*H,u.push(T.x,T.y,T.z),_.set(X,w,H).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-b),S.push(g++)}p.push(S)}for(let R=0;R<i;R++)for(let S=0;S<r;S++){let b=p[S][R],C=p[S+1][R],D=p[S+1][R+1],N=p[S][R+1];(t>0||S!==0)&&(h.push(b,C,N),M+=3),(e>0||S!==r-1)&&(h.push(C,D,N),M+=3)}c.addGroup(x,M,0),x+=M}function y(_){let T=g,M=new Dt,w=new I,R=0,S=_===!0?t:e,b=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=i;D++){let O=D/i*l+o,X=Math.cos(O),H=Math.sin(O);w.x=S*H,w.y=m*b,w.z=S*X,u.push(w.x,w.y,w.z),d.push(0,b,0),M.x=X*.5+.5,M.y=H*.5*b+.5,f.push(M.x,M.y),g++}for(let D=0;D<i;D++){let N=T+D,O=C+D;_===!0?h.push(O,O+1,N):h.push(O+1,O,N),R+=3}c.addGroup(x,R,_===!0?1:2),x+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class s extends Cs{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oc=class s extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,_=new I,T=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],y),f(e[M+1],_),f(e[M+2],T),l(y,_,T,v)}function l(v,y,_,T){let M=T+1,w=[];for(let R=0;R<=M;R++){w[R]=[];let S=v.clone().lerp(_,R/M),b=y.clone().lerp(_,R/M),C=M-R;for(let D=0;D<=C;D++)D===0&&R===M?w[R][D]=S:w[R][D]=S.clone().lerp(b,D/C)}for(let R=0;R<M;R++)for(let S=0;S<2*(M-R)-1;S++){let b=Math.floor(S/2);S%2===0?(d(w[R][b+1]),d(w[R+1][b]),d(w[R][b])):(d(w[R][b+1]),d(w[R+1][b+1]),d(w[R+1][b]))}}function c(v){let y=new I;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;a.push(_,1-T)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],T=a[v+4],M=Math.max(y,_,T),w=Math.min(y,_,T);M>.9&&w<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new I,y=new I,_=new I,T=new I,M=new Dt,w=new Dt,R=new Dt;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(a[b+0],a[b+1]),w.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),T.copy(v).add(y).add(_).divideScalar(3);let C=m(T);p(M,b+0,v,C),p(w,b+2,y,C),p(R,b+4,_,C)}}function p(v,y,_,T){T<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Da=class s extends oc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var gr=class s extends Ee{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new I,g=new Dt;for(let p=0;p<=i;p++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let p=0;p<i;p++){let m=p*(n+1);for(let x=0;x<n;x++){let v=x+m,y=v,_=v+n+1,T=v+n+2,M=v+1;o.push(y,_,M),o.push(_,T,M)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var jn=class s extends Ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],p=[],m=[];for(let x=0;x<=n;x++){let v=[],y=x/n,_=0;x===0&&a===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let M=T/e;u.x=-t*Math.cos(i+M*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+M*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),m.push(M+_,1-y),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let y=h[x][v+1],_=h[x][v],T=h[x+1][v],M=h[x+1][v+1];(x!==0||a>0)&&f.push(y,_,M),(x!==n-1||l<Math.PI)&&f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ka=class extends Jn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new At(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var me=class extends Jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ki=class extends Jn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ha(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ox(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ps=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,o=2*e-n;break;case Th:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:a=t,l=2*n-e;break;case Th:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),p=g*g,m=p*g,x=-d*m+2*d*p-d*g,v=(1+d)*m+(-1.5-2*d)*p+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*p+.5*g,_=f*m-f*p;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+v*a[c+T]+y*a[l+T]+_*a[u+T];return r}},cc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Ox(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let p=e[u+g];if(p!==e[d+g]||p!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Gl;var Ui=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=xa;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Mn{};uc.prototype.ValueTypeName="color";var dc=class extends Mn{};dc.prototype.ValueTypeName="number";var fc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ua=class extends Mn{InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Mn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=xa;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Mn{};pc.prototype.ValueTypeName="vector";var Ru={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},mc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Bx=new mc,xr=class{constructor(t){this.manager=t!==void 0?t:Bx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gc=class extends xr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ru.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=dr("img");function l(){h(),Ru.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var za=class extends xr{constructor(t){super(t)}load(t,e,n,i){let r=new Ue,a=new gc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},vr=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Is=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sl=new qt,Cu=new I,Pu=new I,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Iu=new qt,ar=new I,rl=new I,xc=class extends Fa{constructor(){super(new Se(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(ar),rl.copy(n.position),rl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(rl),n.updateMatrixWorld(),i.makeTranslation(-ar.x,-ar.y,-ar.z),Iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Iu)}},Na=class extends vr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vc=class extends Fa{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ls=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var kc="\\[\\]\\.:\\/",Hx=new RegExp("["+kc+"]","g"),Uc="[^"+kc+"]",Vx="[^"+kc.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Wx=/(WCOD+)?/.source.replace("WCOD",Vx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),qx=new RegExp("^"+Gx+Wx+$x+Xx+"$"),Yx=["material","materials","bones","map"],yc=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(t){let e=qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=yc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Nt=.03333333333333333,Hs=9.81,Ni=.0125,Xa=1.5,bn=.31,Nc=s=>.0106+.0134/(1+Math.exp((s-13)/2.2)),ot=(s,t,e)=>s<t?t:s>e?e:s,tn=(s,t,e)=>s+(t-s)*e,Y=(s,t,e=0)=>Math.sqrt(s*s+t*t+e*e),Mr=s=>1/(1+Math.exp(-s)),Kx=s=>Math.atan2(s.vz,s.vx),wn=(s,t)=>{let e=(s-t)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function Zx(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.n=()=>Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e()),e}var Fs={b0:2.292,lnD:-1.397,a:1.456,head:-.528,press:-.519,lane:-.193};function Bs(s,t){let e=Math.max(52.5-s,.3),n=Y(e,t),i=Math.atan2(3.66*2*e,e*e+t*t-3.66*3.66);return{d:n,ang:i<0?i+Math.PI:i}}function Ju(s,t,e=0,n=0,i=0){let{d:r,ang:a}=Bs(s,t);return ot(Mr(Fs.b0+Fs.lnD*Math.log(r)+Fs.a*a+Fs.head*e+Fs.press*n+Fs.lane*i),.005,.95)}var Ns=(s,t)=>{let e=Y(52.5-s,t*.85);return .006+.02*((s+52.5)/(2*52.5))+.3*Math.exp(-e/13.5)*(.5+.5*Math.exp(-Math.abs(t)/13))},zc=(s,t)=>t?7.4:ot(8.4+s*.15,9,12.5),Ga=(s,t)=>{let e=Xa/Ni;return Math.sqrt((t*t+e)*Math.exp(2*Ni*s)-e)},Jx=(s,t)=>{let e=Xa/Ni,n=(s*s+e)*Math.exp(-2*Ni*t)-e;return n>0?Math.sqrt(n):0};function Fc(s,t){let e=0,n=6;for(let i=0;i<n;i++){let r=Jx(s,(i+.5)*t/n);if(r<.4)return 9;e+=t/n/r}return e}function jx(s,t,e,n,i,r){let a=t,o=0,l=0,c=0,h=0,u=1/50;for(;l<r&&h<5;){let d=Y(a,e,o),f=1-Nc(d)*d*u,g=-n*o,p=n*a;if(a=a*f+g*u,o=o*f+p*u,e=e*f-(Hs+i*a)*u,l+=a*u,s+=e*u,c+=o*u,h+=u,a<1)return{t:5,y:s,z:c}}return{t:h,y:s,z:c}}function ju(s,t,e,n,i,r,a){let o=(e-s)/(t/n)+.5*Hs*(t/n),l=0;for(let c=0;c<5;c++){let h=jx(s,n,o,i,r,t);a&&(n=ot(n*(h.t/a),4,40)),o+=(e-h.y)/Math.max(h.t,.1),l=-Math.atan2(h.z,t)}return{vh:n,vy:o,an:l}}var Qx=(s,t=0)=>(.8+.52*s-.0156*s*s)*(1-.36*t),Qn={fw:1.8,pr:.0018,dr:.0026,ls:.008,st:-5,rn:.5,sh:.5,tr:.02,rx:.2},tv=new Set(["pac","acc","agi","bal","str","jmp","sta","agg"]),Qu={GK:{GK:1,DEF:.22,MID:.2,FWD:.18},DEF:{GK:.18,DEF:1,MID:.86,FWD:.66},MID:{GK:.16,DEF:.84,MID:1,FWD:.92},FWD:{GK:.15,DEF:.62,MID:.88,FWD:1}},ev=()=>({touches:0,boxT:0,pass:0,passOk:0,fwd:0,fwdOk:0,longA:0,longOk:0,crossA:0,crossOk:0,thrA:0,thrOk:0,prog:0,f3:0,boxP:0,key:0,xa:0,assists:0,shots:0,sot:0,goals:0,xg:0,big:0,headS:0,drbA:0,dribbles:0,carry:0,carryD:0,progC:0,disp:0,mis:0,lost:0,tkA:0,tackles:0,past:0,inter:0,blk:0,clr:0,rec:0,press:0,pressW:0,duA:0,duW:0,aeA:0,aeW:0,fouls:0,fouled:0,yellow:0,red:0,off:0,dist:.001,hsr:.001,sprD:.001,spr:0,top:.001,saves:0,faced:0,conc:0,xgf:0,claim:0,heat:new Uint16Array(384),pos:[],def:[]}),Wa=(s,t)=>Y(52.5-s,t),Os=(s,t)=>s>52.5-16.5&&Math.abs(t)<20.16,Oc=class{constructor(t,e,n,i,r,a){this.x=.01,this.z=.01,this.vx=.01,this.vz=.01,this.yaw=.01,this.px_=.01,this.pz_=.01,this.pyaw=.01,this.tx=.01,this.tz=.01,this.want=.01,this.au=.01,this.aw=.01,this.acc=.01,this.turn=.01,this.sta=.999,this.cool=.01,this.stun=.01,this.think=.01,this.hold=.01,this.run=.01,this.runW=.01,this.drb=.01,this.inGoal=0,this.k=e,this.team=n,this.a=i,this.fit=r,this.gk=a.cat==="GK",this.tier=ot((a.px-20)/55,0,1),this.w0=(a.py-50)/50*34,this.cat=a.cat,this.label=a.label,this.vmax=6.7+ot(i.pac-.45,0,.55)*4.9,this.amax=5.2+i.acc*3.4,this.foot=t.foot,this.wf=t.wf,this.h=t.h,this.id=t.id,this.name=t.name,this.full=t.full,this.num=t.num,this.ovr=t.ovr,this.src=t.src,this.yellow=0,this.out=!1,this.down=!1,this.look=null,this.act=null,this.dive=null,this.slide=null,this.setTarget=null,this.hands=!1,this.plan=null,this.dx=null,this.dz=null,this.jumpAt=0,this.offT=.01,this.offX=null,this.offZ=null,this.ph=.01,this.pph=.01,this.bd=.01,this.jock=.01,this.lag=.01,this.space=.01,this.moveCd=.01,this.tk=null,this.move=null,this.duel=null,this.prS=-1,this.prT=-99.5,this.cx=.01,this.cz=.01,this.fast=!1,this.st=ev()}},Vs=class{constructor(t){this.r=Zx(t.seed??1),this.playTime=(t.minutes||6)*60,this.t=0,this.live=0,this.half=1,this.phase="dead",this.score=[0,0],this.events=[],this.outbox=[],this.shots=[],this.passes=[],this.control=null,this.level=t.level??1,this.ball={x:0,y:.11,z:0,vx:0,vy:0,vz:0,spin:0,top:0,knuckle:0,spell:0,spot:!1,owner:null,last:null,prevTouch:null,inNet:0,path:[]},this.teams=[t.home,t.away].map((e,n)=>this.makeTeam(e,n)),this.all=[...this.teams[0].players,...this.teams[1].players],this.restart({type:"kickoff",team:0,x:0,z:0},!0)}makeTeam(t,e){let n={i:e,name:t.name,side:e?-1:1,style:{press:.5,line:.5,width:.5,direct:.5,tempo:.5,...t.style},edge:t.edge||0,poss:0,lineU:-30,stats:{shots:0,sot:0,xg:0,pass:0,passOk:0,tackles:0,inter:0,corners:0,fouls:0,saves:0,yellow:0,red:0,off:0,dist:0,buildP:0,highD:0,f3T:0,wins:0}};return n.players=t.players.map((i,r)=>{let a=i.slot,o=(Qu[i.cat||a.cat]||Qu.MID)[a.cat],l={};for(let[u,d]of Object.entries(i.a))l[u]=ot(d*(tv.has(u)?1:tn(.72,1,o))/100,.05,1.05);l.fit=o;let c=(a.px-50)*.8,h=(a.py-50)/50*34;return new Oc(i,r,e,l,o,a)}),n.squad=n.players,n}get minute(){let t=this.playTime/2,e=(this.live-(this.half-1)*t)/t*45;return Math.min(Math.floor((this.half-1)*45+e)+1,this.half*45)}emit(t,e={}){let n={type:t,t:this.t,min:this.minute,...e};return this.events.push(n),this.outbox.push(n),n}U(t,e){return e*t.side}cut(t,e){let n=e.x-t.x,i=e.z-t.z,r=t.vmax*.93,a=e.vx*e.vx+e.vz*e.vz-r*r,o=n*e.vx+i*e.vz,l=n*n+i*i;return ot((a<-.01?(-o-Math.sqrt(Math.max(o*o-a*l,0)))/a:o<0?l/(-2*o):5)+Math.max(t.stun,0),0,5)}opp(t){return this.teams[1-t.i]}step(){let t=this.ball;this.t+=Nt;for(let e of this.all)e.px_=e.x,e.pz_=e.z,e.pyaw=e.yaw,e.pph=e.ph;if(t.px=t.x,t.py=t.y,t.pz=t.z,this.phase==="over"){for(let e of this.all)this.steer(e,e.x,e.z,0);return}this.phase==="dead"?this.stepDead():(this.live+=Nt,t.owner&&(this.teams[t.owner.team].poss+=Nt)),this.predict(),this.shape();for(let e of this.teams)this.teamBrain(e);for(let e of this.all)e.out&&!(this.dead?.by===e&&this.phase==="dead"&&this.dead.t<2.8)&&this.steer(e,e.x*.4,-34-3.2,.42,null);t.owner&&this.phase==="live"&&this.ownerBrain(t.owner);for(let e of this.all)this.integrate(e);this.collide();for(let e=0;e<4;e++)this.ballStep(Nt/4);if(this.phase==="live"&&(this.contests(),this.bounds()),this.phase==="live"&&this.live>=this.playTime/2*this.half&&!this.danger()&&this.endHalf(),(this.tick=(this.tick||0)+1)%6===0&&this.phase==="live")for(let e of this.all){if(e.out)continue;let n=this.teams[e.team],i=this.U(n,e.x),r=e.z*n.side;e.st.heat[ot((i+52.5)/(2*52.5)*24|0,0,23)*16+ot((r+34)/68*16|0,0,15)]++}}danger(){let t=this.ball;return this.live<this.playTime/2*this.half+6&&(t.shot||Math.abs(t.x)>34)}endHalf(){if(this.half===1){this.half=2,this.emit("half");for(let t of this.teams)t.side*=-1;for(let t of this.all)t.sta=Math.min(1,t.sta+.12);this.live=this.playTime/2,this.restart({type:"kickoff",team:1,x:0,z:0},!0)}else this.phase="over",this.ball.owner=null,this.emit("full")}predict(){let t=this.ball,e=t.path,{x:n,y:i,z:r,vx:a,vy:o,vz:l}=t,c=.1,h=t.spin,u=t.top;for(let d=0;d<30;d++){e[d]=e[d]||{},e[d].x=n,e[d].y=i,e[d].z=r;let f=Y(a,o,l),g=1-(i>.25?Nc(f):Ni)*f*c;if(a*=g,l*=g,o*=g,i>.11+.02||o>.5){if(h||u){let p=-h*l*c;l+=h*a*c,a+=p,o-=u*Y(a,l)*c}o-=Hs*c,i+=o*c,i<.11&&(i=.11,o=-o*.55,a*=.88,l*=.88,o<.8&&(o=0))}else{let p=Y(a,l),m=Math.max(0,p-Xa*c);p>0&&(a*=m/p,l*=m/p)}n+=a*c,r+=l*c}}reach(t,e=1){let n=this.ball.path,i=t.vmax*.92;for(let a=0;a<30;a++){let o=n[a];if(o.y>e||Math.abs(o.x)>52.5+1||Math.abs(o.z)>35)continue;let l=Y(o.x-t.x,o.z-t.z);if(Math.max(0,l-.45)/i+(t.stun>0?t.stun:.12)<=a*.1+.05)return{t:a*.1,x:o.x,z:o.z,y:o.y}}let r=n[29];return{t:3+Y(r.x-t.x,r.z-t.z)/i,x:ot(r.x,-52.5,52.5),z:ot(r.z,-34,34),y:r.y}}shape(){let t=this.ball,e=t.owner?t.owner.team:t.last?t.last.team:0;for(let n of this.teams){let i=ot(this.U(n,t.x),-52.5,52.5),r=t.z*n.side,a=e===n.i,o=n.style,c=this.opp(n).players.filter(p=>!p.gk).map(p=>this.U(n,p.x)).sort((p,m)=>m-p);n.offside=Math.max(c[0],i,0),n.has=a,n.hasK=(n.hasK??.5)+((a?1:0)-(n.hasK??.5))*Qn.tr;let h=n.hasK,u=(o.line-.5)*12,d=tn(ot(i*.62-15+u,-39,-4+u),ot(i*.62-11+u,-30,10+u),h),f=tn(27,43,h),g=tn(.6+o.width*.08,.84+o.width*.2,h);n.lineU+=ot(d-n.lineU,-.25,.25);for(let p of n.players){if(p.gk)continue;let m=n.lineU+p.tier*f,x=p.w0*g+r*tn(.36,.1,h);p.cat==="DEF"&&Math.abs(p.w0)>18&&a&&(m+=11*o.width*ot((i+20)/40,0,1)*p.a.sta),a&&(m=Math.min(m,Math.max(n.offside-.8,i))),p.au=ot(m,-52.5+4,52.5-5),p.aw=ot(x,-34+1.5,34-1.5)}}}teamBrain(t){let e=this.ball,n=this.opp(t),i=e.owner,r=i&&i.team===t.i,a=this.phase==="live",o=this.control&&this.control.team===t.i?this.control.player:null,l=t.style,c=[];if(a&&!i){if(c=t.players.filter(d=>!d.gk||Math.abs(e.x+t.side*52.5)<20).map(d=>({p:d,r:this.reach(d,d.gk?2.4:2)})).sort((d,f)=>d.r.t-f.r.t),e.target&&e.target.team===t.i&&e.kickAge<2.5){let d=c.find(f=>f.p===e.target);d&&(c=[d,...c.filter(f=>f!==d)])}}else if(a&&!r){let d=this.U(t,e.x),f=Y(i.vx,i.vz)<3;c=t.players.filter(p=>!p.gk&&p!==o).map(p=>({p,d:this.cut(p,i)+(this.U(t,p.x)>d+1?.55:0)+(p.cat==="DEF"&&d>5&&f?.8:0)-(p===t.first?.35:0)})).sort((p,m)=>p.d-m.d),t.first=c[0]?.p;let g=this.control;t.sit=o&&!g.second&&Y(o.x-e.x,o.z-e.z)<9&&(this.U(t,o.x)<d+1.5||Y(o.x-e.x,o.z-e.z)<2.2)}let h=new Map;if(a&&!r&&!t.has){let d=n.players.filter(g=>!g.gk&&g!==i).sort((g,p)=>Ns(this.U(n,p.x),p.z)-Ns(this.U(n,g.x),g.z)),f=new Set(t.players.filter(g=>!g.gk&&g!==c[0]?.p&&g!==c[1]?.p&&g!==o));for(let g of d.slice(0,7)){let p=null,m=13;for(let x of f){let v=Y(x.au*t.side-g.x,x.aw*t.side-g.z)*.7+Y(x.x-g.x,x.z-g.z)*.3;v<m&&(m=v,p=x)}p&&(h.set(p,g),f.delete(p))}}let u=this.U(t,e.x);a&&r&&(t.near=t.players.filter(d=>!d.gk&&d!==i&&d!==o).map(d=>({p:d,d:Y(d.x-e.x,d.z-e.z)})).sort((d,f)=>d.d-f.d).slice(0,3).map(d=>d.p));for(let d of t.players){if(d===i)continue;if(d.setTarget){this.steer(d,d.setTarget.x,d.setTarget.z,d.setTarget.v??.6,d.setTarget.look);continue}if(d===o&&a){this.userMove(d);continue}if(d.gk){this.keeper(t,d,c);continue}let f=d.au*t.side,g=d.aw*t.side,p=.32;if(a&&!i&&c[0]){let v=c.findIndex(y=>y.p===d);if(v===0||v===1&&c[1].r.t<c[0].r.t+.5&&e.target!==c[0].p){let y=c[v].r;if(e.y>1.2&&this.t>(d.jumpAt||0))for(let _ of[2,3]){let T=e.path[_];if(T.y>1.5&&T.y<2.5&&Y(T.x-d.x-d.vx*_*.1,T.z-d.z-d.vz*_*.1)<1){d.jumpAt=this.t+1.6,this.outbox.push({type:"act",p:d,kind:"jump",c:_*.1});break}}this.steer(d,y.x,y.z,1,e);continue}}if(a&&i&&!r){let v=c.findIndex(_=>_.p===d);if(v===0&&!i.gk){this.engage(t,d,i,u,t.sit?4.2:0);continue}if(v===1&&!i.gk&&u<26){let _=-52.5*t.side-e.x,T=-e.z,M=Y(_,T)||1,w=u<-20&&Y(d.x-e.x,d.z-e.z)<8,R=w?2.3:5.5,S=this.U(t,d.x)>u;(w||Y(d.x-e.x,d.z-e.z)<1.7)&&this.tryTackle(d,i,!1),this.steer(d,e.x+i.vx*.35+_/M*R,e.z+i.vz*.35+T/M*R-Math.sign(e.z||1)*1.2,S||Y(i.vx,i.vz)>4?1:.85,e);continue}let y=h.get(d);if(y){let _=-52.5*t.side-y.x,T=-y.z,M=Y(_,T)||1,w=ot(.16-this.U(t,y.x)/50,.05,.9),R=1.3+Math.min(3.2,Y(e.x-y.x,e.z-y.z)*.085),S=y.x+_/M*R+(e.x-y.x)*.04,b=y.z+T/M*R+(e.z-y.z)*.04;f=tn(f,S,w),g=tn(g,b,w),p=.55+.4*w}u<-5&&(p=Math.max(p,.75)),this.U(t,d.x)>u+1&&u<18&&(p=Math.max(p,.92))}if(a&&r){let v=this.support(t,d,i,f,g);f=v.x,g=v.z,p=v.v}let m=Y(f-d.x,g-d.z),x=Y(d.x-e.x,d.z-e.z)>22;m>9&&(p=Math.max(p,x?.5:.72)),m>18&&(p=Math.max(p,.9)),m<5&&x&&(p=Math.min(p,.12+m*.05)),this.steer(d,f,g,p,e)}}engage(t,e,n,i,r=0){let a=this.ball;if(e.lag>0){e.lag-=Nt;return}if(e.tk)return;let o=-52.5*t.side-a.x,l=-a.z*.9,c=Y(o,l)||1,h=o/c,u=l/c,d=e.x-a.x,f=e.z-a.z,g=Y(d,f),p=Y(n.vx,n.vz),m=d*h+f*u,x=!r&&(i<6+t.style.press*32||p>4||n.hold>3),v=x&&p<2.2&&e.jock>.7,y=r||(x?1.15:4.6);if(g<2.2?(e.prS!==a.spell&&(e.prS=a.spell,e.prT=this.t,e.st.press++),e.jock+=Nt):e.jock=0,v)this.steer(e,a.x+a.vx*.1,a.z+a.vz*.1,.9,a);else if(m>.2||g>3.4){let _=Math.min(this.cut(e,n),1.4)*(g>2.6?.9:.3);this.steer(e,a.x+n.vx*_+h*y,a.z+n.vz*_+u*y,g>y+1.6||p>4?1:.72,a)}else this.steer(e,n.x+n.vx*.4+h*.9,n.z+n.vz*.4+u*.9,1,null);x&&this.tryTackle(e,n,m<.2)}tryTackle(t,e,n){let i=this.ball,r=Y(t.x-i.x,t.z-i.z);if(t.tk||t.cool>0||t.stun>0||t.slide||r>1.7){n&&!t.tk&&!t.slide&&t.stun<=0&&t.cool<=0&&r<2.4&&this.U(this.teams[t.team],i.x)<-14&&this.r()<Nt*(t.yellow?.3:1.1)*t.a.agg&&this.startSlide(t,i);return}let a=Y(i.x-e.x,i.z-e.z)>.78?1:0,o=(t.yellow?.5:1)*(this.control&&this.control.team!==t.team?[.6,1,1.35][this.level]:1);this.r()<Nt*o*(1.5+2.2*t.a.agg+2*a+(n?.9:0)+Math.min(t.jock,1.6)*.8)*(e.act?1.7:1)&&this.startTackle(t)}startTackle(t){t.tk||t.slide||t.stun>0||t.act||t.cool>0||(t.tk={t:0,hit:!1},t.cool=.75+this.r()*.3,this.outbox.push({type:"act",p:t,kind:"tackle",c:.2}))}support(t,e,n,i,r){let a=this.ball,o=this.U(t,e.x),l=this.U(t,a.x),c=t.side,h=Y(e.x-a.x,e.z-a.z);if(e.run=Math.max(0,e.run-Nt),e.run<=0&&e.tier>.5&&l>-25&&h<38&&this.r()<Nt*(Qn.rn+.5*e.a.pos*e.a.pac+.2*t.style.direct)){e.run=1.4+this.r()*1.6;let d=-1,f=this.opp(t).players;for(let g=0;g<5;g++){let p=ot(e.z*c+(g-2)*5,-27,27)*.85,m=(t.offside+3)*c,x=12;for(let v of f)v.gk||(x=Math.min(x,Y(v.x-m,v.z-p*c)));x+=this.r()*2-Math.abs(g-2)*.5,x>d&&(d=x,e.runW=p)}}if(e.run>0){let d=t.offside-.4;return{x:(a.passTo===e?52.5-6:o>d-.5?d:Math.min(d+6,52.5-7))*c,z:e.runW*c,v:1}}let u=t.near?t.near.indexOf(e):-1;if(u>=0&&!(l>Qn.st&&e.tier>.6&&u)){if(e.offT-=Nt,e.offT<=0){e.offT=.25+this.r()*.15;let d=-99,f=this.opp(t).players,g=12+3*u;for(let p=0;p<12;p++){let m=p/12*6.283,x=a.x+Math.cos(m)*g,v=a.z+Math.sin(m)*g;if(Math.abs(x)>52.5-3||Math.abs(v)>32)continue;let y=6,_=8;for(let M of f){let w=M.x+M.vx*.4,R=M.z+M.vz*.4;y=Math.min(y,$a(w,R,a.x,a.z,x,v)),_=Math.min(_,Y(w-x,R-v))}let T=Math.min(y,3.5)*1.1+Math.min(_,7)*.45-Y(x-e.x,v-e.z)*.16-Y(x-i,v-r)*.07+Math.cos(m)*c*Qn.fw;for(let M of t.near)M!==e&&M.offX!==null&&(T-=Math.max(0,9-Y(M.offX-x,M.offZ-v))*.35);this.U(t,x)>t.offside-.5&&(T-=3),T>d&&(d=T,e.offX=x,e.offZ=v)}}if(e.offX!==null)return{x:e.offX,z:e.offZ,v:Y(e.offX-e.x,e.offZ-e.z)>5||this.pressure(n)>.3?.95:.6}}else e.offX=null;if(l>26&&Math.abs(a.z)>13&&e.tier>.55){let d=[[46.5,-Math.sign(a.z*c)*-2.5],[45.5,Math.sign(a.z*c)*-4.5],[40.5,0],[35.5,Math.sign(a.z*c)*-6]],f=d[e.k%4];return{x:Math.min(f[0],Math.max(t.offside,l)-.3)*c,z:f[1]*c,v:.9}}if(h<26){let d=-9,f=i,g=r,p=this.opp(t);for(let m=0;m<5;m++){let x=m/5*6.283+e.k,v=m?4.5:0,y=ot(i+Math.cos(x)*v,-52.5+2,52.5-2),_=ot(r+Math.sin(x)*v,-33,33),T=9;for(let w of p.players){let R=$a(w.x,w.z,a.x,a.z,y,_);R<T&&(T=R)}let M=Math.min(T,5)*.5-Y(y-i,_-r)*.1-Math.abs(Y(y-a.x,_-a.z)-13)*.05;M>d&&(d=M,f=y,g=_)}i=f,r=g}return{x:i,z:r,v:l>15?.6:.42}}keeper(t,e,n){let i=this.ball,r=-52.5*t.side,a=this.phase==="live";if(e.dive)return;if(a&&i.shot&&i.shot.team!==t.i&&!i.shot.done){let f=i.shot;if(f.react=f.react??.36-.19*e.a.gkRef+(f.set==="Penalty"?.17+this.r()*.2:0),this.t-f.t0<f.react){this.steer(e,e.x,e.z,0,i);return}let g=Math.sign(r),p=i.vx*g>1?(e.x+.25*-g-i.x)/i.vx:9;if(p>0&&p<1.3){let m=1-Ni*Y(i.vx,i.vz)*p*.5,x=i.z+i.vz*m*p+.5*i.spin*i.vx*p*p,v=Math.max(.11,i.y+i.vy*p-.5*Hs*p*p),y=x-e.z,_=Math.abs(y)-.35,T=(this.r()-.5)*.5*(1.1-e.a.gkPos);if(f.err=f.err??T,Math.abs(x)<3.66+.3&&v<2.44+.25){let M=_/(3.4+1.6*e.a.gkDiv)+.08;if(_<.15){this.steer(e,e.x,x,1,i),p<.35&&(e.dive={side:Math.sign(y)||1,t:0,dz:y+f.err,h:v,flat:!0,T:.2});return}if(p<=M+.06){e.dive={side:Math.sign(y)*1,t:0,dz:ot(y+f.err,-3.1,3.1),h:ot(v,.1,2.5),T:ot(p,.18,.62)},this.emit("dive",{p:e});return}this.steer(e,e.x,e.z+Math.sign(y)*1.2,.8,i);return}}}if(a&&!i.owner&&!i.shot&&n[0]&&Math.abs(r-i.x)<24){let f=n.find(p=>p.p===e),g=this.reachTeam(1-t.i);if(f&&Math.abs(f.r.x-r)<15.5&&Math.abs(f.r.z)<19&&f.r.t<g-.12+.25*(e.a.gkPos-.7)&&(f.r.t<(n.find(p=>p.p!==e)?.r.t??9)+.1||f.r.y>1.2)){this.steer(e,f.r.x,f.r.z,1,i);return}}let o=Y(i.x-r,i.z),l=ot(1+(o<28?(28-o)*.16:(o-28)*.13),.9,o<28?4.6:11),c=a&&i.owner&&i.owner.team!==t.i&&o<17&&this.pressure(i.owner,3.5)<.12?1:0,h=Math.min(l+c*3.2,o-2.2),u=r+(i.x-r)/o*Math.max(h,.6),d=ot(i.z/o*Math.max(h,.6)*1.08,-4.6,4.6);this.steer(e,u,d,c?1:o<30?.7:.35,i)}reachTeam(t){let e=9;for(let n of this.teams[t].players)n.gk||(e=Math.min(e,this.reach(n,1.2).t));return e}laneCount(t,e){let n=0;for(let i of this.opp(e).players)!i.gk&&(i.x-t.x)*e.side>0&&$a(i.x,i.z,t.x,t.z,52.5*e.side,ot(t.z,-2.5,2.5))<1.4&&n++;return Math.min(n,3)}pressure(t,e=4){let n=0;for(let i of this.teams[1-t.team].players){let r=Y(i.x-t.x,i.z-t.z);r<e&&(n+=(1-r/e)**1.3*(i.stun>0?.3:1))}return Math.min(1,n)}footFor(t,e){let n=wn(e,t.yaw),i=n>0?1:0,r=t.foot==="L"?"L":"R",a=Math.abs(n)<.35?r:i?"R":"L",o=a!==r,l=(t.wf||3)/5;return o&&l<.75&&Math.abs(n)<1.1?{foot:r,pen:.12}:{foot:a,pen:o?(1-l)*.75:0}}ownerBrain(t){let e=this.teams[t.team],n=this.ball,i=e.style,r=this.U(e,t.x),a=t.z*e.side;if(t.hold=(t.hold||0)+Nt,this.judgeDuel(t),t.act){this.steer(t,t.x+t.vx*.3,t.z+t.vz*.3,.5,t.act.look);return}if(this.control&&this.control.player===t){this.userMove(t);return}if(t.gk){this.steer(t,ot(t.x+e.side*2,-52.5+1.5,52.5-1.5),t.z,t.hold<.8?.3:0,{x:0,z:t.z}),t.hold>1.1&&this.choosePass(t,e,!0);return}if(t.move){this.steer(t,t.x+Math.cos(t.move.dir)*5,t.z+Math.sin(t.move.dir)*5,1,null);return}t.think-=Nt;let o=this.pressure(t);if(t.think<=0){t.think=.11+.13*(1-t.a.rea)+(1-i.tempo)*.1;let h=this.options(t,e,o);t.plan=h;let u=.12+.2*(1-t.a.ctl);if(t.hold>u){if(h.shot>h.pass.v&&h.shot>h.drib.v){this.shoot(t,e,o);return}if(h.pass.v>h.drib.v&&h.pass.to&&(h.pass.ok>.4-.08*t.hold||r>0)){this.pass(t,e,h.pass);return}if(o>.45&&r<-18+t.hold*3&&h.drib.v<0&&h.pass.v<0){this.clear(t,e);return}}t.dx=h.drib.x,t.dz=h.drib.z,t.space=h.drib.far||0;let d=this.t>t.moveCd&&this.blocker(t,t.dx,t.dz);if(d&&this.r()<.12+.5*t.a.dri*t.a.dri){this.takeOn(t,d);return}}let l=t.dx??52.5*e.side,c=t.dz??t.z;this.steer(t,l,c,t.space>=8||o>.25||r>5?1:t.space>4?.88:.6,null)}blocker(t,e,n){let i=Math.atan2(n-t.z,e-t.x),r=null,a=2.7;for(let o of this.teams[1-t.team].players){let l=Y(o.x-t.x,o.z-t.z);l<a&&l>.8&&o.stun<=0&&Math.abs(wn(Math.atan2(o.z-t.z,o.x-t.x),i))<.8&&(a=l,r=o)}return r}takeOn(t,e,n){let i=Math.atan2(e.z-t.z,e.x-t.x);if(n===void 0){let r=this.teams[t.team],a=o=>{let l=t.x+Math.cos(i+o)*5,c=t.z+Math.sin(i+o)*5,h=Math.min(6,34-Math.abs(c));for(let u of this.opp(r).players)u!==e&&(h=Math.min(h,Y(u.x-l,u.z-c)));return h-Math.abs(wn(i+o,Math.atan2(-c*.5,52.5*r.side-l)))*1.2};n=i+(a(.95)>a(-.95)?.95:-.95)}t.move={t:0,dir:n},t.moveCd=this.t+1.6,e.lag=Math.max(0,.1+.3*t.a.dri+.12*t.a.agi-.2*e.a.rea),t.st.drbA++,t.duel={q:e,t:this.t+1},this.outbox.push({type:"act",p:t,kind:"feint",c:.1})}judgeDuel(t){let e=t.duel;if(!e||this.t<e.t)return;t.duel=null;let n=this.teams[t.team];(this.U(n,t.x)>this.U(n,e.q.x)-.4||Y(t.x-e.q.x,t.z-e.q.z)>3)&&this.wonDuel(t,e.q)}wonDuel(t,e){t.st.dribbles++,t.st.duA++,t.st.duW++,e.st.duA++,e.st.past++}options(t,e,n){let i=this.opp(e),r=this.U(e,t.x),a=t.z*e.side,o=t.a,l=.008*(1.25-o.vis),c=e.style,{d:h,ang:u}=Bs(r,a),d=-9;if(h<30&&r<52.5-.5){let _=0;for(let w of i.players)w.gk||$a(w.x,w.z,t.x,t.z,52.5*e.side,ot(t.z,-2,2))<.9&&(w.x-t.x)*e.side>0&&(_+=.35);let T=this.footFor(t,Math.atan2(52.5*e.side-t.x,-t.z)),M=h>18?o.lng*.75+o.fin*.25:o.fin;d=ot(Mr(2.21-1.483*Math.log(h)+1.243*u-.57*n-.12*this.laneCount(t,e)),.005,.95)*(.45+.85*M)*(1-Math.min(_,.75))*(1-T.pen*.5)*tn(1.6,Qn.sh,ot((h-9)/13,0,1))+(h<11&&u>.5?.1:0)+this.r.n()*l}let f=this.bestPass(t,e,n,l),g={v:-1},p=Math.atan2(t.vz,t.vx),m=Y(t.vx,t.vz),x=t.vmax*.84,v=Math.atan2(-t.z*.35,52.5*e.side-t.x),y=.012+Ns(-r,t.z)*.7;for(let _=0;_<9;_++){let T=v+(_-4)*.55,M=m>3?Math.abs(wn(T,p))*.0022:0,w=1;for(let R of[4.5,9,15]){let S=t.x+Math.cos(T)*R,b=t.z+Math.sin(T)*R;if(Math.abs(S)>52.5-1||Math.abs(b)>34-1.5)break;let C=R/x+.1;for(let N of i.players){if(N.gk&&r<25)continue;let O=Math.max(0,Y(N.x+N.vx*.25-S,N.z+N.vz*.25-b)-1.1)/(N.vmax*.85)+.15+Math.max(0,N.stun)-C;O<.9&&(w*=1-.6*Mr(1.2-O*4.5)*(1.16-.62*o.dri-.18*o.pac+.16*N.a.tck))}let D=w*(Ns(this.U(e,S),b)*1.08+Qn.dr*R*Math.cos(T-v))-(1-w)*y-M-Math.max(0,Math.abs(b)-25)*5e-4+this.r.n()*l*.4+(c.direct-.5)*.002;D>g.v&&(g={v:D,x:t.x+Math.cos(T)*Math.max(R,6),z:ot(t.z+Math.sin(T)*Math.max(R,6),1.5-34,34-1.5),keep:w,far:w>.75?R:0})}}return t.hold>2&&!(g.far>=8&&g.keep>.75)&&(g.v-=.006*(t.hold-2)),{shot:d,pass:f,drib:g}}passRisk(t,e,n,i,r,a,o){let l=1;for(let c of i.players){let h=9;for(let u=1;u<=5;u++){let d=u/5;if(o&&d<.75)continue;let f=tn(t.x,e,d),g=tn(t.z,n,d),p=o?o*d:Fc(r,a*d),m=Math.max(0,Y(c.x+c.vx*.25-f,c.z+c.vz*.25-g)-.75)/(c.vmax*.8)+Qn.rx;h=Math.min(h,m-p)}l*=Mr((h+.05)*5.5+1.5)}return l}bestPass(t,e,n,i,r){let a=this.opp(e),o=t.a,l=e.style,c={v:-1,to:null},h=this.U(e,t.x);for(let u of e.players){if(u===t||u.gk&&(h>0||n<.3))continue;let d=this.U(e,u.x);if(d>e.offside+.1&&d>h)continue;let f=[.35,u.run>0||u.tier>.45&&d>0?1.25:0];for(let g=0;g<3;g++){let p,m,x=0,v="pass",y=Y(u.x-t.x,u.z-t.z);if(y<4||y>62)continue;if(g===0){let H=y/20;p=u.x+u.vx*H*.8,m=u.z+u.vz*H*.8}else if(g===1){if(!f[1])continue;let H=7+u.a.pac*6;p=u.x+e.side*H,m=u.z*.9+u.vz*.7,v="through"}else{if(y<20)continue;let H=Math.abs(t.z)>15&&h>24&&Math.abs(u.z)<11&&d>34;v=H?"cross":"long",p=u.x+u.vx*.9,m=u.z+u.vz*.9,u.run>0&&!H&&(p+=e.side*7)}if(Math.abs(p)>52.5-1.5||Math.abs(m)>33)continue;let _=Y(p-t.x,m-t.z),T,M;if(g===2)M=.82+_*.023,x=M,T=0;else{if(T=Ga(_,zc(_,g===1)),T>28)continue;M=Fc(T,_)}let w=Math.max(0,Y(u.x-p,u.z-m)-.8)/(u.vmax*.9),R=Mr((M-w+.35)*5),S=g===2?v==="cross"?o.crs:o.lpa:o.pas,b=this.passRisk(t,p,m,a,T,_,x)*R*(1-(1.02-S)*(.1+_*.011)*(1+n*.8));v==="cross"?b=(.12+.26*o.crs)*(.7+.5*u.a.hea)*(1-.3*n):g===2&&(b*=.52);let C=this.U(e,p),D=(g===2?.6:1)*Qn.pr*ot(C-h,-15,25)+Ns(C,m)*(v==="cross"?2.3:1)+(g===2?0:.0035),N=1-.35*this.pressure(u,3.2),O=(l.direct-.5)*(C-h)*22e-5,X=b*D*N-(1-b)*(Qn.ls+Ns(-C,m)*.8)+O+this.r.n()*i+n*.004-(r&&C<-30,0);X>c.v&&Object.assign(c,{v:X,to:u,tx:p,tz:m,type:v,d:_,v0:T,ok:b,air:x})}}return c}choosePass(t,e,n){let i=this.bestPass(t,e,this.pressure(t),.004,!0);i.to?this.pass(t,e,i):n&&this.clear(t,e)}clear(t,e){this.pass(t,e,{to:null,tx:t.x+e.side*38,tz:ot(t.z*1.4+(this.r()-.5)*16,-39,39),type:"clear",d:40,air:1.8})}startAct(t,e,n,i,r,a){t.act={kind:e,t:0,c:n,look:i,fn:r,foot:a,done:!1},this.outbox.push({type:"act",p:t,kind:e,c:n,foot:a})}pass(t,e,n){let i=this.ball,r=Math.atan2(n.tz-t.z,n.tx-t.x),a=this.footFor(t,r);i.passTo=n.to;let o=t.gk&&t.hands&&n.d>6;this.startAct(t,o?n.air?"punt":"throw":n.air?"long":"pass",n.air?.2:.12,{x:n.tx,z:n.tz},()=>{let l=t.a,c=this.pressure(t),h=n.type==="cross"?l.crs:n.air?l.lpa:l.pas,u=(.012+.075*(1.02-h))*(1+c*.9+a.pen*1.6)*(1-.2*e.edge),d=n.tx,f=n.tz;if(n.to){let y=n.air||Fc(n.v0,n.d);n.type==="pass"&&(d=n.to.x+n.to.vx*y*.8,f=n.to.z+n.to.vz*y*.8)}let g=d-i.x,p=f-i.z,m=Math.max(Y(g,p),1),x=Math.atan2(p,g)+this.r.n()*u,v=1+this.r.n()*u*.9;if(i.top=i.knuckle=0,n.air){let y=(a.foot==="L"?1:-1)*(n.type==="cross"?.05+.1*l.crv:.02),_=n.type==="clear"?0:-.05,T=ju(i.y,m,n.type==="cross"?1.6:.6,m/n.air,y,_,n.air);i.vx=Math.cos(x+T.an)*T.vh*v,i.vz=Math.sin(x+T.an)*T.vh*v,i.vy=T.vy*(1+this.r.n()*u*.5),i.spin=y,i.top=_}else{let y=Math.min(Ga(m,zc(m,n.type==="through")),29)*v;i.vx=Math.cos(x)*y,i.vz=Math.sin(x)*y,i.vy=.15+y*.012,i.spin=0}this.release(t,n.type==="clear"?null:n.to),n.type!=="clear"?(i.passFrom=t,this.logPass(t,e,n,d,f,c)):t.st.clr++,this.markOffside(e,t),this.outbox.push({type:"kick",p:t,kind:n.type,v:Y(i.vx,i.vz)})},a.foot)}logPass(t,e,n,i,r,a){let o=e.side,l=t.st,c={p:t,team:e.i,x:t.x*o,z:t.z*o,tx:i*o,tz:r*o,type:n.type,est:n.ok,d:n.d,press:a,ok:0,min:this.minute},h=n.air&&n.type!=="cross"&&n.d>25;l.pass++,e.stats.pass++,c.x<10.5&&e.stats.buildP++,c.tx-c.x>1&&(l.fwd++,c.fwd=1),n.type==="cross"&&l.crossA++,n.type==="through"&&l.thrA++,h&&(l.longA++,c.far=1),this.ball.passInfo=c,this.passes.push(c)}completed(t){let e=this.ball,n=e.passFrom,i=e.passInfo,r=this.teams[t.team],a=n.st;if(e.recvAge=0,!i||i.ok)return;a.passOk++,r.stats.passOk++;let o=t.x*r.side,l=t.z*r.side;i.ok=1,i.to=t,i.tx=o,i.tz=l,i.fwd&&a.fwdOk++,i.type==="cross"&&a.crossOk++,i.type==="through"&&a.thrOk++,i.far&&a.longOk++,o>17.5&&i.x<=17.5&&a.f3++,Os(o,l)&&!Os(i.x,i.z)&&a.boxP++,o>-10.5&&(Wa(i.x,i.z)-Wa(o,l)>9.1||Os(o,l)&&!Os(i.x,i.z))&&(a.prog++,i.prog=1)}endCarry(t){let e=this.teams[t.team],n=e.side,i=Y(t.x-t.cx,t.z-t.cz);if(i<3)return;let r=t.st,a=t.x*n,o=t.z*n;r.carry++,r.carryD+=i,a>-10.5&&Wa(t.cx*n,t.cz*n)-Wa(a,o)>9.1&&r.progC++}defAct(t,e,n=t.x,i=t.z){let r=this.teams[t.team];t.st[e]++,t.st.def.push([e,n*r.side,i*r.side]),n*r.side>-10.5&&r.stats.highD++}release(t,e){let n=this.ball;n.spot=!1,n.owner&&(this.endCarry(n.owner),n.owner.duel=n.owner.move=null),n.owner&&(n.owner.hold=0,n.owner.hands=!1),n.owner=null,n.last=t,n.target=e,n.kickAge=0,n.shot=null,t.cool=.35,t.hold=0,t.think=.1}markOffside(t,e){let n=Math.max(t.offside,0)+.25;this.off=this.phase==="live"&&!this.noOffside?new Set(t.players.filter(i=>i!==e&&this.U(t,i.x)>n)):null,this.noOffside=!1}shoot(t,e,n,i,r){let a=this.ball,o=t.a,l=this.U(e,t.x),c=t.z*e.side,{d:h}=Bs(l,c),u=Ju(l,c,0,n,this.laneCount(t,e)),d=52.5*e.side,f=this.opp(e).players.find(T=>T.gk),g=this.footFor(t,Math.atan2(-t.z,d-t.x)),p=Math.sign(-(f?f.z:0)||this.r()-.5),x=(this.r()<.72?p:-p)*3.66*(.62+.24*this.r()),v=this.r()<.62,y=v?.25+this.r()*.35:1.35+this.r()*.75,_=r?.how||(h>9&&h<21&&n<.5&&this.r()<o.crv*.55?"finesse":"power");this.startAct(t,"shot",.23,{x:d,z:r?.tz??x},()=>this.strike(t,e,{tz:r?.tz??x,ty:r?.ty??y,xg:u,press:this.pressure(t),pen:g.pen,d:h,power:i??.62+.38*this.r(),how:_,foot:g.foot}),g.foot)}strike(t,e,n){let i=this.ball,r=t.a,a=52.5*e.side,o=n.head?r.hea:n.d>18?r.lng*.65+r.fin*.35:r.fin,l=ot(o*.9+r.com*.1,.2,1.1),c=a-i.x,h=n.tz-i.z,u=Y(c,h),d=n.head?11+6*r.hea+3*r.str:(18.5+13*r.shp*n.power)*(n.d<9?.86:1)*(n.how==="finesse"?.84:1),f=(.046+.142*(1.12-l))*(1+.65*n.press+.9*n.pen)*(n.head?1.3:tn(.74,1.42,ot((n.d-8)/16,0,1)))*(n.fk?.8:1)*(n.how==="finesse"?.9:1)*Math.exp(-.3*e.edge),g=n.head?0:n.fk&&n.set!=="Penalty"?.1+.12*r.crv:n.how==="finesse"?.08+.12*r.crv:.015,p=(n.foot==="L"?1:-1)*g,m=n.fk&&n.set!=="Penalty"?.09:n.how==="power"&&n.d>17?.05:0,x=ju(i.y,u,n.ty,d,p,m),v=Math.atan2(h,c)+x.an+this.r.n()*f;i.vx=Math.cos(v)*d,i.vz=Math.sin(v)*d,i.vy=x.vy+this.r.n()*f*d*.72,i.spin=p,i.top=m,i.knuckle=n.how==="power"&&n.d>20&&this.r()<r.shp*.5?1.5+this.r()*2:0,i.kph=this.r()*6.28,this.release(t,null);let y={t0:this.t,team:e.i,p:t,xg:n.xg,u:this.U(e,t.x),w:t.z*e.side,min:this.minute,res:"off",head:!!n.head,press:n.press,lane:this.laneCount(t,e),set:n.set||null,half:this.half};i.shot=y,y.how=n.head?"header":n.how||"power",y.v=d,this.shots.push(y),t.st.shots++,t.st.xg+=n.xg,n.head&&t.st.headS++,n.xg>=.3&&t.st.big++,e.stats.shots++,e.stats.xg+=n.xg,i.passFrom&&i.passFrom.team===e.i&&i.passFrom!==t&&i.recvAge<6&&(y.assist=i.passFrom,i.passFrom.st.key++,i.passFrom.st.xa+=n.xg,i.passInfo&&(i.passInfo.key=1)),this.emit("shot",{p:t,team:e.i,xg:n.xg,d:n.d,shot:y}),this.outbox.push({type:"kick",p:t,kind:"shot",v:d})}userMove(t){let e=this.control,n=this.teams[t.team],i=this.ball,r=Y(e.x,e.z),a=i.owner===t,o=e.sprint?1:.66,l=e.shot||e.kick;if(t.act)return;if(e.aim=a||i.target===t?this.pickPass(t,n,e.held==="through"?"through":e.held==="lob"?"long":"pass",e.heldPower):null,a){if(e.shot){let u=e.shot;e.shot=null,this.userShot(t,n,u);return}if(e.kick){let u=e.kick;if(e.kick=null,this.userPass(t,n,u))return}if(e.skill&&(e.skill=!1,this.t>t.moveCd)){let u=this.teams[1-t.team].players.reduce((f,g)=>Y(g.x-t.x,g.z-t.z)<Y(f.x-t.x,f.z-t.z)?g:f),d=r>.2?Math.atan2(e.z,e.x):void 0;Y(u.x-t.x,u.z-t.z)<4.5?this.takeOn(t,u,d):(t.move={t:0,dir:d??t.yaw},t.moveCd=this.t+1.2)}if(t.move){this.steer(t,t.x+Math.cos(t.move.dir)*5,t.z+Math.sin(t.move.dir)*5,1,null);return}}else l&&(i.owner&&i.owner.team!==t.team||i.target!==t&&!(this.reach(t,1.8).t<.8))&&(e.shot=e.kick=null),e.tackle&&(e.tackle=!1,this.startTackle(t)),e.slide&&(e.slide=!1,this.startSlide(t,Y(i.x-t.x,i.z-t.z)<4?i:null)),e.skill=!1;a&&(e.tackle=e.slide=!1);let c=i.owner&&i.owner.team!==t.team?i.owner:null,h=Y(i.x-t.x,i.z-t.z);if(c&&h<2.2&&t.prS!==i.spell&&(t.prS=i.spell,t.prT=this.t,t.st.press++),c&&e.contain){t.lag=0;let u=h>2.4?2:1.45;this.engage(n,t,c,this.U(n,i.x),u);return}if(!a&&i.target===t&&!i.owner&&(r<.2||i.kickAge<.8)){let u=this.reach(t,1.9);this.steer(t,u.x,u.z,1,i);return}if(r>.15){let u=a||Y(t.vx,t.vz)>4.2?null:i,d=e.x/r,f=e.z/r;if(c&&e.sprint&&h>1.2&&h<7){let g=Math.atan2(i.z+c.vz*.3-t.z,i.x+c.vx*.3-t.x),p=Math.atan2(f,d),m=wn(g,p);Math.abs(m)<.6&&(d=Math.cos(p+m*.5),f=Math.sin(p+m*.5))}this.steer(t,t.x+d*6,t.z+f*6,o*Math.min(1,r),u)}else if(a&&this.pressure(t,3)>.25){let u=this.teams[1-t.team].players.reduce((d,f)=>Y(f.x-t.x,f.z-t.z)<Y(d.x-t.x,d.z-t.z)?f:d);this.steer(t,t.x+(t.x-u.x)*.4,t.z+(t.z-u.z)*.4,.35,{x:t.x*2-u.x,z:t.z*2-u.z})}else this.steer(t,t.x,t.z,0,a?null:i)}pickPass(t,e,n,i=0){let r=this.control,a=Y(r.x,r.z),o=a>.2?Math.atan2(r.z,r.x):t.yaw,l=n==="long"?24+26*i:n==="through"?14+18*i:9+26*i,c=n==="long"?62:44,h=null,u=-9;for(let d of e.players){if(d===t)continue;let f=Y(d.x-t.x,d.z-t.z),g=Math.abs(wn(Math.atan2(d.z-t.z,d.x-t.x),o));if(f<3||f>c||g>1.3)continue;let p=1.6-g*2.1-Math.abs(f-l)*.024-(d.gk?.8:0)+(n==="through"&&d.run>0?.25:0);p>u&&(u=p,h=d)}return h}userPass(t,e,n){let i=this.control,r=n.kind,a=n.to||this.pickPass(t,e,r==="lob"?"long":r,n.power),o=Y(i.x,i.z);if(!a)return!1;let l,c,h=r==="lob"?"long":r;if(h==="through"){let f=o>.2?Math.atan2(i.z,i.x):Math.atan2(0,e.side),g=6+7*n.power+2*a.a.pac;l=a.x+a.vx*.4+(Math.cos(f)*.35+e.side*.65)*g,c=a.z+a.vz*.4+Math.sin(f)*.5*g,a.run=Math.max(a.run,1.6),a.runW=c*e.side}else{let f=Y(a.x-t.x,a.z-t.z)/20;l=a.x+a.vx*f*.8,c=a.z+a.vz*f*.8,h==="long"&&this.U(e,t.x)>22&&Math.abs(t.z)>13&&(h="cross",l=a.x+a.vx*.6)}l=ot(l,-52.5+1,52.5-1),c=ot(c,-33,33);let u=Y(l-t.x,c-t.z),d=h==="long"?.82+u*.023:h==="cross"?.72+u*.02:0;return this.pass(t,e,{to:a,tx:l,tz:c,d:u,v0:Ga(u,zc(u,h==="through")),type:h,air:d}),a.gk||(i.player=a),!0}shotAim(t,e,n){let i=this.control,r=Y(i.x,i.z)>.2?ot(i.z/Y(i.x,i.z),-1,1):0,a=this.opp(e).players.find(c=>c.gk),o=Math.abs(r)>.15?Math.sign(r):Math.sign(-a.z)||1,l=ot(n.power,.1,1);return{tz:o*3.66*(.6+.25*Math.abs(r)),ty:n.how==="low"?.25:.3+l*l*2.15,how:n.how==="finesse"?"finesse":"power"}}userShot(t,e,n){this.shoot(t,e,this.pressure(t),.3+ot(n.power,.1,1)*.75,this.shotAim(t,e,n))}switchPlayer(t){let e=this.control,n=this.ball;if(!e)return;let i=this.teams[e.team],r=n.owner&&n.owner.team!==i.i?n.owner:null,a=this.U(i,n.x),o=c=>r?this.cut(c,r)+(this.U(i,c.x)>a+1?.7:0):this.reach(c,1.9).t,l=i.players.filter(c=>!c.gk&&(t||c!==e.player)).map(c=>[o(c),c]).sort((c,h)=>c[0]-h[0]);e.player=l[0][1]}startSlide(t,e){if(t.stun>0||t.act||t.slide||t.tk)return;let n=e?Math.atan2(e.z+(e.vz||0)*.25-t.z,e.x+(e.vx||0)*.25-t.x):t.yaw,i=Math.max(5.5,Y(t.vx,t.vz));t.yaw=n,t.slide={t:0,vx:Math.cos(n)*i,vz:Math.sin(n)*i,hit:!1},t.stun=1.15,this.outbox.push({type:"act",p:t,kind:"slide",c:0})}steer(t,e,n,i,r){t.tx=e,t.tz=n,t.want=i,t.look=r===void 0?null:r}integrate(t){t.cool-=Nt,t.stun>0?t.stun-=Nt:t.down=!1;let e=this.ball,n=e.owner===t,i=t.a;if(t.act){let p=t.act;p.t+=Nt,!p.done&&p.t>=p.c&&(p.done=!0,(n||p.free)&&p.fn()),(p.t>p.c+.28||p.done&&p.t>p.c+.16)&&(t.act=null),!p.done&&!n&&!p.free&&(t.act=null)}let r,a,o=Y(t.vx,t.vz);if(t.dive)this.moveDive(t);else if(t.slide){let p=t.slide;p.t+=Nt,!p.hit&&p.t<.7&&e.owner&&e.owner.team!==t.team&&Y(e.x-t.x,e.z-t.z)<1.25?(p.hit=!0,this.resolveTackle(t,!0)):!p.hit&&p.t>=.7&&(p.hit=!0,t.st.tkA++);let m=Math.max(0,1-p.t/.75);t.vx=p.vx*m,t.vz=p.vz*m,p.t>1.1&&(t.slide=null)}else{let p=t.tx-t.x,m=t.tz-t.z,x=Y(p,m),v=.9+.1*t.sta,y=t.vmax*v*(n?(.8+.1*i.dri)*(1-this.shoulder(t)):1)*(t.stun>0?.35:1),_=t.want>=.99?y:t.want<=0?0:tn(1.3,y,t.want**1.25),T=t.amax*(1-.45*Math.min(1,o/t.vmax))*(t.move?1.5:1);(x<.12||t.down)&&(_=0),(t.want<.99||!n)&&(_=Math.min(_,Math.sqrt(2*4.2*x)+.15));let M=x>.001?p/x*_:0,w=x>.001?m/x*_:0;r=M-t.vx,a=w-t.vz;let R=Y(r,a),S=T*(_<o?1.35:1)*Nt;R>S&&(r*=S/R,a*=S/R),t.vx+=r,t.vz+=a}if(t.tk){let p=t.tk;p.t+=Nt;let m=e.x-t.x,x=e.z-t.z,v=Y(m,x)||1,y=ot(v*5,2.5,6);p.hit?(t.vx*=.9,t.vz*=.9,p.t>.52&&(t.tk=null)):(t.vx+=(m/v*y+e.vx*.35-t.vx)*.3,t.vz+=(x/v*y+e.vz*.35-t.vz)*.3,p.t>=.2&&(p.hit=!0,this.resolveTackle(t,!1)))}t.move&&((t.move.t+=Nt)>.42||!n)&&(t.move=null),t.x+=t.vx*Nt,t.z+=t.vz*Nt;let l=Y(t.vx,t.vz),c=t.st;t.acc=(l-o)/Nt,c.dist+=l*Nt,l>c.top&&!t.tk&&!t.slide&&!t.dive&&(c.top=Math.min(l,t.vmax)),l>7?(c.sprD+=l*Nt,t.fast||(t.fast=!0,c.spr++)):(l>5.5&&(c.hsr+=l*Nt),l<6.2&&(t.fast=!1)),t.ph+=l*Nt/Qx(l,ot((Math.abs(wn(Kx(t),t.yaw))-.85)*2.5,0,1)),t.ph>1&&(t.ph-=1),t.sta=ot(t.sta-(l>5.5?1:l>3?.35:-.05)*Nt*(.0052-.0034*i.sta)*(360/this.playTime),.25,1);let h=null;t.act&&t.act.look?h=t.act.look:t.look&&(l<4.4||t.gk)&&(h=t.look);let u=Math.atan2(t.vz,t.vx),d=t.yaw;h?d=Math.atan2(h.z-t.z,h.x-t.x):l>.5&&(d=u),t.slide&&(d=t.yaw),t.dive&&(d=t.dive.yaw??(t.dive.yaw=Math.atan2(e.z-t.z,e.x-t.x)*.3+(t.x>0?Math.PI:0)*.7||t.yaw)),t.dive&&(d=t.x>0?Math.PI:0);let f=(6+5*i.agi)*(n?.9:1)*Nt,g=wn(d,t.yaw);t.turn=ot(g,-f,f),t.yaw+=t.turn,t.x=ot(t.x,-52.5-4.2,52.5+4.2),t.z=ot(t.z,-34-3.4,34+3.4),n&&!t.act?.done&&this.carry(t,l)}shoulder(t){let e=0;for(let n of this.teams[1-t.team].players){let i=Y(n.x-t.x,n.z-t.z);i<1.15&&n.stun<=0&&(e=Math.max(e,(1.15-i)*ot(.38+(n.a.str-t.a.str)*.5,.12,.6)))}return Math.min(e,.26)}moveDive(t){let e=t.dive;e.t+=Nt;let n=e.flat?Math.abs(e.dz):Math.max(0,Math.abs(e.dz)-1.35),i=e.t<e.T?1:Math.max(0,1-(e.t-e.T)/.35),r=Math.min(n/e.T,4.2+t.a.gkDiv);t.vz=Math.sign(e.dz)*r*i,t.vx*=.85,e.t>(e.flat?.5:e.T+1.25)&&(t.dive=null,t.stun=.1)}carry(t,e){let n=this.ball;if(n.spot){n.vx=n.vy=n.vz=0;return}if(t.act?.kind==="throwin"){n.x=t.x,n.z=t.z,n.y=2.1,n.vx=n.vy=n.vz=0;return}if(t.gk&&t.hands){n.x=t.x+Math.cos(t.yaw)*.32,n.z=t.z+Math.sin(t.yaw)*.32,n.y+=(1.12-n.y)*.3,n.vx=t.vx,n.vz=t.vz,n.vy=0;return}let i=t.foot==="L",r=e<3.6||t.move,a=r?.5:1,o=((t.ph-(i?.92:.42)+1)%a/a)**.72,l=.44+e*(.036+.075*(1.1-t.a.dri))*(r?.6:1)*4*o*(1-o),c=e>1?Math.atan2(t.vz,t.vx):t.yaw;e<1&&(t.bd=t.yaw),t.bd+=ot(wn(c,t.bd),-1,1)*(o<.3||t.move?.45:.12);let h=ot(wn(t.bd,c),-.8,.8),u=c+h,d=(i?-1:1)*.11,f=t.x+Math.cos(u)*l-Math.sin(u)*d,g=t.z+Math.sin(u)*l+Math.cos(u)*d,p=1-Math.exp(-Nt*16),m=n.x,x=n.z;n.x+=(f-n.x)*p+t.vx*Nt*(1-p),n.z+=(g-n.z)*p+t.vz*Nt*(1-p),n.y=Math.max(.11,n.y+(.11-n.y)*.35),n.vx=(n.x-m)/Nt,n.vz=(n.z-x)/Nt,n.vy=0,n.last=t}collide(){let t=this.all;for(let e=0;e<2;e++){for(let n=0;n<22;n++)for(let i=n+1;i<22;i++){let r=t[n],a=t[i],o=a.x-r.x,l=a.z-r.z,c=o*o+l*l,h=bn*2;if(c<h*h){let u=Math.sqrt(c)||.01,d=o/u||1,f=l/u,g=(h-u)/2,p=ot(.5+(a.a.str-r.a.str)*.7,.25,.75);r.x-=d*g*2*p,r.z-=f*g*2*p,a.x+=d*g*2*(1-p),a.z+=f*g*2*(1-p);let m=(a.vx-r.vx)*d+(a.vz-r.vz)*f;m<0&&(r.vx+=d*m*p,r.vz+=f*m*p,a.vx-=d*m*(1-p),a.vz-=f*m*(1-p))}}for(let n of t)this.goalFrame(n)}}goalFrame(t){let e=Math.sign(t.x)||1,n=t.x*e,i=bn+.06;if(n<52.5-1.2){t.inGoal=0;return}for(let a of[-3.66,3.66]){let o=n-52.5,l=t.z-a,c=Y(o,l);if(c<i){let h=c>1e-4?o/c:-1,u=c>1e-4?l/c:0;t.x=(52.5+h*i)*e,t.z=a+u*i;let d=t.vx*e*h+t.vz*u;d<0&&(t.vx-=d*h*e,t.vz-=d*u)}}let r=t.x*e;if(r<=52.5){t.inGoal=0;return}if(!t.inGoal&&Math.abs(t.z)<3.66-.2&&(t.px_*e<=52.5+.02||t.inGoal)&&(t.inGoal=1),t.inGoal)t.z=ot(t.z,-3.66+bn,3.66-bn),t.x=Math.min(r,52.5+2-bn-.15)*e;else if(r<52.5+2+bn&&Math.abs(t.z)<3.66+bn){let a=3.66+bn-Math.abs(t.z),o=52.5+2+bn-r;a<o?(t.z=Math.sign(t.z||1)*(3.66+bn),t.vz=0):(t.x=(52.5+2+bn)*e,t.vx=0)}}ballStep(t){let e=this.ball;if(e.kickAge=(e.kickAge??9)+t,e.recvAge=(e.recvAge??9)+t,e.owner||e.held)return;let n=e.x,i=e.y,r=e.z,a=e.y>.25,o=Y(e.vx,e.vy,e.vz),l=1-(a?Nc(o):Ni)*o*t;if(e.vx*=l,e.vy*=l,e.vz*=l,a){let m=-e.spin*e.vz*t;e.vz+=e.spin*e.vx*t,e.vx+=m,e.vy-=e.top*Y(e.vx,e.vz)*t,e.knuckle&&o>17&&(e.vz+=Math.sin(e.kickAge*9+e.kph)*e.knuckle*t)}if(e.spin&&(e.spin*=1-.12*t),(e.y>.11+.001||e.vy>0)&&(e.vy-=Hs*t),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<=.11)if(e.y=.11,e.vy<-.7){this.outbox.push({type:"bounce",v:-e.vy}),e.vy*=-.58;let m=.84+ot(e.top,-.08,.1);e.vx*=m,e.vz*=m,e.spin*=.4,e.top*=.3,e.knuckle=0}else{e.vy=0;let m=Y(e.vx,e.vz),x=Math.max(0,m-Xa*t);m>0&&(e.vx*=x/m,e.vz*=x/m)}let c=Math.sign(e.x)||1,h=e.x*c,u=.06+.11;if(h>52.5-.6&&h<52.5+.6){if(e.y<2.44+u)for(let m of[-3.66,3.66]){let x=h-52.5,v=e.z-m,y=Y(x,v);y<u&&this.bouncePost(c,x/(y||1),0,v/(y||1),u-y)}if(Math.abs(e.z)<3.66+.06){let m=e.x*c-52.5,x=e.y-2.44,v=Y(m,x);v<u&&this.bouncePost(c,m/(v||1),x/(v||1),0,u-v)}}let d=e.x*c;if(n*c<=52.5+.11&&d>52.5+.11&&Math.abs(e.z)<3.66&&e.y<2.44&&(e.inNet=c),e.inNet===c){let m=54.38-e.y*.32;d>m&&(e.x=m*c,e.vx*c>2&&this.outbox.push({type:"net",x:e.x,y:e.y,z:e.z,v:e.vx*c}),e.vx*=-.08,e.vz*=.35,e.vy*=.4),Math.abs(e.z)>3.66-.12&&(e.z=Math.sign(e.z)*(3.66-.12),e.vz*=-.1,e.vx*=.5),e.y>2.44-.12&&(e.y=2.44-.12,e.vy*=-.1),d<52.5-.3&&(e.inNet=0)}else d>52.5+.02&&d<52.5+2&&Math.abs(e.z)<3.66+.11&&e.y<2.44&&(Math.abs(r)>=3.66+.11-.02||Math.abs(e.z)>3.66-.1?(e.z=Math.sign(e.z)*(3.66+.11),e.vz*=-.2,e.vx*=.6):n*c>=52.5+2?(e.x=(52.5+2)*c,e.vx*=-.2):i>=2.44&&(e.y=2.44+.11,e.vy*=-.2));let g=52.5+4.4,p=34+3.6;Math.abs(e.x)>g&&(e.x=Math.sign(e.x)*g,e.vx*=-.3),Math.abs(e.z)>p&&(e.z=Math.sign(e.z)*p,e.vz*=-.3),this.phase==="live"&&(e.shot&&!e.shot.done&&this.trySave(),this.touchBodies(n,r))}bouncePost(t,e,n,i,r){let a=this.ball;a.x+=e*r*t,a.y+=n*r,a.z+=i*r;let o=a.vx*t*e+a.vy*n+a.vz*i;o<0&&(a.vx-=1.62*o*e*t,a.vy-=1.62*o*n,a.vz-=1.62*o*i,-o>3&&(this.emit("post",{v:-o}),a.shot&&!a.shot.done&&(a.shot.res="post",a.shot.wood=!0)))}trySave(){let t=this.ball,e=t.shot,n=this.teams[1-e.team],i=n.players.find(d=>d.gk);if(!i||Math.abs(t.x-i.x)>.75)return;let a=i.a,o=i.dive,l;if(o&&!o.flat){let d=ot(o.t/Math.max(o.T,.1),0,1),f=.35+1.5*d,g=tn(1,o.h,d),p=i.z+Math.sign(o.dz)*f;l=td(t.x-i.x,t.y,t.z,0,.75,i.z,0,g,p)}else l=td(t.x-i.x,t.y,t.z,0,.1,i.z,0,1.95,i.z)-.18-(Math.abs(t.z-i.z)<.9?.12:0);let c=-.03+.18*a.gkDiv+.09*a.gkRef-this.teams[e.team].edge*.07;if(l>c)return;let h=Y(t.vx,t.vy,t.vz);e.done=!0,e.res="saved",this.creditSot(e),i.st.saves++,n.stats.saves++;let u=this.r()<ot(1.35-h/27+(a.gkHan-.75)*1.2-(o&&!o.flat?.42:0),.04,.96);if(this.emit("save",{p:i,shot:e,hold:u}),u)this.take(i,!0),i.hands=!0;else{let d=Math.sign(t.z-i.z)||(this.r()<.5?1:-1),f=-Math.sign(i.x),g=this.r()<.78;t.vx=g?-f*(2+this.r()*3):f*(3+this.r()*5),t.vz=d*(3.5+this.r()*5),t.vy=1+this.r()*3,t.last=i,t.target=null,t.kickAge=0,i.cool=.4}}creditSot(t){if(!t.sot){t.sot=!0,t.p.st.sot++,this.teams[t.team].stats.sot++;let e=this.teams[1-t.team].players.find(n=>n.gk).st;e.faced++,e.xgf+=t.xg}}touchBodies(){let t=this.ball,e=Y(t.vx,t.vy,t.vz),n=null,i=9;for(let h of this.all){if(h.cool>0||h.stun>.25||h.dive||t.last===h&&t.kickAge<.3)continue;let u=Y(t.x-h.x,t.z-h.z),d=t.last&&t.last.team!==h.team,f=t.shot?d&&!h.gk?.56:h.gk&&d?.5:.3:d?.35+.22*h.a.int:.62+.28*h.a.ctl+(h===t.target?.2:0);u<f&&u<i&&t.y<(h.gk?2.5:1.95+(h.h?(h.h-180)/100:0))&&(i=u,n=h)}if(!n)return;let r=n,a=t.last&&t.last.team!==r.team,o=this.teams[r.team];if(this.off&&this.off.has(r)&&t.last&&t.last.team===r.team){o.stats.off++,r.st.off++,this.emit("offside",{p:r,team:r.team}),this.restart({type:"free",team:1-r.team,x:ot(r.x,-52.5+1,52.5-1),z:r.z,off:!0});return}if(t.shot&&!t.shot.done){if(r.gk&&a)return;t.shot.done=!0,a&&(t.shot.res="blocked",this.emit("block",{p:r,shot:t.shot}),this.defAct(r,"blk"));let h=.32;t.vx=-t.vx*h+(this.r()-.5)*5,t.vz=t.vz*.5+(this.r()-.5)*6,t.vy=1+this.r()*2.5,t.last=r,r.cool=.3,t.target=null;return}if(t.y>1.25){this.header(r,o,a);return}let l=ot((e-7)/24,0,1)+(t.y>.6?.12:0)+this.pressure(r,1.8)*.16,c=r.gk||this.r()<ot(1.06-l*(1.35-.95*r.a.ctl)-(a?.1-.12*r.a.int:0),.15,.995);a&&t.passFrom&&(this.defAct(r,"inter"),o.stats.inter++),c?this.take(r):(!a&&r===t.target&&(r.st.mis++,r.st.lost++),t.vx=t.vx*.25+r.vx*.5+(this.r()-.5)*3,t.vz=t.vz*.25+r.vz*.5+(this.r()-.5)*3,t.vy=this.r()*1.5,t.last=r,t.target=null,r.cool=.28,t.kickAge=.3,t.passFrom=null)}take(t,e){let n=this.ball,i=this.teams[t.team];if(n.passFrom&&n.passFrom.team===t.team&&n.passFrom!==t?this.completed(t):n.last&&n.last.team!==t.team&&(n.last.st.lost++,n.passFrom=null),n.spell++,this.side!==t.team){this.side=t.team,i.stats.wins++,!e&&!n.shot&&t.st.rec++;for(let o of i.players)this.t-o.prT<4&&(o.st.pressW++,o.prT=-99)}t.cx=t.x,t.cz=t.z,t.bd=t.yaw,t.move=t.duel=null,t.space=0,t.tk=null;let r=t.x*i.side;Os(r,t.z)&&t.st.boxT++,r>17.5&&i.stats.f3T++,n.owner=t,n.last=t,n.target=null,n.passTo=null,n.spin=0,n.inNet=0,n.shot&&(n.shot.done=!0),n.shot=null,this.off=null,t.hold=0,t.think=.05,t.st.touches++,t.st.pos.push([t.x*i.side,t.z*i.side]),t.run=0,t.drb=0,t.gk&&Math.abs(t.x)>52.5-16.5&&Math.abs(t.z)<20&&(e||n.y>.5||!n.passFrom)&&(t.hands=!0);let a=this.control;a&&(a.team===t.team?t.gk||(a.player=t):a.auto!==!1&&a.player&&Y(a.player.x-t.x,a.player.z-t.z)>7&&this.switchPlayer(!0))}header(t,e,n){let i=this.ball,r=this.opp(e),a=t,o=-9;for(let g of this.all){let p=Y(i.x-g.x,i.z-g.z);if(p>1.7||g.stun>0||g.cool>0)continue;let m=g.gk?Math.abs(g.x)>52.5-16?1.25+.5*g.a.gkPos:0:g.a.hea*.5+g.a.jmp*.35+((g.h||182)-175)*.018+g.a.str*.15-p*.25+this.r()*.5+(g===i.target?.3:0);m>o&&(o=m,a=g)}if(t=a,e=this.teams[t.team],n=i.last&&i.last.team!==t.team,!t.gk){for(let g of this.opp(e).players)if(!g.gk&&Y(i.x-g.x,i.z-g.z)<1.9){t.st.aeA++,t.st.aeW++,t.st.duA++,t.st.duW++,g.st.aeA++,g.st.duA++;break}}if(this.off&&this.off.has(t)&&i.last.team===t.team){e.stats.off++,t.st.off++,this.emit("offside",{p:t,team:t.team}),this.restart({type:"free",team:1-t.team,x:t.x,z:t.z,off:!0});return}if(t.gk){this.take(t,!0),t.hands=!0,this.outbox.push({type:"act",p:t,kind:"catch",c:0}),this.emit("claim",{p:t}),t.st.claim++;return}if(i.y<1.7&&this.pressure(t,2.2)<.2&&this.r()<t.a.ctl){i.vx*=.1,i.vz*=.1,i.vy=-1,i.y=.9,this.take(t);return}this.outbox.push({type:"act",p:t,kind:"header",c:.05});let l=this.U(e,t.x),{d:c}=Bs(l,t.z);if(!n&&i.passFrom&&i.passFrom.team===t.team&&i.passFrom!==t&&this.completed(t),c<13.5&&l<52.5-.8){let g=this.pressure(t,2.2);i.passFrom=n?null:i.passFrom,this.strike(t,e,{head:!0,tz:(this.r()<.5?-1:1)*3.66*.68,ty:this.r()<.6?.5:1.7,xg:Ju(l,t.z*e.side,1,g,this.laneCount(t,e)),press:g,pen:0,d:c,power:.6,set:i.set});return}n&&(l<-22?this.defAct(t,"clr"):i.passFrom&&(this.defAct(t,"inter"),e.stats.inter++));let h=null,u=9;for(let g of e.players){if(g===t||g.gk)continue;let p=Y(g.x-t.x,g.z-t.z),m=Math.abs(p-9)+(this.U(e,g.x)<l?3:0);p>4&&p<20&&m<u&&(u=m,h=g)}let d=h&&this.r()<.45+.4*t.a.hea?Math.atan2(h.z-t.z,h.x-t.x):Math.atan2(this.r.n()*.6,e.side),f=l<-25?13:8.5;i.vx=Math.cos(d)*f,i.vz=Math.sin(d)*f,i.vy=l<-25?5:1.5,i.last=t,i.target=h,i.kickAge=0,i.passFrom=null,t.cool=.4,this.off=null}contests(){let t=this.ball,e=t.owner;if(!e||e.gk)return;let n=this.teams[1-e.team],i=n.players.find(r=>r.gk);i.cool>0||i.stun>0||Math.abs(i.x-t.x)>1.4||Y(t.x-i.x,t.z-i.z)>.95||(i.cool=.5+this.r()*.25,i.st.tkA++,this.r()<.45+.35*i.a.gkRef?this.winBall(i,e,!0):(i.stun=.35+.35*e.a.dri,this.outbox.push({type:"beaten",p:i,by:e})))}resolveTackle(t,e){let n=this.ball,i=n.owner;if(t.st.tkA++,!i||i.team===t.team||i.gk&&i.hands){i||t.st.tkA--;return}let r=this.teams[i.team];if(Y(n.x-t.x,n.z-t.z)>(e?1.4:1.08+.18*t.a.tck)){t.stun=.28;return}let o=this.control?this.control.team===t.team?.06:[-.12,0,.09][this.level]:0,l=Math.cos(wn(Math.atan2(t.z-i.z,t.x-i.x),i.yaw))<-.35,c=Y(n.x-i.x,n.z-i.z)>.78,h=ot(.44+(t.a.tck*.65+t.a.str*.15+t.a.int*.2-(i.a.dri*.6+i.a.agi*.2+i.a.str*.2))*.95+(c?.16:0)+(l?-.16:.04)+(e?.08:0)+(i.act?.1:0)-(i.move?.22*i.a.dri:0)-r.edge*.05+o,.08,.88);if(this.r()<h){this.winBall(t,i,this.r()<.6,e);return}if(this.r()<(.21+(l?.24:0)+(e?.24:0))*(.6+.8*t.a.agg)*(Os(this.U(r,i.x),i.z)?.3:1)){this.foul(t,i,e,l);return}t.stun=.32+.3*i.a.dri,i.duel||i.st.drbA++,i.duel=null,this.wonDuel(i,t),this.outbox.push({type:"beaten",p:t,by:i})}winBall(t,e,n,i){let r=this.ball,a=this.teams[t.team];this.defAct(t,"tackles"),a.stats.tackles++,t.st.duA++,t.st.duW++,e.st.duA++,e.st.lost++,e.st.disp++,this.endCarry(e),this.emit("tackle",{p:t,on:e});let o=this.r()<(i?.6:.12)+(t.a.str-e.a.bal)*.5;if(e.stun=o?2:.45,e.down=o,this.outbox.push({type:"act",p:e,kind:o?"fall":"stumble",c:0}),e.act=e.move=e.duel=null,r.passFrom=null,r.owner=null,r.last=t,r.target=null,r.kickAge=.4,n)e.cool=.6,this.take(t),t.gk&&(t.hands=!0);else{let l=a.players.filter(h=>h!==t&&!h.gk).sort((h,u)=>Y(h.x-r.x,h.z-r.z)-Y(u.x-r.x,u.z-r.z))[0],c=(l?Math.atan2(l.z-r.z,l.x-r.x):t.yaw)+this.r.n()*.7;r.vx=Math.cos(c)*5.5,r.vz=Math.sin(c)*5.5,r.vy=.8,e.cool=.6,t.cool=.25}}foul(t,e,n,i){let r=this.teams[t.team],a=this.teams[e.team],o=this.U(a,e.x),l=o>52.5-16.5&&Math.abs(e.z)<20.15;r.stats.fouls++,this.defAct(t,"fouls"),e.st.fouled++,e.st.duA++,e.st.duW++,t.st.duA++,this.endCarry(e);let c=r.players.filter(f=>!f.gk&&f!==t&&this.U(a,f.x)>o-1&&Math.abs(f.z-e.z)<18).length,h=c===0&&o>8&&Math.abs(e.z)<22,u=this.r(),d=null;!t.gk&&(h&&!l&&u<.07||n&&i&&u<.04)?d="red":u<.2+(n?.2:0)+(i?.16:0)+(c<2&&o>0?.25:0)+(l?.1:0)&&(d=t.yellow?!t.gk&&this.r()<.5?"second":null:"yellow"),(d==="yellow"||d==="second")&&(t.yellow++,t.st.yellow++,r.stats.yellow++),this.emit("foul",{p:t,on:e,card:d,pen:l}),this.outbox.push({type:"act",p:e,kind:"fall",c:0}),e.stun=2.2,e.down=!0,this.restart({...l?{type:"penalty",x:(52.5-11)*a.side,z:0}:{type:"free",x:ot(e.x,-52.5+2,52.5-2),z:ot(e.z,-34+.5,34-.5)},team:a.i,after:d?3.6:l?2.2:1.6,card:d,by:t}),d&&d!=="yellow"&&this.sendOff(t)}sendOff(t){let e=this.teams[t.team];t.out=!0,t.st.red=1,e.stats.red++,t.cool=1e9,t.setTarget=null,e.players=e.players.filter(n=>n!==t),this.control?.player===t&&this.switchPlayer(!0)}bounds(){let t=this.ball,e=Math.sign(t.x);if(!(t.owner&&!t.owner.act&&Math.abs(t.x)<=52.5+.11&&Math.abs(t.z)<=34+.11)&&t.owner?.act?.kind!=="throwin"){if(t.inNet&&Math.abs(t.x)>52.5+.11){this.goal(e);return}if(Math.abs(t.x)>52.5+.11){let n=this.teams.find(r=>-r.side===e),i=t.last?t.last.team:n.i;if(t.shot&&!t.shot.done&&(t.shot.done=!0),i===n.i){let r=this.opp(n);r.stats.corners++,this.emit("corner",{team:r.i}),this.restart({type:"corner",team:r.i,x:(52.5-.3)*e,z:(34-.3)*(Math.sign(t.z)||1)})}else this.emit("goalkick",{team:n.i,shot:t.shot}),this.restart({type:"goalkick",team:n.i,x:(52.5-5.5)*e,z:5*(Math.sign(t.z)||1)});return}if(Math.abs(t.z)>34+.11){let n=t.last?t.last.team:0;this.restart({type:"throw",team:1-n,x:ot(t.x,-52.5+1,52.5-1),z:Math.sign(t.z)*(34+.15)})}}}goal(t){let e=this.teams.find(o=>o.side===t),n=this.ball,i=n.shot&&n.shot.team===e.i?n.shot:this.shots.length&&this.t-this.shots.at(-1).t0<2.5&&this.shots.at(-1).team===e.i?this.shots.at(-1):null;this.score[e.i]++;let r=!1,a=i?i.p:n.last;i?(i.res="goal",i.done=!0,this.opp(e).players.find(o=>o.gk).st.conc++,this.creditSot(i),i.p.st.goals++,i.assist&&i.assist.st.assists++):a&&a.team!==e.i?r=!0:a&&a.st.goals++,this.emit("goal",{p:a,team:e.i,own:r,assist:i&&i.assist,shot:i,score:[...this.score]}),this.restart({type:"kickoff",team:1-e.i,x:0,z:0,after:5.6,scorer:a})}restart(t,e){let n=this.ball;n.owner&&(n.owner.hands=!1,n.owner.act=null);for(let r of this.all)r.tk=r.move=r.duel=null,r.lag=0;n.owner=null,n.spin=n.top=n.knuckle=0,n.shot=null,n.target=null,n.passFrom=null,n.set=null,this.off=null,this.phase="dead";let i=this.teams[t.team];t.t=0,t.placed=!1,t.wait=e?0:t.after||{throw:.7,goalkick:1.5,corner:1.5,free:1.6,penalty:2.2,kickoff:1}[t.type],t.cut=t.type!=="throw",t.go=t.wait+{throw:1.3,goalkick:1.3,corner:1.7,free:1.5,penalty:2.2,kickoff:e?1.6:1.3}[t.type],this.dead=t}stepDead(){let t=this.dead,e=this.ball,n=this.teams[t.team],i=this.opp(n);if(t.t+=Nt,t.card&&t.t<2.8&&!t.placed&&(t.by.setTarget={x:t.by.x,z:t.by.z,v:.2}),t.scorer&&!t.placed){let l=t.scorer,c=this.teams[l.team];if(t.t<t.wait){let h=ot(l.x+0,-52.5,52.5);l.setTarget={x:t.cx??(t.cx=Math.sign(h)*(52.5-4)),z:t.cz??(t.cz=(Math.sign(l.z)||1)*29),v:.8};for(let u of c.players)u!==l&&!u.gk&&Y(u.x-l.x,u.z-l.z)<35&&(u.setTarget={x:l.x+Math.cos(u.k*2)*1.5,z:l.z+Math.sin(u.k*2)*1.5,v:.8})}}if(t.t>=t.wait&&!t.placed&&(t.placed=!0,this.place(t,n,i),t.cut&&this.outbox.push({type:"cut",kind:t.type}),this.emit("restart",{kind:t.type,team:n.i})),!t.placed)return;e.held=!0,e.vx=e.vy=e.vz=0,t.type!=="throw"&&(e.x=t.x,e.z=t.z,e.y=.11);let r=t.taker,a=Math.atan2(-r.z,n.side*52.5-r.x);if(t.type==="throw")if(r.setTarget={x:t.x,z:t.z+Math.sign(t.z)*.25,v:.95,look:{x:t.x,z:0}},Y(r.x-t.x,r.z-t.z)<.7)e.x+=(r.x-e.x)*.35,e.z+=(r.z-e.z)*.35,e.y+=(2.05-e.y)*.35;else{let l=t.x-e.x,c=t.z-e.z,h=Math.min(1,16*Nt/(Y(l,c)||1));e.x+=l*h,e.z+=c*h,e.y=.11}else t.t<=t.go-(t.type==="kickoff"?0:.95)?r.setTarget={x:t.wx,z:t.wz,v:.2,look:e}:r.setTarget={x:e.x-Math.cos(t.aim??a)*.45,z:e.z-Math.sin(t.aim??a)*.45,v:.72,look:e};let o=this.control;if(o&&o.team===t.team&&(t.type==="penalty"||t.direct)&&!r.act){if(o.player=r,o.setPiece=t.type,t.aim=Math.atan2(ot(o.z,-1,1)*3,n.side*52.5-r.x),!o.shot&&t.t<t.go+9)return}else o&&(o.setPiece=null);t.t>=t.go&&(t.type!=="throw"||Y(r.x-t.x,r.z-t.z)<.9||t.t>t.go+3)&&this.takeRestart(t,n,i)}place(t,e,n){let i=(c,h,u,d)=>{c.x=ot(h,-55,55),c.z=ot(u,-36.5,36.5),c.vx=c.vz=0,c.dive=c.slide=c.act=null,c.stun=0,c.down=!1,c.run=0,c.yaw=c.pyaw=Math.atan2((d?.z??t.z)-c.z,(d?.x??t.x)-c.x),c.px_=c.x,c.pz_=c.z},r=e.side,a=this.ball;a.inNet=0;for(let c of this.all)c.setTarget=null,t.cut&&(c.dive=null,c.hands=!1,c.out&&i(c,c.x*.4,-34-3.2));let o=c=>c.players.filter(h=>!h.gk),l=[e,n].map(c=>c.players.find(h=>h.gk));if(t.type==="kickoff"){for(let h of this.teams){h.lineU=-22,h.hasK=.5;for(let u of h.players){let d=u.gk?-49.5:Math.min(-1.2,-40+u.tier*38+5),f=u.w0*.85,g=d*h.side,p=f*h.side;if(h!==e&&Y(g,p)<9.6){let m=9.6/(Y(g,p)||1);g=g*m||-9.6*h.side,p*=m}i(u,g,p,{x:0,z:0})}}let c=o(e).sort((h,u)=>u.tier-h.tier);t.taker=c[0],i(c[0],-.45*r,.1,{x:0,z:0}),i(c[1],-1.5*r,7.5,{x:0,z:0})}else if(t.type==="corner"){let c=o(e),h=o(n),u=Math.sign(t.z),d=c.reduce((m,x)=>x.a.crs>m.a.crs&&x.cat!=="FWD"?x:m,c.find(m=>m.cat!=="FWD")||c[0]);t.taker=d,t.aim=Math.atan2(-u,-.45*r),i(d,t.x-Math.cos(t.aim)*2.5,t.z-Math.sin(t.aim)*2.5);let f=c.filter(m=>m!==d).sort((m,x)=>x.a.hea+(x.h||180)/200-m.a.hea-(m.h||180)/200),g=[[6.2,2.2],[7.5,-2.5],[9.5,.5],[11.5,-5],[12,4.5],[17.5,-1],[20,9]];f.forEach((m,x)=>x<7?i(m,(52.5-g[x][0])*r,g[x][1]*u+this.r()-.5):i(m,(3-x)*2.6*r,(x-8)*14)),h.sort((m,x)=>x.a.hea-m.a.hea).forEach((m,x)=>{x<6?i(m,(52.5-g[x][0]+1)*r,g[x][1]*u+.4):x===6?i(m,(52.5-.9)*r,3*u):x===7?i(m,(52.5-5)*r,5.5*u):x===8?i(m,(52.5-18)*r,6*u):i(m,(x-9)*6*r+4*r,(x-9)*10)}),i(l[1],(52.5-.9)*r,.4*u),i(l[0],(-52.5+14)*r,0)}else if(t.type==="goalkick"){for(let c of this.teams){c.lineU=c===e?-30:-6,c.hasK=c===e?1:0;for(let h of o(c)){let u=c===e?-33+h.tier*44:-14+h.tier*34;i(h,u*c.side,h.w0*.92*c.side)}}t.taker=l[0],i(l[0],t.x-1.6*r,t.z+.6,{x:0,z:0}),i(l[1],(52.5-7)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="penalty"){let c=o(e);t.taker=c.reduce((u,d)=>(d.a.pen||d.a.fin)>(u.a.pen||u.a.fin)?d:u,c[0]);let h=0;for(let u of[...c,...o(n)])u!==t.taker&&(i(u,(52.5-18.5-h%3*1.6)*r,-13+h*1.4),h++);i(t.taker,t.x-2.6*r,-.9*r),i(l[1],(52.5-.25)*r,0),i(l[0],(-52.5+6)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="free"){let c=this.U(e,t.x),h=Y(52.5-c,t.z),u=o(e);t.direct=h<29&&Math.abs(t.z)<17&&!t.off,t.taker=t.direct?u.reduce((f,g)=>g.a.fk+g.a.crv*.4>f.a.fk+f.a.crv*.4?g:f,u[0]):u.reduce((f,g)=>Y(g.x-t.x,g.z-t.z)<Y(f.x-t.x,f.z-t.z)?g:f,u[0]);let d=Math.atan2(-t.z,r*52.5-t.x);t.aim=d;for(let f of this.teams){let g=f===e,p=this.U(f,t.x),m=ot(p*.62-(g?9:14),-38,12);f.lineU=m;for(let x of o(f)){let v=m+x.tier*(g?40:27),y=x.w0*(g?.9:.65)+t.z*f.side*.2;g&&(v=Math.min(v,52.5-9)),i(x,v*f.side,y*f.side)}}i(t.taker,t.x-Math.cos(d)*1.9-Math.sin(d)*.5,t.z-Math.sin(d)*1.9+Math.cos(d)*.5),t.direct&&(o(n).sort((g,p)=>g.tier-p.tier).slice(2,6).forEach((g,p)=>i(g,t.x+Math.cos(d)*9.2-Math.sin(d)*(p-1.5)*.66,t.z+Math.sin(d)*9.2+Math.cos(d)*(p-1.5)*.66)),i(l[1],(52.5-1.2)*r,-Math.sign(t.z||1)*-.9));for(let f of this.all)if(f.team!==e.i){let g=Y(f.x-t.x,f.z-t.z);if(g<9.1){let p=9.15/(g||1);f.x=t.x+(f.x-t.x||1)*p,f.z=t.z+(f.z-t.z)*p,f.px_=f.x,f.pz_=f.z}}}else if(t.type==="throw"){let c=o(e);t.taker=c.reduce((h,u)=>{let d=f=>Y(f.x-t.x,f.z-t.z)-(f.cat==="DEF"&&Math.abs(f.w0)>15?8:0)+(f.cat==="FWD"?6:0);return d(u)<d(h)?u:h},c[0])}t.cut&&this.collide(),t.wx=t.taker.x,t.wz=t.taker.z;for(let c of this.all)c.px_=c.x,c.pz_=c.z,t.cut&&c!==t.taker&&(c.setTarget={x:c.x,z:c.z,v:.2,look:{x:t.x,z:t.z}})}takeRestart(t,e,n){let i=this.ball,r=t.taker;i.held=!1,this.phase="live";for(let h of this.all)h.setTarget=null,h.think=.2;i.owner=r,i.last=r,r.hold=1,r.act=null,r.hands=!1,i.kickAge=0,i.spot=t.type!=="throw";let a=e.side;this.noOffside=t.type!=="free";let o=this.control?.team===e.i?this.control:null,l=o?.shot;if(o&&(o.setPiece=null,o.shot=o.kick=null),l&&(t.type==="penalty"||t.direct)){let h=t.type!=="penalty",u=Math.abs(o.z)>.15?Math.sign(o.z):this.r()<.5?-1:1,{d}=Bs(this.U(e,r.x),r.z),f=u*3.66*(.55+.32*Math.min(1,Math.abs(o.z))),g=Math.max(0,l.power-.85)*4;this.startAct(r,"shot",.18,{x:52.5*a,z:f},()=>this.strike(r,e,{tz:f,ty:(h?1.5:.3)+l.power*(h?.6:1.5)+g,xg:h?ot(.11-(d-18)*.005,.03,.12):.78,press:0,pen:0,d,power:h?.1+l.power*.45:.35+l.power*.6,fk:!0,set:h?"Free kick":"Penalty",foot:r.foot}),r.foot);return}if(t.type==="penalty"){let h=(this.r()<.5?-1:1)*3.66*(.6+.22*this.r());this.startAct(r,"shot",.18,{x:52.5*a,z:h},()=>this.strike(r,e,{tz:h,ty:this.r()<.6?.4:1.6,xg:.78,press:0,pen:0,d:11,power:.75,fk:!0,set:"Penalty"}),r.foot);return}if(t.type==="corner"){let h=Math.sign(t.z),u=e.players.filter(f=>f!==r&&!f.gk&&Math.hypot(f.x-52.5*a,f.z)<16),d=u[this.r()*u.length|0]||e.players[9];i.set="Corner",this.pass(r,e,{to:d,tx:d.x-.8*a,tz:d.z+h*.5,d:Y(d.x-i.x,d.z-i.z),type:"cross",air:1.25});return}if(t.type==="free"&&t.direct&&this.r()<.72){let h=-Math.sign(t.z||1)*3.66*-.72*(this.r()<.6?1:-1),u=this.U(e,r.x),{d}=Bs(u,r.z);this.startAct(r,"shot",.18,{x:52.5*a,z:h},()=>{let f=r.a.fin;this.strike(r,e,{tz:h,ty:1.9,xg:ot(.11-(d-18)*.005,.03,.12),press:0,pen:0,d,power:.35,fk:!0,set:"Free kick",foot:r.foot})},r.foot);return}if(t.type==="throw"){let h=e.players.filter(g=>g!==r&&!g.gk).map(g=>({q:g,s:Math.abs(Y(g.x-r.x,g.z-r.z)-11)+this.pressure(g,4)*9})).sort((g,p)=>g.s-p.s)[0].q,u=ot(h.x+h.vx*.5,-52.5+1,52.5-1),d=ot(h.z,-34+1.5,34-1.5),f=ot(Y(u-r.x,d-r.z),4,24);i.owner=r,this.startAct(r,"throwin",.25,{x:u,z:d},()=>{let g=Math.atan2(d-i.z,u-i.x),p=.55+f*.025;i.y=2.1,i.vx=Math.cos(g)*f/p,i.vz=Math.sin(g)*f/p,i.vy=(.3-2.1)/p+.5*Hs*p,this.release(r,h),i.passFrom=null,r.cool=.8,this.off=null},"R");return}if(t.type==="goalkick"&&this.r()<.45+.3*e.style.direct){let h=e.players.filter(d=>d.tier>.5),u=h[this.r()*h.length|0];this.pass(r,e,{to:u,tx:u.x,tz:u.z,d:Y(u.x-i.x,u.z-i.z),type:"long",air:2.2});return}let c=this.bestPass(r,e,0,.002,!0);if(c.to)this.pass(r,e,c);else{let h=e.players.filter(d=>d!==r&&!d.gk).sort((d,f)=>Y(d.x-r.x,d.z-r.z)-Y(f.x-r.x,f.z-r.z))[0],u=Y(h.x-i.x,h.z-i.z);this.pass(r,e,{to:h,tx:h.x,tz:h.z,d:u,v0:Ga(u,5),type:"pass"})}}finish(t=3600*30){let e=0;for(;this.phase!=="over"&&e++<t;)this.step(),this.outbox.length=0;return this}};function $a(s,t,e,n,i,r){let a=i-e,o=r-n,l=ot(((s-e)*a+(t-n)*o)/(a*a+o*o||1),0,1);return Y(s-e-a*l,t-n-o*l)}function td(s,t,e,n,i,r,a,o,l){let c=a-n,h=o-i,u=l-r,d=ot(((s-n)*c+(t-i)*h+(e-r)*u)/(c*c+h*h+u*u||1),0,1);return Y(s-n-c*d,t-i-h*d,e-r-u*d)}var nv={pos:Int16Array,delta:Int16Array,uv:Uint16Array,si:Uint8Array,sw:Uint8Array,mask:Uint8Array,pid:Uint16Array,q:Int16Array,hip:Int16Array},hy=Math.PI*2,Dn=(s,t,e)=>s<t?t:s>e?e:s,ge=(s,t,e)=>{let n=Dn((e-s)/(t-s),0,1);return n*n*(3-2*n)};function Ya(s,t,e,n,i,r){let a=e[n],o=e[n+1],l=e[n+2],c=e[n+3],h=i[r],u=i[r+1],d=i[r+2],f=i[r+3];s[t]=c*h+a*f+o*d-l*u,s[t+1]=c*u-a*d+o*f+l*h,s[t+2]=c*d+a*u-o*h+l*f,s[t+3]=c*f-a*h-o*u-l*d}var Bi=new Float32Array(4);function iv(s,t,e,n){let i=Math.sin(n/2);return Bi[0]=s*i,Bi[1]=t*i,Bi[2]=e*i,Bi[3]=Math.cos(n/2),Bi}var Ka=class{constructor(t){let e=Uint8Array.from(atob(t.bin),r=>r.charCodeAt(0)).buffer,n=t.meta,i=(r,[a,o])=>new nv[r](e,a,o);this.bones=n.bones,this.parents=n.parents,this.shapes=n.shapes,this.NB=n.bones.length,this.b=Object.fromEntries(n.bones.map((r,a)=>[r,a])),this.heads=Float32Array.from(n.heads.flat()),this.parts={};for(let[r,a]of Object.entries(n.parts)){let o={};for(let l of["pos","delta","uv","si","sw","mask","pid"])o[l]=i(l,a[l]);o.n=a.n,o.lod=a.idx.map(([l,c])=>new _e(new Uint16Array(e,l,c),1)),o.attr={uv:new _e(o.uv,2,!0),skinIndex:new _e(o.si,4),skinWeight:new _e(o.sw,4,!0),aMask:new _e(o.mask,4,!0)},this.parts[r]=o}this.clips={};for(let[r,a]of Object.entries(n.clips))this.clips[r]={...a,q:Float32Array.from(i("q",a.q),o=>o/32767),hip:Float32Array.from(i("hip",a.hip),o=>o/1e4)};this.tex=t.tex;for(let r of Object.keys(this.clips))(r.startsWith("kick")||r==="side")&&(this.clips[r+"L"]=this.mirror(this.clips[r]))}async loadTextures(t){let e=new za,n=Math.min(4,t.capabilities.getMaxAnisotropy()),i=async(r,a)=>{let o=await e.loadAsync(r);return o.flipY=!1,o.anisotropy=n,a&&(o.colorSpace=be),o};this.skinTex=await Promise.all(this.tex.skin.map(r=>i(r,!0))),this.hairTex=await i(this.tex.hair,!0),this.clothN=await i(this.tex.clothN,!1),this.clothAO=(await e.loadAsync(this.tex.clothAO)).image}mirror(t){let e=this.NB,n=new Float32Array(t.q.length),i=t.hip.slice(),r=this.bones.map((a,o)=>/[LR]$/.test(a)?this.b[a.slice(0,-1)+(a.endsWith("L")?"R":"L")]:o);for(let a=0;a<t.n;a++){i[a*3]*=-1;for(let o=0;o<e;o++){let l=(a*e+o)*4,c=(a*e+r[o])*4;n[l]=t.q[c],n[l+1]=-t.q[c+1],n[l+2]=-t.q[c+2],n[l+3]=t.q[c+3]}}return{...t,q:n,hip:i,foot:"L"}}sample(t,e,n){let i=this.NB*4,r=e*t.fps;r=t.loop?(r%t.n+t.n)%t.n:Dn(r,0,t.n-1);let a=Math.floor(r),o=t.loop?(a+1)%t.n:Math.min(a+1,t.n-1),l=r-a,c=t.q,h=n.q,u=a*i,d=o*i;for(let f=0;f<i;f+=4){let g=c[u+f]*c[d+f]+c[u+f+1]*c[d+f+1]+c[u+f+2]*c[d+f+2]+c[u+f+3]*c[d+f+3],p=g<0?-l:l;for(let m=0;m<4;m++)h[f+m]=c[u+f+m]*(1-l)+c[d+f+m]*p;nd(h,f)}for(let f=0;f<3;f++)n.hip[f]=t.hip[a*3+f]*(1-l)+t.hip[o*3+f]*l}geometry(t,e){let n=this.parts[t],i=n.n,r=n.delta.length/(i*3),a=new Float32Array(i*3),o=new Float32Array(i*3),l=new Float32Array((Math.max(...n.pid)+1)*3),c=this.shapes.map(f=>(e[f]||0)/1e5);for(let f=0;f<i;f++)for(let g=0;g<3;g++){let p=n.pos[f*3+g]/16e3;for(let m=0;m<r;m++)c[m]&&(p+=c[m]*n.delta[(f*r+m)*3+g]);a[f*3+g]=p}let h=n.lod[0].array;for(let f=0;f<h.length;f+=3){let g=h[f]*3,p=h[f+1]*3,m=h[f+2]*3,x=a[p]-a[g],v=a[p+1]-a[g+1],y=a[p+2]-a[g+2],_=a[m]-a[g],T=a[m+1]-a[g+1],M=a[m+2]-a[g+2],w=v*M-y*T,R=y*_-x*M,S=x*T-v*_;for(let b of[h[f],h[f+1],h[f+2]]){let C=n.pid[b]*3;l[C]+=w,l[C+1]+=R,l[C+2]+=S}}for(let f=0;f<i;f++){let g=n.pid[f]*3,p=Math.hypot(l[g],l[g+1],l[g+2])||1;for(let m=0;m<3;m++)o[f*3+m]=l[g+m]/p}let u=new _e(a,3),d=new _e(o,3);return n.lod.map(f=>{let g=new Ee;g.setIndex(f),g.setAttribute("position",u),g.setAttribute("normal",d);for(let p in n.attr)g.setAttribute(p,n.attr[p]);return g.boundingSphere=new He(new I(0,.9,0),1.6),g})}createPlayer(t,e){return new Vc(this,t,e)}};function nd(s,t){let e=1/(Math.hypot(s[t],s[t+1],s[t+2],s[t+3])||1);s[t]*=e,s[t+1]*=e,s[t+2]*=e,s[t+3]*=e}var Sr=class{constructor(t){this.kit=t,this.q=new Float32Array(t.NB*4),this.hip=new Float32Array(3),this.w=new Float32Array(t.NB*4),this.p=new Float32Array(t.NB*3)}blend(t,e,n){let i=this.q,r=t.q;for(let o=0,l=0;o<i.length;o+=4,l++){let c=n?e*n[l]:e;if(c<=0)continue;let h=i[o]*r[o]+i[o+1]*r[o+1]+i[o+2]*r[o+2]+i[o+3]*r[o+3],u=h<0?-c:c;for(let d=0;d<4;d++)i[o+d]=i[o+d]*(1-c)+r[o+d]*u;nd(i,o)}let a=n?e*n[0]:e;for(let o=0;o<3;o++)this.hip[o]+=(t.hip[o]-this.hip[o])*a}turn(t,e,n,i,r,a){if(Math.abs(r)<1e-4)return;let o=t*4;iv(e,n,i,r);let l=sv;a?Ya(l,0,Bi,0,this.q,o):Ya(l,0,this.q,o,Bi,0);for(let c=0;c<4;c++)this.q[o+c]=l[c]}solve(){let{parents:t,heads:e,NB:n}=this.kit,{q:i,w:r,p:a}=this;for(let o=0;o<n;o++){let l=t[o],c=o*4,h=o*3;if(l<0){for(let M=0;M<4;M++)r[c+M]=i[c+M];for(let M=0;M<3;M++)a[h+M]=this.hip[M];continue}let u=l*4,d=r[u],f=r[u+1],g=r[u+2],p=r[u+3],m=e[h]-e[l*3],x=e[h+1]-e[l*3+1],v=e[h+2]-e[l*3+2],y=2*(f*v-g*x),_=2*(g*m-d*v),T=2*(d*x-f*m);a[h]=a[l*3]+m+p*y+f*T-g*_,a[h+1]=a[l*3+1]+x+p*_+g*y-d*T,a[h+2]=a[l*3+2]+v+p*T+d*_-f*y,Ya(r,c,r,u,i,c)}}write(t){let{heads:e,NB:n}=this.kit,{w:i,p:r}=this;for(let a=0;a<n;a++){let o=a*4,l=a*3,c=a*16,h=i[o],u=i[o+1],d=i[o+2],f=i[o+3],g=1-2*(u*u+d*d),p=2*(h*u+d*f),m=2*(h*d-u*f),x=2*(h*u-d*f),v=1-2*(h*h+d*d),y=2*(u*d+h*f),_=2*(h*d+u*f),T=2*(u*d-h*f),M=1-2*(h*h+u*u),w=e[l],R=e[l+1],S=e[l+2];t[c]=g,t[c+1]=p,t[c+2]=m,t[c+3]=0,t[c+4]=x,t[c+5]=v,t[c+6]=y,t[c+7]=0,t[c+8]=_,t[c+9]=T,t[c+10]=M,t[c+11]=0,t[c+12]=r[l]-(g*w+x*R+_*S),t[c+13]=r[l+1]-(p*w+v*R+T*S),t[c+14]=r[l+2]-(m*w+y*R+M*S),t[c+15]=1}}},sv=new Float32Array(4),gi=(s,t)=>[s[t],s[t+1],s[t+2]],qa=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Hc=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],ed=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Oi=s=>Math.sqrt(Hc(s,s)),rv=(s,t)=>{let[e,n,i,r]=s,a=[2*(n*t[2]-i*t[1]),2*(i*t[0]-e*t[2]),2*(e*t[1]-n*t[0])];return[t[0]+r*a[0]+n*a[2]-i*a[1],t[1]+r*a[1]+i*a[0]-e*a[2],t[2]+r*a[2]+e*a[1]-n*a[0]]},mi=(s,t)=>{let e=[0,0,0,1];return Ya(e,0,s,0,t,0),e},Bc=s=>[-s[0],-s[1],-s[2],s[3]],Za=(s,t)=>{let e=Oi(s)||1,n=Math.sin(t/2)/e;return[s[0]*n,s[1]*n,s[2]*n,Math.cos(t/2)]},Hi=(s,t)=>[s[t],s[t+1],s[t+2],s[t+3]];function br(s,t,e,n,i,r){let{w:a,p:o,q:l}=s,c=gi(o,t*3),h=gi(o,e*3),u=gi(o,n*3),d=qa(h,c),f=qa(u,h),g=Oi(d),p=Oi(f),m=qa(i,c),x=Math.min(Oi(m),(g+p)*.997),v=ed(d,f),y=Math.acos(Dn(Hc(d,f)/(g*p),-1,1)),_=Math.PI-Math.acos(Dn((g*g+p*p-x*x)/(2*g*p),-1,1)),T=Za(Oi(v)>1e-4?v:[1,0,0],_-y),M=qa([h[0]+0,h[1],h[2]],c),w=rv(T,f),R=[M[0]+w[0],M[1]+w[1],M[2]+w[2]],S=ed(R,m),b=Za(Oi(S)>1e-6?S:[1,0,0],Math.atan2(Oi(S),Hc(R,m))),C=mi(b,Hi(a,t*4)),D=mi(b,mi(T,Hi(a,e*4))),N=Hi(a,s.kit.parents[t]*4),O=(X,H)=>{l[H]=X[0],l[H+1]=X[1],l[H+2]=X[2],l[H+3]=X[3]};O(mi(Bc(N),C),t*4),O(mi(Bc(C),D),e*4),O(mi(Bc(D),r),n*4)}var id=s=>`{ float rim=1.-saturate(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*rim*rim*rim*${s}; }
#include <opaque_fragment>`,av=s=>t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      diffuseColor.rgb=mix(diffuseColor.rgb,uGlove.rgb,smoothstep(.3,.5,vMask.z)*uGlove.a);`).replace("#include <opaque_fragment>",id(".34"))},wr=(s,t)=>{let e=new At(s);return{value:new ee(e.r,e.g,e.b,t)}},Vc=class{constructor(t,e,n){this.kit=t,this.root=new Cn,this.pose=new Sr(t),this.tmp=new Sr(t);let i=t.bones.map(()=>new pr);this.skel=new Pa(i,i.map(()=>new qt)),this.skel.computeBoneTexture(),this.skel.update=()=>{this.skel.boneTexture&&(this.skel.boneTexture.needsUpdate=!0)};let r=e.scale||1;this.scale=r,this.root.scale.setScalar(r);let a={uTint:{value:new At(...e.tint||[1,1,1])},uBeard:wr(e.hairColor,e.beard||0),uScalp:e.hair==="bald"?wr(e.scalpSkin||"#a9765a",.9):wr(e.hairColor,{none:.92,fade:1,braids:1}[e.hair]||.8),uCut:{value:{fade:1,braids:2}[e.hair]||0},uIris:{value:new At(e.iris||"#4a2c17")},uGlove:wr(e.gloves||"#ffffff",e.gloves?1:0),uSleeve:wr(e.sleeves||"#ffffff",e.sleeves?1:0)},o=new me({map:t.skinTex[e.skin||0],roughness:.62,envMapIntensity:.55});o.onBeforeCompile=av(a),o.customProgramCacheKey=()=>"txi-skin";let l=new me({map:n,normalMap:t.clothN,normalScale:new Dt(1.5,-1.5),roughness:.82,side:fe,envMapIntensity:.6}),c={value:new At(e.trim||"#ffffff")},h=this.uFl={value:new Dt(0,0)};l.onBeforeCompile=g=>{g.uniforms.uTrim=c,g.uniforms.uFl=h,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMask; varying vec4 vMask; varying vec3 vP; uniform vec2 uFl;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        float loose=uFl.x*smoothstep(1.42,1.05,position.y)*smoothstep(.44,.56,position.y), w1=position.y*34.+position.x*19.+uFl.y*12., w2=position.y*19.-position.z*26.-uFl.y*8.; objectNormal+=vec3(cos(w2)*.35,cos(w1)*.5,-cos(w2)*.35)*loose;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMask=aMask; vP=position; transformed+=normal*(sin(w1)+sin(w2))*.0065*loose;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMask; varying vec3 vP; uniform vec3 uTrim;`).replace("#include <map_fragment>",`#include <map_fragment>
        float e=max(vMask.x,vMask.y*.68), w=fwidth(e)+1e-4; diffuseColor.rgb=mix(diffuseColor.rgb,uTrim*(gl_FrontFacing?1.:.45),smoothstep(.5-w,.5+w,e));
        if(!gl_FrontFacing) diffuseColor.rgb*=.55;`).replace("#include <opaque_fragment>",id(".28"))},l.customProgramCacheKey=()=>"txi-cloth";let u=new At(e.hairColor).multiplyScalar(4.2),d=new me({map:t.hairTex,color:u,alphaTest:.38,alphaToCoverage:!0,side:fe,roughness:.68,envMapIntensity:.5}),f=t.parts["hair_"+e.hair]?"hair_"+e.hair:"hair_none";this.meshes=[["skin",o],["kit",l],[f,d]].map(([g,p])=>{let m=t.geometry(g,e.shape||{}),x=new Ca(m[0],p);return x.bindMode=Sc,x.bind(this.skel,new qt),x.userData.lods=m,x.castShadow=g!==f||f!=="hair_none",x.receiveShadow=g==="kit",x.boundingSphere=new He(new I(0,.9,0),1.7),x.computeBoundingSphere=()=>{},this.root.add(x),x}),this.lod=0,this.phase=Math.random(),this.act=null,this.actW=0,this.idleT=Math.random()*5,this.lookYaw=0,this.hipYaw=0,this.lean=0,this.bank=0,this.v=0,this.sway=0,this.wSide=0,this.wBack=0,this.tmp2=new Sr(t),this.feet=[0,1].map(()=>({on:!1,x:0,z:0,dx:0,dz:0}))}setLod(t){if(t!==this.lod){this.lod=t;for(let e of this.meshes)e.geometry=e.userData.lods[t]}}play(t,e={}){let n=this.kit.clips[t];this.prev=this.act&&this.actW>.05?this.act:null,this.act={c:n,name:t,t:e.from||0,to:e.to??(n.n-1)/n.fps,rate:e.rate||1,fi:e.fadeIn??.1,fo:e.fadeOut??.18,hold:e.hold||0,mask:e.mask||null,age:0,loop:!!e.loop,y:e.y,next:e.next}}stop(t=.2){this.act&&(this.act.loop=!1,this.act.hold=0,this.act.fo=t,this.act.to=Math.min(this.act.to,this.act.t))}gait(t){let e=this.kit.clips,n=this.kit.gaits||(this.kit.gaits=["walk","jog","run","fast","sprint"].map(o=>e[o])),i=0;for(;i<n.length-2&&t>n[i+1].speed;)i++;let r=n[i],a=n[i+1];return{a:r,b:a,k:ge(0,1,(t-r.speed)/(a.speed-r.speed))}}update(t){let e=this.kit,{idle:n,ready:i,back:r,side:a,sideL:o}=e.clips,l=this.pose,c=this.tmp,h=t.dt,u=e.b,d=40;this.v+=(t.speed-this.v)*Math.min(1,h*14);let f=this.v/this.scale,g=Dn(t.moveYaw||0,-Math.PI,Math.PI),p=Math.abs(g),m=Math.min(1,h*9);this.wSide+=(ge(.85,1.25,p)*(1-ge(1.95,2.35,p))*ge(.5,1.4,f)*(1-ge(3.6,4.8,f))-this.wSide)*m,this.wBack+=(ge(1.95,2.35,p)-this.wBack)*m;let x=p>2.1?g-Math.sign(g)*Math.PI:Dn(g,-1.2,1.2)*(1-this.wSide);this.hipYaw+=(x*ge(.3,1.5,f)-this.hipYaw)*m;let v=t.phase;v===void 0&&(v=this.phase=(this.phase+f*h/(.8+.52*f-.0156*f*f))%1);let y=this.gait(f),_=v*d;if(e.sample(y.a,_/d,l),y.k>0&&(e.sample(y.b,_/d,c),l.blend(c,y.k)),this.wBack>.01){let C=1-ge(1.2,2.4,f);if(e.sample(e.clips.jog,1-_/d,c),C>0){let D=this.tmp2;e.sample(r,_/d,D),c.blend(D,C)}l.blend(c,this.wBack)}this.wSide>.01&&(e.sample(g>0?o:a,_/d,c),l.blend(c,this.wSide*.9)),this.idleT+=h;let T=1-ge(.15,1.1,f);T>0&&(e.sample(n,this.idleT,c),l.blend(c,T)),t.ready&&(e.sample(i,this.idleT,c),l.blend(c,.5*t.ready*(1-.75*ge(.8,3,f)))),l.turn(0,0,1,0,this.hipYaw,!0),l.turn(u.spine,0,1,0,-this.hipYaw*.5),l.turn(u.chest,0,1,0,-this.hipYaw*.5);let M=this.act;if(M){M.age+=h,M.t+=h*M.rate,M.loop&&M.t>M.to&&(M.t-=M.to);let C=1;if(!M.loop&&M.t>M.to){let D=M.t-M.to;C=1-ge(M.hold,M.hold+M.fo,D),M.next&&D>M.hold&&(this.play(...M.next),this.act.age=this.act.fi,C=1),D>M.hold+M.fo&&!M.next&&(this.act=null)}this.actW=Math.min(ge(0,M.fi,M.age),C),e.sample(M.c,Math.min(M.t,M.to),c),M.y!==void 0&&(c.hip[1]=M.y),c.hip[0]=c.hip[2]=0,l.blend(c,this.actW,M.mask)}else this.actW=0;t.stumble&&this.stagger(l,t.stumble);let w=Dn((t.look||0)-Dn((t.turn||0)*.3,-.5,.5)*ge(1,3,f),-1.25,1.25)*(1-this.actW*.8);if(this.lookYaw+=(w-this.lookYaw)*Math.min(1,h*7),l.turn(u.chest,0,1,0,this.lookYaw*.22),l.turn(u.neck,0,1,0,this.lookYaw*.33),l.turn(u.head,0,1,0,this.lookYaw*.45),l.turn(u.head,1,0,0,(t.lookDown||0)*(1-this.actW)),t.dive&&this.dive(l,t.dive),t.arms){let C=t.arms;l.turn(u.uarmL,0,0,1,C,!0),l.turn(u.uarmR,0,0,1,-C,!0)}if(l.solve(),!t.dive&&!t.floor&&this.actW<.3){let C=Math.min(l.p[u.toeL*3+1],l.p[u.toeR*3+1])-e.heads[u.toeL*3+1];if(C<0){l.hip[1]-=C;for(let D=1;D<l.p.length;D+=3)l.p[D]-=C}}if(t.tackle&&this.lunge(l,t.tackle,t.ball),t.armUp){l.solve();let C=gi(l.p,u.uarmR*3),D=gi(l.p,u.handR*3),N=[C[0]-.1,C[1]+.54,C[2]+.12];br(l,u.uarmR,u.farmR,u.handR,D.map((O,X)=>O+(N[X]-O)*t.armUp+(X===2?.25*Math.sin(Math.PI*t.armUp):0)),mi(Za([1,0,0],-2.6*t.armUp),Hi(l.w,u.handR*4))),l.solve()}let R=t.dive||this.actW>.3||t.floor||t.tackle||t.stumble,S=Dn((t.accel||0)*.026,-.17,.2),b=Dn(Math.atan((t.turn||0)*this.v/9.81)*.55+(this.sway||0),-.4,.4);this.lean+=((R?0:S)-this.lean)*Math.min(1,h*7),this.bank+=((R?0:b)-this.bank)*Math.min(1,h*8),this.sway&&(this.sway*=Math.exp(-h*6)),t.x!==void 0&&this.plant(l,t,y,R,T),l.write(this.skel.boneMatrices),this.uFl.value.set(.12+.88*ge(1,6.5,f),this.idleT)}plant(t,e,n,i,r){let a=this.kit.b,o=Math.cos(e.yaw),l=Math.sin(e.yaw),c=this.scale,h=e.dt,u=Math.floor(e.phase*40)%40,d=this.feet,f=[],g=[],p=this.wBack<.4&&this.wSide<.4?(n.k>.5?n.b:n.a).con:this.wSide>=.4?this.kit.clips[(e.moveYaw||0)>0?"sideL":"side"].con:this.kit.clips.back.con;for(let m=0;m<2;m++){let x=(m?a.footR:a.footL)*3,v=t.p[x],y=t.p[x+2],_=e.x+(o*v+l*y)*c,T=e.z+(-l*v+o*y)*c,M=d[m];if(!i&&(r>.6||p[m][u]==="1")){M.on||(M.on=!0,M.x=_+M.dx,M.z=T+M.dz);let R=M.x-_,S=M.z-T,b=Math.sqrt(R*R+S*S),C=.17;b>.6?(M.on=!1,M.dx=M.dz=0):b>C&&(M.x=_+R/b*C,M.z=T+S/b*C),M.on&&(M.dx=M.x-_,M.dz=M.z-T)}else{M.on=!1;let R=Math.exp(-h*11);M.dx*=R,M.dz*=R}f.push([v+(o*M.dx-l*M.dz)/c,t.p[x+1],y+(l*M.dx+o*M.dz)/c]),g.push(Hi(t.w,(m?a.footR:a.footL)*4))}i&&Math.abs(this.lean)+Math.abs(this.bank)<.01||(t.turn(0,1,0,0,this.lean,!0),t.turn(0,0,0,1,this.bank,!0),t.hip[0]-=Math.sin(this.bank)*t.hip[1],t.hip[2]+=Math.sin(this.lean)*t.hip[1]*.6,t.hip[1]*=Math.cos(this.bank)*.995,t.solve(),!i&&(br(t,a.thighL,a.shinL,a.footL,f[0],g[0]),br(t,a.thighR,a.shinR,a.footR,f[1],g[1]),t.solve()))}lunge(t,e,n){let i=this.kit.b,r=ge(0,.18,e)*(1-ge(.3,.54,e));if(r<=0)return;let a=[gi(t.p,i.footL*3),gi(t.p,i.footR*3)],o=[Hi(t.w,i.footL*4),Hi(t.w,i.footR*4)],l=n||[a[1][0],.11,.75];(this.tkFoot===void 0||e<.05)&&(this.tkFoot=Math.hypot(l[0]-a[0][0],l[2]-a[0][2])<Math.hypot(l[0]-a[1][0],l[2]-a[1][2])?0:1);let c=this.tkFoot,h=c?1:-1,u=gi(t.p,(c?i.thighR:i.thighL)*3),d=this.kit.heads[i.footL*3+1];t.hip[1]-=.17*r,t.hip[2]+=.1*r,t.turn(0,1,0,0,.1*r,!0),t.turn(0,0,1,0,-h*-.22*r,!0),t.turn(i.spine,1,0,0,.3*r),t.turn(i.uarmL,0,0,1,(c?1:.55)*r,!0),t.turn(i.uarmR,0,0,1,-(c?.55:1)*r,!0),t.turn(i[c?"uarmL":"uarmR"],1,0,0,-.7*r,!0),t.solve();let f=l[0]-u[0],g=l[2]-.12-u[2],p=Math.hypot(f,g),m=Math.min(1,.82/(p||1)),x=[u[0]+f*m,Math.max(d*.9,.09)+.05*Math.sin(Math.PI*ge(0,.2,e)),u[2]+g*m],v=a[c],y=v.map((M,w)=>M+(x[w]-M)*r),_=a[1-c],T=[_[0],_[1]+(d-_[1])*r,_[2]-.16*r];br(t,c?i.thighL:i.thighR,c?i.shinL:i.shinR,c?i.footL:i.footR,T,o[1-c]),br(t,c?i.thighR:i.thighL,c?i.shinR:i.shinL,c?i.footR:i.footL,y,mi(Za([0,1,0],-h*.75*r),o[c])),t.solve()}stagger(t,e){let n=this.kit.b,i=ge(0,.14,e)*(1-ge(.4,.95,e));if(i<=0)return;let r=Math.sin(e*13);t.hip[1]-=.09*i,t.turn(0,1,0,0,.2*i,!0),t.turn(0,0,0,1,.12*r*i,!0),t.turn(n.spine,1,0,0,.38*i),t.turn(n.chest,0,1,0,.2*r*i),t.turn(n.uarmL,0,0,1,(.95+.4*r)*i,!0),t.turn(n.uarmR,0,0,1,-(.95-.4*r)*i,!0),t.turn(n.head,1,0,0,-.35*i)}dive(t,e){let n=this.kit.b,i=1-ge(0,1,e.out||0),r=ge(0,.8,e.k)*i,a=ge(1,1.6,e.k)*i,o=ge(0,.3,e.k)*(1-ge(.4,.9,e.k))*i,l=e.side,c=e.h*(1-a),h=l>0?"L":"R",u=l>0?"R":"L";t.turn(0,0,0,1,-l*r*(1.38-.55*c+.12*a),!0),t.hip[1]=t.hip[1]*(1-r)+(.5+e.h*.62)*r,t.hip[1]=t.hip[1]*(1-a)+.16*a-.16*o,t.turn(n.spine,0,0,1,-l*.18*r*(1-a)),t.turn(n["uarm"+h],0,0,1,l*2.95*r,!0),t.turn(n["uarm"+u],0,0,1,-l*3.2*r,!0),t.turn(n["uarm"+u],1,0,0,-.35*r,!0);let d=(f,g,p)=>t.turn(n[f],1,0,0,g*p,!0);d("thigh"+h,-.55,o),d("shin"+h,1,o),d("thigh"+u,-.7,r*(1-.5*a)),d("shin"+u,1.1,r*(1-.4*a)),d("thigh"+h,.15,r),d("shin"+h,.35,r)}dispose(){for(let t of this.meshes)t.userData.lods.forEach(e=>e.dispose()),t.material.dispose();this.meshes[1].material.map?.dispose(),this.skel.dispose()}};var Er=1024,sd=676,ov=[8,14,344,404],lv=[416,40,262,380],cv=[[700,118,228,142],[700,278,236,142]],hv=[0,434,790,242],Ja=[712,2,312,106],uv=[804,460,205,203],Vi=s=>{let t=parseInt(s.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255},on=(s,t,[e,n,i,r])=>{s.fillStyle=t,s.fillRect(e,n,i,r)};function dv(s,t,e){let[n,i,r,a]=uv,o=u=>n+u*r,l=u=>i+u*a;on(s,t,[n-8,i-8,r+23,a+16]),s.save(),s.beginPath(),s.rect(n-8,i-8,r+23,a+16),s.clip();let c=s.createLinearGradient(o(0),0,o(1),0);c.addColorStop(0,e),c.addColorStop(.3,e),c.addColorStop(.62,t),s.globalAlpha=.85,s.fillStyle=c,s.fillRect(n-8,i,r+23,a),s.globalAlpha=1,s.fillStyle="rgba(0,0,0,.14)";for(let u=0;u<9;u++)for(let d of[-1,1])s.beginPath(),s.ellipse(o(.5+u*.05),l(.5+d*(.2+.012*u)),1.6,11,.5*d,0,7),s.fill();on(s,"rgba(0,0,0,.42)",[o(.03),l(.33),.4*r,.34*a]),on(s,"rgba(0,0,0,.3)",[o(.4),l(.445),.24*r,.11*a]),s.strokeStyle=Vi(t)>.5?"#1a2036":"#f4f6f8",s.lineWidth=2.4;for(let u=0;u<6;u++)s.beginPath(),s.moveTo(o(.43+u*.036),l(.44)),s.lineTo(o(.445+u*.036),l(.56)),s.stroke();let h=Vi(e)>.75?"#d6dae4":e;for(let[u,d]of[[-.05,.155],[.895,.155]])on(s,h,[n-8,l(u),r+23,d*a]);on(s,"rgba(0,0,0,.25)",[n-8,l(.1),r+23,1.5]),on(s,"rgba(0,0,0,.25)",[n-8,l(.893),r+23,1.5]),s.restore()}function Tr(s,t,e,n){let i=document.createElement("canvas");i.width=Er,i.height=sd;let r=i.getContext("2d");on(r,s.shirt,[0,0,Er,434]);for(let[u,d]of[ov,lv].entries()){r.save(),r.beginPath(),r.rect(...d),r.clip();let[f,g,p,m]=d,x=u?548:180;if(r.fillStyle=s.trim,s.pattern==="stripes")for(let v=-4;v<=4;v++)r.fillRect(x+v*46-11.5,g,23,m);if(s.pattern==="pinstripes")for(let v=-8;v<=8;v++)r.fillRect(x+v*22-1.5,g,3,m);if(s.pattern==="hoops")for(let v=0;v<6;v++)r.fillRect(f,g+40+v*64,p,32);s.pattern==="halves"&&r.fillRect(x,g,p,m),s.pattern==="sash"&&(r.translate(x,g+m/2),r.rotate(-.7),r.fillRect(-400,-30,800,60)),s.pattern==="chest"&&r.fillRect(f,g+130,p,46),r.restore()}for(let u of cv)on(r,s.sleeve||s.shirt,u);let a=r.createLinearGradient(0,0,0,434);a.addColorStop(0,"rgba(255,255,255,.07)"),a.addColorStop(1,"rgba(0,0,0,.09)"),r.fillStyle=a,r.fillRect(0,0,Er,434),on(r,s.shorts,hv),on(r,s.shorts,[0,434,Er,242]),on(r,s.socks,Ja),on(r,s.trim,[Ja[0],Ja[1]+10,Ja[2],9]);let o=s.ink||(Vi(s.shirt)>.55?"#111827":"#ffffff"),l=Vi(o)>.5?"rgba(0,0,0,.45)":"rgba(255,255,255,.55)",c=(u,d,f,g,p,m="800")=>{r.font=`${m} ${g}px "TXI Display", "Arial Narrow", Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle";let x=r.measureText(u).width,v=Math.min(1,p/x);r.save(),r.translate(d,f),r.scale(v,1),s.pattern&&(r.lineWidth=g*.12,r.strokeStyle=l,r.lineJoin="round",r.strokeText(u,0,0)),r.fillStyle=o,r.fillText(u,0,0),r.restore()};t&&c(t.toUpperCase(),548,122,34,158),e&&(c(String(e),548,206,122,150),c(String(e),180,172,58,90)),n&&(r.globalCompositeOperation="multiply",r.drawImage(n,0,0,Er,sd),r.globalCompositeOperation="source-over"),dv(r,s.boots||"#f4f6f8",s.boots2||"#111827");let h=new Ln(i);return h.flipY=!1,h.colorSpace=be,h.anisotropy=4,h}var fv={Arsenal:"#d8121d #ffffff #ffffff #d8121d - #ffffff","Aston Villa":"#6d1035 #95bfe5 #ffffff #95bfe5 - #95bfe5",Bournemouth:"#c8102e #101010 #101010 #101010 stripes",Brentford:"#d20f1f #ffffff #101010 #101010 stripes",Brighton:"#0057b8 #ffffff #0057b8 #ffffff stripes",Chelsea:"#0a3d91 #ffffff #0a3d91 #ffffff",Coventry:"#59bfe6 #ffffff #59bfe6 #59bfe6","Crystal Palace":"#1b458f #c4122e #1b458f #1b458f stripes",Everton:"#0a3c9e #ffffff #ffffff #ffffff",Fulham:"#f7f7f7 #111111 #111111 #f7f7f7",Hull:"#f5a12d #111111 #111111 #f5a12d stripes",Ipswich:"#1d4fb0 #ffffff #ffffff #1d4fb0",Leeds:"#f7f7f7 #ffcd00 #f7f7f7 #f7f7f7",Liverpool:"#c8102e #ffffff #c8102e #c8102e","Man City":"#6cabdd #ffffff #ffffff #6cabdd","Man United":"#da1a22 #111111 #ffffff #111111",Newcastle:"#f7f7f7 #111111 #111111 #111111 stripes","Nott'm Forest":"#d40e1b #ffffff #ffffff #d40e1b",Sunderland:"#e01a2b #ffffff #111111 #111111 stripes",Tottenham:"#f7f7f7 #132257 #132257 #f7f7f7","Real Madrid":"#f7f7f7 #c9a44b #f7f7f7 #f7f7f7","FC Barcelona":"#a50044 #154284 #154284 #a50044 stripes","Atl\xE9tico de Madrid":"#d3202f #ffffff #1c3a78 #d3202f stripes","Athletic Bilbao":"#d3202f #ffffff #111111 #111111 stripes","RC Deportivo":"#ffffff #1f5fbf #1f5fbf #1f5fbf stripes","Getafe CF":"#1456a8 #ffffff #1456a8 #1456a8","Valencia CF":"#f7f7f7 #111111 #111111 #f7f7f7","M\xE1laga CF":"#6fb4e8 #ffffff #1d4b8f #6fb4e8 stripes","Real Betis":"#ffffff #0b9447 #ffffff #0b9447 stripes","Rayo Vallecano":"#f7f7f7 #d3202f #f7f7f7 #f7f7f7 sash","Levante UD":"#1a4a9c #a3122a #1a4a9c #1a4a9c stripes",Alav\u00E9s:"#1360b5 #ffffff #1360b5 #ffffff stripes","Elche CF":"#f7f7f7 #0a7a3b #f7f7f7 #f7f7f7 chest","Sevilla FC":"#f7f7f7 #d3202f #f7f7f7 #111111","Celta Vigo":"#8ac3ee #ffffff #ffffff #8ac3ee","RCD Espanyol":"#1c74c4 #ffffff #1c74c4 #1c74c4 stripes","Real Sociedad":"#1a59b5 #ffffff #ffffff #1a59b5 stripes","Villarreal CF":"#f6e02d #1a4a9c #f6e02d #f6e02d","CA Osasuna":"#c8102e #14284f #14284f #14284f","Racing Santander":"#f7f7f7 #0a7a3b #111111 #0a7a3b","AC Milan":"#c8102e #111111 #ffffff #111111 stripes",Inter:"#0b4ea2 #111111 #111111 #111111 stripes",Juventus:"#f7f7f7 #111111 #ffffff #f7f7f7 stripes",Napoli:"#12a0d7 #ffffff #ffffff #12a0d7",Roma:"#8e1f2f #f0bc42 #8e1f2f #8e1f2f",Lazio:"#87d8f7 #ffffff #ffffff #87d8f7",Atalanta:"#1e71b8 #111111 #111111 #111111 stripes",Fiorentina:"#5b2c86 #ffffff #5b2c86 #5b2c86",Bologna:"#a21c26 #1a2f48 #ffffff #1a2f48 stripes",Torino:"#7d1b22 #ffffff #ffffff #111111",Genoa:"#a81c2b #12284c #12284c #a81c2b halves",Cagliari:"#a81c2b #12284c #12284c #12284c halves",Udinese:"#f7f7f7 #111111 #111111 #f7f7f7 stripes",Sassuolo:"#00a752 #111111 #111111 #111111 stripes",Como:"#1d56a5 #ffffff #1d56a5 #1d56a5",Venezia:"#111111 #f27a1a #111111 #111111",Frosinone:"#f6d32d #1d4b9f #1d4b9f #f6d32d",Lecce:"#f6d32d #c8102e #1d4b9f #f6d32d stripes",Monza:"#d3202f #ffffff #d3202f #d3202f",Parma:"#f7f7f7 #111111 #111111 #f7f7f7 chest","Bayern M\xFCnchen":"#dc052d #ffffff #dc052d #dc052d","Borussia Dortmund":"#fde100 #111111 #111111 #fde100","RB Leipzig":"#f7f7f7 #dd0741 #dd0741 #f7f7f7","Bayer Leverkusen":"#e32221 #111111 #111111 #e32221","Eintracht Frankfurt":"#111111 #e1000f #111111 #111111","VfB Stuttgart":"#f7f7f7 #e32219 #f7f7f7 #f7f7f7 chest","SC Freiburg":"#c8102e #111111 #111111 #c8102e","TSG Hoffenheim":"#1961b5 #ffffff #1961b5 #1961b5","1. FSV Mainz 05":"#c3141e #ffffff #ffffff #c3141e","1. FC K\xF6ln":"#f7f7f7 #ed1c24 #f7f7f7 #ed1c24","Union Berlin":"#d4011d #f5d400 #ffffff #d4011d",M\u00F6nchengladbach:"#f7f7f7 #1f9b48 #111111 #f7f7f7","SV Werder Bremen":"#1d9053 #ffffff #ffffff #1d9053","FC Augsburg":"#f7f7f7 #ba3733 #f7f7f7 #46714d","Hamburger SV":"#f7f7f7 #1d5cad #c8102e #1d5cad","FC Schalke 04":"#004d9d #ffffff #ffffff #004d9d","SC Paderborn 07":"#0a56a5 #111111 #111111 #0a56a5","SV Elversberg":"#111111 #f7f7f7 #111111 #111111 stripes"},ud=s=>{let[t,e,n,i,r,a]=s.split(" ");return{shirt:t,trim:e,shorts:n,socks:i,pattern:r&&r!=="-"?r:"",sleeve:a}},Sn=s=>ud(fv[s]||"#0f766e #facc15 #0b3b36 #0f766e chest"),ja=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),xi=(s,t)=>{let e=ja(s),n=ja(t);return Math.sqrt(2*(e[0]-n[0])**2+4*(e[1]-n[1])**2+3*(e[2]-n[2])**2)},rd=["#f7f7f7 #1f2937 #f7f7f7 #f7f7f7","#111827 #e5e7eb #111827 #111827","#facc15 #111827 #111827 #facc15","#5eead4 #134e4a #134e4a #5eead4"].map(ud);function Ar(s,t,e){let n=e||Sn(s),i=Sn(t),r=a=>{let o=l=>l.pattern==="stripes"||l.pattern==="halves"?[l.shirt,l.trim]:[l.shirt];return Math.min(...o(n).flatMap(l=>o(a).map(c=>xi(l,c))))<190&&xi(n.shirt,a.shirt)<330};return r(i)&&(i=rd.filter(a=>!r(a)).sort((a,o)=>xi(o.shirt,n.shirt)-xi(a.shirt,n.shirt))[0]||rd[1]),[n,i]}var ad=["#22c55e","#f59e0b","#a855f7","#0ea5e9","#f472b6"];function Rr(s,t,e){let n=ad.slice(e?1:0).concat(ad).sort((i,r)=>Math.min(xi(r,s.shirt),xi(r,t.shirt))-Math.min(xi(i,s.shirt),xi(i,t.shirt)))[e?1:0];return{shirt:n,trim:"#0f172a",shorts:n,socks:n,pattern:"",sleeve:n}}var kn=s=>(Vi(s.shirt)>.9||Vi(s.shirt)<.08)&&s.pattern?s.trim:s.shirt,dd={z:"none",f:"fade",d:"braids",b:"bald",s:"short04",w:"short02",c:"short01",a:"afro01",p:"ponytail01",l:"bob02"},Qa={k:"#15100d",d:"#2b1b12",m:"#4b3120",y:"#a67c45",r:"#7a3417",g:"#77716b"},od={1:[0,[1.06,1.05,1.05]],2:[0,[.98,.92,.87]],3:[0,[.82,.7,.6]],4:[1,[1.95,1.82,1.7]],5:[1,[1.32,1.26,1.22]]},fd={skin:["1","2","3","4","5"],hair:Object.keys(dd),colour:Object.keys(Qa),beard:["0","1","2"]},$c={...Qa,1:"#efc6a4",2:"#d9a983",3:"#b98058",4:"#8a5a3b",5:"#4f3020"},pd={z:"Buzz cut",f:"Fade",d:"Braids",b:"Shaved",s:"Short",w:"Wavy",c:"Textured",a:"Curly",p:"Tied back",l:"Long"},md=()=>{try{return JSON.parse(localStorage.getItem("txi-looks")||"{}")}catch{return{}}},pv=s=>{let t=7;for(let e of String(s))t=t*31+e.charCodeAt(0)>>>0;return"3"+"swczfsw"[t%7]+"dmkdm"[(t>>>5)%5]+"0102"[(t>>>9)%4]},to=s=>md()[s.id]||s.look||pv(s.id);function gd(s,t){try{let e=md();e[s]=t,localStorage.setItem("txi-looks",JSON.stringify(e))}catch{}}var ld=["#f4f6f8 #111827","#111827 #f4f6f8","#ff3b5c #ffe1e6","#c8f531 #111827","#22b8ff #ffffff","#ff7a1a #1b1b1b","#f4f6f8 #ff3b5c","#7a3cff #d9ff5a","#111827 #ffcf33","#ff5fc4 #ffffff"],Gc=["#4a2c17","#6b4423","#3d6b8f","#5b7a4a","#2c1a10"];function eo(s,t,e){let n=to(s),i=+n[0]>=4,[r,a]=od[n[0]]||od[3],o=2166136261;for(let m of String(s.id))o=Math.imul(o^m.charCodeAt(0),16777619);let l=m=>{let x=Math.imul(o^Math.imul(m+1,2654435761),2246822507);return x^=x>>>13,x=Math.imul(x,3266489909),((x^x>>>16)>>>0)/4294967296},c=m=>Math.max(0,Math.min(1,m)),h=(s.a?.str??70)/100,u=dd[n[1]]||"short04",d=Qa[n[2]]||Qa.d,f=s.dob?(Date.now()-new Date(s.dob))/315576e5:26,g=l(0),p=ld[Math.floor(l(9)*ld.length)].split(" ");return{skin:r,tint:a,hair:u,hairColor:d,beard:[0,.38,.85][+n[3]||0],trim:e.trim,boots:p[0],boots2:p[1],scalpSkin:$c[n[0]],gloves:t?"#e8f7ee":null,scale:(s.h||181)/100/1.775,sleeves:t?e.shirt:l(10)<.16?e.sleeve||e.shirt:null,iris:i?Gc[4]:n[2]==="y"||n[2]==="r"?Gc[2+Math.floor(l(11)*2)]:Gc[Math.floor(l(11)*4)],shape:{afr:{3:.12,4:.5,5:.85}[n[0]]||0,asi:n[4]==="e"?.95:0,strong:c((h-.62)*2.6),slim:c((.72-h)*2.4),jaw:l(1),oval:g<.4?l(2):0,long:g>.7?l(2):0,round:g>.4&&g<.6?l(2)*.9:0,gaunt:c(l(3)*1.5-.5),nose:(l(4)-.4)*1.3,nose2:(l(5)-.45)*1.5,lips:l(6)*(i?.9:.6)-.15,eyes:l(7)*1.1-.2,brows:.35+l(8)*.6,age:c((f-25)/12)}}}var mv=(s,t,e)=>"#"+ja(s).map((n,i)=>Math.round(n+(t[i]-n)*e).toString(16).padStart(2,"0")).join(""),gv=s=>(s/=255)<=.04045?s/12.92:((s+.055)/1.055)**2.4,cd=s=>{let[t,e,n]=ja(s).map(gv);return .2126*t+.7152*e+.0722*n},Wc=(s,t)=>{let e=cd(s),n=cd(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)},ln=s=>Wc(s,"#1e2746")>=Wc(s,"#ffffff")?"#1e2746":"#ffffff",hd=(s,t)=>{let e=t?"#1e2746":"#ffffff",n=t?[255,255,255]:[30,39,70],i=s;for(let r=0;Wc(i,e)<(t?3.5:3.2)&&r<.9;)i=mv(s,n,r+=.05);return i};function Xc(s,t,e,n=document.documentElement){let i=Ar(s,t,e);return i.map(kn).forEach((r,a)=>{let o="ha"[a];for(let[l,c]of[["",r],["t",ln(r)],["m",hd(r)],["d",hd(r,!0)]])n.style.setProperty(`--${o}${l}`,c)}),i}var re=s=>new At(s),Gi=(s,t,e)=>Math.max(t,Math.min(e,s)),vi=(s,t,e)=>s+(t-s)*e,Gs={clear:[.34,0],cloudy:[.86,0],light:[.93,.32],heavy:[1,1]},xd=[{a:re("#2a69b4"),b:re("#8dbbe6"),c:re("#bcd4e8"),sun:re("#fff2dc"),si:3.2,pos:[38,62,34],h1:re("#cfe4ff"),h2:re("#5d7a4a"),hi:1.2,fog:re("#c4d8e6"),exp:.92,lamps:0,env:.75},{a:re("#34457f"),b:re("#b98a9c"),c:re("#ffc793"),sun:re("#ffd3a6"),si:3.3,pos:[56,44,30],h1:re("#c9c6ea"),h2:re("#5f7a4e"),hi:1.25,fog:re("#d2b0a6"),exp:.98,lamps:.7,env:.62},{a:re("#040814"),b:re("#0d1a33"),c:re("#263752"),sun:re("#eef4ff"),si:3,pos:[26,58,40],h1:re("#a9c1ea"),h2:re("#31482c"),hi:1.05,fog:re("#0b1526"),exp:1.02,lamps:1,env:.5}],xv=re("#8b97a5"),vv=re("#141b28"),yv={day:0,sunset:1,night:2};function _v(s=256){let t=new Float32Array(s*s),e=11,n=()=>(e=e*16807%2147483647)/2147483647;for(let l=0,c=64,h=1;l<5;l++,c/=2,h*=.55){let u=s/c,d=Array.from({length:u*u},n),f=(g,p)=>d[(p+u)%u*u+(g+u)%u];for(let g=0;g<s;g++)for(let p=0;p<s;p++){let m=p/c,x=g/c,v=m|0,y=x|0,_=w=>w*w*(3-2*w),T=_(m-v),M=_(x-y);t[g*s+p]+=h*vi(vi(f(v,y),f(v+1,y),T),vi(f(v,y+1),f(v+1,y+1),T),M)}}let i=9,r=-9;for(let l of t)i=Math.min(i,l),r=Math.max(r,l);let a=new Uint8Array(s*s*4);t.forEach((l,c)=>{a[c*4]=a[c*4+1]=a[c*4+2]=255*(l-i)/(r-i),a[c*4+3]=255});let o=new Rs(a,s,s);return o.wrapS=o.wrapT=Li,o.magFilter=Qe,o.minFilter=qn,o.generateMipmaps=!0,o.needsUpdate=!0,o}var Mv=()=>{let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.08,"rgba(255,255,255,.75)"),e.addColorStop(.25,"rgba(255,255,255,.22)"),e.addColorStop(.55,"rgba(255,255,255,.06)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ln(s)},no=class{constructor(t,e,n,i){this.scene=t,this.r=e,this.tod=yv[n]??2,this.night=this.tod===2,[this.cloud,this.rain]=Gs[i]||Gs.clear,this.goal=[this.cloud,this.rain],this.wet=this.rain,this.flash=0,this.t=0,this.noise=_v();let r=this.u={uT:{value:0},uNoise:{value:this.noise},uCloud:{value:0},uRain:{value:0},uWet:{value:0},uLamp:{value:0},uOver:{value:0},uA:{value:re("#000")},uB:{value:re("#000")},uC:{value:re("#000")},uSun:{value:new I(0,1,0)},uSunC:{value:re("#fff")},uFocus:{value:new I},uFlash:{value:0}};this.hemi=new Is("#fff","#fff",1),this.sun=new Fi("#fff",1),this.sunPos=new I(0,60,30),t.add(this.hemi,this.sun,this.sun.target),t.fog=new Ra("#000",110,330),this.sky=new Mt(new jn(320,32,20),new Ve({side:Ce,depthWrite:!1,fog:!1,uniforms:r,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p; uniform vec3 uA,uB,uC,uSun,uSunC; uniform float uT,uCloud,uLamp,uOver,uFlash; uniform sampler2D uNoise;
      void main(){ vec3 d=normalize(p); float h=clamp(d.y,0.,1.); vec3 k=mix(uC,uB,smoothstep(0.,.22,h)); k=mix(k,uA,smoothstep(.18,.8,h)); float s=max(dot(d,uSun),0.), day=1.-smoothstep(.75,1.,uLamp);
        if(uLamp>.8){ vec2 g=floor(d.xz/(d.y+.25)*90.); float r=fract(sin(dot(g,vec2(12.99,78.23)))*43758.5); k+=step(.9972,r)*fract(r*917.)*(1.-uCloud)*1.2*smoothstep(.1,.4,h); }
        k+=uSunC*day*(pow(s,900.)*4.+pow(s,18.)*.32)*(1.-uOver);
        if(d.y>.01){ vec2 q=d.xz/(d.y+.16); float n=texture2D(uNoise,q*.075+uT*vec2(.0022,.0009)).r*.6+texture2D(uNoise,q*.21-uT*vec2(.0014,.0026)).r*.28+texture2D(uNoise,q*.6+uT*.004).r*.12, m=smoothstep(.72-uCloud*.58,.95-uCloud*.5,n)*smoothstep(.01,.12,d.y);
          float lit=clamp((n-texture2D(uNoise,(q+uSun.xz*.35)*.075+uT*vec2(.0022,.0009)).r*.88)*2.6+.45,0.,1.); vec3 hi=mix(mix(vec3(1.),uSunC,.45)*(.55+.55*day),uC*1.5+.02,1.-day), lo=mix(uB*.62+.12*day,uB*.8,uOver); vec3 cl=mix(lo,hi,lit*(1.-uOver*.62)); k=mix(k,cl,m*.94); k+=uFlash*m*vec3(.55,.6,.8); }
        gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})),t.add(this.sky),this.apply(),this.reflections(),this.makeRain(),this.makeGrass()}set(t){this.goal=Gs[t]||Gs.clear,this.fresh=!0}apply(){let t=Math.min(1,Math.floor(this.tod)),e=this.tod-t,n=xd[t],i=xd[t+1],r=g=>vi(n[g],i[g],e),a=(g,p)=>p.copy(n[g]).lerp(i[g],e),o=this.u,l=Gi((this.cloud-.45)/.5,0,1),c=Math.max(r("lamps"),l*.75*(1+this.rain*.3)),h=l*(this.night?.45:.8),u=this.tmp||(this.tmp=re("#000"));u.copy(xv).lerp(vv,Gi(this.tod-.9,0,1)*.92).multiplyScalar(1-.25*this.rain),a("a",o.uA.value).lerp(u,h*.9),a("b",o.uB.value).lerp(u,h),a("c",o.uC.value).lerp(u,h*.8),a("sun",o.uSunC.value);let d=Gi((c-.6)/.4,0,1),f=this.sunPos.set(...[0,1,2].map(g=>vi(n.pos[g],i.pos[g],e)));o.uSun.value.copy(f).normalize(),this.sun.color.copy(o.uSunC.value).lerp(re("#eef4ff"),l*.7),this.sun.intensity=r("si")*(1-l*.62*(1-Gi(this.tod-1,0,1))),this.sun.shadow.intensity=vi(1,this.night?.62:.42,l),this.hemi.color.copy(a("h1",u)),this.hemi.groundColor.copy(a("h2",u)),this.hemi.intensity=r("hi")*(1+l*.25)+this.flash*2.2,this.scene.fog.color.copy(a("fog",u)).lerp(o.uC.value,.5),this.scene.fog.near=vi(110,45,this.rain),this.scene.fog.far=vi(330,230,this.rain),this.r.toneMappingExposure=r("exp"),this.scene.environmentIntensity=r("env")*(1-.15*l),this.lamps=c,this.over=l,o.uCloud.value=this.cloud,o.uRain.value=this.rain,o.uWet.value=this.wet,o.uLamp.value=c,o.uOver.value=l,o.uFlash.value=this.flash}reflections(){let t=new fi(this.r),e=new _n,n=new Mt(new pi(300,20),new we({color:"#2c4a26"}));if(e.add(this.sky.clone(),n),n.rotation.x=-Math.PI/2,n.position.y=-2,this.lamps>.5)for(let[r,a]of[[-70,-55],[70,-55],[-70,55],[70,55]]){let o=new Mt(new jn(9),new we({color:re("#fff").multiplyScalar(9*this.lamps)}));o.position.set(r,42,a),e.add(o)}let i=this.env;this.env=t.fromScene(e,.02),this.scene.environment=this.env.texture,i?.dispose(),t.dispose()}makeRain(){let t=(n,i)=>{let r=new Ls;return r.setAttribute("position",new Zt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("sd",new In(Float32Array.from({length:n*3},Math.random),3)),r.instanceCount=n,r.boundingSphere=new He(new I,1e5),r},e=(n,i)=>new Ve({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:n,fragmentShader:i,fog:!1});this.drops=new Mt(t(4200),e("attribute vec3 sd; uniform float uT,uRain; varying float a; varying vec2 q; void main(){ float D=9.+34.*sd.z*sd.z, h=projectionMatrix[1][1]/D, y=mod(sd.y*2.6-uT*(16.+4.*sd.x)*h,2.6)-1.3, ln=(.34+.3*uRain)*h; vec4 c=projectionMatrix*vec4(0.,0.,-D,1.); y+=position.y*ln; float x=(fract(sd.x*7.+floor((sd.y*2.6-uT*(16.+4.*sd.x)*h)/2.6)*.37)*2.4-1.2)+y*.055; q=position.xy; a=(.20+.16*uRain)*mix(1.,.55,sd.z); gl_Position=vec4((vec2(x+position.x*(.0007+.006/D),y))*c.w,c.z,c.w); }","varying float a; varying vec2 q; uniform float uLamp; void main(){ gl_FragColor=vec4(mix(vec3(.62,.67,.74),vec3(.80,.86,.96),uLamp),a*(1.-abs(q.x))*sin(q.y*3.1416)); }")),this.splash=new Mt(t(800),e("attribute vec3 sd; uniform float uT,uRain; uniform vec3 uFocus; varying float l; varying vec2 q; float h(float n){return fract(sin(n)*43758.5453);} void main(){ float k=uT*2.6+sd.x*9.; l=fract(k); float c=floor(k)+sd.y*913.; vec2 o=(vec2(h(c),h(c+7.3))-.5)*vec2(58.,40.); q=position.xy*vec2(1.,2.)-vec2(0.,1.); float r=(.02+.085*l)*(1.+uRain*.4); gl_Position=projectionMatrix*viewMatrix*vec4(uFocus.x+o.x+q.x*r,.014,uFocus.z+o.y+q.y*r,1.); }","varying float l; varying vec2 q; uniform float uRain; void main(){ float d=length(q), a=smoothstep(.55,.8,d)*smoothstep(1.,.86,d)+(1.-smoothstep(0.,.3,d))*step(l,.25); gl_FragColor=vec4(vec3(.86,.91,.98),a*(1.-l)*.46); }"));for(let n of[this.drops,this.splash])n.frustumCulled=!1,n.renderOrder=5,n.visible=!1,this.scene.add(n)}makeGrass(){let e=[],n=[];for(let a=0;a<5;a++){let o=a*2.4,l=.028*(a%3),c=Math.cos(o)*l,h=Math.sin(o)*l,u=.0052,d=.018;e.push(c-Math.sin(o)*u,0,h+Math.cos(o)*u,c+Math.sin(o)*u,0,h-Math.cos(o)*u,c+Math.cos(o)*d,1,h+Math.sin(o)*d),n.push(0,0,1)}let i=new Ls;i.setAttribute("position",new Zt(e,3)),i.setAttribute("normal",new Zt(e.map((a,o)=>o%3===1?1:0),3)),i.setAttribute("sd",new In(Float32Array.from({length:9e3*4},Math.random),4)),i.instanceCount=9e3,i.boundingSphere=new He(new I,1e5);let r=new ki({color:"#ffffff",side:fe});r.onBeforeCompile=a=>{Object.assign(a.uniforms,this.u),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 sd; uniform vec3 uFocus; uniform float uT; varying vec3 vG; float ln(float d){return step(abs(d),.06);}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`
      vec2 S=vec2(13.,11.), w=mod(sd.xy*S-uFocus.xz,S)-S*.5+uFocus.xz; vec2 e=abs(w-uFocus.xz)/(S*.5); float f=1.-smoothstep(.7,1.,max(e.x,e.y)), a=sd.z*6.283, h=(.026+.022*sd.w)*f; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 transformed=vec3(0.); transformed.xz=w+R*position.xz*f; transformed.y=position.y*h; transformed.x+=position.y*sin(uT*2.+w.x*1.7)*.006;
      vec2 b=abs(w); float line=max(max(ln(b.x-${52.5.toFixed(1)}),ln(b.y-${34 .toFixed(1)})),ln(w.x)); line=max(line,max(ln(b.x-${(52.5-16.5).toFixed(1)})*step(b.y,20.2),ln(b.y-20.16)*step(${(52.5-16.5).toFixed(1)},b.x))); line=max(line,max(ln(b.x-${(52.5-5.5).toFixed(1)})*step(b.y,9.2),ln(b.y-9.16)*step(${(52.5-5.5).toFixed(1)},b.x))); line=max(line,ln(length(w)-9.15)); line=max(line,ln(length(vec2(b.x-${(52.5-11).toFixed(1)},w.y))-9.15)*step(b.x,${(52.5-16.5).toFixed(1)})); line*=step(b.x,${(52.5+.1).toFixed(1)})*step(b.y,${(34+.1).toFixed(1)});
      float band=smoothstep(-.12,.12,sin((w.x+${52.5.toFixed(1)})*3.14159/5.25)); vG=mix(vec3(.052,.115,.022),vec3(.16,.30,.06),position.y)*mix(.8,1.13,band)*(.8+.4*sd.w); vG=mix(vG,vec3(.72,.76,.70),line*.85);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal), nonPerturbedNormal=normal;").replace("#include <map_fragment>","diffuseColor.rgb=vG;")},this.blades=new Mt(i,r),this.blades.frustumCulled=!1,this.blades.receiveShadow=!0,this.blades.visible=!1,this.scene.add(this.blades)}glows(t){let e=new Ls;e.setAttribute("position",new Zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("at",new In(new Float32Array(t.flat()),4)),e.instanceCount=t.length;let n=new Ve({uniforms:{...this.u,map:{value:Mv()}},transparent:!0,depthWrite:!1,fog:!1,blending:ga,vertexShader:"attribute vec4 at; uniform float uRain; varying vec2 q; void main(){ q=position.xy*.5+.5; vec4 v=viewMatrix*vec4(at.xyz,1.); v.xy+=position.xy*vec2(1.5,1.)*at.w*(1.+uRain*.5); v.z+=1.5; gl_Position=projectionMatrix*v; }",fragmentShader:"varying vec2 q; uniform sampler2D map; uniform float uLamp,uRain; void main(){ gl_FragColor=vec4(vec3(.82,.9,1.)*texture2D(map,q).a*smoothstep(.3,1.,uLamp)*(.62+.3*uRain),1.); }"}),i=new Mt(e,n);return i.frustumCulled=!1,i.renderOrder=4,this.scene.add(i),i}update(t,e,n,i){this.t+=t;let r=this.u;r.uT.value=this.t;let a=t/5;this.cloud+=Gi(this.goal[0]-this.cloud,-a,a),this.rain+=Gi(this.goal[1]-this.rain,-a,a),this.wet+=Gi(Math.min(1,this.rain*1.6)-this.wet,-t/40,t/9),this.fresh&&Math.abs(this.goal[0]-this.cloud)+Math.abs(this.goal[1]-this.rain)<.01&&(this.fresh=!1,this.reflections()),this.flash=Math.max(0,this.flash-t*3.5),this.rain>.8&&Math.random()<t/17&&(this.flash=1,this.onThunder?.()),this.apply(),r.uFocus.value.copy(e),this.drops.visible=this.splash.visible=this.rain>.02,this.drops.geometry.instanceCount=Math.round(4200*this.rain),this.splash.geometry.instanceCount=Math.round(800*this.rain),this.blades.visible=!i,this.sky.position.set(n.x,0,n.z)}},io=class{constructor(t){this.r=t,this.on=!0,this.cam=new Ts(-1,1,1,-1,0,1),this.scene=new _n,this.quad=new Mt(new Ie(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.size=new Dt,this.rt=[0,1].map(()=>new xn(4,4,{depthBuffer:!1}));let e="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",n=(i,r,a)=>new Ve({uniforms:i,vertexShader:e,fragmentShader:"varying vec2 v; uniform sampler2D t; uniform vec2 s; "+r,depthTest:!1,depthWrite:!1,toneMapped:!1,...a});this.down=n({t:{value:null},s:{value:new Dt}},"void main(){ gl_FragColor=.25*(texture2D(t,v+s)+texture2D(t,v-s)+texture2D(t,v+s*vec2(1.,-1.))+texture2D(t,v+s*vec2(-1.,1.))); }"),this.blur=n({t:{value:null},s:{value:new Dt}},"void main(){ gl_FragColor=texture2D(t,v)*.227+(texture2D(t,v+s*1.385)+texture2D(t,v-s*1.385))*.316+(texture2D(t,v+s*3.23)+texture2D(t,v-s*3.23))*.0703; }"),this.out=n({t:{value:null},s:{value:new Dt},k:{value:new I(.55,.5,0)}},"uniform vec3 k; void main(){ vec3 b=texture2D(t,v).rgb; vec3 g=max(b-.66,0.)*k.x*1.9; vec2 c=abs(v-.5)*2.; float e=mix(smoothstep(.62,1.,c.y),smoothstep(.45,1.1,length(c*vec2(.85,1.))),k.z)*k.y, vg=smoothstep(.75,1.5,length(c))*.3; gl_FragColor=vec4(b*e*(1.-vg)+g,e+vg*(1.-e)); }",{transparent:!0,blending:Mc,blendSrc:bc,blendDst:hr,blendEquation:Xn})}render(t,e,n=0,i=1){let r=this.r;if(r.render(t,e),!this.on)return;let a=r.getDrawingBufferSize(this.size),o=a.x,l=a.y;if(this.full?.image.width!==o||this.full.image.height!==l){this.full?.dispose(),this.full=new Ia(o,l),this.full.minFilter=this.full.magFilter=Qe;for(let p of this.rt)p.setSize(Math.max(1,o>>2),Math.max(1,l>>2))}r.copyFramebufferToTexture(this.full);let c=r.autoClear,h=r.shadowMap.autoUpdate,u=r.shadowMap.needsUpdate;r.autoClear=!1,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!1;let d=(p,m,x,v,y)=>{p.uniforms.t.value=m,p.uniforms.s.value.set(x,v),this.quad.material=p,r.setRenderTarget(y),r.render(this.scene,this.cam)},[f,g]=this.rt;d(this.down,this.full,1/o,1/l,f),d(this.blur,f.texture,4/o,0,g),d(this.blur,g.texture,0,4/l,f),d(this.blur,f.texture,9/o,0,g),d(this.blur,g.texture,0,9/l,f),this.out.uniforms.k.value.set(.16+.42*i,.5,n),d(this.out,f.texture,0,0,null),r.autoClear=c,r.shadowMap.autoUpdate=h,r.shadowMap.needsUpdate=u}dispose(){this.full?.dispose(),this.rt.forEach(t=>t.dispose())}};var Wi=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},$i=(s,t={})=>{let e=new Ln(s);return e.colorSpace=t.data?mn:be,t.repeat&&(e.wrapS=e.wrapT=Li),e.anisotropy=t.aniso??8,e},wv=(s,t,e)=>Math.max(t,Math.min(e,s)),so=7,Ge=()=>(so=so*16807%2147483647,so/2147483647),ro=class{constructor(t,e,n){this.scene=t,this.t=0,this.excite=.15,this.u={uTime:{value:0},uExcite:{value:.15}},so=7;let i=this.air=new no(t,e,n.time,n.weather),r=this.sun=i.sun;this.sunPos=i.sunPos,r.castShadow=!0,r.shadow.mapSize.set(n.shadow||2048,n.shadow||2048),Object.assign(r.shadow.camera,{left:-34,right:34,top:26,bottom:-26,near:20,far:150}),r.shadow.bias=-4e-4,r.shadow.normalBias=.035,r.shadow.radius=2.6,this.pitch(t),this.goals(t),this.stands(t,n),this.boards(t,n),this.ballMesh(t)}pitch(t){let n=Wi(1024,1024,p=>{p.fillStyle="#3f6b2b",p.fillRect(0,0,1024,1024);for(let m=0;m<52e3;m++){let x=Ge()*1024,v=Ge()*1024,y=7+Ge()*13,_=82+Ge()*30,T=38+Ge()*22,M=17+m/52e3*22+Ge()*16;p.strokeStyle=`hsla(${_},${T}%,${M}%,.5)`,p.lineWidth=1.2+Ge()*1.3;for(let[w,R]of[[0,0],[1024,0],[0,1024],[-1024,0],[0,-1024]])x+w<-21||x+w>1045||v+R<-21||v+R>1045||(p.beginPath(),p.moveTo(x+w,v+R),p.lineTo(x+w+(Ge()-.5)*3,v+R-y),p.stroke())}}),i=$i(n,{repeat:!0,aniso:8});i.anisotropy=4,i.repeat.set(46,32);let r=$i(Wi(64,64,p=>{let m=p.createImageData(64,64);for(let x=0;x<4096;x++){for(let v=0;v<3;v++)m.data[x*4+v]=Ge()*255;m.data[x*4+3]=255}p.putImageData(m,0,0)}),{repeat:!0,aniso:1});r.colorSpace=mn;let a=new ki({map:i});a.onBeforeCompile=p=>{p.uniforms.nz={value:r},Object.assign(p.uniforms,this.air.u),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position.xy;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vP; uniform sampler2D nz,uNoise; uniform float uT,uWet,uRain,uLamp,uOver,uCloud; uniform vec3 uA,uB,uC,uSun,uSunC; float vn(vec2 p){return texture2D(nz,p/64.).r;}`).replace("#include <map_fragment>",`
      vec4 t1=texture2D(map,vMapUv), t2=texture2D(map,vMapUv*.237+vec2(.3,.7)); vec3 gc=mix(t1.rgb,t2.rgb,.30); float near_=1.-smoothstep(9.,34.,length(cameraPosition-vec3(vP.x,0.,-vP.y))); if(near_>.01) gc*=mix(1.,.45+3.1*texture2D(map,vMapUv*3.3).g,near_*.6);
      float inside=step(abs(vP.x),${(52.5+0).toFixed(1)}), st=sin((vP.x+${52.5.toFixed(1)})*3.14159/5.25), band=smoothstep(-.12,.12,st);
      float cross_=smoothstep(-.12,.12,sin((vP.y+34.)*3.14159/8.5));
      gc*=mix(.80,1.16,band)*mix(.96,1.04,cross_); float n9=vn(vP*.9); gc*=.86+.17*texture2D(uNoise,vP*.006).r+.10*n9;
      float wear=smoothstep(7.,1.,length(vec2(abs(vP.x)-47.5,vP.y)*vec2(1.,.55)))*.35*n9; gc=mix(gc,vec3(.33,.30,.15),wear);
      gc=mix(vec3(dot(gc,vec3(.3,.6,.1))),gc,.86); gc*=mix(1.,.80,uWet);
      if(uOver<1.&&uLamp<.9){ float sh=smoothstep(.70-uCloud*.5,.86-uCloud*.4,texture2D(uNoise,vP*.0042+uT*vec2(.006,.003)).r)*(1.-uOver)*(1.-smoothstep(.5,.9,uLamp)); gc*=1.-sh*.30; } // shadows of passing clouds
      diffuseColor.rgb*=gc*vec3(1.02,1.0,.86);`).replace("#include <opaque_fragment>",`
      { vec3 wp=vec3(vP.x,0.,-vP.y), Vw=normalize(cameraPosition-wp); float rough=mix(.42,.24,uWet); vec2 nn=(texture2D(nz,vP*.297).rg-.5)*rough; vec3 Nw=normalize(vec3(nn.x,1.,nn.y)); float ndv=max(dot(Vw,Nw),0.), fr=.03+.97*pow(1.-ndv,4.5); vec3 R=reflect(-Vw,Nw); R.y=abs(R.y);
        float pud=uWet>.01?uWet*smoothstep(.50,.74,texture2D(uNoise,vP*.021).r):0.; // where water stands
        vec3 sky=mix(uC,uB,smoothstep(0.,.35,R.y)); vec2 hz=wp.xz+R.xz*(25./max(R.y,.05)); float gl=uLamp<.05?0.:(exp(-pow((abs(hz.y)-50.)*.17,2.))*step(abs(hz.x),64.)+exp(-pow((abs(hz.x)-70.)*.17,2.))*step(abs(hz.y),44.))*uLamp; float sp=pow(max(dot(R,uSun),0.),mix(18.,90.,uWet));
        float wet=mix(.10,.40,uWet)+pud*.34; outgoingLight+=sky*fr*wet*.9+vec3(.88,.94,1.)*gl*(fr*2.4+.09)*wet+uSunC*sp*(1.-uOver*.85)*(.05+.35*uWet)*(1.-.8*smoothstep(.8,1.,uLamp)); }
      #include <opaque_fragment>`)};let o=new Mt(new Ie(2*52.5+24,88),a);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,t.add(o);let l=[],c=(p,m,x,v)=>{let y=p-x/2,_=p+x/2,T=m-v/2,M=m+v/2;l.push(y,0,T,y,0,M,_,0,M,y,0,T,_,0,M,_,0,T)},h=.12,u=(p,m,x,v)=>{c((p+x)/2,m,Math.abs(x-p)+h,h),c((p+x)/2,v,Math.abs(x-p)+h,h),c(p,(m+v)/2,h,Math.abs(v-m)),c(x,(m+v)/2,h,Math.abs(v-m))},d=(p,m,x,v,y)=>{let _=Math.max(10,Math.ceil(Math.abs(y-v)*x*1.6));for(let T=0;T<_;T++){let M=v+(y-v)*T/_,w=v+(y-v)*(T+1)/_,R=x-h/2,S=x+h/2,b=Math.cos,C=Math.sin,D=[p+b(M)*R,m+C(M)*R],N=[p+b(M)*S,m+C(M)*S],O=[p+b(w)*S,m+C(w)*S],X=[p+b(w)*R,m+C(w)*R];l.push(D[0],0,D[1],O[0],0,O[1],N[0],0,N[1],D[0],0,D[1],X[0],0,X[1],O[0],0,O[1])}};u(-52.5,-34,52.5,34),c(0,0,h,68),d(0,0,9.15,0,6.2832),d(0,0,.11,0,6.2832);for(let p of[-1,1]){u(p*52.5,-20.16,p*(52.5-16.5),20.16),u(p*52.5,-9.16,p*(52.5-5.5),9.16),d(p*(52.5-11),0,.11,0,6.2832);let m=Math.acos(5.5/9.15);p>0?d(52.5-11,0,9.15,Math.PI-m,Math.PI+m):d(-52.5+11,0,9.15,-m,m);for(let x of[-34,34]){let v=p>0?x<0?Math.PI/2:Math.PI:x<0?0:-Math.PI/2;d(p*52.5,x,1,v,v+Math.PI/2)}}let f=new Ee;f.setAttribute("position",new Zt(l,3)),f.setAttribute("normal",new Zt(l.map((p,m)=>m%3===1?1:0),3));let g=new Mt(f,new me({color:"#eef3ea",roughness:.95,side:fe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,transparent:!0,opacity:.9}));g.position.y=.006,g.receiveShadow=!0,t.add(g);for(let p of[-52.5,52.5])for(let m of[-34,34]){let x=new Mt(new Cs(.02,.02,1.5,6),new me({color:"#f3f4f6"}));x.position.set(p,.75,m);let v=new Mt(new Ie(.42,.3,4,1),new me({color:"#10b981",side:fe}));v.position.set(-Math.sign(p)*.21,.58,0),x.add(v),t.add(x)}}goals(t){let e=new me({color:"#ffffff",roughness:.35}),n=new me({color:"#cfd6dd",roughness:.5});this.nets=[];let i=$i(Wi(64,64,o=>{o.clearRect(0,0,64,64),o.strokeStyle="rgba(255,255,255,1)",o.lineWidth=5,o.strokeRect(0,0,64,64)}),{repeat:!0,aniso:8});i.generateMipmaps=!0;let r=(o,l,c,h)=>{let u=new I().subVectors(l,o),d=new Mt(new Cs(c,c,u.length(),14),h);d.position.copy(o).addScaledVector(u,.5),d.quaternion.setFromUnitVectors(new I(0,1,0),u.normalize()),d.castShadow=!0,t.add(d)},a=(o,l,c)=>new I(o,l,c);for(let o of[-1,1]){let l=o*52.5,c=1.1,h=o*(52.5+2),u=o*(52.5+c);for(let y of[-3.66-.06,3.66+.06])r(a(l,0,y),a(l,2.44+.12,y),.06,e),r(a(l,2.44+.04,y),a(u,2.44+.02,y),.022,n),r(a(u,2.44+.02,y),a(h,.02,y),.022,n),r(a(l,.02,y),a(h,.02,y),.022,n);r(a(l,2.44+.06,-3.66-.12),a(l,2.44+.06,3.66+.12),.06,e),r(a(h,.02,-3.66),a(h,.02,3.66),.022,n),r(a(u,2.44+.02,-3.66),a(u,2.44+.02,3.66),.022,n);let d=36,f=18,g=new Ie(1,1,d,f),p=g.attributes.position,m=g.attributes.uv;for(let y=0;y<=f;y++)for(let _=0;_<=d;_++){let T=y*(d+1)+_,M=-3.66+2*3.66*_/d,w=y/f,R,S;if(w<.3)R=52.5+c*w/.3,S=2.44+.03;else{let b=(w-.3)/.7;R=52.5+c+(2-c)*b,S=2.44*(1-b)+.02}p.setXYZ(T,R*o,S,M),m.setXY(T,M/.12,w*3.55/.12)}let x=new me({map:i,transparent:!0,alphaTest:.05,opacity:.62,side:fe,depthWrite:!1,roughness:.9}),v=new Mt(g,x);v.renderOrder=2,t.add(v),this.nets.push({s:o,G:g,base:p.array.slice(),hit:null});for(let y of[-3.66,3.66]){let _=new Ee;_.setAttribute("position",new Zt([l,0,y,l,2.44,y,u,2.44,y,l,0,y,u,2.44,y,h,0,y],3));let T=(w,R)=>[w/.12,R/.12];_.setAttribute("uv",new Zt([...T(0,0),...T(0,2.44),...T(c,2.44),...T(0,0),...T(c,2.44),...T(2,0)],2)),_.computeVertexNormals();let M=new Mt(_,x);M.renderOrder=2,t.add(M)}}}netHit(t){let e=this.nets.find(n=>n.s===Math.sign(t.x));e&&(e.hit={t:0,y:t.y,z:t.z,a:Math.min(.55,t.v*.022)})}stands(t,e){let n=[],r=(w,R,S,b,C)=>({len:w,x:R,z:S,ry:b,big:C}),a=[r(118,0,-34-9.5,0,1),r(118,0,34+9.5,Math.PI,0),r(80,-52.5-11,0,Math.PI/2,0),r(80,52.5+11,0,-Math.PI/2,0)],o=$i(Wi(1024,256,w=>{let R=["#f1c9a5","#d9a47a","#a86f45","#6b4327","#e8b98f"],S=["#1a1410","#3a2618","#6b4a2a","#c9a35c","#8a8a8a"];for(let b=0;b<16;b++){let C=b%8*128+64,D=(b/8|0)*128,N=b%4===3;w.fillStyle="#fff",w.beginPath(),w.ellipse(C,D+112,38,52,0,Math.PI,0),w.fill(),w.fillRect(C-38,D+110,76,18),w.fillStyle="rgba(0,0,0,.16)",w.fillRect(C-3,D+70,6,58),w.fillStyle=R[b%5],N&&(w.save(),w.lineWidth=13,w.lineCap="round",w.strokeStyle=R[b%5],w.beginPath(),w.moveTo(C-30,D+80),w.lineTo(C-44,D+20),w.moveTo(C+30,D+80),w.lineTo(C+44,D+20),w.stroke(),w.restore()),w.beginPath(),w.ellipse(C,D+42,17,21,0,0,7),w.fill(),w.fillStyle=S[b*3%5],w.beginPath(),w.ellipse(C,D+33,18,16,0,Math.PI,0),w.fill()}}),{aniso:4}),l=a.reduce((w,R)=>w+26*Math.floor(R.len/.62),0),c=new Ie(.72,.95),h=new ki({map:o,alphaTest:.5,side:fe}),u=this.u;h.onBeforeCompile=w=>{Object.assign(w.uniforms,u,{uLamp:this.air.u.uLamp}),w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
attribute float seat; uniform float uTime,uExcite; varying float vTint, vSpark;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float id=floor(seat*16.); vMapUv=(uv+vec2(mod(id,8.),floor(id/8.)))*vec2(.125,.5);`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=fract(seat*917.3)*6.283; transformed.y+=max(0.,sin(uTime*(5.+3.*fract(seat*71.))+ph))*uExcite*.34; transformed.x+=sin(uTime*1.3+ph)*.03; vSpark=step(.99935,fract(sin(floor(uTime*7.)+seat*9173.)*4375.5)); vTint=smoothstep(.02,.32,uv.y)*(1.-smoothstep(.40,.46,uv.y));`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying float vTint, vSpark; uniform float uLamp;`).replace("#include <opaque_fragment>",`outgoingLight+=vSpark*step(.6,uLamp)*vec3(3.);
#include <opaque_fragment>`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(vec3(1.),vColor,smoothstep(.45,.75,min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b)))*.82;")};let d=new mr(c,h,l),f=new Float32Array(l),g=new qt,p=new At,m=0,x=[e.home,e.home,e.home,"#9aa3b0","#334155","#1f2937",e.home],v=[e.away,e.away,"#8a93a0","#1f2937"],y=new me({color:"#77839a",roughness:.95}),_=new me({color:"#59667c",roughness:.85,side:fe}),T=new me({color:"#d5dde6",roughness:.6,side:fe});for(let w of a){let R=new Cn;R.position.set(w.x,0,w.z),R.rotation.y=w.ry;let S=[],b=[],C=1.1,D=0,N=(L,K,et,ft)=>{let Rt=-w.len/2,Yt=w.len/2,q=[0,ft===K?0:1,ft===K?1:0];S.push(Rt,L,K,Yt,L,K,Yt,et,ft,Rt,L,K,Yt,et,ft,Rt,et,ft);for(let nt=0;nt<6;nt++)b.push(...q)};N(0,0,1.1,0);for(let L=0;L<26;L++){let K=.34+L*.012+(L===12?2.4:0),et=L===12?1.6:.86;N(C,D,C,D-et),D-=et;for(let ft=0,Rt=Math.floor(w.len/.62);ft<Rt;ft++){let Yt=-w.len/2+.31+ft*.62;if(Math.abs((Yt+200)%15-7.5)<.6||Ge()<.012)continue;g.makeRotationY(w.ry);let nt=Yt+(Ge()-.5)*.12,xt=D+.42;g.setPosition(w.x+nt*Math.cos(w.ry)+xt*Math.sin(w.ry),C+.5,w.z-nt*Math.sin(w.ry)+xt*Math.cos(w.ry)),d.setMatrixAt(m,g),f[m]=Ge();let rt=w.x>0&&w.len<100&&Yt>8;p.set((rt?v:x)[Ge()*(rt?4:7)|0]),Ge()<.18&&p.setHSL(Ge(),.35,.45),d.setColorAt(m,p),m++}N(C,D,C+K,D),C+=K}let O=new Ee;O.setAttribute("position",new Zt(S,3)),O.setAttribute("normal",new Zt(b,3)),y.side=fe,R.add(new Mt(O,y));let X=new Mt(new Ie(w.len,9),_);X.position.set(0,C+3.5,D-.2),R.add(X);let H=new Mt(new an(w.len+4,.5,23),T);H.position.set(0,C+8,D+10.5),H.rotation.x=.07,R.add(H);let tt=new Mt(new an(w.len+4,1.5,.3),new me({color:e.home,roughness:.5}));tt.position.set(0,C+7.4,D+22),R.add(tt);{let L=this.lamp=this.lamp||new we({color:"#ffffff",fog:!1});for(let K=-4;K<=4;K++){let et=new Mt(new an(5.2,.7,.3),L);et.position.set(K*w.len/9.4,C+6.3,D+22.1),R.add(et),w.ry!==Math.PI&&n.push([w.x+et.position.x*Math.cos(w.ry)+et.position.z*Math.sin(w.ry),C+6.3,w.z-et.position.x*Math.sin(w.ry)+et.position.z*Math.cos(w.ry),9])}}w.ry===Math.PI&&(H.visible=tt.visible=X.visible=!1,R.children.filter(L=>L.material?.fog===!1).forEach(L=>L.visible=!1)),t.add(R)}d.count=m,c.setAttribute("seat",new In(f,1)),d.frustumCulled=!1,t.add(d),this.crowd=d,this.glow=this.air.glows(n);let M=new Mt(new Ie(400,400),new me({color:"#27303b",roughness:1}));M.rotation.x=-Math.PI/2,M.position.y=-.05,t.add(M)}boards(t,e){let n=["TOUCHLINE XI","PLAY THE DATA",e.homeName.toUpperCase(),"READ THE GAME","EVERY PASS COUNTS",e.awayName.toUpperCase()],i=Wi(4096,64,o=>{o.fillStyle="#1e2746",o.fillRect(0,0,4096,64),o.font='850 46px "TXI Display", "Arial Narrow", Arial, sans-serif',o.textBaseline="middle",n.forEach((l,c)=>{let h=c*683,u=c%3<2?c%3?"#1e2746":"#5566a8":c===2?e.home:e.away;o.fillStyle=u,o.fillRect(h,0,683,64),o.fillStyle=ln(u),o.textAlign="center",o.fillText(l,h+341,34)})}),r=$i(i,{repeat:!0,aniso:8});this.boardTex=[];let a=(o,l,c,h)=>{let u=r.clone();u.repeat.set(o/62,1),u.needsUpdate=!0,this.boardTex.push(u);let d=new Mt(new an(o,.92,.12),[0,1,2,3,4,5].map(f=>f===4?new me({map:u,emissive:"#ffffff",emissiveMap:u,emissiveIntensity:.85,roughness:.6}):new me({color:"#0b1220"})));d.position.set(l,.46,c),d.rotation.y=h,d.castShadow=!1,t.add(d)};a(2*52.5+8,0,-34-4.6,0),a(2*52.5+8,0,34+4.6,Math.PI),a(76,-52.5-5.4,0,Math.PI/2),a(76,52.5+5.4,0,-Math.PI/2)}ballMesh(t){let e=new Da(1,0).attributes.position,n=[];for(let l=0;l<e.count;l++){let c=new I().fromBufferAttribute(e,l);n.some(h=>h.distanceTo(c)<.1)||n.push(c.normalize())}let i=[];for(let l=0;l<e.count;l+=3)i.push(new I().fromBufferAttribute(e,l).add(new I().fromBufferAttribute(e,l+1)).add(new I().fromBufferAttribute(e,l+2)).normalize());let r=512,a=256,o=Wi(r,a,l=>{let c=l.createImageData(r,a),h=new I;for(let u=0;u<a;u++)for(let d=0;d<r;d++){let f=u/a*Math.PI,g=d/r*2*Math.PI;h.set(-Math.cos(g)*Math.sin(f),Math.cos(f),Math.sin(g)*Math.sin(f));let p=-1,m=-1,x=!1;for(let T of n){let M=h.dot(T)*1;M>p?(m=p,p=M,x=!0):M>m&&(m=M)}for(let T of i){let M=h.dot(T)*.9855;M>p?(m=p,p=M,x=!1):M>m&&(m=M)}let v=Math.min(1,(p-m)/.012),y=x?[22,26,34]:[244,246,248],_=(u*r+d)*4;for(let T=0;T<3;T++)c.data[_+T]=y[T]*(x?1:.55+.45*v);c.data[_+3]=255}l.putImageData(c,0,0)});this.ball=new Mt(new jn(.11,28,20),new me({map:$i(o),roughness:.42})),this.ball.castShadow=!0,t.add(this.ball),this.spot=new Mt(new pi(.16,16),new we({color:"#000",transparent:!0,opacity:.32,depthWrite:!1})),this.spot.rotation.x=-Math.PI/2,this.spot.position.y=.012,t.add(this.spot)}shadows(t){this.soft||(this.soft=[.42,.17].map(r=>{let a=$i(Wi(64,64,c=>{let h=c.createRadialGradient(32,32,2,32,32,32);h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.5,"rgba(0,0,0,.42)"),h.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=h,c.fillRect(0,0,64,64)}),{aniso:1}),o=new Ie(1,1);o.rotateX(-Math.PI/2);let l=new mr(o,new we({map:a,transparent:!0,opacity:r,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),96);return l.frustumCulled=!1,l.renderOrder=1,this.scene.add(l),l}));let e=this.air.lamps>.72,n=[0,0],i=(r,a,o,l,c,h)=>{let u=Math.cos(h),d=Math.sin(h);this.soft[r].instanceMatrix.array.set([u*c,0,d*c,0,0,1,0,0,-d*l,0,u*l,0,a,.016,o,1],n[r]++*16)};for(let r of t){if(!r.root.visible)continue;let{x:a,z:o}=r.root.position;if(i(0,a,o,.75,.75,0),e)for(let[l,c]of[[-68,-48],[68,-48],[-68,48],[68,48]]){let h=a-l,u=o-c,d=Math.hypot(h,u),f=wv(1.8*d/24,1.4,5),g=Math.atan2(u,h);i(1,a+h/d*f*.46,o+u/d*f*.46,.55,f,g)}}this.soft.forEach((r,a)=>{r.count=n[a],r.instanceMatrix.needsUpdate=!0})}update(t,e,n,i,r){this.t+=t,this.u.uTime.value=this.t,this.u.uExcite.value+=(this.excite-this.u.uExcite.value)*Math.min(1,t*2.5);for(let o of this.boardTex)o.offset.x=this.t*.012%1;this.ball.position.copy(e),this.spot.position.set(e.x,.012,e.z),this.spot.material.opacity=.34/(1+e.y*.8),this.spot.scale.setScalar(1+e.y*.25),this.air.update(t,n,i.position,i.position.y>4.5);let a=this.air.lamps;this.lamp.color.setRGB(.25+2.5*a,.27+2.65*a,.3+2.8*a),this.shadows(r),this.sun.target.position.set(n.x,0,n.z),this.sun.position.copy(this.sunPos).add(this.sun.target.position);for(let o of this.nets)if(o.hit){let l=o.hit,c=o.G.attributes.position;l.t+=t;let h=l.a*Math.exp(-l.t*3.2)*Math.cos(l.t*9);for(let u=0;u<c.count;u++){let d=o.base[u*3+1],f=o.base[u*3+2],g=(d-l.y)**2+(f-l.z)**2,p=h*Math.exp(-g/.8);c.array[u*3]=o.base[u*3]+o.s*p}c.needsUpdate=!0,l.t>1.6&&(c.array.set(o.base),o.hit=null)}}};var qe=(s,t)=>s+Math.random()*(t-s),vd=[[[7,1],[7,.5],[9,.5],[7,1],[4,1],[0,1],[4,1],[7,2]],[[0,.5],[0,.5],[4,1],[7,1],[4,1],[5,.5],[4,.5],[2,1],[0,2]],[[7,1.5],[5,.5],[4,1],[5,1],[7,1.5],[9,.5],[7,2]]],Sv=[0,1,2,2.5,3,4,4.5,5,5.5,6],ao=class{constructor(){this.muted=!1,this.next=9,this.ex=0;try{let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=t.sampleRate*4,n=(h,u)=>{let d=t.createGain();return d.gain.value=h,d.connect(u),d},i=(h,u)=>{let d=t.createBuffer(1,h,t.sampleRate),f=d.getChannelData(0);return u(f),d};this.white=i(e,h=>{for(let u=0;u<e;u++)h[u]=Math.random()*2-1}),this.noise=i(e,h=>{let u=0;for(let d=0;d<e;d++)u=u*.97+(Math.random()*2-1)*.12,h[d]=u});let r=t.createDynamicsCompressor();r.threshold.value=-16,r.ratio.value=5,r.connect(t.destination),this.out=n(.6,r);let a=t.createConvolver(),o=t.sampleRate*2.4,l=t.createBuffer(2,o,t.sampleRate);for(let h=0;h<2;h++){let u=l.getChannelData(h);for(let d=0;d<o;d++)u[d]=(Math.random()*2-1)*(1-d/o)**3.2*(d<900?d/900:1)}a.buffer=l,a.connect(n(.5,this.out)),this.hall=n(1,a),this.hall.connect(this.out);let c=(h,u,d,f,g)=>{let p=t.createBufferSource(),m=t.createBiquadFilter(),x=n(0,g);return p.buffer=h,p.loop=!0,p.playbackRate.value=qe(.92,1.08),m.type=u,m.frequency.value=d,m.Q.value=f,p.connect(m).connect(x),p.start(0,qe(0,3)),{g:x.gain,f:m.frequency}};this.bed=[[320,.7,1],[640,.6,.8],[1250,.8,.34],[2600,.7,.12]].map(([h,u,d])=>({...c(this.noise,"bandpass",h,u,this.out),v:d,f0:h})),this.wet=[c(this.white,"highpass",2600,.3,this.out),c(this.white,"bandpass",900,.4,this.out),c(this.noise,"lowpass",240,.5,this.out)]}catch{this.c=null}}crowd(t,e=.016,n=0){if(!this.c)return;let i=this.c.currentTime;if(this.tick=(this.tick||0)-e,!(this.tick>0)){this.tick=.12,this.wave=(this.wave??1)*.9+qe(.75,1.25)*.1;for(let r of this.bed)r.g.setTargetAtTime(r.v*(.34+t*t*1.7)*this.wave*qe(.92,1.08),i,.25),r.f.setTargetAtTime(r.f0*(1+t*.35),i,.4);this.wet[0].g.setTargetAtTime(n*.032,i,.6),this.wet[1].g.setTargetAtTime(n*n*.046,i,.6),this.wet[2].g.setTargetAtTime(n*n*.3,i,.6),this.next-=.12,this.next<0&&t<.55&&(this.next=qe(16,34),Math.random()<.62?this.song():this.claps())}}burst(t,e,n,i,r="bandpass",a={}){if(!this.c)return;let o=this.c,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain(),u=o.currentTime+(a.at||0);l.buffer=a.white?this.white:this.noise,c.type=r,c.frequency.setValueAtTime(t,u),a.to&&c.frequency.exponentialRampToValueAtTime(a.to,u+i),c.Q.value=e,h.gain.setValueAtTime(a.rise?1e-4:n,u),a.rise&&h.gain.exponentialRampToValueAtTime(n,u+a.rise),h.gain.exponentialRampToValueAtTime(8e-4,u+i),l.connect(c).connect(h).connect(a.hall?this.hall:this.out),l.start(u,qe(0,2.5)),l.stop(u+i+.05)}tone(t,e,n,i,r="sine",a={}){if(!this.c)return;let o=this.c,l=o.createOscillator(),c=o.createGain(),h=o.currentTime+n;return l.type=r,l.frequency.setValueAtTime(t,h),a.to&&l.frequency.exponentialRampToValueAtTime(a.to,h+(a.glide||i)),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(e,h+(a.rise??.005)),a.hold?(c.gain.setValueAtTime(e,h+i-Math.min(.05,i*.3)),c.gain.linearRampToValueAtTime(1e-4,h+i)):c.gain.exponentialRampToValueAtTime(5e-4,h+i),l.connect(c).connect(a.hall?this.hall:this.out),l.start(h),l.stop(h+i+.05),l}choir(t,e=.05,n=9,i=1){if(!this.c)return;let r=this.c,a=r.currentTime+.05,o=r.createGain();o.gain.value=e;let l=[[i?720:430,4],[i?1180:780,6],[2600,5]].map(([h,u],d)=>{let f=r.createBiquadFilter();f.type="bandpass",f.frequency.value=h,f.Q.value=u;let g=r.createGain();return g.gain.value=[1,.6,.2][d],f.connect(g).connect(o),f});o.connect(this.hall);let c=0;for(let h=0;h<n;h++){let u=r.createOscillator(),d=r.createGain(),f=qe(-28,28),g=qe(0,.07),p=h%4===3?2:1;u.type="sawtooth",u.detune.value=f,d.gain.value=0;for(let[m,x,v,y]of t){let _=a+x+g;u.frequency.setValueAtTime(m*p,_),y&&u.frequency.linearRampToValueAtTime(y*p,_+v),d.gain.setTargetAtTime(1/p,_,.04),d.gain.setTargetAtTime(0,_+v*.86,.05),c=Math.max(c,x+v)}u.connect(d),l.forEach(m=>d.connect(m)),u.start(a),u.stop(a+c+.5)}}hands(t,e=.2){for(let n=0;n<9;n++)this.burst(qe(1100,2100),1.4,e*qe(.4,1),.07,"bandpass",{at:t+qe(0,.045),white:!0,hall:n<3})}drum(t,e=.5){this.tone(118,e,t,.34,"sine",{to:52,glide:.12,hall:!0}),this.burst(300,.7,e*.4,.06,"lowpass",{at:t})}song(){let t=vd[Math.random()*vd.length|0],e=qe(.4,.48),n=110*2**((Math.random()*5|0)/12);for(let i=0;i<2;i++){let r=i*8*e,a=t.map(([o,l])=>{let c=[n*2**(o/12),r,l*e];return r+=l*e,c});this.choir(a,.085,10,i)}for(let i=0;i<16;i+=2)this.drum(i*e+.05,.3);for(let i=1;i<16;i+=2)this.hands(i*e+.05,.16)}claps(){for(let e=0;e<2;e++)Sv.forEach(n=>{this.hands((e*8+n)*.36,.16),n%2===0&&this.drum((e*8+n)*.36,.34)});this.choir([[147,16*.36*.98,.7,131]],.07,9)}kick(t){let e=Math.min(1,t/28);this.tone(170+60*e,.7+.9*e,0,.13,"sine",{to:58,glide:.06}),this.burst(1500+1400*e,.8,.3+.7*e,.03,"bandpass",{white:!0}),this.burst(260,.7,.7+1.2*e,.09,"lowpass")}net(){this.burst(3200,.6,1,.34,"bandpass",{white:!0,to:1500}),this.burst(700,.7,1.2,.2)}post(){for(let[t,e,n]of[[523,.3,.9],[1289,.16,.6],[2417,.1,.35],[3810,.05,.2]])this.tone(t,e,0,n,"sine",{hall:!0});this.burst(900,1,.5,.05)}whistle(t){let e=Math.max(1,Math.round(t));for(let n=0;n<e;n++){let i=t<1?.24:n===e-1?.75:.26,r=n*.42;for(let a=0;a<i;a+=.028)this.tone(a*71%2<1?2920:3110,.11,r+a,.034,"sine",{hold:!0,rise:.004});this.tone(2980,.06,r,i,"triangle",{hold:!0,hall:!0}),this.burst(3e3,5,.05,i,"bandpass",{at:r,white:!0})}}goal(){this.burst(620,.4,2.4,4.6,"bandpass",{rise:.35,to:900,hall:!0}),this.burst(1700,.5,.7,3.8,"bandpass",{rise:.3,white:!1}),this.choir([[196,0,1.4,294],[294,1.4,1.6,262]],.16,14);for(let t=0;t<9;t++)this.drum(1.6+t*.4,.5);for(let t=0;t<18;t++)this.hands(1.8+t*.2,.12);this.next=qe(6,9)}ooh(){this.choir([[233,0,.32,262],[262,.32,.75,165]],.11,13,0),this.burst(520,.6,1.1,1.1,"bandpass",{rise:.12,hall:!0})}boo(){this.choir([[124,0,1.7,112]],.12,14,0),this.burst(260,.6,.9,1.8,"bandpass",{rise:.3})}thunder(){let t=qe(.5,1.8);this.burst(900,.4,.5,.35,"lowpass",{at:t,to:200}),this.burst(150,.5,2.6,4.2,"lowpass",{at:t+.08,to:45,hall:!0}),this.burst(80,.7,2,3.4,"lowpass",{at:t+.9})}overture(t){if(!this.c)return;let e=t.at(-1);for(let[n,i]of[[55,0],[82.4,0],[110,t[1]||0],[130.8,t[1]||0],[164.8,t[2]||0],[196,t[3]||0]])for(let r of[-1,1])this.tone(n*(1+r*.003),.045,i,e-i+.8,"sawtooth",{rise:1.2,hall:!0});t.forEach((n,i)=>{this.drum(n,.8),this.drum(n+.16,.45),i&&this.burst(4200,.5,.3,.9,"highpass",{at:n,white:!0,hall:!0})}),this.burst(1800,.6,.3,1.4,"bandpass",{at:e-1.4,rise:1.3,white:!0})}toggle(){return this.muted=!this.muted,this.c&&(this.out.gain.value=this.muted?0:.6),this.muted}stop(){this.c?.close?.()}};var ho="var(--hm)",uo="var(--am)",Jc=["var(--hd)","var(--ad)"],Ev="#dfe8ee",oo="#ff8a4c",yd="#ffe04a",Kc=(s,t)=>t?Math.round(100*s/t)+"%":"-",Xi=(s,t)=>t?`${s}/${t}`:"0",Zc=s=>s?String(Math.round(s)):"0",Md=s=>s.toFixed(1),yi=s=>s.toFixed(2),bd=s=>(s*3.6).toFixed(1);function Ki(s,t){let e=s.st,n;return s.gk?n=6.4+(e.xgf-e.conc)*.9+e.saves*.22+e.claim*.08-(e.pass>3?Math.max(0,.6-e.passOk/e.pass):0):(n=6+e.goals*1+e.assists*.65+(e.xg-e.goals)*-.25+e.xa*.7+e.key*.08+e.prog*.05+e.progC*.06+e.boxP*.05+e.dribbles*.07+e.tackles*.14+e.inter*.07+e.blk*.15+e.clr*.05+e.rec*.02+e.pressW*.03+e.aeW*.03-e.past*.07-e.disp*.09-e.mis*.06-e.fouls*.06+e.fouled*.05-e.yellow*.35-e.red*1.2+(e.pass>3?(e.passOk/e.pass-.8)*1.6:0),s.cat==="DEF"&&(n+=t===0?.5:-t*.14)),Math.max(3.5,Math.min(10,6+(n-6)*.85))}var Ye=(s,t,e,n)=>({h:s,tip:t,v:e,t:n||((i,r,a)=>Zc(e(i,r,a)))}),En=(s,t,e,n)=>Ye(s,t,i=>i[e]+i[n]*.001,i=>Xi(i[e],i[n])),Cr=(s,t,e,n)=>Ye(s,t,i=>i[n]?i[e]/i[n]:-1,i=>Kc(i[e],i[n])),Ft=(s,t,e)=>Ye(s,t,n=>n[e]),Yc={Summary:[Ye("Rating","Out of 10, from everything he did in the match",(s,t,e)=>e,(s,t,e)=>Md(e)),Ft("Goals","Goals scored","goals"),Ft("Assists","Last pass before a goal","assists"),Ft("Shots","All attempts at goal","shots"),Cr("Pass %","Share of his passes that found a team-mate","passOk","pass"),Ft("Key passes","Passes that led straight to a shot","key"),Ft("Dribbles","Opponents taken on and beaten","dribbles"),Ft("Tackles","Tackles that won the ball or knocked it loose","tackles"),Ft("Intercept.","Opponents' passes he cut out","inter"),En("Duels","One-against-one contests won, out of all he was in","duW","duA"),Ft("Fouls","Fouls committed","fouls"),Ft("Touches","Times he took the ball under control","touches")],Passing:[En("Passes","Completed passes out of all passes","passOk","pass"),Cr("Accuracy","Share of passes that found a team-mate","passOk","pass"),En("Forward","Passes played towards the opponent's goal","fwdOk","fwd"),En("Long","Lofted passes of more than 25 m","longOk","longA"),En("Crosses","Balls into the box from the wing","crossOk","crossA"),En("Through","Passes into the space behind the defence","thrOk","thrA"),Ft("Progressive","Completed passes that brought the ball at least 9 m closer to goal, or into the box","prog"),Ft("Final third","Completed passes into the last third of the pitch","f3"),Ft("Into box","Completed passes into the penalty area","boxP"),Ft("Key","Passes that led straight to a shot","key"),Ye("xA","Expected assists: how good the chances were that he set up",s=>s.xa,s=>yi(s.xa)),Ft("Assists","Last pass before a goal","assists")],Attacking:[Ft("Goals","Goals scored","goals"),Ye("xG","Expected goals: how many an average player would score from his shots",s=>s.xg,s=>yi(s.xg)),Ft("Shots","All attempts at goal","shots"),Ft("On target","Shots that went in or needed a save","sot"),Ft("Big chances","Shots with at least a 30% chance of a goal","big"),Ft("Headers","Shots with the head","headS"),En("Dribbles","Opponents beaten, out of those he took on","dribbles","drbA"),Ft("Carries","Runs of 3 m or more with the ball","carry"),Ye("Carry m","Metres run with the ball",s=>s.carryD),Ft("Prog. carries","Carries that brought the ball at least 9 m closer to goal","progC"),Ft("Box touches","Touches in the opponent's penalty area","boxT"),Ft("Offside","Times caught offside","off")],Defending:[En("Tackles","Tackles won out of tackles tried","tackles","tkA"),Cr("Tackle %","Share of his tackles that won the ball","tackles","tkA"),Ft("Beaten","Times an opponent went past him","past"),Ft("Intercept.","Opponents' passes he cut out","inter"),Ft("Blocks","Shots he got in the way of","blk"),Ft("Clearances","Balls sent away from danger","clr"),Ft("Recoveries","Times he won back a ball that belonged to nobody or to the opponent","rec"),Ft("Pressures","Times he closed down the man on the ball","press"),Ft("Press won","Pressures after which his team had the ball within 4 seconds","pressW"),En("Duels","One-against-one contests won, out of all he was in","duW","duA"),En("Aerial","Headers won against an opponent","aeW","aeA")],"Ball losses and fouls":[Ft("Touches","Times he took the ball under control","touches"),Ft("Lost","Times his team lost the ball through him","lost"),Ft("Tackled","Times the ball was taken off him","disp"),Ft("Bad touches","Passes to him that he failed to control","mis"),Ft("Fouls","Fouls committed","fouls"),Ft("Fouled","Fouls won","fouled"),Ft("Yellow","Yellow cards","yellow"),Ft("Red","Red cards","red"),Ft("Offside","Times caught offside","off")],Running:[Ye("Distance","Kilometres covered in this match",s=>s.dist,s=>yi(s.dist/1e3)+" km"),Ye("Fast running","Metres at 20 to 25 km/h",s=>s.hsr,s=>Zc(s.hsr)+" m"),Ye("Sprinting","Metres above 25 km/h",s=>s.sprD,s=>Zc(s.sprD)+" m"),Ft("Sprints","Number of runs above 25 km/h","spr"),Ye("Top speed","Fastest moment, in km/h",s=>s.top,s=>bd(s.top)),Ye("Energy left","Stamina at the end",(s,t)=>t.sta,(s,t)=>Math.round(t.sta*100)+"%")],Goalkeeping:[Ft("Faced","Shots on target against him","faced"),Ft("Saves","Shots saved","saves"),Cr("Save %","Share of shots on target saved","saves","faced"),Ft("Conceded","Goals let in from shots","conc"),Ye("xG faced","How many goals those shots on target were worth",s=>s.xgf,s=>yi(s.xgf)),Ye("Prevented","Expected goals faced minus goals conceded. Above zero: he saved more than an average keeper",s=>s.xgf-s.conc,s=>yi(s.xgf-s.conc)),Ft("Claims","High balls caught","claim"),En("Passes","Completed passes out of all passes","passOk","pass"),Cr("Pass %","Share of passes that found a team-mate","passOk","pass")]};function fo(s,t,e,n){let i="Summary",r=-1,a=0,o=!0,l=null,c=t.all.map(p=>({p,r:Ki(p,t.score[1-p.team])})),h=new Map(t.all.map((p,m)=>[p,m])),u=()=>c.filter(({p})=>(r<0||p.team===r)&&(i!=="Goalkeeping"||p.gk)).sort((p,m)=>{let x=Yc[i][a].v,v=x(m.p.st,m.p,m.r)-x(p.p.st,p.p,p.r);return(o?v:-v)||m.r-p.r}),d=()=>{let p=Yc[i];s.innerHTML=`<div class="stb"><div role="tablist" aria-label="Statistics">${Object.keys(Yc).map(m=>`<button role="tab" data-g="${m}" aria-selected="${m===i}">${m}</button>`).join("")}</div><div><select class="sel" aria-label="Team">${["Both teams",...e].map((m,x)=>`<option value="${x-1}" ${r===x-1?"selected":""}>${ht(m)}</option>`).join("")}</select><button class="link" data-csv>Download all as CSV</button></div></div>
      <div class="tw"><table class="big"><thead><tr><th>Player</th>${p.map((m,x)=>`<th aria-sort="${x===a?o?"descending":"ascending":"none"}"><button data-s="${x}" data-tip="${ht(m.tip)}">${m.h}</button></th>`).join("")}</tr></thead><tbody>${u().map(({p:m,r:x})=>`<tr tabindex="0" role="button" data-p="${h.get(m)}" class="${m===l?"on":""}"><td><i style="background:${m.team?uo:ho}"></i>${ht(m.name)} <small>${m.label}</small></td>${p.map((v,y)=>`<td class="${y===a?"s":""}">${v.t(m.st,m,x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`},f=p=>{l=t.all[+p.dataset.p],s.querySelectorAll("tr.on").forEach(m=>m.classList.remove("on")),p.classList.add("on"),n?.(l,c.find(m=>m.p===l).r)};s.onclick=p=>{let m=p.target.closest("button"),x=p.target.closest("tr[data-p]");if(m?.dataset.g)i=m.dataset.g,a=0,o=!0,d();else if(m?.dataset.s){let v=+m.dataset.s;o=v===a?!o:!0,a=v,d()}else m&&"csv"in m.dataset?Tv(t,e,c):x&&f(x)},s.onkeydown=p=>{let m=p.target.closest("tr[data-p]");m&&p.target===m&&(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),f(m))},s.onchange=p=>{r=+p.target.value,d()},d();let g=[...c].sort((p,m)=>m.r-p.r)[0];return n&&f(s.querySelector(`[data-p="${h.get(g.p)}"]`)),g}function Tv(s,t,e){let n=Object.keys(s.all[0].st).filter(l=>typeof s.all[0].st[l]=="number"),i=l=>/[",\n]/.test(l)?`"${l.replace(/"/g,'""')}"`:l,r={pass:"passes",passOk:"passes_completed",fwd:"forward_passes",fwdOk:"forward_completed",longA:"long_passes",longOk:"long_completed",crossA:"crosses",crossOk:"crosses_completed",thrA:"through_balls",thrOk:"through_completed",prog:"progressive_passes",f3:"passes_into_final_third",boxP:"passes_into_box",key:"key_passes",sot:"shots_on_target",big:"big_chances",headS:"headed_shots",drbA:"dribbles_tried",dribbles:"dribbles_won",carry:"carries",carryD:"carry_metres",progC:"progressive_carries",disp:"dispossessed",mis:"bad_touches",lost:"possession_lost",boxT:"touches_in_box",tkA:"tackles_tried",tackles:"tackles_won",past:"dribbled_past",inter:"interceptions",blk:"blocks",clr:"clearances",rec:"recoveries",press:"pressures",pressW:"pressures_won",duA:"duels",duW:"duels_won",aeA:"aerial_duels",aeW:"aerial_won",off:"offsides",dist:"distance_m",hsr:"fast_running_m",sprD:"sprint_m",spr:"sprints",top:"top_speed_ms",faced:"shots_on_target_faced",conc:"goals_conceded",xgf:"xg_faced",claim:"high_claims",yellow:"yellow_cards"},a=[["club","player","position","rating",...n.map(l=>r[l]||l)].join(","),...e.map(({p:l,r:c})=>[i(t[l.team]),i(l.name),l.label,c.toFixed(2),...n.map(h=>+l.st[h].toFixed(2))].join(","))].join(`
`),o=document.createElement("a");o.href=URL.createObjectURL(new Blob(["\uFEFF"+a],{type:"text/csv"})),o.download=`${t[0]} v ${t[1]} player stats.csv`,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),2e3)}var en=6,Ke=s=>(s+52.5)*en,Ne=s=>(s+34)*en,qi=2*52.5*en,Yi=68*en,co=(s,t)=>`<svg viewBox="-6 -6 ${qi+12} ${Yi+12}" role="img" aria-label="${ht(s)}"><rect width="${qi}" height="${Yi}" fill="#1e2746"/><g fill="none" stroke="#5d6a9c" stroke-width="1.5"><rect width="${qi}" height="${Yi}"/><path d="M${qi/2} 0V${Yi}"/><circle cx="${qi/2}" cy="${Yi/2}" r="${9.15*en}"/><rect y="${Ne(-20.16)}" width="${16.5*en}" height="${40.32*en}"/><rect x="${Ke(52.5-16.5)}" y="${Ne(-20.16)}" width="${16.5*en}" height="${40.32*en}"/><rect y="${Ne(-9.16)}" width="${5.5*en}" height="${18.32*en}"/><rect x="${Ke(52.5-5.5)}" y="${Ne(-9.16)}" width="${5.5*en}" height="${18.32*en}"/></g>${t}</svg>`;function Av(s){let t=Math.max(...s.st.heat,1),e=qi/24,n=Yi/16,i="";for(let r=0;r<24;r++)for(let a=0;a<16;a++){let o=s.st.heat[r*16+a]/t;o>.02&&(i+=`<rect x="${r*e}" y="${a*n}" width="${e}" height="${n}" fill="${Jc[s.team]}" fill-opacity="${(.1+o*.85).toFixed(2)}"/>`)}return co(`Where ${s.name} played`,i)}var lo={tackles:["Tackle won","M-7 0L0 -7L7 0L0 7Z"],inter:["Interception","M0 -7L7 6L-7 6Z"],blk:["Block","M-6 -6H6V6H-6Z"],clr:["Clearance","M-2 -7H2V-2H7V2H2V7H-2V2H-7V-2H-2Z"],fouls:["Foul","M-6 -4L-4 -6L0 -2L4 -6L6 -4L2 0L6 4L4 6L0 2L-4 6L-6 4L-2 0Z"]},Rv={goal:"goal",saved:"saved",off:"off target",blocked:"blocked",post:"hit the post"};function po(s,t,e,n,i){let r=n.st,a=Jc[n.team],o=t.passes.filter(d=>d.p===n),l=t.shots.filter(d=>d.p===n),c=o.sort((d,f)=>d.key||0-(f.key||0)).map(d=>{let f=d.key?yd:d.ok?Ev:oo;return`<g data-tip="${ht(`${d.min}' ${{pass:"Pass",through:"Through ball",long:"Long ball",cross:"Cross"}[d.type]||"Pass"}${d.to?" to "+d.to.name:", lost"}${d.key?", led to a shot":""}`)}"><line x1="${Ke(d.x)}" y1="${Ne(d.z)}" x2="${Ke(d.tx)}" y2="${Ne(d.tz)}" stroke="transparent" stroke-width="10"/><line x1="${Ke(d.x)}" y1="${Ne(d.z)}" x2="${Ke(d.tx)}" y2="${Ne(d.tz)}" stroke="${f}" stroke-width="2.4" ${d.ok?"":'stroke-dasharray="6 5"'}/><circle cx="${Ke(d.tx)}" cy="${Ne(d.tz)}" r="4" fill="${f}"/></g>`}).join(""),h=r.def.map(([d,f,g])=>`<path d="${lo[d][1]}" transform="translate(${Ke(f)} ${Ne(g)})" fill="${d==="fouls"?oo:"#cbd5e1"}" data-tip="${lo[d][0]}"/>`).join("")+l.map(d=>`<circle cx="${Ke(d.u)}" cy="${Ne(d.w)}" r="${5+Math.sqrt(d.xg)*15}" fill="${a}" fill-opacity="${d.res==="goal"?1:.25}" stroke="${d.res==="goal"?"#fff":a}" stroke-width="2" data-tip="${ht(`${d.min}' shot, ${Rv[d.res]}: ${Math.round(d.xg*100)}% chance`)}"/>`).join(""),u=n.gk?[["Saves",Xi(r.saves,r.faced)],["Goals prevented",yi(r.xgf-r.conc)],["High balls caught",r.claim],["Passes",Xi(r.passOk,r.pass)]]:[["Passes",`${Xi(r.passOk,r.pass)} (${Kc(r.passOk,r.pass)})`],["Key passes",r.key],["Expected goals",yi(r.xg)],["Dribbles won",Xi(r.dribbles,r.drbA)],["Tackles won",Xi(r.tackles,r.tkA)],["Duels won",`${Xi(r.duW,r.duA)} (${Kc(r.duW,r.duA)})`],["Ball won back",r.rec],["Ball lost",r.lost]];u.push(["Distance",yi(r.dist/1e3)+" km"],["Top speed",bd(r.top)+" km/h"]),s.innerHTML=`<div class="pp"><div class="ph"><b style="background:${n.team?uo:ho}">${Md(i)}</b><div><h4>${ht(n.full||n.name)}</h4><p>${ht(e[n.team])}, ${n.label}${r.goals?`, ${r.goals} goal${r.goals>1?"s":""}`:""}${r.assists?`, ${r.assists} assist${r.assists>1?"s":""}`:""}</p></div></div><dl>${u.map(([d,f])=>`<div><dt>${d}</dt><dd>${f}</dd></div>`).join("")}</dl>
    <div class="maps"><figure><figcaption><b>Passes</b><span class="lg"><i style="background:#7f8b95"></i>Found a team-mate <i style="background:${oo}"></i>Lost (dashed) <i style="background:${yd}"></i>Led to a shot</span></figcaption>${co("Passes by "+n.name,c||_d("No passes"))}</figure>
    <figure><figcaption><b>Shots and defending</b><span class="lg">${[...new Set(r.def.map(d=>d[0]))].map(d=>`<svg viewBox="-9 -9 18 18"><path d="${lo[d][1]}" fill="${d==="fouls"?oo:"#5b6285"}"/></svg>${lo[d][0]} `).join("")}${l.length?`<i style="background:${a}"></i>Shot`:""}</span></figcaption>${co("Shots and defensive actions by "+n.name,h||_d("Nothing to show"))}</figure>
    <figure><figcaption><b>Where he played</b><span class="lg">Brighter: more time there</span></figcaption>${Av(n)}</figure></div><p class="cap">All three maps show his team attacking from left to right.</p></div>`}var _d=s=>`<text x="${qi/2}" y="${Yi/2+6}" text-anchor="middle" fill="#94a3b8" font-size="20">${s}</text>`;function wd(s,t,e){let n=s.teams[t],i=Jc[t],r=n.squad.map(c=>{let h=c.st.pos;return h.length?[h.reduce((u,d)=>u+d[0],0)/h.length,h.reduce((u,d)=>u+d[1],0)/h.length]:null}),a={};for(let c of s.passes)if(c.ok&&c.team===t){let h=[c.p.k,c.to.k].sort((u,d)=>u-d).join();a[h]=(a[h]||0)+1}let o=Object.entries(a).filter(([,c])=>c>1).sort((c,h)=>c[1]-h[1]),l=Math.max(...o.map(c=>c[1]),1);return co(`Passing network of ${e}`,o.map(([c,h])=>{let[u,d]=c.split(",").map(Number),f=r[u],g=r[d];return f&&g?`<line x1="${Ke(f[0])}" y1="${Ne(f[1])}" x2="${Ke(g[0])}" y2="${Ne(g[1])}" stroke="${i}" stroke-opacity="${(.25+.6*h/l).toFixed(2)}" stroke-width="${(1+7*h/l).toFixed(1)}" data-tip="${ht(`${n.squad[u].name} and ${n.squad[d].name}: ${h} passes`)}"/>`:""}).join("")+r.map((c,h)=>{if(!c)return"";let u=n.squad[h];return`<g data-tip="${ht(`${u.name}: ${u.st.touches} touches, ${u.st.passOk} of ${u.st.pass} passes`)}"><circle cx="${Ke(c[0])}" cy="${Ne(c[1])}" r="${11+Math.min(u.st.touches,24)*.45}" fill="#1e2746" stroke="${i}" stroke-width="3"/><text x="${Ke(c[0])}" y="${Ne(c[1])+6}" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">${u.num??""}</text><text x="${Ke(c[0])}" y="${Ne(c[1])+36}" text-anchor="middle" fill="#cbd5e1" font-size="13">${ht(u.name)}</text></g>`}).join(""))}function Cv(s){let[t,e]=s.teams,n=[t.stats,e.stats],i=u=>s.teams.map(d=>d.squad.reduce((f,g)=>f+g.st[u],0)),r=t.poss/Math.max(1,t.poss+e.poss),a=(u,d)=>[0,1].map(f=>100*u[f]/Math.max(1,d[f])),o=u=>[n[0][u],n[1][u]],l=n[0].f3T+n[1].f3T,c=[0,1].map(u=>n[1-u].buildP/Math.max(1,n[u].highD)),h=(u,d,f="",g=0,p="")=>({n:u,v:d,u:f,d:g,tip:p});return[["Attack",[h("Possession",[r*100,100-r*100],"%"),h("Shots",o("shots")),h("On target",o("sot")),h("Expected goals",o("xg"),"",2,"How many goals an average team would score from these shots"),h("Big chances",i("big"),"",0,"Shots with at least a 30% chance of a goal"),h("Touches in the box",i("boxT")),h("Field tilt",[l?100*n[0].f3T/l:50,l?100*n[1].f3T/l:50],"%",0,"Share of all final-third touches: who played in the other team's end"),h("Dribbles won",i("dribbles")),h("Corners",o("corners")),h("Offsides",o("off"))]],["Passing",[h("Passes",o("pass")),h("Pass accuracy",a(o("passOk"),o("pass")),"%"),h("Progressive passes",i("prog"),"",0,"Completed passes that brought the ball at least 9 m closer to goal"),h("Passes into the box",i("boxP")),h("Crosses completed",i("crossOk")),h("Through balls completed",i("thrOk")),h("Long balls completed",i("longOk"))]],["Defending",[h("Tackles won",o("tackles")),h("Tackle success",a(i("tackles"),i("tkA")),"%"),h("Interceptions",o("inter")),h("Blocks",i("blk")),h("Clearances",i("clr")),h("Ball won back",i("rec")),h("Duels won",a(i("duW"),i("duA")),"%"),h("Headers won",i("aeW")),h("Passes allowed per defensive action",c,"",1,"PPDA. Lower means harder pressing high up the pitch"),h("Saves",o("saves")),h("Fouls",o("fouls")),h("Yellow cards",o("yellow")),h("Red cards",o("red")),h("Distance run",i("dist").map(u=>u/1e3)," km",1)]]]}var mo=s=>Cv(s).map(([t,e])=>`<h4>${t}</h4>${e.map(({n,v:[i,r],u:a,d:o,tip:l})=>`<div class="st" ${l?`tabindex="0" data-tip="${ht(l)}"`:""}><b>${i.toFixed(o)}${a}</b><span>${n}</span><b>${r.toFixed(o)}${a}</b><div><i style="flex:${i+1e-4}"></i><i style="flex:${r+1e-4}"></i></div></div>`).join("")}`).join("");var Sd={cam:"tv",quality:"auto",sound:!0,hints:!0,map:!0,feed:!0,replay:!0,tour:!0,fx:!0},Ws=()=>{try{return{...Sd,...JSON.parse(localStorage.getItem("txi-settings")||"{}")}}catch{return{...Sd}}},Pr=(s,t)=>{try{localStorage.setItem("txi-settings",JSON.stringify({...Ws(),[s]:t}))}catch{}},Ed=s=>{try{let t="txi-seen-"+s;return localStorage.getItem(t)?!1:(localStorage.setItem(t,"1"),!0)}catch{return!1}};var Pv=[["Predict","Pick two clubs. The big percentages show who is likely to win. Click a player to see his ratings, or drag him to change the team."],["Play","Watch that match in 3D, or control one of the teams yourself. It takes about six minutes."],["Learn","After the match you see what decided it, every player's numbers and where he was on the pitch."]],Iv=[["Draft","Build your own team from random clubs and play a season with it."],["Season","See how the real league table will probably end."],["Accuracy","See how often the predictions were right."]],Lv=["Q W E|U I","A S D|J K L","Shift|Space"],Dv={W:1,A:1,S:1,D:1},kv={W:"Up",A:"Left",S:"Down",D:"Right",E:"Skill",U:"Placed shot",I:"Through ball",J:"Pass",K:"Shoot",L:"Long ball",Shift:"Sprint",Space:"Shoot"},Uv={W:"Up",A:"Left",S:"Down",D:"Right",Q:"Change player",I:"Call a team-mate",J:"Stay close",K:"Tackle",L:"Slide",Shift:"Sprint"},Td=(s,t,e)=>`<section class="kb"><h3>${s}</h3>${Lv.map(n=>`<div>${n.split("|").map(i=>`<span>${i.split(" ").map(r=>`<b class="${t[r]?Dv[r]?"mv":"on":""} ${r.length>1?"wide":""}"><kbd>${r}</kbd>${t[r]||""}</b>`).join("")}</span>`).join("")}</div>`).join("")}<p>${e}</p></section>`,zv=[["cam","Camera",[["tv","TV"],["close","Pitchside"],["player","Behind the player"],["top","From above"]]],["quality","Graphics",[["auto","Automatic"],["high","Best looking"],["low","Fastest"]]],["sound","Sound",1],["hints","Show the keys during the match",1],["map","Show the map",1],["feed","Show the commentary",1],["replay","Replay after a goal",1],["tour","Stadium tour before kick-off",1],["fx","Glow and blur",1]],Fv={how:()=>`<ol class="how">${Pv.map(([s,t])=>`<li><h3>${s}</h3><p>${t}</p></li>`).join("")}</ol><dl class="more">${Iv.map(([s,t])=>`<div><dt>${s}</dt><dd>${t}</dd></div>`).join("")}</dl>`,keys:()=>`<div class="kbs">${Td("You have the ball",kv,"Hold a pass or shot key longer for more power.")}${Td("They have the ball",Uv,"Hold J to stay in front of him, then press K when the ball is close.")}</div><p class="note">The arrow keys also move the player. <b>P</b> pauses, <b>Tab</b> opens the statistics. A game controller works too: plug it in and press a button.</p>`,set:()=>{let s=Ws();return`<div class="opt">${zv.map(([t,e,n])=>n===1?`<label><span>${e}</span><input type="checkbox" data-k="${t}" ${s[t]?"checked":""}></label>`:`<label><span>${e}</span><select class="sel" data-k="${t}">${n.map(([i,r])=>`<option value="${i}" ${s[t]===i?"selected":""}>${r}</option>`).join("")}</select></label>`).join("")}</div><p class="note">Weather can be changed below the picture during a match. Match length, difficulty and kick-off time are on the Play page. Your choices are remembered on this computer.</p>`}};function go(s="how",t){let e=document.createElement("dialog");e.className="hlp",e.setAttribute("aria-label","Help and settings"),document.fullscreenElement?document.fullscreenElement.append(e):document.body.append(e);let n=i=>{e.innerHTML=`<header><div role="tablist">${[["how","How it works"],["keys","Controls"],["set","Settings"]].map(([r,a])=>`<button role="tab" data-t="${r}" aria-selected="${r===i}">${a}</button>`).join("")}</div><button class="btn" data-close>${i==="how"?"Start":"Done"}</button></header><div class="hlp-b">${Fv[i]()}</div>`};e.onclick=i=>{let r=i.target.closest("button");i.target===e||r&&"close"in r.dataset?e.close():r?.dataset.t&&(n(r.dataset.t),e.querySelector("[aria-selected=true]").focus())},e.onchange=i=>Pr(i.target.dataset.k,i.target.type==="checkbox"?i.target.checked:i.target.value),e.onkeydown=i=>i.stopPropagation(),e.onclose=()=>{e.remove(),t?.()},n(s),e.showModal()}var ye=(s,t,e)=>s+(t-s)*e,Ir=(s,t,e)=>Math.max(t,Math.min(e,s)),Nv=s=>s*s*(3-2*s),Un=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),jc={clear:"Clear",cloudy:"Cloudy",light:"Light rain",heavy:"Heavy rain",auto:"Changing"},$s=[3.8,3,2.7,2.7,1.7],Ov={day:"Afternoon",sunset:"Sunset",night:"Night"},Ad={startTour(){let s=this.match,t=s.teams.map(e=>[...e.players].filter(n=>!n.gk).sort((n,i)=>i.ovr-n.ovr)[0]);this.intro={t:0,i:-1,star:t},this.$(".txg-view").classList.add("tour"),this.sound.overture($s.reduce((e,n)=>[...e,e.at(-1)+n],[0]))},endTour(){if(!this.intro)return;this.intro=null,this.$(".txg-view").classList.remove("tour");for(let t of this.actors)t.root.visible=!0;this.$(".txg-tour").innerHTML="",this.wipe(),this.snap(),this.opening()},tourMove(s){let t=this.intro,e=this.camera,n=this.$(".txg-tour");t.t+=s;let i=t.t,r=0;for(;r<$s.length&&i>$s[r];)i-=$s[r++];if(r>=$s.length){this.endTour();return}let a=i/$s[r],o=Nv(a),l=this.camP,c=this.camT;if(r!==t.i){t.i=r,r&&this.wipe();let h=t.star[r-2];for(let d of this.actors)d.root.visible=!h||d===h.model||d.root.position.distanceTo(h.model.root.position)>4;let u=this.cfg;n.innerHTML=r===0?`<div class="tr-t"><em>${Ov[u.time]||""}, ${(jc[u.weather]||"Clear").toLowerCase()}</em><strong>${Un(u.clubs[0])}<i>v</i>${Un(u.clubs[1])}</strong></div>`:h?`<div class="tr-p" style="--c:${this.colours[h.team]}"><b>${h.ovr}</b><div><em>Player to watch</em><strong>${Un(h.name)}</strong><span>${Un(this.match.teams[h.team].name)}</span></div></div>`:""}if(r===0){let h=ye(2.5,1.95,o),u=ye(118,86,o);l.set(Math.cos(h)*u,ye(58,34,o),Math.sin(h)*u),c.set(0,ye(4,0,o),ye(-6,0,o)),e.fov=36}else if(r===1)l.set(ye(-34,-14,a),ye(.7,1.5,o),ye(25,21,a)),c.set(ye(-6,14,a),ye(3.4,2.2,o),-26),e.fov=40;else if(r<4){let h=t.star[r-2],u=h.model.root.position,d=h.yaw+ye(-.75,-.25,a),f=ye(3.3,2.5,o);l.set(u.x+Math.cos(d)*f,1.35,u.z+Math.sin(d)*f),c.set(u.x-Math.sin(d)*.35,ye(1.1,1.3,o),u.z+Math.cos(d)*.35),e.fov=32}else l.set(0,ye(3,17,o),ye(20,61,o)),c.set(0,.8,ye(-4,-1,o)),e.fov=ye(40,16.5,o);e.position.copy(l),e.lookAt(c),e.updateProjectionMatrix(),this.fov=e.fov},record(s){if(this.clock=(this.clock||0)+s,this.clipT>0&&(this.clipT-=s)<=0){let n=this.rec;this.rec=[],n.length>40&&(this.clips.push({F:n,goal:this.goalAt,sd:this.goalSd,e:this.goalE}),this.clips.length>8&&this.clips.shift());return}if(this.match.phase!=="live"&&!(this.clipT>0)||this.clock-(this.rec.at(-1)?.t??-1)<.02)return;let t=this.models.length,e=this.rec.length>230?this.rec.shift():{b:[0,0,0],q:[0,0,0,1],p:new Float32Array(t*3),m:this.models.map(n=>new Float32Array(n.skel.boneMatrices.length))};e.t=this.clock,e.b[0]=this.bx,e.b[1]=this.by,e.b[2]=this.bz,this.stadium.ball.quaternion.toArray(e.q);for(let n=0;n<t;n++){let i=this.models[n],r=i.root;e.p[n*3]=r.position.x,e.p[n*3+1]=r.position.z,e.p[n*3+2]=r.rotation.y,e.m[n].set(i.skel.boneMatrices)}this.rec.push(e)},startReplay(s=this.clips.slice(-1),t){this.dead||this.replay||!s.length||(this.endCine(),this.cardT=0,this.$(".txg-goal").classList.remove("on"),this.$(".txg-view").classList.add("rp"),this.replay={list:[...s],part:-1,then:t},this.nextPart(),this.$(".txg-replay").hidden=!1)},nextPart(){let s=this.replay;if(++s.part>1&&(s.part=0,s.list.shift(),!s.list.length)){this.endReplay();return}let t=s.list[0],e=t.F[0].t,n=t.F.at(-1).t;s.t=Math.max(e,t.goal-(s.part?1:2.8)),s.end=Math.min(n,t.goal+(s.part?.62:.4)),s.rate=s.part?.34:.9,this.$(".txg-replay").innerHTML=`REPLAY <b>${Un(t.e.p.name)} ${t.e.min}'</b> <small>press any key to skip</small>`,this.wipe()},endReplay(){let s=this.replay;s&&(this.replay=null,this.$(".txg-replay").hidden=!0,this.$(".txg-view").classList.remove("rp"),this.wipe(),this.models.forEach(t=>t.root.visible=!0),this.snap(),s.then?.())},drawReplay(s){let t=this.replay,e=t.list[0];if(t.t+=s*t.rate,t.t>=t.end)return this.nextPart(),this.replay?this.drawReplay(0):void 0;let n=0;for(;n<e.F.length-2&&e.F[n+1].t<=t.t;)n++;let i=e.F[n],r=e.F[n+1],a=Ir((t.t-i.t)/(r.t-i.t||1),0,1),o=i.b.map((u,d)=>ye(u,r.b[d],a)),l=(u,d)=>u+(((d-u)%6.2832+9.4248)%6.2832-3.1416)*a;this.models.forEach((u,d)=>{let f=d*3,g=u.root;g.position.set(ye(i.p[f],r.p[f],a),0,ye(i.p[f+1],r.p[f+1],a)),g.rotation.y=l(i.p[f+2],r.p[f+2]);let p=u.skel.boneMatrices,m=i.m[d],x=r.m[d];for(let v=0;v<p.length;v++)p[v]=m[v]+(x[v]-m[v])*a}),this.stadium.ball.quaternion.fromArray(i.q);let c=this.camera,h=o[0];t.part?(c.position.set(e.sd*(52.5+6.8),2.7,Ir(o[2]*.4,-5,5)+4.6),c.lookAt(ye(h,e.sd*52.5,.25),1.1,o[2]),c.fov=38):(c.position.set(ye(h,e.sd*38,.5),3,Ir(o[2]+13,6,32)),c.lookAt(h,.9,o[2]),c.fov=32),c.updateProjectionMatrix();for(let u of this.models){let d=u.root.position;u.root.visible=(d.x-c.position.x)**2+(d.z-c.position.z)**2>7,u.tag.visible=!1}this.stadium.update(s,this.tmpB.set(...o),{x:Ir(h,-36,36),z:Ir(o[2]*.6,-14,14)},c,this.actors),this.lods();for(let u of[this.ring,this.ring2,this.arrow,this.aimDot])u.visible=!1;this.sound.crowd(.4,s,this.stadium.air.rain),this.post.render(this.scene,c,1,this.stadium.air.lamps)},fullTime(){let s=this.match,t=this.cfg.clubs,[e,n]=s.teams.map(g=>g.stats),i=s.teams[0].poss/Math.max(1,s.teams[0].poss+s.teams[1].poss),r=s.all.map(g=>({p:g,r:Ki(g,s.score[1-g.team])})).sort((g,p)=>p.r-g.r)[0],a=this.$(".txg-ft"),o=(g,p)=>Math.round(100*g/Math.max(1,p)),l=g=>s.events.filter(p=>p.type==="goal"&&p.team===g).map(p=>`<li>${Un(p.p.name)} ${p.min}'${p.own?" (own goal)":""}</li>`).join(""),c=[["Possession",Math.round(i*100),100-Math.round(i*100),"%"],["Shots",e.shots,n.shots],["On target",e.sot,n.sot],["Passes that arrived",o(e.passOk,e.pass),o(n.passOk,n.pass),"%"],["Tackles won",e.tackles,n.tackles],["Saves",e.saves,n.saves],["Corners",e.corners,n.corners],["Fouls",e.fouls,n.fouls],["Yellow cards",e.yellow,n.yellow],...e.red+n.red?[["Red cards",e.red,n.red]]:[]],h=r.p.st;a.innerHTML=`<header><div><strong>${Un(t[0])}</strong><ul>${l(0)}</ul></div><b><em>Full time</em>${s.score[0]}-${s.score[1]}</b><div><strong>${Un(t[1])}</strong><ul>${l(1)}</ul></div></header>
      <div class="ft-b"><section class="ft-m" style="--c:${this.colours[r.p.team]}"><div class="gc-c"><b>${r.r.toFixed(1)}</b><small>${Un(r.p.pos||r.p.label)}</small><canvas width="300" height="370"></canvas></div><em>Player of the match</em><strong>${Un(r.p.name)}</strong><p>${r.p.gk?`${h.saves} saves`:[[h.goals,"goal"],[h.assists,"assist"],[h.tackles,"tackle"],[h.key,"key pass"]].filter(g=>g[0]).slice(0,3).map(([g,p])=>`${g} ${p}${g>1?p==="key pass"?"es":"s":""}`).join(", ")}</p></section>
      <section class="ft-s">${c.map(([g,p,m,x=""])=>`<div><b class="${p>m?"w":""}">${p}${x}</b><span>${g}</span><b class="${m>p?"w":""}">${m}${x}</b><p><i style="flex:${p+.001}"></i><i style="flex:${m+.001}"></i></p></div>`).join("")}</section></div>
      <footer>${this.clips.length?"<button data-goals>Watch the goals</button>":""}<button class="go" data-report>Full report</button><button data-again>Play again</button><button data-leave>Leave</button></footer>`;let u=()=>{a.classList.add("on"),this.$(".txg-view").classList.add("ftv"),a.querySelector("[data-report]").focus({preventScroll:!0})};this.shootPortrait(r.p,a.querySelector("canvas")),u();let d=(g,p)=>{let m=a.querySelector(g);m&&(m.onclick=p)},f=g=>()=>{document.fullscreenElement&&document.exitFullscreen(),setTimeout(g,document.fullscreenElement?150:0)};d("[data-goals]",()=>{a.classList.remove("on"),this.$(".txg-view").classList.remove("ftv"),this.startReplay(this.clips,u)}),d("[data-report]",f(()=>this.cfg.toReport?.())),d("[data-again]",()=>this.cfg.onAgain?.()),d("[data-leave]",f(()=>this.cfg.onExit?.()))}};var Xs="var(--hm)",qs="var(--am)",Tn=s=>Math.round(s*100)+"%",zn=s=>s.toFixed(2);function Bv(s,t,e,n){let[i,r]=s.teams,a=e.map(ht),[o,l]=[i.stats,r.stats],c=s.score,h=i.poss/Math.max(1,i.poss+r.poss),u=[],d=o.xg-l.xg,f=c[0]===c[1]?-1:c[0]>c[1]?0:1,g=t[0]>t[1]?0:1,p=Math.abs(d)<.35?-1:d>0?0:1;f<0?u.push(p<0?`A fair draw: both sides created about the same (${zn(o.xg)} v ${zn(l.xg)} expected goals).`:`${a[p]} made the better chances but could not turn them into a win.`):p===f?u.push(`${a[f]} deserved it. Their chances were worth ${zn(s.teams[f].stats.xg)} goals, against ${zn(s.teams[1-f].stats.xg)} for ${a[1-f]}.`):p<0?u.push(`A close game decided by finishing: the chances were almost equal (${zn(o.xg)} v ${zn(l.xg)}).`):u.push(`${a[f]} won against the run of play. ${a[1-f]} created more (${zn(s.teams[1-f].stats.xg)} v ${zn(s.teams[f].stats.xg)}) and would win this one more often than not.`);let m=Ys(t,[0,0],0,n);f>=0&&f!==g&&m[f?2:0]<.34?u.push(`An upset: before kick-off the model gave ${a[f]} only ${Tn(m[f?2:0])}.`):f===g&&u.push(`The model expected this: ${a[f]} were favourites at ${Tn(m[f?2:0])}.`);for(let v of[0,1]){let y=s.teams[v],_=y.stats,T=s.shots.filter(R=>R.team===v),M=T.filter(R=>Math.hypot(52.5-R.u,R.w)>18).length;T.length>=5&&M/T.length>.55&&u.push(`${a[v]} shot from too far out: ${M} of ${T.length} shots came from more than 18 m. Work the ball into the box.`),y.stats.pass>25&&_.passOk/_.pass<.74&&u.push(`${a[v]} gave the ball away too easily (${Tn(_.passOk/_.pass)} of passes found a team-mate). Offer shorter options.`);let w=s.teams[1-v].players.find(R=>R.gk);w.st.saves>=5&&u.push(`${ht(w.name)} kept ${a[1-v]} in it with ${w.st.saves} saves.`)}if(Math.abs(h-.5)>.08){let v=h>.5?0:1;u.push(`${a[v]} had ${Tn(v?1-h:h)} of the ball${f===v?"":f<0?" but no winner to show for it":", but having the ball is not the same as creating chances"}.`)}let x=s.shots.filter(v=>v.res==="goal"&&v.set);return x.length&&u.push(`Set pieces mattered: ${x.length} goal${x.length>1?"s":""} came from ${[...new Set(x.map(v=>"a "+v.set.toLowerCase()))].join(" and ")}.`),u.slice(0,6)}var Rd={goal:"Goal",saved:"Saved",off:"Off target",blocked:"Blocked",post:"Hit the post"};function Hv(s,t){let n=(2*52.5+4)*7,i=504,r=h=>(h+52.5+2)*7,a=h=>(h+34+2)*7,o='fill="none" stroke="#5d6a9c" stroke-width="1.5"',l=h=>`<rect x="${r(h>0?52.5-16.5:-52.5)}" y="${a(-20.16)}" width="${16.5*7}" height="${40.32*7}" ${o}/><rect x="${r(h>0?52.5-5.5:-52.5)}" y="${a(-9.16)}" width="${5.5*7}" height="${18.32*7}" ${o}/><rect x="${h>0?r(52.5):r(-52.5)-8}" y="${a(-3.66)}" width="8" height="${7.32*7}" fill="#cbd5e1"/>`,c=[...s.shots].sort((h,u)=>u.xg-h.xg).map(h=>{let u=h.team?-1:1,d=5+Math.sqrt(h.xg)*19,f=h.team?"var(--ad)":"var(--hd)",g=h.res==="goal";return`<circle cx="${r(h.u*u)}" cy="${a(h.w*u)}" r="${d.toFixed(1)}" fill="${f}" fill-opacity="${g?1:.22}" stroke="${g?"#fff":f}" stroke-width="2" tabindex="0" data-tip="${ht(`${h.min}' ${h.p.name} (${t[h.team]}): ${Rd[h.res]}. ${Tn(h.xg)} chance${h.head?", header":""}${h.set?", "+h.set.toLowerCase():""}`)}"/>`}).join("");return`<svg viewBox="0 0 ${n} ${i}" role="img" aria-label="Shot map"><rect width="${n}" height="${i}" fill="#1e2746"/><rect x="${r(-52.5)}" y="${a(-34)}" width="${2*52.5*7}" height="${476}" ${o}/><line x1="${r(0)}" x2="${r(0)}" y1="${a(-34)}" y2="${a(34)}" stroke="#5d6a9c" stroke-width="1.5"/><circle cx="${r(0)}" cy="${a(0)}" r="${9.15*7}" ${o}/>${l(1)}${l(-1)}${c}<text x="${r(-52.5)+10}" y="${a(34)-12}" fill="#94a3b8" font-size="16">${ht(t[1])} attack this way</text><text x="${r(52.5)-10}" y="${a(34)-12}" fill="#94a3b8" font-size="16" text-anchor="end">${ht(t[0])} attack this way</text></svg>`}function Vv(s,t){let l=Math.max(1,Math.ceil(Math.max(s.teams[0].stats.xg,s.teams[1].stats.xg)*1.1*2)/2),c=f=>38+f/90*602,h=f=>270-f/l*254,u="";for(let f=0;f<=l+1e-6;f+=l>3?1:.5)u+=`<line x1="38" x2="640" y1="${h(f)}" y2="${h(f)}" stroke="#d5d9ec"/><text x="30" y="${h(f)+4}" fill="#5b6285" font-size="13" text-anchor="end">${f}</text>`;for(let f of[0,15,30,45,60,75,90])u+=`<text x="${c(f)}" y="291" fill="#5b6285" font-size="13" text-anchor="middle">${f}'</text>`;let d=[];for(let f of[0,1]){let g=0,p=`M${c(0)} ${h(0)}`,m="";for(let x of s.shots.filter(v=>v.team===f))p+=`H${c(x.min).toFixed(1)}`,g+=x.xg,p+=`V${h(g).toFixed(1)}`,m+=`<circle cx="${c(x.min)}" cy="${h(g)}" r="${x.res==="goal"?7:4}" fill="${x.res==="goal"?f?qs:Xs:"#f3f4fb"}" stroke="${x.res==="goal"?"#1e2746":f?qs:Xs}" stroke-width="2" tabindex="0" data-tip="${ht(`${x.min}' ${x.p.name}: ${Rd[x.res]}, ${Tn(x.xg)} chance. Total ${zn(g)}`)}"/>`;u+=`<path d="${p}H${c(90)}" fill="none" stroke="${f?qs:Xs}" stroke-width="2.5"/>${m}`,d.push([h(g),f,g])}if(Math.abs(d[0][0]-d[1][0])<18){let f=d[0][0]<=d[1][0]?0:1,g=(d[0][0]+d[1][0])/2;d[f][0]=g-9,d[1-f][0]=g+9}for(let[f,g,p]of d)u+=`<circle cx="${c(90)+10}" cy="${f}" r="5" fill="${g?qs:Xs}"/><text x="${c(90)+20}" y="${f+5}" fill="#1e2746" font-size="15" font-weight="650">${ht(t[g])} ${zn(p)}</text>`;return`<svg viewBox="0 0 760 300" role="img" aria-label="Expected goals over time">${u}</svg>`}function Cd(s,t,e){let n=e.clubs,i=t.events.filter(h=>h.type==="goal"),r=Ys(e.lam,[0,0],0,e.probs),a={sum:"Summary",team:"Team numbers",ply:"Players",map:"Maps"};s.innerHTML=`<div class="rep"><header><h2><span class="c">${ht(n[0])}</span><span class="s">${t.score[0]}-${t.score[1]}</span><span class="c">${ht(n[1])}</span></h2></header><p class="gl">${i.map(h=>`${ht(h.p?.name||"")} ${h.min}'${h.own?" (own goal)":""}`).join(", ")||"No goals"}. <b class="potm"></b></p>
  <div class="tabs" role="tablist">${Object.entries(a).map(([h,u])=>`<button role="tab" data-tab="${h}" aria-selected="${h==="sum"}">${u}</button>`).join("")}</div>
  <div data-pane="sum" class="two"><section class="card"><h3>What decided it</h3><ul class="ins">${Bv(t,e.lam,n,e.probs).slice(0,4).map(h=>`<li>${h}</li>`).join("")}</ul></section>
  <section class="card"><h3>Best players</h3><ol class="bestp">${t.all.map(h=>({p:h,r:Ki(h,t.score[1-h.team])})).sort((h,u)=>u.r-h.r).slice(0,3).map(({p:h,r:u})=>`<li><b style="background:${h.team?qs:Xs}">${u.toFixed(1)}</b><span>${ht(h.name)}<small>${ht(n[h.team])}${h.st.goals?`, ${h.st.goals} goal${h.st.goals>1?"s":""}`:""}${h.st.assists?`, ${h.st.assists} assist${h.st.assists>1?"s":""}`:""}</small></span></li>`).join("")}</ol></section>
  <section class="card"><h3>Was it a normal result?</h3><p class="lead">Before kick-off: ${ht(n[0])} ${Tn(r[0])}, draw ${Tn(r[1])}, ${ht(n[1])} ${Tn(r[2])}.</p><button class="btn" data-many style="margin-top:18px">Play it 30 more times</button><div class="many" aria-live="polite"></div></section></div>
  <div data-pane="team" class="stack" hidden><section class="card"><div class="key"><span style="--c:${Xs}">${ht(n[0])}</span><span style="--c:${qs}">${ht(n[1])}</span></div><div class="tcol">${mo(t)}</div></section><section class="card race"><h3>How the chances built up</h3><p class="sub">The line jumps with every shot. A bigger jump means a better chance. Large dots are goals.</p>${Vv(t,n)}</section></div>
  <section data-pane="ply" class="card" hidden><p class="sub">Choose a player to see his maps below. Hover over a heading to see what it means.</p><div class="stt"></div><div class="ppg"></div></section>
  <div data-pane="map" class="stack" hidden><section class="card"><h3>Every shot</h3><p class="sub">Bigger circle: better chance. Filled: goal.</p>${Hv(t,n)}</section>
  <section class="card"><h3>Who passed to whom</h3><p class="sub">Thicker line: more passes between those two. Both teams attack from left to right.</p><div class="two">${[0,1].map(h=>`<figure><figcaption><b>${ht(n[h])}</b></figcaption>${wd(t,h,n[h])}</figure>`).join("")}</div></section></div></div>`,s.querySelector(".tabs").onclick=h=>{let u=h.target.dataset.tab;u&&(s.querySelectorAll("[data-tab]").forEach(d=>d.setAttribute("aria-selected",d.dataset.tab===u)),s.querySelectorAll("[data-pane]").forEach(d=>d.hidden=d.dataset.pane!==u))},Zi(s);let o=s.querySelector(".ppg"),l=fo(s.querySelector(".stt"),t,n,(h,u)=>po(o,t,n,h,u));s.querySelector(".potm").textContent=`Player of the match: ${l.p.name} (${l.r.toFixed(1)}).`;let c=s.querySelector("[data-many]");c.onclick=async()=>{c.disabled=!0;let h=s.querySelector(".many"),u=30,d=[];for(let f=0;f<u&&h.isConnected;f++){let g=new Vs({home:e.home,away:e.away,seed:e.seed*977+f*7919+13>>>0,minutes:6});for(;g.phase!=="over";){for(let p=0;p<900&&g.phase!=="over";p++)g.step(),g.outbox.length=0;await new Promise(p=>setTimeout(p,0))}d.push(g.score),Gv(h,d,u,n,t.score,r)}c.remove()}}function Gv(s,t,e,n,i,r){let a=t.length,o=[t.filter(f=>f[0]>f[1]).length,t.filter(f=>f[0]===f[1]).length,t.filter(f=>f[0]<f[1]).length],l=[0,1].map(f=>t.reduce((g,p)=>g+p[f],0)/a),c=Math.sign(i[0]-i[1]),h=c>0?0:c<0?2:1,u={};t.forEach(f=>u[f.join("-")]=(u[f.join("-")]||0)+1);let d=Object.entries(u).sort((f,g)=>g[1]-f[1]).slice(0,3);s.innerHTML=`<table><thead><tr><th></th><th>${ht(n[0])} win</th><th>Draw</th><th>${ht(n[1])} win</th></tr></thead><tbody><tr><td>3D matches (${a}${a<e?` of ${e}`:""})</td>${o.map(f=>`<td><b>${Tn(f/a)}</b></td>`).join("")}</tr><tr><td>Statistical model</td>${r.map(f=>`<td>${Tn(f)}</td>`).join("")}</tr></tbody></table><p>Average score ${l[0].toFixed(1)}-${l[1].toFixed(1)}. Most common: ${d.map(([f,g])=>`${f} (${g}x)`).join(", ")}.${a===e?` The same outcome as your match came up ${o[h]} times in ${e}.`:""}</p>`}function Zi(s,t=document.body){let e=document.querySelector(".txtip");e||(e=document.createElement("div"),e.className="txtip");let n=()=>e.style.opacity=0,i=r=>{e.parentNode!==t&&t.append(e);let a=r.getBoundingClientRect();e.textContent=r.dataset.tip,e.style.opacity=1;let o=e.offsetWidth;e.style.left=Math.max(8,Math.min(innerWidth-o-8,a.left+a.width/2-o/2))+"px",e.style.top=Math.max(8,a.top-e.offsetHeight-8)+"px"};s.addEventListener("pointerover",r=>r.target.dataset?.tip?i(r.target):n()),s.addEventListener("focusin",r=>r.target.dataset?.tip?i(r.target):n()),s.addEventListener("pointerleave",n),s.addEventListener("focusout",n)}var xo={KeyJ:"pass",KeyI:"through",KeyL:"lob",KeyK:"shoot",Space:"shoot",KeyU:"finesse",KeyE:"skill",KeyQ:"switch"},Wv=(s,t)=>{let e=s.$(".txg-pow");if(!e)return;let n=t&&s.held?s.power():0;e.style.opacity=n?1:0,e.firstChild.style.width=n*100+"%",e.classList.toggle("hot",n>.86)},xe=(s,t,e)=>Math.max(t,Math.min(e,s)),Lr=(s,t,e)=>s+(t-s)*e,vo=(s,t,e)=>{let n=(t-s)%6.28318;return n>3.14159&&(n-=6.28318),n<-3.14159&&(n+=6.28318),s+n*e},Qc=s=>(s%=6.28318,s>3.14159?s-6.28318:s<-3.14159?s+6.28318:s),ht=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ji=null;async function eh(s){return await document.fonts.load('800 60px "TXI Display"',"\xD810\u0161").catch(()=>{}),Ji||(Ji=new Ka(window.TXI_BODY)),await Ji.loadTextures(s),Ji}var yo=[[1.5,2048,1,9,1],[1.25,2048,1,9,1],[1,2048,1,9,1],[1,1024,1,6,1],[1,1024,2,5,0],[.85,1024,2,4,0],[.7,1024,3,3,0],[.55,512,4,2,0]],Pd={get:()=>{try{return Math.min(yo.length-1,+localStorage.getItem("txi-quality")||0)}catch{return 0}},set:s=>{try{localStorage.setItem("txi-quality",s)}catch{}}},Dr=class{constructor(t,e){this.root=t,this.cfg=e,this.speed=1,this.paused=!1,this.set=Ws(),this.cam=this.set.cam==="tv"&&e.side!=null?"play":this.set.cam,this.keys={},this.acc=0,this.rec=[],this.replay=null,this.feed=[],this.held=null,this.dead=!1}async start(){let{root:t,cfg:e}=this;t.innerHTML=Xv(e),t.classList.add("txg"),this.$=l=>t.querySelector(l);let n=l=>this.$(".txg-load p").textContent=l;await new Promise(l=>setTimeout(l,30));try{this.renderer=new As({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.test})}catch{throw new Error("This browser could not start 3D graphics (WebGL). Turn on hardware acceleration in the browser settings, or try Chrome or Edge.")}let i=this.renderer;i.toneMapping=yr,i.shadowMap.enabled=!0,i.shadowMap.type=Oa,this.post=new io(i),this.clips=[],this.ratio=Math.min(window.devicePixelRatio||1,1.5),i.setPixelRatio(this.ratio),this.$(".txg-view").prepend(i.domElement),this.scene=new _n,this.camera=new Se(26,16/9,.3,700),this.camP=new I(0,24,64),this.camT=new I(0,0,0),this.fov=26,this.kits=Ar(e.clubs[0],e.clubs[1],e.homeKit),this.gk=[Rr(...this.kits,0),Rr(...this.kits,1)],this.colours=this.kits.map(kn),n("Building the stadium"),await th(),this.stadium=new ro(this.scene,i,{time:e.time,weather:e.weather==="auto"?"clear":e.weather,home:this.kits[0].shirt,home2:this.kits[0].trim,away:this.kits[1].shirt,homeName:e.clubs[0],awayName:e.clubs[1]}),n("Loading the players"),await th();let r=await eh(i);if(this.dead)return;this.match=new Vs({home:e.home,away:e.away,seed:e.seed,minutes:e.minutes,level:e.level});let a=this.match;this.models=[];for(let l=0;l<120&&!a.dead?.placed;l++)a.step();a.outbox.length=0;for(let l of a.all){if(l.k%4===0&&(n(`Dressing the players: ${a.teams[l.team].name}`),await th(),this.dead))return;let c=l.gk?this.gk[l.team]:this.kits[l.team],h=eo(l.src||l,l.gk,c),u=r.createPlayer(h,Tr({...c,boots:h.boots,boots2:h.boots2},l.name,l.num,r.clothAO));this.scene.add(u.root),this.models.push(u),l.model=u,this.scene.add(u.tag=$v(c,l.num))}let o={shirt:"#111827",trim:"#facc15",shorts:"#111827",socks:"#111827",pattern:""};this.ref=r.createPlayer({skin:0,tint:[.95,.88,.82],hair:"short04",hairColor:"#2b1b12",beard:0,trim:o.trim,scale:1.02,shape:{}},Tr(o,"","",r.clothAO)),this.scene.add(this.ref.root),this.refS={x:-6,z:-8,yaw:0,v:0},this.cardMesh=new Mt(new Ie(.11,.16),new we({color:"#ffd21f",side:fe})),this.cardMesh.visible=!1,this.scene.add(this.cardMesh),this.ring=new Mt(new gr(.42,.54,40),new we({color:"#facc15",transparent:!0,opacity:.95,depthWrite:!1,side:fe})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.02,this.ring.visible=!1,this.scene.add(this.ring),this.ring2=new Mt(new gr(.5,.58,40),new we({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1})),this.ring2.rotation.x=-Math.PI/2,this.arrow=new Mt(new La(.16,.3,4),new we({color:"#facc15"})),this.arrow.rotation.x=Math.PI,this.aimDot=new Mt(new jn(.17,16,12),new we({color:"#facc15",transparent:!0,opacity:.85,depthTest:!1}));for(let l of[this.ring2,this.arrow,this.aimDot])l.visible=!1,this.scene.add(l);if(e.side!=null&&(a.control={team:e.side,player:a.teams[e.side].players[9],x:0,z:0,sprint:!1}),this.ballQ=new vn,this.ballV=new I,this.sound=new ao,this.actors=[...this.models,this.ref],this.stadium.air.onThunder=()=>this.sound.thunder(),this.skyT=30,this.bind(),this.apply(),this.resize(),n("Kick-off"),this.camera.position.copy(this.camP),this.tick(.001,!0),await i.compileAsync?.(this.scene,this.camera).catch(()=>{}),this.$(".txg-load").remove(),this.$(".txg-ctl").inert=!1,this.set.tour&&!e.test?this.startTour():this.opening(),this.last=performance.now(),!e.test){let l={high:0,low:5}[this.set.quality]??Pd.get();l&&this.quality(l),this.loop()}}opening(){this.sound.whistle(1),this.say("Kick-off. "+(this.cfg.side==null?"Sit back and watch, or press 4x to speed up.":"You control the player with the yellow ring."))}loop=()=>{if(this.dead)return;this.raf=requestAnimationFrame(this.loop);let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,!document.hidden&&(this.tick(e),this.adapt(e))};adapt(t){if(this.ft=(this.ft??.0166)*.95+t*.05,this.adaptT=(this.adaptT||0)+t,this.adaptT<1.5||(this.adaptT=0,this.$(".txg-fps").textContent=`${Math.round(1/this.ft)} fps`,this.set.quality!=="auto"))return;let e=yo.length-1,n=this.q??0,i=n;this.ft>.0203?i=Math.min(e,n+(this.ft>.03?2:1)):this.ft<.0178&&n>0&&(this.calm=(this.calm||0)+1)>4&&(i=n-1,this.calm=0),this.ft>.0178&&(this.calm=0),i!==n&&(this.quality(i),Pd.set(i))}quality(t){let[e,n,i,,r]=yo[this.q=t],a=this.stadium.sun.shadow;this.ratio=Math.min(window.devicePixelRatio||1,e),this.renderer.setPixelRatio(this.ratio),a.mapSize.x!==n&&(a.mapSize.set(n,n),a.map?.dispose(),a.map=null),this.post.on=!!r&&this.set.fx,this.shadowEvery=i,this.renderer.shadowMap.autoUpdate=i===1,this.renderer.shadowMap.needsUpdate=!0}tick(t,e){let n=this.match,i=!this.paused&&!this.replay&&!this.intro,r=0;if(i){this.input(),this.acc+=t*this.speed;let f=this.speed>1?14:4;for(;this.acc>=Nt&&r<f&&n.phase!=="stopped";)n.step(),this.acc-=Nt,r++,this.consume();r===f&&(this.acc=0)}if(this.replay){this.drawReplay(t);return}let a=xe(this.acc/Nt,0,1),o=n.ball,l=Lr(o.px??o.x,o.x,a),c=Lr(o.py??o.y,o.y,a),h=Lr(o.pz??o.z,o.z,a),u=i?t*this.speed:this.intro&&!this.paused?t:0;i&&this.weather(t);for(let f of n.all)this.pose(f,a,u,l,h);this.poseRef(u,l,h);let d=this.ballV.set(l-(this.bx??l),c-(this.by??c),h-(this.bz??h));if(d.length()<3){let f=Math.hypot(d.x,d.z);if(f>1e-4){let g=new vn().setFromAxisAngle(new I(d.z/f,0,-d.x/f),f/.11);this.stadium.ball.quaternion.premultiply(g)}}this.bx=l,this.by=c,this.bz=h,this.intro&&!this.paused&&this.tourMove(t),this.intro||this.cameraMove(e?9:t,l,c,h),this.stadium.excite=this.intro?.5:n.phase==="over"?.6:this.goalT>0?1:xe(.1+(Math.abs(l)-25)/50,.1,.55)+(o.shot?.35:0),this.goalT=Math.max(0,(this.goalT||0)-u),this.stadium.update(t,this.tmpB?this.tmpB.set(l,c,h):this.tmpB=new I(l,c,h),{x:xe(this.camT.x,-36,36),z:xe(this.camT.z*.6,-14,14)},this.camera,this.actors),this.lods();for(let f of n.all){let g=f.model.tag;g.visible=this.cam==="top",g.position.set(f.model.root.position.x,2.2,f.model.root.position.z)}this.marks(),this.shadowEvery>1&&(this.fr=(this.fr||0)+1)%this.shadowEvery===0&&(this.renderer.shadowMap.needsUpdate=!0),i&&this.record(u),this.sound.crowd(this.stadium.u.uExcite.value,t,this.stadium.air.rain),this.portrait&&this.takePortrait(t),this.cardT>0&&(this.cardT-=u)<=0&&(this.$(".txg-goal").classList.remove("on"),this.speed<=2&&!this.cfg.test&&this.set.replay&&this.startReplay()),this.post.render(this.scene,this.camera,this.close=(this.close||0)+((this.cine?.on||this.intro?.i>0?1:0)-(this.close||0))*Math.min(1,t*5),this.stadium.air.lamps),this.hudT=(this.hudT||0)+t,(this.hudT>.1||e)&&(this.hudT=0,this.hud())}pose(t,e,n,i,r){let a=t.model,o=Lr(t.px_,t.x,e),l=Lr(t.pz_,t.z,e),c=vo(t.pyaw??t.yaw,t.yaw,e),h=Math.hypot(t.vx,t.vz);a.root.position.set(o,0,l),a.root.rotation.y=Math.PI/2-c;let u=t.pph+((t.ph-t.pph+1.5)%1-.5)*e;u-=Math.floor(u);let d=t.dive,f=this.match,g=null;if(d){let x=d.t/Math.max(d.T,.15);g={k:d.flat?0:x<1?x:1+xe((d.t-d.T)/.4,0,1),side:-Math.sign(d.dz)*Math.sign(Math.cos(c)||1),h:xe(d.h/2.4,0,1)},d.t>d.T+.75&&(g.out=xe((d.t-d.T-.75)/.5,0,1)),d.flat&&(g=null)}let p=f.phase==="dead"&&f.dead.scorer&&!f.dead.placed&&t.team===f.dead.scorer.team,m=f.phase==="dead"&&f.dead.type==="throw"&&f.dead.taker===t&&Math.hypot(t.x-f.dead.x,t.z-f.dead.z)<.9;a.update({x:o,z:l,yaw:a.root.rotation.y,phase:u,floor:!!t.slide||t.down,tackle:t.tk?t.tk.t+e*Nt:0,ball:t.tk?this.local(a,i,this.match.ball.y,r,o,l):null,stumble:t.stumT>=0?(t.stumT+=n)+.001:0,speed:d||t.slide?0:h,moveYaw:h>.6?-Qc(Math.atan2(t.vz,t.vx)-c):0,look:-Qc(Math.atan2(r-l,i-o)-c),lookDown:f.ball.owner===t&&!t.hands?.28:.04,dt:n,accel:t.acc||0,turn:(t.turn||0)/Nt,ready:t.gk&&Math.abs(i-o)<34&&!d?.75:t.team!==(f.ball.owner?.team??-1)&&f.ball.owner&&Math.hypot(i-o,r-l)<5?.5:0,dive:g,arms:p?1.15:m?2.7:t.hands?0:t.catchT>0?2.5:0,hold:t.hands||m}),t.catchT>0&&(t.catchT-=n),t.stumT>1&&(t.stumT=void 0)}local(t,e,n,i,r,a){let o=Math.cos(t.root.rotation.y),l=Math.sin(t.root.rotation.y),c=e-r,h=i-a,u=t.scale;return[(o*c-l*h)/u,n/u,(l*c+o*h)/u]}poseRef(t,e,n){let i=this.refS,r=this.match.dead,a=this.match.phase==="dead"&&r.card&&!r.placed?r.by:null;a&&(e=a.x,n=a.z);let o=a?e+(i.x<e?-1.5:1.5):xe(e*.86-7,-44,44),l=a?n+.7:xe(n*.55-9,-26,26),c=o-i.x,h=l-i.z,u=Math.hypot(c,h),d=a?Math.min(7.5,u*2.2):u>2.5?Math.min(6.4,u*.7):0;i.v+=xe(d-i.v,-6*t,5*t),u>.1&&(i.x+=c/u*i.v*t,i.z+=h/u*i.v*t);for(let p of this.match.all){let m=i.x-p.x,x=i.z-p.z,v=Math.hypot(m,x);v<.75&&v>0&&(i.x=p.x+m/v*.75,i.z=p.z+x/v*.75)}let f=i.v>1.2?Math.atan2(h,c):Math.atan2(n-i.z,e-i.x);i.yaw=vo(i.yaw,f,Math.min(1,t*6)),this.ref.root.position.set(i.x,0,i.z),this.ref.root.rotation.y=Math.PI/2-i.yaw,this.ref.update({speed:i.v,moveYaw:0,look:-Qc(Math.atan2(n-i.z,e-i.x)-i.yaw),dt:t,armUp:this.up=xe((this.up||0)+(a&&r.t>1.1?4:-4)*t,0,1)});let g=this.cardMesh;if(g.visible=this.up>.4,g.visible){r.card&&g.material.color.set(r.card==="red"||r.card==="second"&&r.t>2.3?"#e3132b":"#ffd21f");let p=this.ref.pose,m=Ji.b.handR*3;g.position.set(p.p[m],p.p[m+1]+.2,p.p[m+2]+.03).applyMatrix4(this.ref.root.matrixWorld),g.quaternion.copy(this.camera.quaternion)}}lods(){let t=this.camera.position,e=26/this.camera.fov;this.models.map(i=>[i,i.root.position.distanceTo(t)/e]).sort((i,r)=>i[1]-r[1]).forEach(([i,r],a)=>i.setLod(r<24&&a<yo[this.q??0][3]?0:1)),this.ref.setLod(1)}scorer(t){let e=this.match,n=t.p,i=t.own,r=Ki(n,e.score[1-n.team]),a=this.$(".txg-goal");this.cine={kind:"goal",p:n,t:0,end:5},this.$(".txg-view").classList.add("cine"),a.classList.remove("on"),a.style.cssText=`--c:${this.colours[n.team]};--ct:${ln(this.colours[n.team])}`,a.innerHTML=`<div class="gc-c"><b>${n.ovr}</b><small>${ht(n.pos||n.label)}</small><canvas width="300" height="370"></canvas></div><div class="gc-t"><em>${i?"Own goal":"Goal"}, ${t.min}'</em><strong>${ht(n.name)}</strong><span>${ht(e.teams[n.team].name)}</span><dl><div><dt>Match rating</dt><dd>${r.toFixed(1)}</dd></div>${i?"":`<div><dt>Goals today</dt><dd>${n.st.goals}</dd></div><div><dt>Shots</dt><dd>${n.st.shots}</dd></div>`}</dl>${t.assist?`<p>Assist: <b>${ht(t.assist.name)}</b></p>`:""}</div>`,this.portrait={p:n,canvas:a.querySelector("canvas"),wait:1}}booked(t){let e=this.$(".txg-book"),n=t.card!=="yellow";this.cine={kind:"card",p:t.p,t:0,end:3.5},e.classList.remove("on"),e.innerHTML=`<i class="${n?"red":""}"></i><div><em>${{yellow:"Yellow card",second:"Second yellow, sent off",red:"Red card, sent off"}[t.card]}</em><strong>${ht(t.p.name)}</strong></div>`,setTimeout(()=>!this.dead&&e.classList.add("on"),900/this.speed),setTimeout(()=>e.classList.remove("on"),4600/this.speed)}takePortrait(t){let e=this.portrait;(e.wait-=t*this.speed)>0||(this.portrait=null,this.shootPortrait(e.p,e.canvas),this.$(".txg-goal").classList.add("on"),this.cardT=4.3)}shootPortrait(t,e){t.model.root.updateMatrixWorld(!0);let n=t.model,i=n.root.rotation.y,r=Ji.b.head*3,a=n.pose.p,o=new I(a[r],a[r+1]+.06,a[r+2]+.04).applyMatrix4(n.root.matrixWorld),l=this.pc||(this.pc=new Se(16,this.camera.aspect,.3,300)),c=3.1,h=this.renderer.domElement,u=e.getContext("2d"),d=h.height,f=d*300/370,g=this.scene.background;l.aspect=this.camera.aspect,l.updateProjectionMatrix(),l.position.set(o.x+Math.sin(i-.3)*c,o.y+.05,o.z+Math.cos(i-.3)*c),l.lookAt(o.x,o.y-.1,o.z),n.setLod(0),l.layers.set(5),n.root.traverse(p=>p.layers.enable(5)),this.scene.traverse(p=>p.isLight&&p.layers.enable(5)),this.scene.background=new At(this.colours[t.team]).lerp(new At("#27315c"),.45),this.renderer.render(this.scene,l),this.scene.background=g,n.root.traverse(p=>p.layers.disable(5)),u.drawImage(h,(h.width-f)/2,0,f,d,0,0,300,370)}endCine(){this.cine=null,this.$(".txg-view").classList.remove("cine"),this.match?.all.forEach(t=>t.model&&(t.model.root.visible=!0))}cineMove(t){let e=this.cine;if(!e)return!1;e.t+=t*this.speed;let n=this.match.dead;if(e.t>e.end||this.speed>2||this.match.phase!=="dead"||n.placed||this.cam==="top"||this.cam==="free")return this.endCine(),this.snap(),!0;if(e.t<(e.kind==="goal"?.8:.7))return!1;let i=e.p.model.root.position,r=this.camera,a=!e.on;e.on=!0;let o,l,c,h,u,d,f;if(e.kind==="goal"){let p=(e.yaw=vo(e.yaw??e.p.yaw,e.p.yaw,Math.min(1,t*2)))+.45;o=i.x+Math.cos(p)*5,c=i.z+Math.sin(p)*5,l=1.5,h=i.x-Math.sin(p)*.8,u=1.2,d=i.z+Math.cos(p)*.8,f=32}else{let p=this.refS;a&&Math.hypot(p.x-i.x,p.z-i.z)>4&&(p.x=i.x+4*(Math.sign(p.x-i.x)||1),p.z=i.z+.7);let m=i.x+xe(p.x-i.x,-1.6,1.6)/2,x=i.z;o=m+.6,c=x+5.6,l=1.75,h=m,u=1.4,d=x,f=34}this.$(".txg-view").classList.add("cine");for(let p of this.match.all)if(p!==e.p){let m=p.model.root.position;p.model.root.visible=!((m.x-o)**2+(m.z-c)**2<6||e.kind==="card"&&m.z>Math.max(i.z,this.refS.z)+.5&&Math.abs(m.x-h)<3.4&&m.z<c+1)}let g=a?1:1-Math.exp(-t*6);return this.camP.lerp(this.tP.set(o,l,c),g),this.camT.lerp(this.tT.set(h,u,d),g),r.position.copy(this.camP),r.lookAt(this.camT),r.fov=this.fov=f,r.updateProjectionMatrix(),!0}cameraMove(t,e,n,i){if(t<9&&this.cineMove(t))return;let r=this.match,a=this.cam,o=1-Math.exp(-t*(a==="close"?3.2:2.6)),l=this.tP||(this.tP=new I),c=this.tT||(this.tT=new I),h=24,u=xe(r.ball.vx*.25,-5,5),d=xe((Math.abs(e)-26)/18,0,1);if(a==="tv"||a==="play"){let p=a==="play"?1:0;c.set(xe(e+u,-40,40),.6,i*.55-1),l.set(xe(e*.86+u*.5,-38,38),17.5-p,61),h=(p?16:16.5)-d*2}else if(a==="close")c.set(xe(e+u,-50,50),1,i*.94),l.set(xe(e*.95,-46,46),6.4,xe(i+21,12,41)),h=27;else if(a==="player"){let p=this.follow(),m=p.model.root.position,x=this.camYaw=vo(this.camYaw??p.yaw,Math.atan2(i-m.z,e-m.x),Math.min(1,t*1.6));l.set(m.x-Math.cos(x)*6.2,2.7,m.z-Math.sin(x)*6.2),c.set(m.x+Math.cos(x)*7,1.1,m.z+Math.sin(x)*7),h=48}else if(a==="top")c.set(e*.25,0,i*.1),l.set(e*.25,92,i*.1+9),h=43;else if(a==="free"){let p=this.freeCam||(this.freeCam={a:.6,e:.35,d:26});c.set(e,.8,i),l.set(e+Math.sin(p.a)*Math.cos(p.e)*p.d,.8+Math.sin(p.e)*p.d,i+Math.cos(p.a)*Math.cos(p.e)*p.d),h=34}this.camP.lerp(l,o),this.camT.lerp(c,Math.min(1,o*1.25)),this.fov+=(h-this.fov)*o;let f=this.camera;f.position.copy(this.camP),f.lookAt(this.camT);let g=f.aspect<1.2?1.2/f.aspect:1;Math.abs(f.fov-this.fov*g)>.01&&(f.fov=Math.min(75,this.fov*g),f.updateProjectionMatrix())}follow(){let t=this.match;return t.control?.player?t.control.player:(t.ball.owner&&(this.fol=t.ball.owner),this.fol||t.teams[0].players[9])}snap(){this.cameraMove(9,this.match.ball.x,.1,this.match.ball.z)}consume(){let t=this.match,e=Ji.clips;for(let n of t.outbox){let i=n.p?.model;if(n.type==="act"){let r=n.foot==="L"?"L":"",a=(o,l)=>{let c=e[o+r],h=c.contact/c.fps,u=1.25;i.play(o+r,{from:Math.max(0,h-n.c*u),to:h+l,rate:u,fadeIn:Math.min(.09,n.c*.6),fadeOut:.22})};n.kind==="pass"?a("kickD",.16):n.kind==="long"||n.kind==="punt"?a("kickE",.3):n.kind==="shot"?a("kickF",.36):n.kind==="throwin"||n.kind==="throw"?i.play("throw",{from:.35,to:1,rate:1.3,fadeIn:.1}):n.kind==="jump"?i.play("jump",{from:.52,to:1.05,rate:1.25,fadeIn:.1,fadeOut:.3}):n.kind==="slide"?i.play("slide",{from:.3,to:.83,rate:1.7,fadeIn:.12,hold:.32,next:["slideup",{rate:1.05,fadeIn:.05,fadeOut:.2}]}):n.kind==="stumble"?n.p.stumT=0:n.kind==="fall"?i.play("fall",{from:.95,to:1.55,rate:1.5,fadeIn:.16,hold:.45,next:["getup",{rate:1.6,fadeIn:.08,fadeOut:.25}]}):n.kind==="catch"?n.p.catchT=.5:n.kind==="feint"&&(i.sway=.3*(Math.sign(Math.sin((n.p.move?.dir??0)-n.p.yaw))||1))}else n.type==="beaten"?i.play("hit",{rate:.9,fadeIn:.1,fadeOut:.25}):n.type==="kick"?this.sound.kick(n.v):n.type==="net"?(this.stadium.netHit(n),this.sound.net()):n.type==="cut"?(this.wipe(),this.cutNow=!0):this.story(n)}if(t.outbox.length=0,this.cutNow){this.cutNow=!1;for(let n of t.all)n.model.stop(.01);this.snap()}}finished(){this.dead||(this.cfg.onEnd?.(this.match,this),this.fullTime())}weather(t){let e=this.stadium.air,n={day:.7,sunset:.95}[this.cfg.time]||0;if(e.tod={day:0,sunset:1}[this.cfg.time]??2,e.tod+=n*xe(this.match.live/this.match.playTime,0,1),this.cfg.weather!=="auto"||(this.skyT-=t)>0)return;this.skyT=45+Math.random()*30;let i=["clear","cloudy","light","heavy"],r=this.skyI||0;this.skyI=r===0?1:r===3?2:r+(Math.random()<.6?1:-1),e.set(i[this.skyI])}setSky(t){this.cfg.weather=t,Gs[t]?this.stadium.air.set(t):this.skyT=0}wipe(){let t=this.$(".txg-wipe");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}say(t,e=""){let n=this.$(".txg-feed"),i=document.createElement("div");for(i.className=e,i.innerHTML=t,n.prepend(i);n.children.length>3;)n.lastChild.remove();setTimeout(()=>i.remove(),7e3)}story(t){let e=this.match,n=o=>ht(e.teams[o].name),i=o=>`<b>${ht(o.name)}</b>`,r=`<i>${t.min}'</i> `,a=o=>Math.round(o*100)+"%";t.type==="goal"?(this.goalT=6,this.clipT=.75,this.goalAt=this.clock||0,this.goalSd=Math.sign(e.ball.x)||1,this.goalE=t,this.sound.goal(),this.banner(t),this.scorer(t),this.say(`${r}<b>GOAL!</b> ${t.own?`Own goal by ${i(t.p)}`:i(t.p)}, ${n(t.team)}. ${t.score[0]}-${t.score[1]}.${t.shot?` A chance like that goes in ${a(t.shot.xg)} of the time.`:""}`,"goal")):t.type==="save"?(this.sound.ooh(),this.say(`${r}${i(t.p)} ${t.hold?"holds":"saves"} from ${i(t.shot.p)} (${a(t.shot.xg)} chance).`)):t.type==="post"?(this.sound.post(),this.say(`${r}Off the woodwork!`)):t.type==="shot"?setTimeout(()=>{t.shot.res==="off"&&!this.dead&&(this.sound.ooh(),this.say(`${r}${i(t.p)} misses from ${Math.round(t.d)} m (${a(t.xg)} chance).`))},1300/this.speed):t.type==="tackle"?Math.random()<.5&&this.say(`${r}${i(t.p)} wins the ball from ${i(t.on)}.`):t.type==="foul"?(this.sound.whistle(.4),t.card&&t.p.team&&this.sound.boo(),this.say(`${r}${t.pen?"<b>Penalty!</b> ":""}Foul by ${i(t.p)} on ${i(t.on)}.${t.card?` <span class="card ${t.card==="yellow"?"":"red"}"></span> ${{yellow:"Yellow card.",second:"Second yellow card. He is sent off!",red:"Red card!"}[t.card]}`:""}`),t.card&&this.booked(t)):t.type==="offside"?(this.sound.whistle(.4),this.say(`${r}Offside, ${i(t.p)}.`)):t.type==="corner"?this.say(`${r}Corner to ${n(t.team)}.`):t.type==="half"?(this.sound.whistle(2),this.say(`Half-time: ${n(0)} ${e.score[0]}-${e.score[1]} ${n(1)}. The teams change ends.`),this.$(".txg-flash").classList.remove("goal"),this.flash("HALF-TIME",`${e.score[0]} - ${e.score[1]}`)):t.type==="full"&&(this.sound.whistle(3),this.$(".txg-flash").classList.remove("goal"),this.flash("FULL-TIME",`${e.score[0]} - ${e.score[1]}`),setTimeout(()=>this.finished(),this.cfg.test?0:2600))}banner(t){this.$(".txg-flash").classList.add("goal"),this.flash(t.own?"OWN GOAL":"GOAL",`${ht(t.p.name)} ${t.min}'`,this.colours[t.team])}flash(t,e,n){let i=this.$(".txg-flash");i.innerHTML=`<strong>${t}</strong><span>${e}</span>`,i.style.setProperty("--c",n||"#ffe04a"),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}hud(){let t=this.match,e=this.$;e(".txg-s0").textContent=t.score[0],e(".txg-s1").textContent=t.score[1],e(".txg-min").textContent=t.phase==="over"?"FT":`${Math.max(1,t.minute)}'`;let n=t.control?.player||t.ball.owner;if(n&&(n!==this.card||n.st.yellow!==this.cardY)){this.card=n,this.cardY=n.st.yellow;let f=n.src||n,g=f.face||[],p=n.gk,m=p?["DIV","HAN","KIC","REF","SPD","POS"]:["PAC","SHO","PAS","DRI","DEF","PHY"];e(".txg-card").innerHTML=`<div class="ov" style="--c:${this.colours[n.team]};--ct:${ln(this.colours[n.team])}">${n.ovr}<small>${n.label}</small></div><div><b>${ht(n.name)}</b>${"<s></s>".repeat(n.st.yellow&&!n.out?1:0)}<div class="six">${m.map((x,v)=>`<span>${x}<b>${g[v]??"-"}</b></span>`).join("")}</div></div>`}if(t.control){let f=this.attacking(),g=e("[data-a]");g.hidden===f&&(g.hidden=!f,e("[data-d]").hidden=f),t.control.setPiece&&!this.spSaid&&(this.spSaid=!0,this.say(`${t.control.setPiece==="penalty"?"Penalty":"Free kick"}: aim with W and S, hold K for power, let go to shoot.`)),t.control.setPiece||(this.spSaid=!1)}n&&(e(".txg-sta").style.width=`${Math.round(n.sta*100)}%`),["h","a"].forEach((f,g)=>{let p=t.teams[g].stats.red,m=e(`.txg-rc.${f}`);+m.dataset.n!==p&&(m.dataset.n=p,m.innerHTML="<s></s>".repeat(p))});let i=t.teams.map(f=>f.stats.red),r=this.cfg.lam.map((f,g)=>f*.8**i[g]*1.35**i[1-g]),a=Ys(r,t.score,xe(t.live/t.playTime,0,1),this.cfg.probs);["h","d","a"].forEach((f,g)=>{let p=e(`.txg-odds .${f}`);p.style.flexGrow=Math.max(a[g],.02),p.textContent=a[g]>.09?Math.round(a[g]*100)+"%":""});let o=e(".txg-radar"),l=o.getContext("2d"),c=o.width,h=o.height,u=f=>(f+52.5+2)/(2*52.5+4)*c,d=f=>(f+34+2)/72*h;l.clearRect(0,0,c,h),l.fillStyle="rgba(30,39,70,.72)",l.fillRect(0,0,c,h),l.strokeStyle="rgba(255,255,255,.45)",l.lineWidth=1.5,l.strokeRect(u(-52.5),d(-34),u(52.5)-u(-52.5),d(34)-d(-34)),l.beginPath(),l.moveTo(u(0),d(-34)),l.lineTo(u(0),d(34)),l.stroke(),l.beginPath(),l.arc(u(0),d(0),9.15/(2*52.5+4)*c,0,7),l.stroke();for(let f of[-1,1])l.strokeRect(u(f>0?52.5-16.5:-52.5),d(-20.16),u(16.5)-u(0),d(20.16)-d(-20.16));for(let f of t.all)f.out||(l.beginPath(),l.arc(u(f.x),d(f.z),f===t.control?.player?7:5,0,7),l.fillStyle=f.gk?this.gk[f.team].shirt:this.colours[f.team],l.fill(),l.strokeStyle=f===t.control?.player?"#facc15":"rgba(255,255,255,.85)",l.lineWidth=f===t.control?.player?3:1.2,l.stroke());l.beginPath(),l.arc(u(t.ball.x),d(t.ball.z),3.6,0,7),l.fillStyle="#fff",l.fill(),l.strokeStyle="#000",l.lineWidth=1,l.stroke()}bind(){let t=this.root,e=(o,l,c,h)=>{o.addEventListener(l,c,h),(this.offs=this.offs||[]).push(()=>o.removeEventListener(l,c,h))};e(window,"resize",()=>this.resize()),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.$(".txg-view")),e(document,"fullscreenchange",()=>setTimeout(()=>this.resize(),60));let n=o=>/INPUT|SELECT|TEXTAREA/.test(o.target.tagName)&&o.target.type!=="range",i=/^(Arrow|Space|Key[WASDJKLIUEQP]|Shift|Escape|Tab)/;e(window,"keydown",o=>{if(!(n(o)||!t.isConnected||t.offsetParent===null)){if(i.test(o.code)&&o.code!=="Escape"&&o.preventDefault(),this.replay){this.endReplay();return}if(this.intro){o.repeat||this.endTour();return}o.repeat||(this.keys[o.code]=!0,o.code==="KeyP"&&this.toggle(),o.code==="Tab"&&this.showStats(),this.match.control&&xo[o.code]&&this.press(xo[o.code]))}}),e(window,"keyup",o=>{this.keys[o.code]=!1,xo[o.code]&&this.letGo(xo[o.code])}),e(window,"blur",()=>{this.keys={},this.held=null}),e(this.$("[data-camsel]"),"change",o=>{let l=o.target.value;Pr("cam",l),this.setCam(l==="tv"&&this.match.control?"play":l),o.target.blur()}),e(this.$("[data-sky]"),"change",o=>{this.setSky(o.target.value),o.target.blur()}),e(this.$("[data-help]"),"click",()=>this.help()),t.querySelectorAll("[data-spd]").forEach(o=>e(o,"click",()=>{this.speed=+o.dataset.spd,t.querySelectorAll("[data-spd]").forEach(l=>l.classList.toggle("on",l===o))})),e(this.$(".txg-pause"),"click",()=>this.toggle()),e(this.$("[data-stats]"),"click",()=>this.showStats()),e(this.$(".txg-skip"),"click",()=>this.skip()),e(this.$(".txg-mute"),"click",o=>{let l=this.sound.toggle();Pr("sound",!l),o.currentTarget.textContent=l?"Sound off":"Sound on"}),e(this.$(".txg-full"),"click",()=>document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?.()),e(this.$(".txg-exit"),"click",()=>{document.fullscreenElement&&document.exitFullscreen(),this.cfg.onExit?.()});let r=this.$(".txg-view"),a=null;e(r,"pointerdown",o=>{if(this.replay){this.endReplay();return}if(this.intro){this.endTour();return}this.cam==="free"&&(a=[o.clientX,o.clientY])}),e(window,"pointermove",o=>{if(!a)return;let l=this.freeCam;l.a-=(o.clientX-a[0])*.006,l.e=xe(l.e+(o.clientY-a[1])*.005,.06,1.45),a=[o.clientX,o.clientY]}),e(window,"pointerup",()=>a=null),e(r,"wheel",o=>{this.cam==="free"&&(o.preventDefault(),this.freeCam.d=xe(this.freeCam.d*(1+Math.sign(o.deltaY)*.1),5,70))},{passive:!1}),this.setCam(this.cam)}setCam(t){this.cam=t,this.$("[data-camsel]").value=t==="play"?"tv":t,this.endCine(),this.match&&this.snap()}help(t="keys"){let e=this.paused;e||this.toggle(),go(t,()=>{this.dead||(!e&&this.paused&&this.toggle(),this.apply())})}apply(){let t=this.set=Ws(),e=this.$,n=(i,r)=>e(i)?.classList.toggle("off",!r);n(".txg-help",t.hints),n(".txg-radar",t.map),n(".txg-feed",t.feed),this.sound.muted===t.sound&&(this.sound.toggle(),e(".txg-mute").textContent=t.sound?"Sound on":"Sound off"),this.quality(t.quality==="auto"?this.q??0:{high:0,low:5}[t.quality])}toggle(){this.paused=!this.paused,this.$(".txg-pause").textContent=this.paused?"Resume":"Pause"}attacking(){let t=this.match,e=t.ball,n=t.control.team;return!!t.control.setPiece||(e.owner?e.owner.team===n:e.target?e.target.team===n:e.last?.team===n)}press(t){let e=this.match.control;if(t==="switch"){this.match.switchPlayer();return}if(this.attacking()){t==="skill"?e.skill=!0:this.held={k:t,t:performance.now()};return}t==="shoot"?e.tackle=!0:t==="lob"?e.slide=!0:t==="skill"&&(e.tackle=!0)}power(){return this.held?xe((performance.now()-this.held.t)/850,.05,1):0}letGo(t){let e=this.match?.control,n=this.held;if(!e||!n||n.k!==t)return;let i=this.power();this.held=null,t==="shoot"||t==="finesse"?e.shot={power:i,how:t==="finesse"?"finesse":"power"}:e.kick={kind:t,power:Math.max(0,i-.15)/.85}}input(){let t=this.match.control;if(!t)return;let e=this.keys,n=(e.ArrowRight||e.KeyD?1:0)-(e.ArrowLeft||e.KeyA?1:0),i=(e.ArrowDown||e.KeyS?1:0)-(e.ArrowUp||e.KeyW?1:0),r=e.ShiftLeft||e.ShiftRight,a=e.KeyJ,o=e.KeyI,l=navigator.getGamepads?.()[0];if(l){Math.hypot(l.axes[0],l.axes[1])>.22&&(n=l.axes[0],i=l.axes[1]);let h=this.pad=this.pad||{};for(let[u,d]of[[0,"pass"],[1,"shoot"],[2,"lob"],[3,"through"],[5,"finesse"],[4,"switch"],[11,"skill"]]){let f=!!l.buttons[u]?.pressed;f&&!h[u]?this.press(d):!f&&h[u]&&this.letGo(d),h[u]=f}r=r||l.buttons[7]?.pressed,a=a||l.buttons[0]?.pressed,o=o||l.buttons[5]?.pressed}if(this.cam==="player"){let h=t.player,u=this.camYaw??h.yaw,d=-i,f=n;n=Math.cos(u)*d-Math.sin(u)*f,i=Math.sin(u)*d+Math.cos(u)*f}let c=this.attacking();c||(this.held=null),this.held&&performance.now()-this.held.t>1150&&this.letGo(this.held.k),t.x=n,t.z=i,t.sprint=!!r,t.contain=!c&&!!a,t.second=!c&&!!o,t.held=this.held?.k,t.heldPower=Math.max(0,this.power()-.15)/.85}marks(){let t=this.match,e=t.control,n=!!e&&!!e.player&&!this.cine?.on&&(t.phase==="live"||e.setPiece);if(this.ring.visible=this.arrow.visible=n,this.ring2.visible=this.aimDot.visible=!1,Wv(this,n),!n)return;let i=e.player.model.root.position;if(this.ring.position.set(i.x,.02,i.z),this.arrow.position.set(i.x,2.25,i.z),this.held&&(this.held.k==="shoot"||this.held.k==="finesse")){let a=t.teams[e.team],o=e.setPiece?{tz:(Math.abs(e.z)>.15?Math.sign(e.z):0)*3.66*(.55+.32*Math.min(1,Math.abs(e.z))),ty:.3+this.power()*2}:t.shotAim(e.player,a,{power:this.power(),how:this.held.k});this.aimDot.visible=Math.abs(i.x-a.side*52.5)<40,this.aimDot.position.set(a.side*(52.5-.1),o.ty,o.tz)}else if(e.aim&&this.attacking()){let a=e.aim.model.root.position;this.ring2.visible=!0,this.ring2.position.set(a.x,.02,a.z)}}showStats(){let t=this.$(".txg-stats");if(t.hidden){this.wasPaused=this.paused,this.paused||this.toggle(),t.hidden=!1;let n=this.cfg.clubs;t.innerHTML=`<div class="rep"><header><h2>${ht(n[0])} ${this.match.score[0]}-${this.match.score[1]} ${ht(n[1])}, ${Math.max(1,this.match.minute)}'</h2><button data-x>Back to the match</button></header><div class="live"><section class="card"><div class="key"><span style="--c:${ho}">${ht(n[0])}</span><span style="--c:${uo}">${ht(n[1])}</span></div>${mo(this.match)}</section><section class="card"><div class="stt"></div><div class="ppg"></div></section></div></div>`;let i=t.querySelector(".ppg");fo(t.querySelector(".stt"),this.match,n,(r,a)=>po(i,this.match,n,r,a)),Zi(t),t.querySelector("[data-x]").onclick=()=>this.showStats(),t.querySelector("[data-x]").focus()}else t.hidden=!0,t.innerHTML="",!this.wasPaused&&this.paused&&this.toggle()}skip(){this.match.phase!=="over"&&(this.endReplay(),this.endTour(),this.match.control=null,this.match.finish(),this.match.emit("skipped"),this.match.outbox.length=0,this.hud(),this.finished())}resize(){let t=this.$(".txg-view");if(!t||!this.renderer)return;let e=Math.max(320,t.clientWidth),n=Math.max(200,t.clientHeight);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.fov+=.001}dispose(){this.dead=!0,cancelAnimationFrame(this.raf),this.offs?.forEach(t=>t()),this.ro?.disconnect(),this.sound?.stop(),this.models?.forEach(t=>t.dispose()),this.ref?.dispose(),this.post?.dispose(),this.scene?.traverse(t=>{t.geometry?.dispose?.(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose?.(),e.dispose?.()})}),this.renderer?.dispose(),this.renderer?.forceContextLoss?.(),this.root.innerHTML=""}};Object.assign(Dr.prototype,Ad);function $v(s,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=parseInt(s.shirt.slice(1,3),16)*.3+parseInt(s.shirt.slice(3,5),16)*.59+parseInt(s.shirt.slice(5,7),16)*.11>150;n.beginPath(),n.arc(48,48,43,0,7),n.fillStyle=s.shirt,n.fill(),n.lineWidth=6,n.strokeStyle=i?"#0f172a":"#ffffff",n.stroke(),n.fillStyle=i?"#0f172a":"#ffffff",n.font="800 48px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(t,48,51);let r=new Ln(e);r.colorSpace=be;let a=new Mt(new Ie(2.9,2.9),new we({map:r,transparent:!0,depthTest:!1,toneMapped:!1,fog:!1}));return a.rotation.x=-Math.PI/2,a.renderOrder=5,a.visible=!1,a}var th=()=>new Promise(s=>setTimeout(s,0)),Id=s=>{let t=[],e=Math.exp(-s);for(let n=0;n<9;n++)t.push(e),e*=s/(n+1);return t};function Ys(s,t,e,n){let i=(o,l)=>{let c=Id(Math.max(1e-4,s[0]*(1-l))),h=Id(Math.max(1e-4,s[1]*(1-l))),u=[0,0,0];for(let d=0;d<9;d++)for(let f=0;f<9;f++){let g=o[0]+d-o[1]-f;u[g>0?0:g<0?2:1]+=c[d]*h[f]}return u},r=i(t,e);if(n){let o=i([0,0],0);r=r.map((l,c)=>l*(n[c]/o[c])**(1-e))}let a=r[0]+r[1]+r[2];return r.map(o=>o/a)}function Xv(s){let t={"Your XI":"YOU","Man City":"MCI","Man United":"MUN","Aston Villa":"AVL","Crystal Palace":"CRY","Nott'm Forest":"NFO","Real Madrid":"RMA","Real Betis":"BET","Real Sociedad":"RSO","AC Milan":"MIL","Bayer Leverkusen":"B04","Borussia Dortmund":"BVB","Bayern M\xFCnchen":"FCB","Union Berlin":"FCU"},e=i=>ht(t[i]||i.replace(/^(FC|RC|SC|SV|CA|VfB|TSG|RB|1\. FC|1\. FSV)\s/,"").slice(0,3).toUpperCase()),n=(i,r)=>`<li><kbd>${i}</kbd>${r}</li>`;return`<div class="txg-view"><div class="txg-load"><b>${ht(s.clubs[0])} v ${ht(s.clubs[1])}</b><p>Starting</p></div><div class="txg-wipe"></div><div class="txg-tour"></div>
  <div class="txg-top"><div class="txg-score"><span class="tm h">${e(s.clubs[0])}<u class="txg-rc h" data-n="0"></u></span><b class="txg-s0">0</b><i>-</i><b class="txg-s1">0</b><span class="tm a"><u class="txg-rc a" data-n="0"></u>${e(s.clubs[1])}</span><em class="txg-min">1'</em></div><div class="txg-odds" title="Live chance: home win, draw, away win"><u class="h"></u><u class="d"></u><u class="a"></u></div></div>
  <div class="txg-feed" aria-live="polite"></div><div class="txg-flash"></div><div class="txg-goal"></div><div class="txg-book"></div><div class="txg-replay" hidden></div><div class="txg-ft"></div>
  <div class="txg-bl"><div class="txg-card"></div><div class="txg-bar" title="Energy left"><div class="txg-sta"></div></div></div><canvas class="txg-radar" width="320" height="216" aria-label="Map of the pitch"></canvas>
  ${s.side!=null?`<div class="txg-pow"><i></i></div><div class="txg-help"><div data-a><b>You have the ball</b><ul>${n("J","Pass")}${n("K","Shoot")}${n("I","Through ball")}${n("L","Long ball")}${n("E","Skill move")}${n("Shift","Sprint")}</ul></div><div data-d hidden><b>Win it back</b><ul>${n("K","Tackle")}${n("L","Slide")}${n("J","Hold: stay close")}${n("I","Hold: call help")}${n("Q","Change player")}${n("Shift","Sprint")}</ul></div></div>`:""}<div class="txg-stats" hidden></div></div>
  <div class="txg-ctl" inert><div><label>Camera <select data-camsel>${[["tv","TV"],["close","Pitchside"],["player","Behind the player"],["top","From above"],["free","Free (drag)"]].map(([i,r])=>`<option value="${i}">${r}</option>`).join("")}</select></label><label>Weather <select data-sky>${Object.entries(jc).map(([i,r])=>`<option value="${i}" ${i===(s.weather||"clear")?"selected":""}>${r}</option>`).join("")}</select></label><span role="group" aria-label="Speed">${[1,2,4].map(i=>`<button data-spd="${i}" class="${i===1?"on":""}">${i}x</button>`).join("")}</span></div><div><button class="txg-pause">Pause</button><button data-stats>Statistics</button><button class="txg-skip">Skip to end</button><button class="txg-mute">Sound on</button><button data-help>Settings</button><button class="txg-full">Full screen</button><button class="txg-exit">Leave match</button><span class="txg-fps" title="Frames per second"></span></div></div>`}var kr={c:.253,home:.198,slope:.055},nh=(s,t)=>{let e=s.filter(t);return e.reduce((n,i)=>n+i.r,0)/e.length};function Ld(s,t){let e=ni[t],n=s.map((i,r)=>({r:i.ovr+Math.min(0,Br(i,e.labels[r])),c:e.cats[r]}));return{att:nh(n,i=>i.c==="MID"||i.c==="FWD"),def:nh(n,i=>i.c==="DEF"||i.c==="GK"),ovr:nh(n,()=>!0)}}var sh=(s,t)=>[Math.exp(kr.c+kr.home+kr.slope*(s.att-t.def)),Math.exp(kr.c+kr.slope*(t.att-s.def))];function Dd(s,t=Math.random){let e=Math.exp(-s),n=0,i=t();for(;i>e;)n++,i*=t();return n}function kd(s,t=Math.random){let e=s.map(a=>({...a,w:0,d:0,l:0,gf:0,ga:0,pts:0})),n=[],i=(a,o,l)=>{a.gf+=o,a.ga+=l,o>l?(a.w++,a.pts+=3):o===l?(a.d++,a.pts++):a.l++};for(let a=0;a<e.length;a++)for(let o=0;o<e.length;o++)if(a!==o){let l=sh(e[a],e[o]),c=[Dd(l[0],t),Dd(l[1],t)];i(e[a],c[0],c[1]),i(e[o],c[1],c[0]),(!a||!o)&&n.push({home:!a,opp:e[a||o].name,gf:c[a?1:0],ga:c[a?0:1]})}for(let a=n.length-1;a>0;a--){let o=Math.floor(t()*(a+1));[n[a],n[o]]=[n[o],n[a]]}let r=[...e].sort((a,o)=>o.pts-a.pts||o.gf-o.ga-(a.gf-a.ga)||o.gf-a.gf);return{me:e[0],pos:r.indexOf(e[0])+1,table:r,games:n}}var ih={Easy:[3,!0],Normal:[1,!0],Hard:[0,!1]};function Ud(s,t,e){let n={league:"England",formation:"4-3-3",level:"Normal"},i=null,r=!1,a=()=>ni[n.formation],o=(y,_,T)=>`<button data-set="${y}" data-v="${_}" class="${_===T?"on":""}">${_}</button>`,l=()=>{i={xi:Array(11).fill(null)},s.innerHTML=`<div class="dr two"><section class="card"><h2>Build a team that never loses</h2><p class="lead">Spin the wheel, take one player from the club it lands on, and repeat until your team is full. Then see if it can go unbeaten.</p><h3>League</h3><div class="opts">${["England","Spain","Italy","Germany","All four"].map(y=>o("league",y,n.league)).join("")}</div><h3>Formation</h3><div class="opts">${Object.keys(ni).map(y=>o("formation",y,n.formation)).join("")}</div><h3>Difficulty</h3><div class="opts">${Object.keys(ih).map(y=>o("level",y,n.level)).join("")}</div><p class="sub">${{Easy:"Three re-spins.",Normal:"One re-spin.",Hard:"No re-spins, ratings hidden until the end."}[n.level]}</p><button class="btn big" data-start>Start draft</button></section><section class="card">${f()}</section></div>`,s.querySelectorAll("[data-set]").forEach(y=>y.onclick=()=>{n[y.dataset.set]=y.dataset.v,l()}),s.querySelector("[data-start]").onclick=()=>{i={xi:Array(11).fill(null),respin:ih[n.level][0],show:ih[n.level][1],club:null,used:new Set},g()}},c=()=>n.league==="All four"?Object.keys(t.clubs):t.leagueClubs(n.league),h=()=>a().labels.map((y,_)=>i.xi[_]?-1:_).filter(y=>y>=0),u=y=>h().map(_=>[_,Br(y,a().labels[_])]).filter(_=>_[1]>-9).sort((_,T)=>T[1]-_[1]),d=y=>t.clubs[y].players.filter(_=>!i.used.has(_.id)&&u(_).length),f=()=>`<div class="dp">${a().coords.map(([y,_],T)=>{let M=i.xi[T];return`<div class="${M?"full":""}" style="left:${_}%;top:${96-y*1.12}%"><b>${M?i.show||i.done?M.ovr:"?":a().labels[T]}</b><span>${M?ht(M.name):""}</span></div>`}).join("")}</div>`;async function g(){if(r)return;r=!0;let y=c().filter(w=>d(w).length),_=y[Math.floor(Math.random()*y.length)];p('<div class="reel" aria-live="polite"><span></span></div>');let T=s.querySelector(".reel span");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let w=0;w<16;w++){let R=y[Math.floor(Math.random()*y.length)];if(T.textContent=R,T.style.setProperty("--c",kn(Sn(R))),await new Promise(S=>setTimeout(S,40+w*w*.9)),!T.isConnected){r=!1;return}}i.club=_,r=!1,m()}function p(y){s.innerHTML=`<div class="dr two"><section class="card"><h3>Your XI <small>${11-h().length} of 11</small></h3>${f()}</section><section class="card side">${y}</section></div>`}function m(){let y=i.club,_=kn(Sn(y)),T=d(y);p(`<div class="clb" style="--c:${_};--ct:${ln(_)}"><h2>${ht(y)}</h2><button data-re ${i.respin?"":"disabled"}>Spin again (${i.respin} left)</button></div><p class="sub">Pick one player. The buttons show where he fits.</p><div class="plist">${T.map(M=>`<div class="pl"><b class="o">${i.show?M.ovr:"?"}</b><div><strong>${ht(M.name)}</strong><small>${M.pos}${M.alt.length?", "+M.alt.join(", "):""}${M.styles.length?`. ${M.styles.slice(0,2).map(w=>ht(w.name)).join(", ")}`:""}</small></div><span>${u(M).slice(0,3).map(([w])=>`<button data-p="${M.id}" data-i="${w}">${a().labels[w]}</button>`).join("")}</span></div>`).join("")}</div>`),s.querySelector("[data-re]").onclick=()=>{i.respin--,g()},s.querySelectorAll("[data-p]").forEach(M=>M.onclick=()=>{let w=t.byId.get(M.dataset.p);i.xi[+M.dataset.i]=w,i.used.add(w.id),h().length?g():x()})}function x(){i.done=!0;let y=Ld(i.xi,n.formation);p(`<h2>Your team is ready</h2><div class="kpi"><div><b>${y.att.toFixed(0)}</b>Attack and midfield</div><div><b>${y.def.toFixed(0)}</b>Defence and keeper</div></div><p class="sub">Next: every club in the league plays every other club home and away. Your team replaces the weakest club.</p><button class="btn" data-sim>Play the season</button> <button class="link" data-new>Start again</button>`),s.querySelector("[data-sim]").onclick=()=>v(y),s.querySelector("[data-new]").onclick=l}function v(y){let _=n.league==="All four"?"England":n.league,T=t.leagueClubs(_).map(L=>({name:L,...Ld(t.lineup(L,"4-3-3"),"4-3-3")})).sort((L,K)=>K.ovr-L.ovr).slice(0,-1),M=[{name:"Your XI",...y},...T],w=kd(M),R=500,S=Array.from({length:R},()=>kd(M)),b=w.me,C=w.games.length,D=L=>{let K=S.filter(L).length;return K===0?`<${(100/R).toFixed(1)}%`:(100*K/R).toFixed(K<R/20?1:0)+"%"},N=S.map(L=>L.me.pts).sort((L,K)=>L-K),O=i.xi.map((L,K)=>({p:L,w:{GK:0,DEF:.12,MID:.55,FWD:1.5}[a().cats[K]]*(L.a.fin/75)**3})),X=O.reduce((L,K)=>L+K.w,0),H=new Map;for(let L=0;L<b.gf;L++){let K=Math.random()*X,et=O.find(ft=>(K-=ft.w)<=0)||O[10];H.set(et.p,(H.get(et.p)||0)+1)}let tt=b.l===0&&b.d===0?"A perfect season. Every game won.":b.l===0?"Unbeaten. The record books will remember this team.":w.pos===1?"Champions.":w.pos<=4?"A Champions League place.":w.pos>M.length-3?"Relegated.":"A mid-table season.";s.innerHTML=`<div class="dr"><section class="card hero2"><div class="rec">${b.w}-${b.d}-${b.l}</div><h2>${tt}</h2><p>${b.pts} points, ${w.pos}${["th","st","nd","rd"][w.pos%10<4&&~~(w.pos%100/10)!==1?w.pos%10:0]} place, ${b.gf} scored, ${b.ga} conceded in ${C} games.</p><button class="btn" data-again>Play the season again</button> <button class="link" data-new>New draft</button></section>
    <div class="two"><section class="card"><h3>Is that what this team is worth?</h3><p class="sub">The same season played ${R} times.</p><div class="kpi"><div><b>${N[R/2]}</b>typical points</div><div><b>${N[R*.1]}-${N[R*.9]}</b>usual range</div><div><b>${D(L=>L.pos===1)}</b>win the league</div><div><b>${D(L=>L.me.l===0)}</b>go unbeaten</div><div><b>${D(L=>L.me.w===C)}</b>win all ${C}</div></div><p class="sub">Goals come from squad ratings and chance. A one-point gap between attack and defence changes expected goals by about 5%.</p><h3>Top scorers</h3><ol class="sco">${[...H].sort((L,K)=>K[1]-L[1]).slice(0,5).map(([L,K])=>`<li>${ht(L.name)} <b>${K}</b></li>`).join("")}</ol></section>
    <section class="card"><h3>Final table</h3><div class="tw"><table><thead><tr><th>#</th><th>Club</th><th>W-D-L</th><th>GD</th><th>Pts</th></tr></thead><tbody>${w.table.map((L,K)=>`<tr class="${L===b?"on":""}"><td>${K+1}</td><td>${ht(L.name)}</td><td>${L.w}-${L.d}-${L.l}</td><td>${L.gf-L.ga>0?"+":""}${L.gf-L.ga}</td><td><b>${L.pts}</b></td></tr>`).join("")}</tbody></table></div></section></div>
    <section class="card"><h3>Every game</h3><p class="sub">Choose any fixture to play it as a 3D match. It is a new match, so the score can be different.</p><div class="games">${w.games.map((L,K)=>`<button data-g="${K}" ><span class="wdl ${L.gf>L.ga?"W":L.gf===L.ga?"D":"L"}">${L.gf>L.ga?"W":L.gf===L.ga?"D":"L"}</span><b>${L.gf}-${L.ga}</b><span class="o">${ht(L.opp)} (${L.home?"H":"A"})</span></button>`).join("")}</div></section></div>`,s.querySelector("[data-again]").onclick=()=>v(y),s.querySelector("[data-new]").onclick=l,s.querySelectorAll("[data-g]").forEach(L=>L.onclick=()=>{let K=w.games[+L.dataset.g],et=M.find(Rt=>Rt.name===K.opp),ft=K.home?sh(y,et):sh(et,y);e({xi:i.xi,formation:n.formation,opp:K.opp,home:K.home,lam:ft})}),s.scrollIntoView({block:"start"})}l()}var Ur={c:.545,home:.17,att:.049,def:-.013,gk:-.02},qv=.36,Yv={"4-3-3":.008,"4-2-3-1":.11,"3-4-2-1":.015,"4-4-2":-.078,"3-5-2":-.056},Kv={"4-3-3":.035,"4-2-3-1":.072,"3-4-2-1":-.053,"4-4-2":-.116,"3-5-2":.063},rh=(s,t)=>{let e=s.filter(n=>t(n.slot.cat));return e.reduce((n,i)=>n+i.ovr,0)/e.length};function zd(s,t,e,n){let i=(r,a,o,l)=>{let c=Ur.c+Ur.home*l+Ur.att*(rh(a.players,h=>h==="MID"||h==="FWD")-78)+Ur.def*(rh(o.players,h=>h==="DEF")-78)+Ur.gk*(rh(o.players,h=>h==="GK")-80)+(Yv[a.formation]??0)+(Kv[o.formation]??0);return Math.max(-2.6,Math.min(2.6,(Math.log(r)-c)/qv))};return[i(s,e,n,1),i(t,n,e,0)]}var _o=class extends _n{constructor(){super();let t=new an;t.deleteAttribute("uv");let e=new me({side:Ce}),n=new me,i=new Na(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Mt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Mt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Mt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Mt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Mt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Mt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Mt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Mt(t,Ks(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Mt(t,Ks(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Mt(t,Ks(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let p=new Mt(t,Ks(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new Mt(t,Ks(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let x=new Mt(t,Ks(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ks(s){let t=new we;return t.color.setScalar(s),t}var Zv=s=>.8+.52*s-.0156*s*s,ah=class{async start(){let t=this.r=new As({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.toneMapping=yr,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=_c,this.el=t.domElement;let e=this.scene=new _n;e.environment=new fi(t).fromScene(new _o,.04).texture,e.environmentIntensity=.5,e.add(new Is("#eaf2ff","#8a8f96",.9));let n=this.key=new Fi("#fff4e2",3.1),i=this.rim=new Fi("#dfeaff",2.2);return n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-1.6,right:1.6,top:2.2,bottom:-1}),n.shadow.bias=-6e-4,n.shadow.normalBias=.02,e.add(n,n.target,i,i.target),this.floor=new Mt(new pi(3,48),new ka({opacity:.3})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,e.add(this.floor),this.cam=new Se(20,1,.1,40),this.kit=await eh(t),this}dress(t,e,n){this.m&&(this.scene.remove(this.m.root),this.m.dispose());let i=t.pos==="GK",r=n||Sn(t.club),a=i?Rr(r,r,0):r,o=eo(t,i,a);this.m=this.kit.createPlayer(o,Tr({...a,boots:o.boots,boots2:o.boots2},t.name,e,this.kit.clothAO)),this.scene.add(this.m.root),this.x=0,this.v=0,this.ph=.1,this.hands=i,this.h=(t.h||181)/100;for(let l=0;l<20;l++)this.step(.05,0)}step(t,e){this.v+=(e-this.v)*Math.min(1,t*5),this.x+=this.v*t,this.ph=(this.ph+this.v*t/Zv(this.v))%1;let n=this.m;n.root.position.set(this.x,0,0),n.root.rotation.y=Math.PI/2,n.update({x:this.x,z:0,yaw:Math.PI/2,phase:this.ph,speed:this.v,moveYaw:0,look:this.look||0,dt:t})}pose(t,e){this.m.root.position.set(this.x=0,0,0),this.m.v=t;for(let n=0;n<40;n++)this.m.update({phase:e,speed:t,moveYaw:0,look:this.look||0,dt:.05})}draw(t,e,n,{fov:i=20,y:r=.93,fill:a=1.22,sun:o=5}={}){let l=this.r,c=n,h=Math.max(this.h,1.8)*a,u=h/2/Math.tan(i*Math.PI/360),d=this.cam;(this.el.width!==t||this.el.height!==e)&&l.setSize(t,e,!1),d.fov=i,d.aspect=t/e,d.updateProjectionMatrix(),d.position.set(this.x+Math.cos(c)*u,r+.12,Math.sin(c)*u),d.lookAt(this.x,r,0),this.floor.position.set(this.x,.002,0);for(let[f,g,p,m]of[[this.key,.7,o,o>9?2.4:4],[this.rim,Math.PI+.5,3,4]])f.position.set(this.x+Math.cos(c+g)*m,p,Math.sin(c+g)*m),f.target.position.set(this.x,.9,0);l.render(this.scene,d)}},Fd=null,Mo=()=>Fd||=new ah().start().catch(s=>{throw Fd=null,s});var Jv=["Pace","Shooting","Passing","Dribbling","Defending","Physical"],jv=["Diving","Handling","Kicking","Reflexes","Speed","Positioning"],Qv={Pace:{acc:"Acceleration",pac:"Sprint speed"},Shooting:{fin:"Finishing",pos:"Movement in the box",shp:"Shot power",lng:"Long shots",pen:"Penalties"},Passing:{pas:"Short passing",lpa:"Long passing",vis:"Vision",crs:"Crossing",crv:"Curve",fk:"Free kicks"},Dribbling:{dri:"Dribbling",ctl:"Ball control",agi:"Agility",bal:"Balance",rea:"Reactions",com:"Composure"},Defending:{tck:"Tackling",int:"Interceptions",awr:"Awareness",hea:"Heading"},Physical:{str:"Strength",sta:"Stamina",jmp:"Jumping",agg:"Aggression"}},ty={Goalkeeping:{gkDiv:"Diving",gkHan:"Handling",gkRef:"Reflexes",gkPos:"Positioning",gkKic:"Kicking"},"With the ball":{pas:"Short passing",lpa:"Long passing",ctl:"Ball control",com:"Composure"},Physical:{acc:"Acceleration",jmp:"Jumping",str:"Strength",rea:"Reactions"}},Zs={GK:"goalkeepers",CB:"centre-backs",LB:"full-backs",RB:"full-backs",LWB:"full-backs",RWB:"full-backs",CDM:"holding midfielders",CM:"central midfielders",CAM:"attacking midfielders",LM:"wide players",RM:"wide players",LW:"wide players",RW:"wide players",ST:"strikers",CF:"strikers"},_i={GK:"Goalkeeper",LB:"Left-back",RB:"Right-back",CB:"Centre-back",LCB:"Left centre-back",RCB:"Right centre-back",LWB:"Left wing-back",RWB:"Right wing-back",CDM:"Holding midfielder",LDM:"Holding midfielder, left",RDM:"Holding midfielder, right",CM:"Central midfielder",LCM:"Central midfielder, left",RCM:"Central midfielder, right",CAM:"Attacking midfielder",LAM:"Attacking midfielder, left",RAM:"Attacking midfielder, right",LM:"Left midfielder",RM:"Right midfielder",LW:"Left winger",RW:"Right winger",ST:"Striker",LS:"Striker, left",RS:"Striker, right",CF:"Second striker"},ey=(s,t)=>[...s.byId.values()].filter(e=>Zs[e.pos]===Zs[t.pos]&&s.clubs[e.club].league===s.clubs[t.club].league);function Nd(s,t,e){let n=s.length-1;return n<1?50:Math.round(100*s.filter(i=>e(i)<t).length/n)}function ny(s,t,e){let i=(a,o,l=92)=>{let c=o/6*2*Math.PI-Math.PI/2;return[Math.cos(c)*l*a/100,Math.sin(c)*l*a/100]},r=a=>a.map((o,l)=>i(o,l).map(c=>c.toFixed(1)).join()).join(" ");return`<svg viewBox="-150 -118 300 236" role="img" aria-label="Six main ratings">${[25,50,75,100].map(a=>`<polygon points="${r(Array(6).fill(a))}" class="g"/>`).join("")}${e?`<polygon points="${r(e)}" class="b"/>`:""}<polygon points="${r(t)}" class="a"/>${s.map((a,o)=>{let[l,c]=i(100,o,105);return`<text x="${l.toFixed(1)}" y="${(c+4).toFixed(1)}" text-anchor="${Math.abs(l)<5?"middle":l>0?"start":"end"}">${a}</text>`}).join("")}</svg>`}function Od(s){let t=s.i,e="main",n=null,i=.55,r="stand",a=0,o=!0,l=null,c=0,h=null,u=document.createElement("dialog");u.className="ply",document.body.append(u);let d=T=>u.querySelector(T),f=()=>u.close();u.onclose=()=>{o=!1,cancelAnimationFrame(a),u.remove()},u.onclick=T=>{T.target===u&&f()},u.onkeydown=T=>{/SELECT|INPUT/.test(T.target.tagName)||(T.key==="ArrowRight"&&g(1),T.key==="ArrowLeft"&&g(-1))};let g=T=>{t=(t+T+s.list.length)%s.list.length,n=null,m(),y()},p=(T,M)=>`<span role="img" aria-label="${T} out of 5">${"\u2605".repeat(T)}<i>${"\u2605".repeat(5-T)}</i></span>`;function m(T){let{p:M,slot:w,kit:R}=s.list[t],S=R||Sn(M.club),b=M.pos==="GK",C=b?ty:Qv,D=b?jv:Jv,N=ey(s.db,M),O=$=>N.reduce((gt,Kt)=>gt+Kt.a[$],0)/N.length,X=M.dob?Math.floor((Date.now()-new Date(M.dob))/315576e5):null,H=kn(S),tt=n&&s.db.byId.get(n),L=T?d(".ply-b").scrollTop:0,K=Object.values(C).flatMap(Object.entries).map(([$,gt])=>({n:gt,v:M.a[$],b:Nd(N,M.a[$],Kt=>Kt.a[$])})),et=[...K].sort(($,gt)=>gt.b-$.b||gt.v-$.v),ft=to(M),Rt=($,gt,Kt,U)=>{let Pe=$==="skin"||$==="colour";return`<div class="lk"><span>${Kt}</span>${fd[$].map(Gt=>`<button data-look="${gt}" data-v="${Gt}" aria-pressed="${ft[gt]===Gt}" ${Pe?`class="sw" style="background:${$c[Gt]}" aria-label="${U(Gt)}"`:""}>${Pe?"":U(Gt)}</button>`).join("")}</div>`};u.setAttribute("aria-label",M.full),u.style.cssText=`--n:${M.name.length};--c:${H};--ct:${ln(H)}`;let Yt=_i[M.pos]+(w&&!_i[w].startsWith(_i[M.pos])&&!_i[w].endsWith(_i[M.pos].toLowerCase())?`, plays here as ${_i[w].toLowerCase()}`:""),q=$=>$[0].toLowerCase()+$.slice(1),nt=Zs[M.pos].replace(/s$/,""),xt=$=>`<b class="${$>=80?"r1":$>=70?"r2":$>=60?"r3":"r4"}">${$}</b>`,rt=s.list.filter($=>$.p.pos==="GK"===b&&$.p!==M),Ct=s.onSwap?s.list.map(($,gt)=>({...$,q:gt})).filter($=>$.q!==t&&$.side===s.list[t].side):[],kt={main:()=>`<div class="six6">${D.map(($,gt)=>`<div>${xt(M.face[gt])}${$}</div>`).join("")}</div>
        <dl class="facts">${[["Age",X],["Height",M.h&&`${M.h} cm`],["Country",M.nat&&ht(M.nat)],["Strong foot",M.foot==="L"?"Left":"Right"],["Weak foot",p(M.wf)],["Skill moves",p(M.sm)],["Also plays",M.alt.map($=>_i[$]||$).join(", ")]].filter($=>$[1]).map(([$,gt])=>`<div><dt>${$}</dt><dd>${gt}</dd></div>`).join("")}</dl>
        <div class="good"><section><h3>Strong points</h3><ul>${et.slice(0,3).map($=>`<li>${xt($.v)}${$.n}</li>`).join("")}</ul></section><section><h3>Weak points</h3><ul>${et.slice(-3).reverse().map($=>`<li>${xt($.v)}${$.n}</li>`).join("")}</ul></section></div>
        <p class="lead">${et[0].b>99?`No other ${nt} in his league is better at ${q(et[0].n)}.`:`He is better at ${q(et[0].n)} than ${et[0].b}% of the ${Zs[M.pos]} in his league.`}</p>${M.est?'<p class="note">He is not in the ratings file yet. These numbers are the average for his position at this club.</p>':""}`,all:()=>`<div class="grp">${Object.entries(C).map(([$,gt])=>`<section><h3>${$}</h3>${Object.entries(gt).map(([Kt,U])=>`<div class="ab" data-tip="Better than ${Nd(N,M.a[Kt],Pe=>Pe.a[Kt])}% of ${Zs[M.pos]} in his league"><span>${U}</span>${xt(M.a[Kt])}<div><i style="width:${M.a[Kt]}%"></i><u style="left:${O(Kt).toFixed(1)}%"></u></div></div>`).join("")}</section>`).join("")}</div><p class="note">The small mark on each bar is the average of the ${Zs[M.pos]} in his league.</p>`,styles:()=>M.styles.length?`<ul class="psl">${M.styles.map($=>`<li class="${$.plus?"plus":""}"><b>${ht($.name)}${$.plus?"+":""}</b>${ht($.text)}</li>`).join("")}</ul>${M.styles.some($=>$.plus)?'<p class="note">A plus means he is one of the best at it.</p>':""}`:'<p class="lead">He has no special play styles.</p>',cmp:()=>`<label class="field">Compare with<select class="sel" data-cmp><option value="">Choose a player</option>${rt.map($=>`<option value="${$.p.id}" ${n===$.p.id?"selected":""}>${ht($.p.name)} (${$.p.club})</option>`).join("")}</select></label><div class="cmp">${ny(D,M.face,tt?.face)}${tt?`<div class="vs"><div><span></span><b>${ht(M.name)}</b><b>${ht(tt.name)}</b></div>${[["Overall",M.ovr,tt.ovr],...D.map(($,gt)=>[$,M.face[gt],tt.face[gt]])].map(([$,gt,Kt])=>`<div><span>${$}</span><b class="${gt>=Kt?"w":""}">${gt}</b><b class="${Kt>=gt?"w":""}">${Kt}</b></div>`).join("")}</div>`:""}</div>`,swap:()=>`<p class="lead">Who should take his place? They change positions, and the prediction updates.</p><ul class="mates">${Ct.map($=>`<li><button data-swap="${$.q}">${xt($.p.ovr)}<span>${ht($.p.name)}<small>${_i[$.slot]}</small></span></button></li>`).join("")}</ul>`,look:()=>`${Rt("skin",0,"Skin",$=>"Shade "+$)}${Rt("hair",1,"Hair",$=>pd[$])}${Rt("colour",2,"Hair colour",$=>({k:"Black",d:"Dark brown",m:"Brown",y:"Blond",r:"Red",g:"Grey"})[$])}${Rt("beard",3,"Beard",$=>["None","Stubble","Full"][+$])}<p class="note">This only changes how he looks in 3D on this computer.</p>`},Xt=[["main","Overview"],["all","All ratings"],["styles","Play styles"],["cmp","Compare"],...Ct.length?[["swap","Swap position"]]:[],["look","Looks"]];kt[e]||(e="main"),u.innerHTML=`<div class="ply-l"><div class="ply-n" aria-hidden="true">${ht(M.name)}</div><div class="ply-v"><p>Loading him in 3D</p></div>
      <div class="ply-o"><b>${M.ovr}</b><span>${M.pos}</span></div><div class="ply-m">${[["stand","Stand"],["run","Run"],["kick",b?"Goal kick":"Shoot"]].map(([$,gt])=>`<button data-act="${$}" aria-pressed="${$===r}">${gt}</button>`).join("")}<small>Drag to turn him</small></div></div>
    <div class="ply-r"><nav><button data-go="-1" aria-label="Previous player">\u2190</button><button data-go="1" aria-label="Next player">\u2192</button><span>${t+1} of ${s.list.length}</span><button class="btn" data-close>Close</button></nav>
      <h2>${ht(M.full)}</h2><p class="who">${ht(M.club)}. ${Yt}</p><div class="tabs" role="tablist">${Xt.map(([$,gt])=>`<button role="tab" data-tab="${$}" aria-selected="${$===e}">${gt}</button>`).join("")}</div>
      <div class="ply-b" tabindex="-1">${kt[e]()}</div></div>`,d(".ply-b").scrollTop=L,d(".tabs [aria-selected=true]").scrollIntoView({block:"nearest",inline:"center"}),l&&v(),Zi(u,u),u.querySelectorAll("[data-go]").forEach($=>$.onclick=()=>g(+$.dataset.go)),d("[data-close]").onclick=f,u.querySelectorAll("[data-tab]").forEach($=>$.onclick=()=>{e=$.dataset.tab,m(),d("[aria-selected=true]").focus({preventScroll:!0})}),e==="cmp"&&(d("[data-cmp]").onchange=$=>{n=$.target.value||null,m(),d("[data-cmp]").focus()}),u.querySelectorAll("[data-swap]").forEach($=>$.onclick=()=>{f(),s.onSwap(t,+$.dataset.swap)}),u.querySelectorAll("[data-act]").forEach($=>$.onclick=()=>{r=$.dataset.act,u.querySelectorAll("[data-act]").forEach(gt=>gt.setAttribute("aria-pressed",gt===$)),l&&(l.m.stop(.1),r==="kick"&&x())}),u.querySelectorAll("[data-look]").forEach($=>$.onclick=()=>{let gt=to(M).split("");gt[+$.dataset.look]=$.dataset.v,gd(M.id,gt.join("")),m(!0),y(),s.onLook?.()})}let x=()=>{let T=l.kit.clips.kickD.contact/30;l.m.play("kickD",{from:Math.max(0,T-.55),to:T+.4,rate:.9,fadeIn:.15,hold:.1,fadeOut:.4})};function v(){let T=d(".ply-v");T.replaceChildren(l.el),l.el.style.cssText="",T.onpointerdown=M=>{h={x:M.clientX,t:i},T.setPointerCapture(M.pointerId)},T.onpointermove=M=>{h&&(i=h.t+(M.clientX-h.x)*.01)},T.onpointerup=T.onpointercancel=()=>h=null}function y(){if(!l)return;let{p:T,num:M,kit:w}=s.list[t];l.look=0,l.dress(T,M,w)}let _=T=>{if(!o)return;a=requestAnimationFrame(_);let M=Math.min(.05,(T-(c||T))/1e3);c=T;let w=d(".ply-v"),R=Math.min(devicePixelRatio||1,1.5);l.step(M,r==="run"?6:0),w.clientWidth&&l.draw(Math.round(w.clientWidth*R),Math.round(w.clientHeight*R),i)};return m(),u.showModal(),d(".ply-b").focus({preventScroll:!0}),s.bodies().then(Mo).then(T=>{o&&(l=T,v(),y(),a=requestAnimationFrame(_))}).catch(T=>{console.error(T);let M=d(".ply-v p");M&&(M.textContent="3D is not available in this browser. All his numbers are on the right.")}),u}var Bd=new Nr(window.TXI_PLAYERS),ji=null;function ch(){return window.TXI_BODY?Promise.resolve():new Promise((s,t)=>{let e=document.createElement("script");e.src="assets/body3d.js",e.onload=s,e.onerror=()=>t(new Error("The file assets/body3d.js is missing. Keep the assets folder next to index.html.")),document.head.append(e)})}async function Hd(s,t,e,n){lh(),t.innerHTML="",Xc(e.clubs[0],e.clubs[1],e.homeKit);let i=e.seed??Math.random()*2**31|0,r=[0,1].map(h=>yh(e.clubs[h],e.lineups[h],e.formations[h],{style:e.styles?.[h]})),a=Math.log((e.minutes||6)/6),o=zd(...e.lam,r[0],r[1]).map(h=>h-a/.36);r[0].edge=o[0],r[1].edge=o[1];let l={...e,home:r[0],away:r[1],seed:i,onExit:()=>{lh(),n?.()},onEnd:h=>Cd(t,h,l),toReport:()=>t.scrollIntoView({behavior:"smooth",block:"start"}),onAgain:()=>Hd(s,t,e,n)},c=ji=new Dr(s,l);try{s.innerHTML='<p class="txg-wait">Loading the 3D match</p>',await ch(),ji===c&&await c.start()}catch(h){console.error(h),c.dispose(),ji===c&&(ji=null),s.innerHTML=`<p class="txg-wait">${ht(h.message)}</p>`}return c}function lh(){ji&&(ji.dispose(),ji=null)}var oh=0;async function iy(s){let t=++oh;s.forEach(e=>e.canvas.classList.remove("on"));try{await ch();let e=await Mo();if(t!==oh||document.querySelector("dialog.ply[open]"))return;for(let[n,{canvas:i,p:r,num:a,kit:o}]of s.entries()){let l=i.clientHeight,c=Math.min(devicePixelRatio||1,1.5),h=Math.round(l*c),u=Math.round(h*.56);if(e.look=n?-.35:.35,e.dress(r,a,o),e.pose(6.5,n?.62:.12),e.draw(u,h,n?.62:-.62,{fill:1.16,y:.9,sun:14}),i.width=u,i.height=h,i.getContext("2d").drawImage(e.el,0,0),i.classList.add("on"),await new Promise(d=>setTimeout(d)),t!==oh)return}}catch(e){console.warn("No 3D poster:",e.message)}}var sy=s=>Od({db:Bd,bodies:ch,...s});return Zd(ry);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
