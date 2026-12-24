/* TouchlineXI 3D match. Source: match3d/src. Includes three.js (MIT). */
var TXI=(()=>{var eo=Object.defineProperty;var Mf=Object.getOwnPropertyDescriptor;var bf=Object.getOwnPropertyNames;var Sf=Object.prototype.hasOwnProperty;var wf=(s,t)=>{for(var e in t)eo(s,e,{get:t[e],enumerable:!0})},Ef=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of bf(t))!Sf.call(s,i)&&i!==e&&eo(s,i,{get:()=>t[i],enumerable:!(n=Mf(t,i))||n.enumerable});return s};var Tf=s=>Ef(eo({},"__esModule",{value:!0}),s);var xv={};wf(xv,{FORMATIONS:()=>qn,SHIRT:()=>no,STYLES:()=>yr,assign:()=>so,clubKit:()=>gn,db:()=>xf,esc:()=>xt,inkOn:()=>Gn,kitColour:()=>Tn,leave:()=>Bc,liveOdds:()=>As,matchKits:()=>lr,mountDraft:()=>ff,paint:()=>wc,play:()=>pv,poster:()=>mv,showPlayer:()=>gv,tips:()=>Ui});var qn={"4-3-3":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[46,23],[42,50],[46,77],[70,17],[75,50],[70,83]],labels:["GK","LB","LCB","RCB","RB","LCM","CDM","RCM","LW","ST","RW"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","FWD","FWD","FWD"],links:[[1,5],[2,6],[3,6],[4,7],[5,8],[6,5],[6,7],[6,9],[5,9],[7,9],[7,10]],shotMod:.6,defMod:.1},"4-2-3-1":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[39,35],[39,65],[58,17],[59,50],[58,83],[75,50]],labels:["GK","LB","LCB","RCB","RB","LDM","RDM","LAM","CAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,5],[2,5],[3,6],[4,6],[5,6],[5,7],[5,8],[6,8],[6,9],[7,10],[8,10],[9,10]],shotMod:.3,defMod:-.15},"3-4-2-1":{coords:[[8,50],[22,24],[20,50],[22,76],[42,13],[40,38],[40,62],[42,87],[60,33],[60,67],[75,50]],labels:["GK","LCB","CB","RCB","LWB","LCM","RCM","RWB","LAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,4],[1,5],[2,5],[2,6],[3,6],[3,7],[4,8],[5,8],[6,9],[7,9],[8,10],[9,10]],shotMod:.4,defMod:-.2},"4-4-2":{coords:[[8,50],[24,14],[22,38],[22,62],[24,86],[46,15],[44,39],[44,61],[46,85],[72,34],[72,66]],labels:["GK","LB","LCB","RCB","RB","LM","LCM","RCM","RM","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,5],[2,6],[3,7],[4,8],[5,9],[6,7],[6,9],[7,10],[8,10],[9,10]],shotMod:.1,defMod:-.25},"3-5-2":{coords:[[8,50],[22,24],[20,50],[22,76],[44,13],[41,34],[37,50],[41,66],[44,87],[72,34],[72,66]],labels:["GK","LCB","CB","RCB","LWB","LCM","CDM","RCM","RWB","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,4],[2,6],[3,8],[6,5],[6,7],[4,9],[5,9],[7,10],[8,10],[9,10]],shotMod:.2,defMod:-.3}},no={GK:1,RB:2,RWB:2,LB:3,LWB:3,LCB:5,RCB:4,CB:6,CDM:6,LDM:6,RDM:8,LCM:8,RCM:10,CAM:10,LM:11,RM:7,LW:11,RW:7,LAM:11,RAM:7,ST:9,LS:9,RS:14},Zc={GK:"GK",CB:"DEF",LB:"DEF",RB:"DEF",LWB:"DEF",RWB:"DEF",CDM:"MID",CM:"MID",CAM:"MID",LM:"MID",RM:"MID",LW:"FWD",RW:"FWD",ST:"FWD",CF:"FWD"},Af={GK:["GK"],LB:["LB","LWB"],RB:["RB","RWB"],LCB:["CB"],RCB:["CB"],CB:["CB"],LWB:["LWB","LB","LM"],RWB:["RWB","RB","RM"],LCM:["CM","CDM","CAM"],RCM:["CM","CAM","CDM"],CDM:["CDM","CM"],LDM:["CDM","CM"],RDM:["CM","CDM"],CAM:["CAM","CM","CF"],LAM:["LM","LW","CAM"],RAM:["RM","RW","CAM"],LM:["LM","LW"],RM:["RM","RW"],LW:["LW","LM"],RW:["RW","RM"],ST:["ST","CF"],LS:["ST","CF","LW"],RS:["ST","CF","RW"]},yr={"Finesse Shot":["Bends shots into the corners",{crv:6,fin:2}],"Low Driven Shot":["Hard, low finishes",{fin:3,shp:3}],"Power Shot":["Strikes the ball very hard",{shp:8}],"Chip Shot":["Lifts it over the keeper",{fin:2,com:3}],"Precision Header":["Dangerous in the air",{hea:7}],Acrobatic:["Volleys and awkward finishes",{fin:2,agi:3}],Gamechanger:["Produces the unexpected finish",{fin:3,crv:4,com:3}],"Dead Ball":["Set-piece specialist",{fk:8,crs:2,crv:3}],"Incisive Pass":["Splits defences with through balls",{vis:4,pas:3}],"Pinged Pass":["Fast, accurate ground passes",{pas:4,lpa:2}],"Long Ball Pass":["Accurate over distance",{lpa:7}],"Tiki Taka":["Quick one-touch passing",{pas:4,ctl:2}],"Whipped Pass":["Whips in dangerous crosses",{crs:7}],Inventive:["Creative, disguised passes",{vis:5,crv:2}],Jockey:["Shepherds attackers well",{tck:3,agi:2}],Block:["Gets in the way of shots",{int:4}],Intercept:["Reads and cuts out passes",{int:6}],Anticipate:["Wins the ball standing up",{tck:5}],"Slide Tackle":["Clean, long slide tackles",{tck:4}],"Aerial Fortress":["Dominates aerial duels",{hea:4,jmp:5}],Technical:["Controlled dribbling at speed",{dri:5}],Rapid:["Very fast with the ball",{dri:2,pac:3}],"First Touch":["Kills the ball instantly",{ctl:6}],Trickster:["Beats defenders with skills",{dri:5,agi:2}],"Press Proven":["Keeps the ball under pressure",{com:5,str:2,ctl:2}],"Quick Step":["Explosive first yards",{acc:6}],Relentless:["Does not tire",{sta:8}],"Long Throw":["Launches throw-ins",{}],Bruiser:["Wins physical duels",{str:6}],Enforcer:["Strong shoulder-to-shoulder",{str:5,tck:2}],"Far Throw":["Starts attacks with long throws",{gkKic:4}],Footwork:["Saves with the feet",{gkRef:4}],"Cross Claimer":["Comes for crosses",{gkPos:5}],"Rush Out":["Quick off the line",{gkPos:3,acc:4}],"Far Reach":["Reaches the far corners",{gkDiv:5}],Deflector:["Pushes shots to safety",{gkDiv:2,gkRef:3}]};function io(s){return s?s.split(",").map(t=>t.trim()).filter(Boolean).map(t=>{let e=t.endsWith("+"),n=e?t.slice(0,-1).trim():t;return{name:n,plus:e,text:(yr[n]||["Special ability"])[0]}}):[]}var vr=class{constructor(t){this.cols=t.cols,this.xi=t.xi,this.clubs={},this.byId=new Map;for(let[e,n]of Object.entries(t.clubs)){let i=n.players.map(r=>{let a={id:r[0],name:r[1],full:r[2],pos:r[3],alt:r[4]?r[4].split(" "):[],nat:r[5],foot:r[6],wf:r[7],sm:r[8],dob:r[9],h:r[10],styles:io(r[11]),look:r[12],ovr:r[13],face:r[14],a:Object.fromEntries(t.cols.map((o,l)=>[o,r[15][l]])),est:!!r[16],club:e,cat:Zc[r[3]]||"MID"};return this.byId.set(a.id,a),a});this.clubs[e]={name:e,league:n.league,players:i}}}leagueClubs(t){return Object.values(this.clubs).filter(e=>e.league===t).map(e=>e.name).sort()}lineup(t,e){let n=this.clubs[t],i=this.xi[t],r=i&&i.length===11?i.map(a=>this.byId.get(a)):n.players;return so(r,e)}};function _r(s,t){let e=Af[t],n=e.indexOf(s.pos);if(t==="GK")return s.pos==="GK"?0:-60;if(s.pos==="GK")return-60;let i,r=s.alt.findIndex(a=>e.includes(a));if(n===0)i=0;else if(n>0)i=-1.5*n;else if(r>=0)i=-2.5;else{let a=Zc[e[0]];i=-8-7*Math.abs(["DEF","MID","FWD"].indexOf(a)-["DEF","MID","FWD"].indexOf(s.cat))}return/^L/.test(t)&&s.foot==="L"&&(i+=t==="LW"?.2:.8),/^R/.test(t)&&s.foot==="R"&&(i+=t==="RW"?.2:.8),i}function so(s,t){let e=qn[t].labels,n=[],i=new Set,r=(a,o)=>a.ovr+_r(a,e[o])*1.6;e.forEach((a,o)=>{let l=null;for(let c of s)!i.has(c)&&(!l||r(c,o)>r(l,o))&&(l=c);i.add(l),n.push(l)});for(let a=!0,o=0;a&&o<60;o++){a=!1;for(let l=0;l<11;l++){for(let c=l+1;c<11;c++)r(n[c],l)+r(n[l],c)>r(n[l],l)+r(n[c],c)+1e-6&&([n[l],n[c]]=[n[c],n[l]],a=!0);for(let c of s)!n.includes(c)&&r(c,l)>r(n[l],l)+1e-6&&(n[l]=c,a=!0)}}return n}function Rf(s){let t={...s.a};for(let e of s.styles){let n=(yr[e.name]||[0,{}])[1];for(let i in n)t[i]=Math.min(99,t[i]+n[i]*(e.plus?1.6:1))}return t}function Jc(s,t,e,n={}){let i=qn[e],r=new Set;return{name:s,formation:e,style:n.style,edge:n.edge||0,players:t.map((a,o)=>{let l=no[i.labels[o]];for(;r.has(l);)l++;return r.add(l),{id:a.id,name:a.name,full:a.full,num:l,pos:a.pos,cat:a.cat,foot:a.foot,wf:a.wf,h:a.h||181,ovr:a.ovr,look:a.look,src:a,a:Rf(a),slot:{px:i.coords[o][0],py:i.coords[o][1],cat:i.cats[o],label:i.labels[o]}}})}}var Cf=0,jc=1,Pf=2;var uu=1,js=2,kn=3,ni=0,Ee=1,me=2,ti=0,ts=1,Qc=2,th=3,eh=4,If=5,xi=100,Lf=101,Df=102,Uf=103,kf=104,zf=200,Nf=201,Ff=202,Of=203,Bo=204,Ho=205,Bf=206,Hf=207,Vf=208,Gf=209,Wf=210,$f=211,Xf=212,qf=213,Yf=214,Vo=0,Go=1,Wo=2,ss=3,$o=4,Xo=5,qo=6,Yo=7,ec=0,Kf=1,Zf=2,ei=0,Jf=1,jf=2,Qf=3,Qs=4,td=5,ed=6,nd=7,nh="attached",nc="detached",fu=300,rs=301,as=302,Ko=303,Zo=304,_a=306,Gs=1e3,_i=1001,Jo=1002,$e=1003,id=1004;var Mr=1005;var Mn=1006,ro=1007;var Mi=1008;var On=1009,du=1010,pu=1011,Ws=1012,ic=1013,bi=1014,hn=1015,tr=1016,sc=1017,rc=1018,os=1020,mu=35902,gu=1021,xu=1022,je=1023,vu=1024,yu=1025,es=1026,ls=1027,ac=1028,oc=1029,_u=1030,lc=1031;var cc=1033,$r=33776,Xr=33777,qr=33778,Yr=33779,jo=35840,Qo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,Kr=36492,yl=36494,_l=36495,Mu=36283,Ml=36284,bl=36285,Sl=36286;var Zr=2300,wl=2301,ao=2302,ih=2400,sh=2401,rh=2402;var sd=3200,rd=3201;var hc=0,ad=1,cn="",_e="srgb",ms="srgb-linear",Ma="linear",se="srgb";var Fi=7680;var ah=519,od=512,ld=513,cd=514,bu=515,hd=516,ud=517,fd=518,dd=519,oh=35044;var lh="300 es",Nn=2e3,Jr=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oo=Math.PI/180,El=180/Math.PI;function gs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[s&255]+Ce[s>>8&255]+Ce[s>>16&255]+Ce[s>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function pd(s,t){return(s%t+t)%t}function lo(s,t,e){return(1-e)*s+e*t}function Ls(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Bt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],g=i[0],m=i[3],p=i[6],_=i[1],y=i[4],v=i[7],E=i[2],M=i[5],S=i[8];return r[0]=a*g+o*_+l*E,r[3]=a*m+o*y+l*M,r[6]=a*p+o*v+l*S,r[1]=c*g+h*_+f*E,r[4]=c*m+h*y+f*M,r[7]=c*p+h*v+f*S,r[2]=u*g+d*_+x*E,r[5]=u*m+d*y+x*M,r[8]=u*p+d*v+x*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,x=e*f+n*u+i*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=f*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=u*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(co.makeScale(t,e)),this}rotate(t){return this.premultiply(co.makeRotation(-t)),this}translate(t,e){return this.premultiply(co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},co=new Ot;function Su(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function md(){let s=$s("canvas");return s.style.display="block",s}var ch={};function Bs(s){s in ch||(ch[s]=!0,console.warn(s))}function gd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cn?Ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hh=[.64,.33,.3,.6,.15,.06],uh=[.2126,.7152,.0722],fh=[.3127,.329],dh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[ms]:{primaries:hh,whitePoint:fh,transfer:Ma,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:uh,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:hh,whitePoint:fh,transfer:se,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:uh,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}});var Oi,Tl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=$s("canvas")),Oi.width=t.width,Oi.height=t.height;let n=Oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yd=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ho(i[a].image)):r.push(ho(i[a]))}else r=ho(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _d=0,ke=class s extends ii{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_i,i=_i,r=Mn,a=Mi,o=je,l=On,c=s.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=gs(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=fu;ke.DEFAULT_ANISOTROPY=1;var jt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,E=(p+1)/2,M=(h+u)/4,S=(f+g)/4,R=(x+m)/4;return y>v&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=S/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=M/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=S/r,i=R/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(f-g)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==u||c!==d||h!==x){let m=1-o,p=l*u+c*d+h*x+f*g,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),M=Math.atan2(E,p*_);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E}let v=o*_;if(l=l*m+u*v,c=c*m+d*v,h=h*m+x*v,f=f*m+g*v,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-o*d,t[e+2]=c*x+h*d+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new L,mh=new un,Sn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Sr.subVectors(this.max,Ds),Bi.subVectors(t.a,Ds),Hi.subVectors(t.b,Ds),Vi.subVectors(t.c,Ds),Yn.subVectors(Hi,Bi),Kn.subVectors(Vi,Hi),hi.subVectors(Bi,Vi);let e=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-hi.z,hi.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,hi.z,0,-hi.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-hi.y,hi.x,0];return!fo(e,Bi,Hi,Vi,Sr)||(e=[1,0,0,0,1,0,0,0,1],!fo(e,Bi,Hi,Vi,Sr))?!1:(wr.crossVectors(Yn,Kn),e=[wr.x,wr.y,wr.z],fo(e,Bi,Hi,Vi,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pn=[new L,new L,new L,new L,new L,new L,new L,new L],an=new L,br=new Sn,Bi=new L,Hi=new L,Vi=new L,Yn=new L,Kn=new L,hi=new L,Ds=new L,Sr=new L,wr=new L,ui=new L;function fo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ui.fromArray(s,r);let o=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Md=new Sn,Us=new L,po=new L,Qe=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(po)),this.expandByPoint(Us.copy(t.center).sub(po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new L,mo=new L,Er=new L,Zn=new L,go=new L,Tr=new L,xo=new L,ta=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mo.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(mo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Er),o=Zn.dot(this.direction),l=-Zn.dot(Er),c=Zn.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(mo).addScaledVector(Er,u),d}intersectSphere(t,e){In.subVectors(t.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,i,r){go.subVectors(e,t),Tr.subVectors(n,t),xo.crossVectors(go,Tr);let a=this.direction.dot(xo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);let l=o*this.direction.dot(Tr.crossVectors(Zn,Tr));if(l<0)return null;let c=o*this.direction.dot(go.cross(Zn));if(c<0||l+c>a)return null;let h=-o*Zn.dot(xo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,x,g,m)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,x=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,x=c*h,g=c*f;e[0]=u+g*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,x=c*h,g=c*f;e[0]=u-g*o,e[4]=-a*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,x=o*h,g=o*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-u*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*l,d=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bd,t,Sd)}lookAt(t,e,n){let i=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Jn.crossVectors(n,Ge),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Jn.crossVectors(n,Ge)),Jn.normalize(),Ar.crossVectors(Ge,Jn),i[0]=Jn.x,i[4]=Ar.x,i[8]=Ge.x,i[1]=Jn.y,i[5]=Ar.y,i[9]=Ge.y,i[2]=Jn.z,i[6]=Ar.z,i[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],E=n[15],M=i[0],S=i[4],R=i[8],w=i[12],b=i[1],C=i[5],D=i[9],F=i[13],H=i[2],X=i[6],O=i[10],et=i[14],I=i[3],q=i[7],st=i[11],lt=i[15];return r[0]=a*M+o*b+l*H+c*I,r[4]=a*S+o*C+l*X+c*q,r[8]=a*R+o*D+l*O+c*st,r[12]=a*w+o*F+l*et+c*lt,r[1]=h*M+f*b+u*H+d*I,r[5]=h*S+f*C+u*X+d*q,r[9]=h*R+f*D+u*O+d*st,r[13]=h*w+f*F+u*et+d*lt,r[2]=x*M+g*b+m*H+p*I,r[6]=x*S+g*C+m*X+p*q,r[10]=x*R+g*D+m*O+p*st,r[14]=x*w+g*F+m*et+p*lt,r[3]=_*M+y*b+v*H+E*I,r[7]=_*S+y*C+v*X+E*q,r[11]=_*R+y*D+v*O+E*st,r[15]=_*w+y*F+v*et+E*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*l*f-i*c*f-r*o*u+n*c*u+i*o*d-n*l*d)+g*(+e*l*d-e*c*u+r*a*u-i*a*d+i*c*h-r*l*h)+m*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*f+e*o*u+i*a*f-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],g=t[13],m=t[14],p=t[15],_=f*m*c-g*u*c+g*l*d-o*m*d-f*l*p+o*u*p,y=x*u*c-h*m*c-x*l*d+a*m*d+h*l*p-a*u*p,v=h*g*c-x*f*c+x*o*d-a*g*d-h*o*p+a*f*p,E=x*f*l-h*g*l-x*o*u+a*g*u+h*o*m-a*f*m,M=e*_+n*y+i*v+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return t[0]=_*S,t[1]=(g*u*r-f*m*r-g*i*d+n*m*d+f*i*p-n*u*p)*S,t[2]=(o*m*r-g*l*r+g*i*c-n*m*c-o*i*p+n*l*p)*S,t[3]=(f*l*r-o*u*r-f*i*c+n*u*c+o*i*d-n*l*d)*S,t[4]=y*S,t[5]=(h*m*r-x*u*r+x*i*d-e*m*d-h*i*p+e*u*p)*S,t[6]=(x*l*r-a*m*r-x*i*c+e*m*c+a*i*p-e*l*p)*S,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*d+e*l*d)*S,t[8]=v*S,t[9]=(x*f*r-h*g*r-x*n*d+e*g*d+h*n*p-e*f*p)*S,t[10]=(a*g*r-x*o*r+x*n*c-e*g*c-a*n*p+e*o*p)*S,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*S,t[12]=E*S,t[13]=(h*g*i-x*f*i+x*n*u-e*g*u-h*n*m+e*f*m)*S,t[14]=(x*o*i-a*g*i-x*n*l+e*g*l+a*n*m-e*o*m)*S,t[15]=(a*f*i-h*o*i+h*n*l-e*f*l-a*n*u+e*o*u)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,x=r*f,g=a*h,m=a*f,p=o*f,_=l*c,y=l*h,v=l*f,E=n.x,M=n.y,S=n.z;return i[0]=(1-(g+p))*E,i[1]=(d+v)*E,i[2]=(x-y)*E,i[3]=0,i[4]=(d-v)*M,i[5]=(1-(u+p))*M,i[6]=(m+_)*M,i[7]=0,i[8]=(x+y)*S,i[9]=(m-_)*S,i[10]=(1-(u+g))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Gi.set(i[0],i[1],i[2]).length(),a=Gi.set(i[4],i[5],i[6]).length(),o=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);let c=1/r,h=1/a,f=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=f,on.elements[9]*=f,on.elements[10]*=f,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Nn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),d,x;if(o===Nn)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Jr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Nn){let l=this.elements,c=1/(e-t),h=1/(n-i),f=1/(a-r),u=(e+t)*c,d=(n+i)*h,x,g;if(o===Nn)x=(a+r)*f,g=-2*f;else if(o===Jr)x=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gi=new L,on=new Gt,bd=new L(0,0,0),Sd=new L(1,1,1),Jn=new L,Ar=new L,Ge=new L,gh=new Gt,xh=new un,fn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xh.setFromEuler(this),this.setFromQuaternion(xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wd=0,vh=new L,Wi=new un,Ln=new Gt,Rr=new L,ks=new L,Ed=new L,Td=new un,yh=new L(1,0,0),_h=new L(0,1,0),Mh=new L(0,0,1),bh={type:"added"},Ad={type:"removed"},$i={type:"childadded",child:null},vo={type:"childremoved",child:null},Ie=class s extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new fn,n=new un,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Ot}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ks,Rr,this.up):Ln.lookAt(Rr,ks,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),vo.child=t,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ie.DEFAULT_UP=new L(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new L,Dn=new L,yo=new L,Un=new L,Xi=new L,qi=new L,Sh=new L,_o=new L,Mo=new L,bo=new L,So=new jt,wo=new jt,Eo=new jt,vi=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ln.subVectors(i,e),Dn.subVectors(n,e),yo.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Dn),l=ln.dot(yo),c=Dn.dot(Dn),h=Dn.dot(yo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return So.setScalar(0),wo.setScalar(0),Eo.setScalar(0),So.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),Eo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(Eo,r.z),a}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Dn.subVectors(t,e),ln.cross(Dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),ln.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Xi.subVectors(i,n),qi.subVectors(r,n),_o.subVectors(t,n);let l=Xi.dot(_o),c=qi.dot(_o);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,i);let h=Xi.dot(Mo),f=qi.dot(Mo);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);bo.subVectors(t,r);let d=Xi.dot(bo),x=qi.dot(bo);if(x>=0&&d<=x)return e.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(qi,o);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return Sh.subVectors(r,i),o=(f-h)/(f-h+(d-x)),e.copy(i).addScaledVector(Sh,o);let p=1/(m+g+u);return a=g*p,o=u*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function To(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=pd(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=To(a,r,t+1/3),this.g=To(a,r,t),this.b=To(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return Jt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Oe(Pe.r*255,0,255))*65536+Math.round(Oe(Pe.g*255,0,255))*256+Math.round(Oe(Pe.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Pe.copy(this),e);let n=Pe.r,i=Pe.g,r=Pe.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=_e){Jt.fromWorkingColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,i=Pe.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Cr);let n=lo(jn.h,Cr.h,e),i=lo(jn.s,Cr.s,e),r=lo(jn.l,Cr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Rt;Rt.NAMES=wu;var Rd=0,Hn=class extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=gs(),this.name="",this.blending=ts,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=Ho,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ae=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new L,Pr=new Bt,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oh&&(t.usage=this.usage),t}};var na=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cd=0,Je=new Gt,Ao=new Ie,Yi=new L,We=new Sn,zs=new Sn,Se=new L,Te=class s extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?ia:na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Ao.lookAt(t),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(We.min,zs.min),We.expandByPoint(Se),Se.addVectors(We.max,zs.max),We.expandByPoint(Se)):(We.expandByPoint(zs.min),We.expandByPoint(zs.max))}We.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Se.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Se.add(Yi)),i=Math.max(i,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;let c=new L,h=new L,f=new L,u=new Bt,d=new Bt,x=new Bt,g=new L,m=new L;function p(R,w,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),x.fromBufferAttribute(r,b),h.sub(c),f.sub(c),d.sub(u),x.sub(u);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(C),o[R].add(g),o[w].add(g),o[b].add(g),l[R].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,w=_.length;R<w;++R){let b=_[R],C=b.start,D=b.count;for(let F=C,H=C+D;F<H;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let y=new L,v=new L,E=new L,M=new L;function S(R){E.fromBufferAttribute(i,R),M.copy(E);let w=o[R];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(M,w);let C=v.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,w=_.length;R<w;++R){let b=_[R],C=b.start,D=b.count;for(let F=C,H=C+D;F<H;F+=3)S(t.getX(F+0)),S(t.getX(F+1)),S(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let p=0;p<h;p++)u[x++]=c[d++]}return new xe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new Gt,fi=new ta,Ir=new Qe,Eh=new L,Lr=new L,Dr=new L,Ur=new L,Ro=new L,kr=new L,Th=new L,zr=new L,Tt=class extends Ie{constructor(t=new Te,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Ro.fromBufferAttribute(f,t),a?kr.addScaledVector(Ro,h):kr.addScaledVector(Ro.sub(e),h))}e.add(kr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(Ir.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Ir,Eh)===null||fi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(wh.copy(r).invert(),fi.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let M=o.getX(v),S=o.getX(v+1),R=o.getX(v+2);i=Nr(this,p,t,n,c,h,f,M,S,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);i=Nr(this,a,t,n,c,h,f,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let M=v,S=v+1,R=v+2;i=Nr(this,p,t,n,c,h,f,M,S,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let _=m,y=m+1,v=m+2;i=Nr(this,a,t,n,c,h,f,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Pd(s,t,e,n,i,r,a,o){let l;if(t.side===Ee?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ni,o),l===null)return null;zr.copy(o),zr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:s}}function Nr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Lr),s.getVertexPosition(l,Dr),s.getVertexPosition(c,Ur);let h=Pd(s,t,e,n,Lr,Dr,Ur,Th);if(h){let f=new L;vi.getBarycoord(Th,Lr,Dr,Ur,f),i&&(h.uv=vi.getInterpolatedAttribute(i,o,l,c,f,new Bt)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,f,new Bt)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};vi.getNormal(Lr,Dr,Ur,u.normal),h.face=u,h.barycoord=f}return h}var tn=class s extends Te{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function x(g,m,p,_,y,v,E,M,S,R,w){let b=v/S,C=E/R,D=v/2,F=E/2,H=M/2,X=S+1,O=R+1,et=0,I=0,q=new L;for(let st=0;st<O;st++){let lt=st*C-F;for(let Y=0;Y<X;Y++){let mt=Y*b-D;q[g]=mt*_,q[m]=lt*y,q[p]=H,c.push(q.x,q.y,q.z),q[g]=0,q[m]=0,q[p]=M>0?1:-1,h.push(q.x,q.y,q.z),f.push(Y/S),f.push(1-st/R),et+=1}}for(let st=0;st<R;st++)for(let lt=0;lt<S;lt++){let Y=u+lt+X*st,mt=u+lt+X*(st+1),W=u+(lt+1)+X*(st+1),tt=u+(lt+1)+X*st;l.push(Y,mt,tt),l.push(mt,W,tt),I+=6}o.addGroup(d,I,w),d+=I,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ue(s){let t={};for(let e=0;e<s.length;e++){let n=cs(s[e]);for(let i in n)t[i]=n[i]}return t}function Id(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Eu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Ld={clone:cs,merge:Ue},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sa=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new L,Ah=new Bt,Rh=new Bt,we=class extends sa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Rh),e.subVectors(Rh,Ah)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ki=-90,Zi=1,Cl=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new we(Ki,Zi,t,e);i.layers=this.layers,this.add(i);let r=new we(Ki,Zi,t,e);r.layers=this.layers,this.add(r);let a=new we(Ki,Zi,t,e);a.layers=this.layers,this.add(a);let o=new we(Ki,Zi,t,e);o.layers=this.layers,this.add(o);let l=new we(Ki,Zi,t,e);l.layers=this.layers,this.add(l);let c=new we(Ki,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ra=class extends ke{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ra(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:ti});r.uniforms.tEquirect.value=e;let a=new Tt(i,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Mn),new Cl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Co=new L,kd=new L,zd=new Ot,zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Co.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Co),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zd.getNormalMatrix(t),i=this.coplanarPoint(Co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Qe,Fr=new L,Xs=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],f=i[6],u=i[7],d=i[8],x=i[9],g=i[10],m=i[11],p=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-r,u-c,m-d,v-p).normalize(),n[1].setComponents(l+r,u+c,m+d,v+p).normalize(),n[2].setComponents(l+a,u+h,m+x,v+_).normalize(),n[3].setComponents(l-a,u-h,m-x,v-_).normalize(),n[4].setComponents(l-o,u-f,m-g,v-y).normalize(),e===Nn)n[5].setComponents(l+o,u+f,m+g,v+y).normalize();else if(e===Jr)n[5].setComponents(o,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Fr.x=i.normal.x>0?t.max.x:t.min.x,Fr.y=i.normal.y>0?t.max.y:t.min.y,Fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Tu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nd(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],g=f[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let g=f[d];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Xe=class s extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let _=p*u-a;for(let y=0;y<c;y++){let v=y*f-r;x.push(v,-_,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let y=_+c*p,v=_+c*(p+1),E=_+1+c*(p+1),M=_+1+c*p;d.push(y,v,M),d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new te(x,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,zp=`struct PhysicalMaterial {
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,h0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:Hd,alphatest_fragment:Vd,alphatest_pars_fragment:Gd,aomap_fragment:Wd,aomap_pars_fragment:$d,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:Kd,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:jd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:ep,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,cube_uv_reflection_fragment:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:up,emissivemap_fragment:fp,emissivemap_pars_fragment:dp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:xp,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:_p,fog_vertex:Mp,fog_pars_vertex:bp,fog_fragment:Sp,fog_pars_fragment:wp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Up,lights_physical_fragment:kp,lights_physical_pars_fragment:zp,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Gp,map_fragment:Wp,map_pars_fragment:$p,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:fm,premultiplied_alpha_fragment:dm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:_m,shadowmap_vertex:Mm,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:wm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Im,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Um,uv_vertex:km,worldpos_vertex:zm,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:Hm,cube_frag:Vm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:$m,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:Km,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:t0,meshmatcap_vert:e0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:o0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:h0,points_vert:u0,points_frag:f0,shadow_vert:d0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},at={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},_n={basic:{uniforms:Ue([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ue([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ue([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ue([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ue([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ue([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ue([at.points,at.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ue([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ue([at.common,at.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ue([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ue([at.sprite,at.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ue([at.common,at.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ue([at.lights,at.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};_n.physical={uniforms:Ue([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Or={r:0,b:0,g:0},pi=new fn,x0=new Gt;function v0(s,t,e,n,i,r,a){let o=new Rt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function g(_){let y=!1,v=x(_);v===null?p(o,l):v&&v.isColor&&(p(v,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,y){let v=x(y);v&&(v.isCubeTexture||v.mapping===_a)?(h===void 0&&(h=new Tt(new tn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:cs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),pi.copy(y.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(pi)),h.material.toneMapped=Jt.getTransfer(v.colorSpace)!==se,(f!==v||u!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Tt(new Xe(2,2),new en({name:"BackgroundMaterial",uniforms:cs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(Or,Eu(s)),n.buffers.color.setClear(Or.r,Or.g,Or.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:m}}function y0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(b,C,D,F,H){let X=!1,O=f(F,D,C);r!==O&&(r=O,c(r.object)),X=d(b,F,D,H),X&&x(b,F,D,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(b,C,D,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function f(b,C,D){let F=D.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let X=H[C.id];X===void 0&&(X={},H[C.id]=X);let O=X[F];return O===void 0&&(O=u(l()),X[F]=O),O}function u(b){let C=[],D=[],F=[];for(let H=0;H<e;H++)C[H]=0,D[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,C,D,F){let H=r.attributes,X=C.attributes,O=0,et=D.getAttributes();for(let I in et)if(et[I].location>=0){let st=H[I],lt=X[I];if(lt===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function x(b,C,D,F){let H={},X=C.attributes,O=0,et=D.getAttributes();for(let I in et)if(et[I].location>=0){let st=X[I];st===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));let lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),H[I]=lt,O++}r.attributes=H,r.attributesNum=O,r.index=F}function g(){let b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let D=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;D[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),H[b]!==C&&(s.vertexAttribDivisor(b,C),H[b]=C)}function _(){let b=r.newAttributes,C=r.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==b[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function y(b,C,D,F,H,X,O){O===!0?s.vertexAttribIPointer(b,C,D,H,X):s.vertexAttribPointer(b,C,D,F,H,X)}function v(b,C,D,F){g();let H=F.attributes,X=D.getAttributes(),O=C.defaultAttributeValues;for(let et in X){let I=X[et];if(I.location>=0){let q=H[et];if(q===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let st=q.normalized,lt=q.itemSize,Y=t.get(q);if(Y===void 0)continue;let mt=Y.buffer,W=Y.type,tt=Y.bytesPerElement,pt=W===s.INT||W===s.UNSIGNED_INT||q.gpuType===ic;if(q.isInterleavedBufferAttribute){let rt=q.data,It=rt.stride,zt=q.offset;if(rt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<I.locationSize;Wt++)p(I.location+Wt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Wt=0;Wt<I.locationSize;Wt++)m(I.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let Wt=0;Wt<I.locationSize;Wt++)y(I.location+Wt,lt/I.locationSize,W,st,It*tt,(zt+lt/I.locationSize*Wt)*tt,pt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<I.locationSize;rt++)p(I.location+rt,q.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<I.locationSize;rt++)m(I.location+rt);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let rt=0;rt<I.locationSize;rt++)y(I.location+rt,lt/I.locationSize,W,st,lt*tt,lt/I.locationSize*rt*tt,pt)}}else if(O!==void 0){let st=O[et];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(I.location,st);break;case 3:s.vertexAttrib3fv(I.location,st);break;case 4:s.vertexAttrib4fv(I.location,st);break;default:s.vertexAttrib1fv(I.location,st)}}}}_()}function E(){R();for(let b in n){let C=n[b];for(let D in C){let F=C[D];for(let H in F)h(F[H].object),delete F[H];delete C[D]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let D in C){let F=C[D];for(let H in F)h(F[H].object),delete F[H];delete C[D]}delete n[b.id]}function S(b){for(let C in n){let D=n[C];if(D[b.id]===void 0)continue;let F=D[b.id];for(let H in F)h(F[H].object),delete F[H];delete D[b.id]}}function R(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function _0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],h[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*u[g];e.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function M0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(S){return!(S!==je&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let R=S===tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==On&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hn&&!R)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:M}}function b0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new zn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||x===null||x.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,v=p.clippingState||null;l.value=v,v=h(x,u,y,d);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=d+g*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==g;++y,v+=4)a.copy(f[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function S0(s){let t=new WeakMap;function e(a,o){return o===Ko?a.mapping=rs:o===Zo&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ko||o===Zo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var aa=class extends sa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qi=4,Ch=[.125,.215,.35,.446,.526,.582],yi=20,Po=new aa,Ph=new Rt,Io=null,Lo=0,Do=0,Uo=!1,gi=(1+Math.sqrt(5))/2,Ji=1/gi,Ih=[new L(-gi,Ji,0),new L(gi,Ji,0),new L(-Ji,0,gi),new L(Ji,0,gi),new L(0,gi,-Ji),new L(0,gi,Ji),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],si=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Lo,Do),this._renderer.xr.enabled=Uo,t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Lo=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:tr,format:je,colorSpace:ms,depthBuffer:!1},i=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w0(r)),this._blurMaterial=E0(r,t,e)}return i}_compileMaterial(t){let e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Po)}_sceneToCubeUV(t,e,n,i){let o=new we(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Ph),h.toneMapping=ei,h.autoClear=!1;let d=new Ae({name:"PMREM.Background",side:Ee,depthWrite:!1,depthTest:!1}),x=new Tt(new tn,d),g=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(Ph),g=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;Br(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===rs||t.mapping===as;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Po)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ih[(i-r-1)%Ih.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Tt(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yi-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);let p=[],_=0;for(let S=0;S<yi;++S){let R=S/g,w=Math.exp(-R*R/2);p.push(w),S===0?_+=w:S<m&&(_+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/_;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=x,u.mipInt.value=y-n;let v=this._sizeLods[i],E=3*v*(i>y-Qi?i-y+Qi:0),M=4*(this._cubeSize-v);Br(e,E,M,3*v,2*v),l.setRenderTarget(e),l.render(f,Po)}};function w0(s){let t=[],e=[],n=[],i=s,r=s-Qi+1+Ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Qi?l=Ch[a-s+Qi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,g=3,m=2,p=1,_=new Float32Array(g*x*d),y=new Float32Array(m*x*d),v=new Float32Array(p*x*d);for(let M=0;M<d;M++){let S=M%3*2/3-1,R=M>2?0:-1,w=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];_.set(w,g*x*M),y.set(u,m*x*M);let b=[M,M,M,M,M,M];v.set(b,p*x*M)}let E=new Te;E.setAttribute("position",new xe(_,g)),E.setAttribute("uv",new xe(y,m)),E.setAttribute("faceIndex",new xe(v,p)),t.push(E),i>Qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(s,t,e){let n=new Bn(s,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function E0(s,t,e){let n=new Float32Array(yi),i=new L(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Dh(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Uh(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function T0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ko||l===Zo,h=l===rs||l===as;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new si(s)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new si(s)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function A0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function R0(s,t,e,n){let i={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let g=u.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}u.removeEventListener("dispose",a),delete i[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let x in u)t.update(u[x],s.ARRAY_BUFFER);let d=f.morphAttributes;for(let x in d){let g=d[x];for(let m=0,p=g.length;m<p;m++)t.update(g[m],s.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,x=f.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let y=0,v=_.length;y<v;y+=3){let E=_[y+0],M=_[y+1],S=_[y+2];u.push(E,M,M,S,S,E)}}else if(x!==void 0){let _=x.array;g=x.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let E=y+0,M=y+1,S=y+2;u.push(E,M,M,S,S,E)}}else return;let m=new(Su(u)?ia:na)(u,1);m.version=g;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function C0(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,x){x!==0&&(s.drawElementsInstanced(n,d,r,u*a,x),e.update(d,n,x))}function h(u,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,n,1)}function f(u,d,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,x);let p=0;for(let _=0;_<x;_++)p+=d[_]*g[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function P0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function I0(s,t,e){let n=new WeakMap,i=new jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let v=o.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*f),S=new Qr(M,v,E,f);S.type=hn,S.needsUpdate=!0;let R=y*4;for(let b=0;b<f;b++){let C=m[b],D=p[b],F=_[b],H=v*E*4*b;for(let X=0;X<C.count;X++){let O=X*R;d===!0&&(i.fromBufferAttribute(C,X),M[H+O+0]=i.x,M[H+O+1]=i.y,M[H+O+2]=i.z,M[H+O+3]=0),x===!0&&(i.fromBufferAttribute(D,X),M[H+O+4]=i.x,M[H+O+5]=i.y,M[H+O+6]=i.z,M[H+O+7]=0),g===!0&&(i.fromBufferAttribute(F,X),M[H+O+8]=i.x,M[H+O+9]=i.y,M[H+O+10]=i.z,M[H+O+11]=F.itemSize===4?i.w:1)}}u={count:f,texture:S,size:new Bt(v,E)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function L0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var oa=class extends ke{constructor(t,e,n,i,r,a,o,l,c,h=es){if(h!==es&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=bi),n===void 0&&h===ls&&(n=os),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Au=new ke,kh=new oa(1,1),Ru=new Qr,Cu=new Rl,Pu=new ra,zh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function xs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=zh[i];if(r===void 0&&(r=new Float32Array(i),zh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ba(s,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function D0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function U0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),be(e,t)}}function k0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),be(e,t)}}function z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),be(e,t)}}function N0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Bh.set(n),s.uniformMatrix2fv(this.addr,!1,Bh),be(e,n)}}function F0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Oh.set(n),s.uniformMatrix3fv(this.addr,!1,Oh),be(e,n)}}function O0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;Fh.set(n),s.uniformMatrix4fv(this.addr,!1,Fh),be(e,n)}}function B0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),be(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),be(e,t)}}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),be(e,t)}}function W0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),be(e,t)}}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),be(e,t)}}function q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),be(e,t)}}function Y0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(kh.compareFunction=bu,r=kh):r=Au,e.setTexture2D(t||r,i)}function K0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Cu,i)}function Z0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Pu,i)}function J0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ru,i)}function j0(s){switch(s){case 5126:return D0;case 35664:return U0;case 35665:return k0;case 35666:return z0;case 35674:return N0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return $0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}function Q0(s,t){s.uniform1fv(this.addr,t)}function tg(s,t){let e=xs(t,this.size,2);s.uniform2fv(this.addr,e)}function eg(s,t){let e=xs(t,this.size,3);s.uniform3fv(this.addr,e)}function ng(s,t){let e=xs(t,this.size,4);s.uniform4fv(this.addr,e)}function ig(s,t){let e=xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function sg(s,t){let e=xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function rg(s,t){let e=xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ag(s,t){s.uniform1iv(this.addr,t)}function og(s,t){s.uniform2iv(this.addr,t)}function lg(s,t){s.uniform3iv(this.addr,t)}function cg(s,t){s.uniform4iv(this.addr,t)}function hg(s,t){s.uniform1uiv(this.addr,t)}function ug(s,t){s.uniform2uiv(this.addr,t)}function fg(s,t){s.uniform3uiv(this.addr,t)}function dg(s,t){s.uniform4uiv(this.addr,t)}function pg(s,t,e){let n=this.cache,i=t.length,r=ba(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Au,r[a])}function mg(s,t,e){let n=this.cache,i=t.length,r=ba(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Cu,r[a])}function gg(s,t,e){let n=this.cache,i=t.length,r=ba(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Pu,r[a])}function xg(s,t,e){let n=this.cache,i=t.length,r=ba(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ru,r[a])}function vg(s){switch(s){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}var Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}},Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},ko=/(\w+)(\])?(\[|\.)?/g;function Hh(s,t){s.seq.push(t),s.map[t.id]=t}function yg(s,t,e){let n=s.name,i=n.length;for(ko.lastIndex=0;;){let r=ko.exec(n),a=ko.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Hh(e,c===void 0?new Il(o,s,t):new Ll(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Dl(o),Hh(e,f)),e=f}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);yg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Vh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var _g=37297,Mg=0;function bg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gh=new Ot;function Sg(s){Jt._getMatrix(Gh,Jt.workingColorSpace,s);let t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Ma:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+bg(s.getShaderSource(t),a)}else return i}function wg(s,t){let e=Sg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eg(s,t){let e;switch(t){case Jf:e="Linear";break;case jf:e="Reinhard";break;case Qf:e="Cineon";break;case Qs:e="ACESFilmic";break;case ed:e="AgX";break;case nd:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hr=new L;function Tg(){Jt.getLuminanceCoefficients(Hr);let s=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Rg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Hs(s){return s!==""}function $h(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(s){return s.replace(Pg,Lg)}var Ig=new Map;function Lg(s,t){let e=Vt[t];if(e===void 0){let n=Ig.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ul(e)}var Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(s){return s.replace(Dg,Ug)}function Ug(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Yh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function kg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===js?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function zg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ng(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function Fg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case Zf:t="ENVMAP_BLENDING_ADD";break}return t}function Og(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kg(e),c=zg(e),h=Ng(e),f=Fg(e),u=Og(e),d=Ag(e),x=Rg(r),g=i.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(m=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ei?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),a=Ul(a),a=$h(a,e),a=Xh(a,e),o=Ul(o),o=$h(o,e),o=Xh(o,e),a=qh(a),o=qh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+a,v=_+p+o,E=Vh(i,i.VERTEX_SHADER,y),M=Vh(i,i.FRAGMENT_SHADER,v);i.attachShader(g,E),i.attachShader(g,M),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(g).trim(),F=i.getShaderInfoLog(E).trim(),H=i.getShaderInfoLog(M).trim(),X=!0,O=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,M);else{let et=Wh(i,E,"vertex"),I=Wh(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+et+`
`+I)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||H==="")&&(O=!1);O&&(C.diagnostics={runnable:X,programLog:D,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(E),i.deleteShader(M),R=new is(i,g),w=Cg(i,g)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(g,_g)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}var Hg=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zl(t),e.set(t,n)),n}},zl=class{constructor(t){this.id=Hg++,this.code=t,this.usedTimes=0}};function Vg(s,t,e,n,i,r,a){let o=new ea,l=new kl,c=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures,d=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,C,D,F){let H=D.fog,X=F.geometry,O=w.isMeshStandardMaterial?D.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),I=et&&et.mapping===_a?et.image.height:null,q=x[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let st=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,lt=st!==void 0?st.length:0,Y=0;X.morphAttributes.position!==void 0&&(Y=1),X.morphAttributes.normal!==void 0&&(Y=2),X.morphAttributes.color!==void 0&&(Y=3);let mt,W,tt,pt;if(q){let ie=_n[q];mt=ie.vertexShader,W=ie.fragmentShader}else mt=w.vertexShader,W=w.fragmentShader,l.update(w),tt=l.getVertexShaderID(w),pt=l.getFragmentShaderID(w);let rt=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),zt=F.isInstancedMesh===!0,Wt=F.isBatchedMesh===!0,de=!!w.map,Kt=!!w.matcap,ge=!!et,N=!!w.aoMap,Ke=!!w.lightMap,Xt=!!w.bumpMap,qt=!!w.normalMap,Ct=!!w.displacementMap,oe=!!w.emissiveMap,At=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,B=w.clearcoat>0,J=w.dispersion>0,Q=w.iridescence>0,Z=w.sheen>0,wt=w.transmission>0,ht=T&&!!w.anisotropyMap,gt=B&&!!w.clearcoatMap,Zt=B&&!!w.clearcoatNormalMap,nt=B&&!!w.clearcoatRoughnessMap,vt=Q&&!!w.iridescenceMap,Pt=Q&&!!w.iridescenceThicknessMap,Lt=Z&&!!w.sheenColorMap,yt=Z&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Ht=!!w.specularColorMap,re=!!w.specularIntensityMap,U=wt&&!!w.transmissionMap,ct=wt&&!!w.thicknessMap,$=!!w.gradientMap,j=!!w.alphaMap,dt=w.alphaTest>0,ut=!!w.alphaHash,Nt=!!w.extensions,pe=ei;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(pe=s.toneMapping);let Re={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:mt,fragmentShader:W,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&F._colorsTexture!==null,instancing:zt,instancingColor:zt&&F.instanceColor!==null,instancingMorph:zt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ms,alphaToCoverage:!!w.alphaToCoverage,map:de,matcap:Kt,envMap:ge,envMapMode:ge&&et.mapping,envMapCubeUVHeight:I,aoMap:N,lightMap:Ke,bumpMap:Xt,normalMap:qt,displacementMap:u&&Ct,emissiveMap:oe,normalMapObjectSpace:qt&&w.normalMapType===ad,normalMapTangentSpace:qt&&w.normalMapType===hc,metalnessMap:At,roughnessMap:P,anisotropy:T,anisotropyMap:ht,clearcoat:B,clearcoatMap:gt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:Z,sheenColorMap:Lt,sheenRoughnessMap:yt,specularMap:Yt,specularColorMap:Ht,specularIntensityMap:re,transmission:wt,transmissionMap:U,thicknessMap:ct,gradientMap:$,opaque:w.transparent===!1&&w.blending===ts&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:dt,alphaHash:ut,combine:w.combine,mapUv:de&&g(w.map.channel),aoMapUv:N&&g(w.aoMap.channel),lightMapUv:Ke&&g(w.lightMap.channel),bumpMapUv:Xt&&g(w.bumpMap.channel),normalMapUv:qt&&g(w.normalMap.channel),displacementMapUv:Ct&&g(w.displacementMap.channel),emissiveMapUv:oe&&g(w.emissiveMap.channel),metalnessMapUv:At&&g(w.metalnessMap.channel),roughnessMapUv:P&&g(w.roughnessMap.channel),anisotropyMapUv:ht&&g(w.anisotropyMap.channel),clearcoatMapUv:gt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&g(w.sheenRoughnessMap.channel),specularMapUv:Yt&&g(w.specularMap.channel),specularColorMapUv:Ht&&g(w.specularColorMap.channel),specularIntensityMapUv:re&&g(w.specularIntensityMap.channel),transmissionMapUv:U&&g(w.transmissionMap.channel),thicknessMapUv:ct&&g(w.thicknessMap.channel),alphaMapUv:j&&g(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(qt||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(de||j),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:It,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:de&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:oe&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===me,flipSided:w.side===Ee,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let b=x[w.type],C;if(b){let D=_n[b];C=Ld.clone(D.uniforms)}else C=w.uniforms;return C}function E(w,b){let C;for(let D=0,F=h.length;D<F;D++){let H=h[D];if(H.cacheKey===b){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Bg(s,b,w,r),h.push(C)),C}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:R}}function Gg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Wg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Kh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Zh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,x,g,m){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=m),t++,p}function o(f,u,d,x,g,m){let p=a(f,u,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(f,u,d,x,g,m){let p=a(f,u,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Wg),n.length>1&&n.sort(u||Kh),i.length>1&&i.sort(u||Kh)}function h(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function $g(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Zh,s.set(n,[a])):i>=r.length?(a=new Zh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Rt};break;case"SpotLight":e={position:new L,direction:new L,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function qg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Yg=0;function Kg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Zg(s){let t=new Xg,e=qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Gt,a=new Gt;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,_=0,y=0,v=0,E=0,M=0,S=0;c.sort(Kg);for(let w=0,b=c.length;w<b;w++){let C=c[w],D=C.color,F=C.intensity,H=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*F,f+=D.g*F,u+=D.b*F;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],F);S++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let et=C.shadow,I=e.get(C);I.shadowIntensity=et.intensity,I.shadowBias=et.bias,I.shadowNormalBias=et.normalBias,I.shadowRadius=et.radius,I.shadowMapSize=et.mapSize,n.directionalShadow[d]=I,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=O,d++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(F),O.distance=H,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[g]=O;let et=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,et.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[g]=et.matrix,C.castShadow){let I=e.get(C);I.shadowIntensity=et.intensity,I.shadowBias=et.bias,I.shadowNormalBias=et.normalBias,I.shadowRadius=et.radius,I.shadowMapSize=et.mapSize,n.spotShadow[g]=I,n.spotShadowMap[g]=X,v++}g++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(D).multiplyScalar(F),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let et=C.shadow,I=e.get(C);I.shadowIntensity=et.intensity,I.shadowBias=et.bias,I.shadowNormalBias=et.normalBias,I.shadowRadius=et.radius,I.shadowMapSize=et.mapSize,I.shadowCameraNear=et.camera.near,I.shadowCameraFar=et.camera.far,n.pointShadow[x]=I,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=C.shadow.matrix,y++}n.point[x]=O,x++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(F),O.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,R.directionalLength=d,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=S,n.version=Yg++)}function l(c,h){let f=0,u=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Jh(s){let t=new Zg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Jh(s),t.set(i,[o])):r>=a.length?(o=new Jh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nl=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`;function tx(s,t,e){let n=new Xs,i=new Bt,r=new Bt,a=new jt,o=new Nl({depthPacking:rd}),l=new Fl,c={},h=e.maxTextureSize,f={[ni]:Ee,[Ee]:ni,[me]:me},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:jg,fragmentShader:Qg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Te;x.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Tt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uu;let p=this.type;this.render=function(M,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ti),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==kn&&this.type===kn,H=p===kn&&this.type!==kn;for(let X=0,O=M.length;X<O;X++){let et=M[X],I=et.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let q=I.getFrameExtents();if(i.multiply(q),r.copy(I.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,I.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,I.mapSize.y=r.y)),I.map===null||F===!0||H===!0){let lt=this.type!==kn?{minFilter:$e,magFilter:$e}:{};I.map!==null&&I.map.dispose(),I.map=new Bn(i.x,i.y,lt),I.map.texture.name=et.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();let st=I.getViewportCount();for(let lt=0;lt<st;lt++){let Y=I.getViewport(lt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a),I.updateMatrices(et,lt),n=I.getFrustum(),v(S,R,I.camera,et,this.type)}I.isPointLightShadow!==!0&&this.type===kn&&_(I,R),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,b,C)};function _(M,S){let R=t.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Bn(i.x,i.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(S,null,R,u,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(S,null,R,d,g,null)}function y(M,S,R,w){let b=null,C=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let D=b.uuid,F=S.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let X=H[F];X===void 0&&(X=b.clone(),H[F]=X,S.addEventListener("dispose",E)),b=X}if(b.visible=S.visible,b.wireframe=S.wireframe,w===kn?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:f[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=R}return b}function v(M,S,R,w,b){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===kn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let F=t.update(M),H=M.material;if(Array.isArray(H)){let X=F.groups;for(let O=0,et=X.length;O<et;O++){let I=X[O],q=H[I.materialIndex];if(q&&q.visible){let st=y(M,q,w,b);M.onBeforeShadow(s,M,S,R,F,st,I),s.renderBufferDirect(R,null,F,st,M,I),M.onAfterShadow(s,M,S,R,F,st,I)}}}else if(H.visible){let X=y(M,H,w,b);M.onBeforeShadow(s,M,S,R,F,X,null),s.renderBufferDirect(R,null,F,X,M,null),M.onAfterShadow(s,M,S,R,F,X,null)}}let D=M.children;for(let F=0,H=D.length;F<H;F++)v(D[F],S,R,w,b)}function E(M){M.target.removeEventListener("dispose",E);for(let R in c){let w=c[R],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var ex={[Vo]:Go,[Wo]:qo,[$o]:Yo,[ss]:Xo,[Go]:Vo,[qo]:Wo,[Yo]:$o,[Xo]:ss};function nx(s,t){function e(){let U=!1,ct=new jt,$=null,j=new jt(0,0,0,0);return{setMask:function(dt){$!==dt&&!U&&(s.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){U=dt},setClear:function(dt,ut,Nt,pe,Re){Re===!0&&(dt*=pe,ut*=pe,Nt*=pe),ct.set(dt,ut,Nt,pe),j.equals(ct)===!1&&(s.clearColor(dt,ut,Nt,pe),j.copy(ct))},reset:function(){U=!1,$=null,j.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,$=null,j=null,dt=null;return{setReversed:function(ut){if(ct!==ut){let Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let pe=dt;dt=null,this.setClear(pe)}ct=ut},getReversed:function(){return ct},setTest:function(ut){ut?rt(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(ut){$!==ut&&!U&&(s.depthMask(ut),$=ut)},setFunc:function(ut){if(ct&&(ut=ex[ut]),j!==ut){switch(ut){case Vo:s.depthFunc(s.NEVER);break;case Go:s.depthFunc(s.ALWAYS);break;case Wo:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case Xo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ut}},setLocked:function(ut){U=ut},setClear:function(ut){dt!==ut&&(ct&&(ut=1-ut),s.clearDepth(ut),dt=ut)},reset:function(){U=!1,$=null,j=null,dt=null,ct=!1}}}function i(){let U=!1,ct=null,$=null,j=null,dt=null,ut=null,Nt=null,pe=null,Re=null;return{setTest:function(ie){U||(ie?rt(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!U&&(s.stencilMask(ie),ct=ie)},setFunc:function(ie,sn,Rn){($!==ie||j!==sn||dt!==Rn)&&(s.stencilFunc(ie,sn,Rn),$=ie,j=sn,dt=Rn)},setOp:function(ie,sn,Rn){(ut!==ie||Nt!==sn||pe!==Rn)&&(s.stencilOp(ie,sn,Rn),ut=ie,Nt=sn,pe=Rn)},setLocked:function(ie){U=ie},setClear:function(ie){Re!==ie&&(s.clearStencil(ie),Re=ie)},reset:function(){U=!1,ct=null,$=null,j=null,dt=null,ut=null,Nt=null,pe=null,Re=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,_=null,y=null,v=null,E=null,M=null,S=new Rt(0,0,0),R=0,w=!1,b=null,C=null,D=null,F=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,et=0,I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(I)[1]),O=et>=1):I.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),O=et>=2);let q=null,st={},lt=s.getParameter(s.SCISSOR_BOX),Y=s.getParameter(s.VIEWPORT),mt=new jt().fromArray(lt),W=new jt().fromArray(Y);function tt(U,ct,$,j){let dt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(U,ut),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<$;Nt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(ct+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ut}let pt={};pt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(ss),Xt(!1),qt(jc),rt(s.CULL_FACE),N(ti);function rt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function It(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function zt(U,ct){return f[U]!==ct?(s.bindFramebuffer(U,ct),f[U]=ct,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ct),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(U,ct){let $=d,j=!1;if(U){$=u.get(ct),$===void 0&&($=[],u.set(ct,$));let dt=U.textures;if($.length!==dt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Nt=dt.length;ut<Nt;ut++)$[ut]=s.COLOR_ATTACHMENT0+ut;$.length=dt.length,j=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,j=!0);j&&s.drawBuffers($)}function de(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let Kt={[xi]:s.FUNC_ADD,[Lf]:s.FUNC_SUBTRACT,[Df]:s.FUNC_REVERSE_SUBTRACT};Kt[Uf]=s.MIN,Kt[kf]=s.MAX;let ge={[zf]:s.ZERO,[Nf]:s.ONE,[Ff]:s.SRC_COLOR,[Bo]:s.SRC_ALPHA,[Wf]:s.SRC_ALPHA_SATURATE,[Vf]:s.DST_COLOR,[Bf]:s.DST_ALPHA,[Of]:s.ONE_MINUS_SRC_COLOR,[Ho]:s.ONE_MINUS_SRC_ALPHA,[Gf]:s.ONE_MINUS_DST_COLOR,[Hf]:s.ONE_MINUS_DST_ALPHA,[$f]:s.CONSTANT_COLOR,[Xf]:s.ONE_MINUS_CONSTANT_COLOR,[qf]:s.CONSTANT_ALPHA,[Yf]:s.ONE_MINUS_CONSTANT_ALPHA};function N(U,ct,$,j,dt,ut,Nt,pe,Re,ie){if(U===ti){g===!0&&(It(s.BLEND),g=!1);return}if(g===!1&&(rt(s.BLEND),g=!0),U!==If){if(U!==m||ie!==w){if((p!==xi||v!==xi)&&(s.blendEquation(s.FUNC_ADD),p=xi,v=xi),ie)switch(U){case ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qc:s.blendFunc(s.ONE,s.ONE);break;case th:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case th:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case eh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,E=null,M=null,S.set(0,0,0),R=0,m=U,w=ie}return}dt=dt||ct,ut=ut||$,Nt=Nt||j,(ct!==p||dt!==v)&&(s.blendEquationSeparate(Kt[ct],Kt[dt]),p=ct,v=dt),($!==_||j!==y||ut!==E||Nt!==M)&&(s.blendFuncSeparate(ge[$],ge[j],ge[ut],ge[Nt]),_=$,y=j,E=ut,M=Nt),(pe.equals(S)===!1||Re!==R)&&(s.blendColor(pe.r,pe.g,pe.b,Re),S.copy(pe),R=Re),m=U,w=!1}function Ke(U,ct){U.side===me?It(s.CULL_FACE):rt(s.CULL_FACE);let $=U.side===Ee;ct&&($=!$),Xt($),U.blending===ts&&U.transparent===!1?N(ti):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(U){b!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),b=U)}function qt(U){U!==Cf?(rt(s.CULL_FACE),U!==C&&(U===jc?s.cullFace(s.BACK):U===Pf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),C=U}function Ct(U){U!==D&&(O&&s.lineWidth(U),D=U)}function oe(U,ct,$){U?(rt(s.POLYGON_OFFSET_FILL),(F!==ct||H!==$)&&(s.polygonOffset(ct,$),F=ct,H=$)):It(s.POLYGON_OFFSET_FILL)}function At(U){U?rt(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function P(U){U===void 0&&(U=s.TEXTURE0+X-1),q!==U&&(s.activeTexture(U),q=U)}function T(U,ct,$){$===void 0&&(q===null?$=s.TEXTURE0+X-1:$=q);let j=st[$];j===void 0&&(j={type:void 0,texture:void 0},st[$]=j),(j.type!==U||j.texture!==ct)&&(q!==$&&(s.activeTexture($),q=$),s.bindTexture(U,ct||pt[U]),j.type=U,j.texture=ct)}function B(){let U=st[q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(U){mt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function yt(U){W.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),W.copy(U))}function Yt(U,ct){let $=c.get(ct);$===void 0&&($=new WeakMap,c.set(ct,$));let j=$.get(U);j===void 0&&(j=s.getUniformBlockIndex(ct,U.name),$.set(U,j))}function Ht(U,ct){let j=c.get(ct).get(U);l.get(ct)!==j&&(s.uniformBlockBinding(ct,j,U.__bindingPointIndex),l.set(ct,j))}function re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},q=null,st={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,_=null,y=null,v=null,E=null,M=null,S=new Rt(0,0,0),R=0,w=!1,b=null,C=null,D=null,F=null,H=null,mt.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:It,bindFramebuffer:zt,drawBuffers:Wt,useProgram:de,setBlending:N,setMaterial:Ke,setFlipSided:Xt,setCullFace:qt,setLineWidth:Ct,setPolygonOffset:oe,setScissorTest:At,activeTexture:P,bindTexture:T,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Pt,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:Zt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Lt,viewport:yt,reset:re}}function jh(s,t,e,n){let i=ix(n);switch(e){case gu:return s*t;case vu:return s*t;case yu:return s*t*2;case ac:return s*t/i.components*i.byteLength;case oc:return s*t/i.components*i.byteLength;case _u:return s*t*2/i.components*i.byteLength;case lc:return s*t*2/i.components*i.byteLength;case xu:return s*t*3/i.components*i.byteLength;case je:return s*t*4/i.components*i.byteLength;case cc:return s*t*4/i.components*i.byteLength;case $r:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qo:case el:return Math.max(s,16)*Math.max(t,8)/4;case jo:case tl:return Math.max(s,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kr:case yl:case _l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mu:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bl:case Sl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ix(s){switch(s){case On:case du:return{byteLength:1,components:1};case Ws:case pu:case tr:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case bi:case ic:case hn:return{byteLength:4,components:1};case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function sx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return d?new OffscreenCanvas(P,T):$s("canvas")}function g(P,T,B){let J=1,Q=At(P);if((Q.width>B||Q.height>B)&&(J=B/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(J*Q.width),wt=Math.floor(J*Q.height);f===void 0&&(f=x(Z,wt));let ht=T?x(Z,wt):f;return ht.width=Z,ht.height=wt,ht.getContext("2d").drawImage(P,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+wt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,T,B,J,Q=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=T;if(T===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8)),T===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),T===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8)),T===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),T===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),T===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),T===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),T===s.RGBA){let wt=Q?Ma:Jt.getTransfer(J);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=wt===se?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(P,T){let B;return P?T===null||T===bi||T===os?B=s.DEPTH24_STENCIL8:T===hn?B=s.DEPTH32F_STENCIL8:T===Ws&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===os?B=s.DEPTH_COMPONENT24:T===hn?B=s.DEPTH_COMPONENT32F:T===Ws&&(B=s.DEPTH_COMPONENT16),B}function E(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==$e&&P.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){let T=P.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&h.delete(T)}function S(P){let T=P.target;T.removeEventListener("dispose",S),b(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let B=P.source,J=u.get(B);if(J){let Q=J[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(P),Object.keys(J).length===0&&u.delete(B)}n.remove(P)}function w(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let B=P.source,J=u.get(B);delete J[T.__cacheKey],a.memory.textures--}function b(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let Q=0;Q<T.__webglFramebuffer[J].length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[J][Q]);else s.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)s.deleteFramebuffer(T.__webglFramebuffer[J]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let B=P.textures;for(let J=0,Q=B.length;J<Q;J++){let Z=n.get(B[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(P)}let C=0;function D(){C=0}function F(){let P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function H(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function X(P,T){let B=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(B,P,T);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+T)}function O(P,T){let B=n.get(P);if(P.version>0&&B.__version!==P.version){W(B,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+T)}function et(P,T){let B=n.get(P);if(P.version>0&&B.__version!==P.version){W(B,P,T);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+T)}function I(P,T){let B=n.get(P);if(P.version>0&&B.__version!==P.version){tt(B,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+T)}let q={[Gs]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[Jo]:s.MIRRORED_REPEAT},st={[$e]:s.NEAREST,[id]:s.NEAREST_MIPMAP_NEAREST,[Mr]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[ro]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},lt={[od]:s.NEVER,[dd]:s.ALWAYS,[ld]:s.LESS,[bu]:s.LEQUAL,[cd]:s.EQUAL,[fd]:s.GEQUAL,[hd]:s.GREATER,[ud]:s.NOTEQUAL};function Y(P,T){if(T.type===hn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===ro||T.magFilter===Mr||T.magFilter===Mi||T.minFilter===Mn||T.minFilter===ro||T.minFilter===Mr||T.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,q[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,q[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,q[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,st[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,st[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==Mr&&T.minFilter!==Mi||T.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function mt(P,T){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));let J=T.source,Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));let Z=H(T);if(Z!==P.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Z].usedTimes++;let wt=Q[P.__cacheKey];wt!==void 0&&(Q[P.__cacheKey].usedTimes--,wt.usedTimes===0&&w(T)),P.__cacheKey=Z,P.__webglTexture=Q[Z].texture}return B}function W(P,T,B){let J=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=s.TEXTURE_3D);let Q=mt(P,T),Z=T.source;e.bindTexture(J,P.__webglTexture,s.TEXTURE0+B);let wt=n.get(Z);if(Z.version!==wt.__version||Q===!0){e.activeTexture(s.TEXTURE0+B);let ht=Jt.getPrimaries(Jt.workingColorSpace),gt=T.colorSpace===cn?null:Jt.getPrimaries(T.colorSpace),Zt=T.colorSpace===cn||ht===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let nt=g(T.image,!1,i.maxTextureSize);nt=oe(T,nt);let vt=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),Lt=y(T.internalFormat,vt,Pt,T.colorSpace,T.isVideoTexture);Y(J,T);let yt,Yt=T.mipmaps,Ht=T.isVideoTexture!==!0,re=wt.__version===void 0||Q===!0,U=Z.dataReady,ct=E(T,nt);if(T.isDepthTexture)Lt=v(T.format===ls,T.type),re&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,Lt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Lt,nt.width,nt.height,0,vt,Pt,null));else if(T.isDataTexture)if(Yt.length>0){Ht&&re&&e.texStorage2D(s.TEXTURE_2D,ct,Lt,Yt[0].width,Yt[0].height);for(let $=0,j=Yt.length;$<j;$++)yt=Yt[$],Ht?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,Pt,yt.data):e.texImage2D(s.TEXTURE_2D,$,Lt,yt.width,yt.height,0,vt,Pt,yt.data);T.generateMipmaps=!1}else Ht?(re&&e.texStorage2D(s.TEXTURE_2D,ct,Lt,nt.width,nt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,vt,Pt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,Lt,nt.width,nt.height,0,vt,Pt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ht&&re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Lt,Yt[0].width,Yt[0].height,nt.depth);for(let $=0,j=Yt.length;$<j;$++)if(yt=Yt[$],T.format!==je)if(vt!==null)if(Ht){if(U)if(T.layerUpdates.size>0){let dt=jh(yt.width,yt.height,T.format,T.type);for(let ut of T.layerUpdates){let Nt=yt.data.subarray(ut*dt/yt.data.BYTES_PER_ELEMENT,(ut+1)*dt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,ut,yt.width,yt.height,1,vt,Nt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,nt.depth,vt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Lt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,nt.depth,vt,Pt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Lt,yt.width,yt.height,nt.depth,0,vt,Pt,yt.data)}else{Ht&&re&&e.texStorage2D(s.TEXTURE_2D,ct,Lt,Yt[0].width,Yt[0].height);for(let $=0,j=Yt.length;$<j;$++)yt=Yt[$],T.format!==je?vt!==null?Ht?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Lt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,Pt,yt.data):e.texImage2D(s.TEXTURE_2D,$,Lt,yt.width,yt.height,0,vt,Pt,yt.data)}else if(T.isDataArrayTexture)if(Ht){if(re&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Lt,nt.width,nt.height,nt.depth),U)if(T.layerUpdates.size>0){let $=jh(nt.width,nt.height,T.format,T.type);for(let j of T.layerUpdates){let dt=nt.data.subarray(j*$/nt.data.BYTES_PER_ELEMENT,(j+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,vt,Pt,dt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Pt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,nt.width,nt.height,nt.depth,0,vt,Pt,nt.data);else if(T.isData3DTexture)Ht?(re&&e.texStorage3D(s.TEXTURE_3D,ct,Lt,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Pt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,nt.width,nt.height,nt.depth,0,vt,Pt,nt.data);else if(T.isFramebufferTexture){if(re)if(Ht)e.texStorage2D(s.TEXTURE_2D,ct,Lt,nt.width,nt.height);else{let $=nt.width,j=nt.height;for(let dt=0;dt<ct;dt++)e.texImage2D(s.TEXTURE_2D,dt,Lt,$,j,0,vt,Pt,null),$>>=1,j>>=1}}else if(Yt.length>0){if(Ht&&re){let $=At(Yt[0]);e.texStorage2D(s.TEXTURE_2D,ct,Lt,$.width,$.height)}for(let $=0,j=Yt.length;$<j;$++)yt=Yt[$],Ht?U&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,vt,Pt,yt):e.texImage2D(s.TEXTURE_2D,$,Lt,vt,Pt,yt);T.generateMipmaps=!1}else if(Ht){if(re){let $=At(nt);e.texStorage2D(s.TEXTURE_2D,ct,Lt,$.width,$.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Pt,nt)}else e.texImage2D(s.TEXTURE_2D,0,Lt,vt,Pt,nt);m(T)&&p(J),wt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function tt(P,T,B){if(T.image.length!==6)return;let J=mt(P,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+B);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+B);let wt=Jt.getPrimaries(Jt.workingColorSpace),ht=T.colorSpace===cn?null:Jt.getPrimaries(T.colorSpace),gt=T.colorSpace===cn||wt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Zt=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!Zt&&!nt?vt[j]=g(T.image[j],!0,i.maxCubemapSize):vt[j]=nt?T.image[j].image:T.image[j],vt[j]=oe(T,vt[j]);let Pt=vt[0],Lt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Yt=y(T.internalFormat,Lt,yt,T.colorSpace),Ht=T.isVideoTexture!==!0,re=Z.__version===void 0||J===!0,U=Q.dataReady,ct=E(T,Pt);Y(s.TEXTURE_CUBE_MAP,T);let $;if(Zt){Ht&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Yt,Pt.width,Pt.height);for(let j=0;j<6;j++){$=vt[j].mipmaps;for(let dt=0;dt<$.length;dt++){let ut=$[dt];T.format!==je?Lt!==null?Ht?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Lt,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Yt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ut.width,ut.height,Lt,yt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Yt,ut.width,ut.height,0,Lt,yt,ut.data)}}}else{if($=T.mipmaps,Ht&&re){$.length>0&&ct++;let j=At(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Yt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Lt,yt,vt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,vt[j].width,vt[j].height,0,Lt,yt,vt[j].data);for(let dt=0;dt<$.length;dt++){let Nt=$[dt].image[j].image;Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Nt.width,Nt.height,Lt,yt,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Yt,Nt.width,Nt.height,0,Lt,yt,Nt.data)}}else{Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Lt,yt,vt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,Lt,yt,vt[j]);for(let dt=0;dt<$.length;dt++){let ut=$[dt];Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Lt,yt,ut.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Yt,Lt,yt,ut.image[j])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),Z.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pt(P,T,B,J,Q,Z){let wt=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),gt=y(B.internalFormat,wt,ht,B.colorSpace),Zt=n.get(T),nt=n.get(B);if(nt.__renderTarget=T,!Zt.__hasExternalTextures){let vt=Math.max(1,T.width>>Z),Pt=Math.max(1,T.height>>Z);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,gt,vt,Pt,T.depth,0,wt,ht,null):e.texImage2D(Q,Z,gt,vt,Pt,0,wt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),qt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Xt(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Q,nt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(P,T,B){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let J=T.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(T.stencilBuffer,Q),wt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=Xt(T);qt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Z,T.width,T.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Z,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Z,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,P)}else{let J=T.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],wt=r.convert(Z.format,Z.colorSpace),ht=r.convert(Z.type),gt=y(Z.internalFormat,wt,ht,Z.colorSpace),Zt=Xt(T);B&&qt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,gt,T.width,T.height):qt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,gt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,gt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);let Q=J.__webglTexture,Z=Xt(T);if(T.depthTexture.format===es)qt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(T.depthTexture.format===ls)qt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function zt(P){let T=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");It(T.__webglFramebuffer,P)}else if(B){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=s.createRenderbuffer(),rt(T.__webglDepthbuffer[J],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),rt(T.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(P,T,B){let J=n.get(P);T!==void 0&&pt(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&zt(P)}function de(P){let T=P.texture,B=n.get(P),J=n.get(T);P.addEventListener("dispose",S);let Q=P.textures,Z=P.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=T.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let gt=0;gt<T.mipmaps.length;gt++)B.__webglFramebuffer[ht][gt]=s.createFramebuffer()}else B.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)B.__webglFramebuffer[ht]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(wt)for(let ht=0,gt=Q.length;ht<gt;ht++){let Zt=n.get(Q[ht]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&qt(P)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let gt=Q[ht];B.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let Zt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),vt=y(gt.internalFormat,Zt,nt,gt.colorSpace,P.isXRRenderTarget===!0),Pt=Xt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,vt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Y(s.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)pt(B.__webglFramebuffer[ht][gt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else pt(B.__webglFramebuffer[ht],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,gt=Q.length;ht<gt;ht++){let Zt=Q[ht],nt=n.get(Zt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),Y(s.TEXTURE_2D,Zt),pt(B.__webglFramebuffer,P,Zt,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),m(Zt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Y(ht,T),T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)pt(B.__webglFramebuffer[gt],P,T,s.COLOR_ATTACHMENT0,ht,gt);else pt(B.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ht,0);m(T)&&p(ht),e.unbindTexture()}P.depthBuffer&&zt(P)}function Kt(P){let T=P.textures;for(let B=0,J=T.length;B<J;B++){let Q=T[B];if(m(Q)){let Z=_(P),wt=n.get(Q).__webglTexture;e.bindTexture(Z,wt),p(Z),e.unbindTexture()}}}let ge=[],N=[];function Ke(P){if(P.samples>0){if(qt(P)===!1){let T=P.textures,B=P.width,J=P.height,Q=s.COLOR_BUFFER_BIT,Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(P),ht=T.length>1;if(ht)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Zt=n.get(T[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,B,J,0,0,B,J,Q,s.NEAREST),l===!0&&(ge.length=0,N.length=0,ge.push(s.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ge.push(Z),N.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let Zt=n.get(T[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Xt(P){return Math.min(i.maxSamples,P.samples)}function qt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function oe(P,T){let B=P.colorSpace,J=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==ms&&B!==cn&&(Jt.getTransfer(B)===se?(J!==je||Q!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function At(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=O,this.setTexture3D=et,this.setTextureCube=I,this.rebindTextures=Wt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=qt}function rx(s,t){function e(n,i=cn){let r,a=Jt.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return s.BYTE;if(n===pu)return s.SHORT;if(n===Ws)return s.UNSIGNED_SHORT;if(n===ic)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===tr)return s.HALF_FLOAT;if(n===gu)return s.ALPHA;if(n===xu)return s.RGB;if(n===je)return s.RGBA;if(n===vu)return s.LUMINANCE;if(n===yu)return s.LUMINANCE_ALPHA;if(n===es)return s.DEPTH_COMPONENT;if(n===ls)return s.DEPTH_STENCIL;if(n===ac)return s.RED;if(n===oc)return s.RED_INTEGER;if(n===_u)return s.RG;if(n===lc)return s.RG_INTEGER;if(n===cc)return s.RGBA_INTEGER;if(n===$r||n===Xr||n===qr||n===Yr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Qo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===yl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kr)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mu||n===Ml||n===bl||n===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Ol=class extends we{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},bn=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new ke,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hl=class extends ii{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,g=new Bl,m=e.getContextAttributes(),p=null,_=null,y=[],v=[],E=new Bt,M=null,S=new we;S.viewport=new jt;let R=new we;R.viewport=new jt;let w=[S,R],b=new Ol,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=y[W];return tt===void 0&&(tt=new Vs,y[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=y[W];return tt===void 0&&(tt=new Vs,y[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=y[W];return tt===void 0&&(tt=new Vs,y[W]=tt),tt.getHandSpace()};function F(W){let tt=v.indexOf(W.inputSource);if(tt===-1)return;let pt=y[tt];pt!==void 0&&(pt.update(W.inputSource,W.frame,c||a),pt.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",X);for(let W=0;W<y.length;W++){let tt=v[W];tt!==null&&(v[W]=null,y[W].disconnect(tt))}C=null,D=null,g.reset(),t.setRenderTarget(p),d=null,u=null,f=null,i=null,_=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",H),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Bn(d.framebufferWidth,d.framebufferHeight,{format:je,type:On,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,pt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?ls:es,pt=m.stencil?os:bi);let It={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(It),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Bn(u.textureWidth,u.textureHeight,{format:je,type:On,depthTexture:new oa(u.textureWidth,u.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(W){for(let tt=0;tt<W.removed.length;tt++){let pt=W.removed[tt],rt=v.indexOf(pt);rt>=0&&(v[rt]=null,y[rt].disconnect(pt))}for(let tt=0;tt<W.added.length;tt++){let pt=W.added[tt],rt=v.indexOf(pt);if(rt===-1){for(let zt=0;zt<y.length;zt++)if(zt>=v.length){v.push(pt),rt=zt;break}else if(v[zt]===null){v[zt]=pt,rt=zt;break}if(rt===-1)break}let It=y[rt];It&&It.connect(pt)}}let O=new L,et=new L;function I(W,tt,pt){O.setFromMatrixPosition(tt.matrixWorld),et.setFromMatrixPosition(pt.matrixWorld);let rt=O.distanceTo(et),It=tt.projectionMatrix.elements,zt=pt.projectionMatrix.elements,Wt=It[14]/(It[10]-1),de=It[14]/(It[10]+1),Kt=(It[9]+1)/It[5],ge=(It[9]-1)/It[5],N=(It[8]-1)/It[0],Ke=(zt[8]+1)/zt[0],Xt=Wt*N,qt=Wt*Ke,Ct=rt/(-N+Ke),oe=Ct*-N;if(tt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(oe),W.translateZ(Ct),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),It[10]===-1)W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let At=Wt+Ct,P=de+Ct,T=Xt-oe,B=qt+(rt-oe),J=Kt*de/P*At,Q=ge*de/P*At;W.projectionMatrix.makePerspective(T,B,J,Q,At,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let tt=W.near,pt=W.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),b.near=R.near=S.near=tt,b.far=R.far=S.far=pt,(C!==b.near||D!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,D=b.far),S.layers.mask=W.layers.mask|2,R.layers.mask=W.layers.mask|4,b.layers.mask=S.layers.mask|R.layers.mask;let rt=W.parent,It=b.cameras;q(b,rt);for(let zt=0;zt<It.length;zt++)q(It[zt],rt);It.length===2?I(b,S,R):b.projectionMatrix.copy(S.projectionMatrix),st(W,b,rt)};function st(W,tt,pt){pt===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(pt.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=El*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let lt=null;function Y(W,tt){if(h=tt.getViewerPose(c||a),x=tt,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let rt=!1;pt.length!==b.cameras.length&&(b.cameras.length=0,rt=!0);for(let zt=0;zt<pt.length;zt++){let Wt=pt[zt],de=null;if(d!==null)de=d.getViewport(Wt);else{let ge=f.getViewSubImage(u,Wt);de=ge.viewport,zt===0&&(t.setRenderTargetTextures(_,ge.colorTexture,u.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(_))}let Kt=w[zt];Kt===void 0&&(Kt=new we,Kt.layers.enable(zt),Kt.viewport=new jt,w[zt]=Kt),Kt.matrix.fromArray(Wt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Wt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(de.x,de.y,de.width,de.height),zt===0&&(b.matrix.copy(Kt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),rt===!0&&b.cameras.push(Kt)}let It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){let zt=f.getDepthInformation(pt[0]);zt&&zt.isValid&&zt.texture&&g.init(t,zt,i.renderState)}}for(let pt=0;pt<y.length;pt++){let rt=v[pt],It=y[pt];rt!==null&&It!==void 0&&It.update(rt,tt,c||a)}lt&&lt(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),x=null}let mt=new Tu;mt.setAnimationLoop(Y),this.setAnimationLoop=function(W){lt=W},this.dispose=function(){}}},mi=new fn,cx=new Gt;function hx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Eu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ee&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ee&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,mi.copy(v),mi.x*=-1,mi.y*=-1,mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(mi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ee&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ux(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(x(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(u(_),r[_.id]=M)}function h(_){let y=f();_.__bindingPointIndex=y;let v=s.createBuffer(),E=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,E,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=i[_.id],v=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,S=v.length;M<S;M++){let R=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,b=R.length;w<b;w++){let C=R[w];if(d(C,M,w,E)===!0){let D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],H=0;for(let X=0;X<F.length;X++){let O=F[X],et=g(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+H,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,H),H+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,y,v,E){let M=_.value,S=y+"_"+v;if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:E[S]=M.clone(),!0;{let R=E[S];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[S]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function x(_){let y=_.uniforms,v=0,E=16;for(let S=0,R=y.length;S<R;S++){let w=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,C=w.length;b<C;b++){let D=w[b],F=Array.isArray(D.value)?D.value:[D.value];for(let H=0,X=F.length;H<X;H++){let O=F[H],et=g(O),I=v%E,q=I%et.boundary,st=I+q;v+=q,st!==0&&E-st<et.storage&&(v+=E-st),D.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=et.storage}}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var hs=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=ei,this.toneMappingExposure=1;let v=this,E=!1,M=0,S=0,R=null,w=-1,b=null,C=new jt,D=new jt,F=null,H=new Rt(0),X=0,O=e.width,et=e.height,I=1,q=null,st=null,lt=new jt(0,0,O,et),Y=new jt(0,0,O,et),mt=!1,W=new Xs,tt=!1,pt=!1,rt=new Gt,It=new Gt,zt=new L,Wt=new jt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function ge(){return R===null?I:1}let N=n;function Ke(A,k){return e.getContext(A,k)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),N===null){let k="webgl2";if(N=Ke(k,A),N===null)throw Ke(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Xt,qt,Ct,oe,At,P,T,B,J,Q,Z,wt,ht,gt,Zt,nt,vt,Pt,Lt,yt,Yt,Ht,re,U;function ct(){Xt=new A0(N),Xt.init(),Ht=new rx(N,Xt),qt=new M0(N,Xt,t,Ht),Ct=new nx(N,Xt),qt.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),oe=new P0(N),At=new Gg,P=new sx(N,Xt,Ct,At,qt,Ht,oe),T=new S0(v),B=new T0(v),J=new Nd(N),re=new y0(N,J),Q=new R0(N,J,oe,re),Z=new L0(N,Q,J,oe),Lt=new I0(N,qt,P),nt=new b0(At),wt=new Vg(v,T,B,Xt,qt,re,nt),ht=new hx(v,At),gt=new $g,Zt=new Jg(Xt),Pt=new v0(v,T,B,Ct,Z,d,l),vt=new tx(v,Z,qt),U=new ux(N,oe,qt,Ct),yt=new _0(N,Xt,oe),Yt=new C0(N,Xt,oe),oe.programs=wt.programs,v.capabilities=qt,v.extensions=Xt,v.properties=At,v.renderLists=gt,v.shadowMap=vt,v.state=Ct,v.info=oe}ct();let $=new Hl(v,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(O,et,!1))},this.getSize=function(A){return A.set(O,et)},this.setSize=function(A,k,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,et=k,e.width=Math.floor(A*I),e.height=Math.floor(k*I),V===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(O*I,et*I).floor()},this.setDrawingBufferSize=function(A,k,V){O=A,et=k,I=V,e.width=Math.floor(A*V),e.height=Math.floor(k*V),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,k,V,G){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,k,V,G),Ct.viewport(C.copy(lt).multiplyScalar(I).round())},this.getScissor=function(A){return A.copy(Y)},this.setScissor=function(A,k,V,G){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,k,V,G),Ct.scissor(D.copy(Y).multiplyScalar(I).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){Ct.setScissorTest(mt=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){st=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(A=!0,k=!0,V=!0){let G=0;if(A){let z=!1;if(R!==null){let it=R.texture.format;z=it===cc||it===lc||it===oc}if(z){let it=R.texture.type,ft=it===On||it===bi||it===Ws||it===os||it===sc||it===rc,_t=Pt.getClearColor(),Mt=Pt.getClearAlpha(),Dt=_t.r,Ft=_t.g,bt=_t.b;ft?(x[0]=Dt,x[1]=Ft,x[2]=bt,x[3]=Mt,N.clearBufferuiv(N.COLOR,0,x)):(g[0]=Dt,g[1]=Ft,g[2]=bt,g[3]=Mt,N.clearBufferiv(N.COLOR,0,g))}else G|=N.COLOR_BUFFER_BIT}k&&(G|=N.DEPTH_BUFFER_BIT),V&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),Zt.dispose(),At.dispose(),T.dispose(),B.dispose(),Z.dispose(),re.dispose(),U.dispose(),wt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Vc),$.removeEventListener("sessionend",Gc),ci.stop()};function j(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=oe.autoReset,k=vt.enabled,V=vt.autoUpdate,G=vt.needsUpdate,z=vt.type;ct(),oe.autoReset=A,vt.enabled=k,vt.autoUpdate=V,vt.needsUpdate=G,vt.type=z}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Nt(A){let k=A.target;k.removeEventListener("dispose",Nt),pe(k)}function pe(A){Re(A),At.remove(A)}function Re(A){let k=At.get(A).programs;k!==void 0&&(k.forEach(function(V){wt.releaseProgram(V)}),A.isShaderMaterial&&wt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,V,G,z,it){k===null&&(k=de);let ft=z.isMesh&&z.matrixWorld.determinant()<0,_t=vf(A,k,V,G,z);Ct.setMaterial(G,ft);let Mt=V.index,Dt=1;if(G.wireframe===!0){if(Mt=Q.getWireframeAttribute(V),Mt===void 0)return;Dt=2}let Ft=V.drawRange,bt=V.attributes.position,Qt=Ft.start*Dt,ae=(Ft.start+Ft.count)*Dt;it!==null&&(Qt=Math.max(Qt,it.start*Dt),ae=Math.min(ae,(it.start+it.count)*Dt)),Mt!==null?(Qt=Math.max(Qt,0),ae=Math.min(ae,Mt.count)):bt!=null&&(Qt=Math.max(Qt,0),ae=Math.min(ae,bt.count));let le=ae-Qt;if(le<0||le===1/0)return;re.setup(z,G,_t,V,Mt);let Ne,ee=yt;if(Mt!==null&&(Ne=J.get(Mt),ee=Yt,ee.setIndex(Ne)),z.isMesh)G.wireframe===!0?(Ct.setLineWidth(G.wireframeLinewidth*ge()),ee.setMode(N.LINES)):ee.setMode(N.TRIANGLES);else if(z.isLine){let Et=G.linewidth;Et===void 0&&(Et=1),Ct.setLineWidth(Et*ge()),z.isLineSegments?ee.setMode(N.LINES):z.isLineLoop?ee.setMode(N.LINE_LOOP):ee.setMode(N.LINE_STRIP)}else z.isPoints?ee.setMode(N.POINTS):z.isSprite&&ee.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ee.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ee.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Et=z._multiDrawStarts,Cn=z._multiDrawCounts,ne=z._multiDrawCount,rn=Mt?J.get(Mt).bytesPerElement:1,Ni=At.get(G).currentProgram.getUniforms();for(let Ve=0;Ve<ne;Ve++)Ni.setValue(N,"_gl_DrawID",Ve),ee.render(Et[Ve]/rn,Cn[Ve])}else if(z.isInstancedMesh)ee.renderInstances(Qt,le,z.count);else if(V.isInstancedBufferGeometry){let Et=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Cn=Math.min(V.instanceCount,Et);ee.renderInstances(Qt,le,Cn)}else ee.render(Qt,le)};function ie(A,k,V){A.transparent===!0&&A.side===me&&A.forceSinglePass===!1?(A.side=Ee,A.needsUpdate=!0,xr(A,k,V),A.side=ni,A.needsUpdate=!0,xr(A,k,V),A.side=me):xr(A,k,V)}this.compile=function(A,k,V=null){V===null&&(V=A),p=Zt.get(V),p.init(k),y.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==V&&A.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let G=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let it=z.material;if(it)if(Array.isArray(it))for(let ft=0;ft<it.length;ft++){let _t=it[ft];ie(_t,V,z),G.add(_t)}else ie(it,V,z),G.add(it)}),y.pop(),p=null,G},this.compileAsync=function(A,k,V=null){let G=this.compile(A,k,V);return new Promise(z=>{function it(){if(G.forEach(function(ft){At.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){z(A);return}setTimeout(it,10)}Xt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let sn=null;function Rn(A){sn&&sn(A)}function Vc(){ci.stop()}function Gc(){ci.start()}let ci=new Tu;ci.setAnimationLoop(Rn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(A){sn=A,$.setAnimationLoop(A),A===null?ci.stop():ci.start()},$.addEventListener("sessionstart",Vc),$.addEventListener("sessionend",Gc),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,k,R),p=Zt.get(A,y.length),p.init(k),y.push(p),It.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W.setFromProjectionMatrix(It),pt=this.localClippingEnabled,tt=nt.init(this.clippingPlanes,pt),m=gt.get(A,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&to(it,k,-1/0,v.sortObjects)}to(A,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(q,st),Kt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Kt&&Pt.addToRenderList(m,A),this.info.render.frame++,tt===!0&&nt.beginShadows();let V=p.state.shadowsArray;vt.render(V,A,k),tt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,z=m.transmissive;if(p.setupLights(),k.isArrayCamera){let it=k.cameras;if(z.length>0)for(let ft=0,_t=it.length;ft<_t;ft++){let Mt=it[ft];$c(G,z,A,Mt)}Kt&&Pt.render(A);for(let ft=0,_t=it.length;ft<_t;ft++){let Mt=it[ft];Wc(m,A,Mt,Mt.viewport)}}else z.length>0&&$c(G,z,A,k),Kt&&Pt.render(A),Wc(m,A,k);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,k),re.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],tt===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function to(A,k,V,G){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||W.intersectsSprite(A)){G&&Wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(It);let ft=Z.update(A),_t=A.material;_t.visible&&m.push(A,ft,_t,V,Wt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||W.intersectsObject(A))){let ft=Z.update(A),_t=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Wt.copy(A.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Wt.copy(ft.boundingSphere.center)),Wt.applyMatrix4(A.matrixWorld).applyMatrix4(It)),Array.isArray(_t)){let Mt=ft.groups;for(let Dt=0,Ft=Mt.length;Dt<Ft;Dt++){let bt=Mt[Dt],Qt=_t[bt.materialIndex];Qt&&Qt.visible&&m.push(A,ft,Qt,V,Wt.z,bt)}}else _t.visible&&m.push(A,ft,_t,V,Wt.z,null)}}let it=A.children;for(let ft=0,_t=it.length;ft<_t;ft++)to(it[ft],k,V,G)}function Wc(A,k,V,G){let z=A.opaque,it=A.transmissive,ft=A.transparent;p.setupLightsView(V),tt===!0&&nt.setGlobalState(v.clippingPlanes,V),G&&Ct.viewport(C.copy(G)),z.length>0&&gr(z,k,V),it.length>0&&gr(it,k,V),ft.length>0&&gr(ft,k,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function $c(A,k,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Bn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?tr:On,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let it=p.state.transmissionRenderTarget[G.id],ft=G.viewport||C;it.setSize(ft.z,ft.w);let _t=v.getRenderTarget();v.setRenderTarget(it),v.getClearColor(H),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&Pt.render(V);let Mt=v.toneMapping;v.toneMapping=ei;let Dt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),tt===!0&&nt.setGlobalState(v.clippingPlanes,G),gr(A,V,G),P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let bt=0,Qt=k.length;bt<Qt;bt++){let ae=k[bt],le=ae.object,Ne=ae.geometry,ee=ae.material,Et=ae.group;if(ee.side===me&&le.layers.test(G.layers)){let Cn=ee.side;ee.side=Ee,ee.needsUpdate=!0,Xc(le,V,G,Ne,ee,Et),ee.side=Cn,ee.needsUpdate=!0,Ft=!0}}Ft===!0&&(P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it))}v.setRenderTarget(_t),v.setClearColor(H,X),Dt!==void 0&&(G.viewport=Dt),v.toneMapping=Mt}function gr(A,k,V){let G=k.isScene===!0?k.overrideMaterial:null;for(let z=0,it=A.length;z<it;z++){let ft=A[z],_t=ft.object,Mt=ft.geometry,Dt=G===null?ft.material:G,Ft=ft.group;_t.layers.test(V.layers)&&Xc(_t,k,V,Mt,Dt,Ft)}}function Xc(A,k,V,G,z,it){A.onBeforeRender(v,k,V,G,z,it),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,k,V,G,A,it),z.transparent===!0&&z.side===me&&z.forceSinglePass===!1?(z.side=Ee,z.needsUpdate=!0,v.renderBufferDirect(V,k,G,z,A,it),z.side=ni,z.needsUpdate=!0,v.renderBufferDirect(V,k,G,z,A,it),z.side=me):v.renderBufferDirect(V,k,G,z,A,it),A.onAfterRender(v,k,V,G,z,it)}function xr(A,k,V){k.isScene!==!0&&(k=de);let G=At.get(A),z=p.state.lights,it=p.state.shadowsArray,ft=z.state.version,_t=wt.getParameters(A,z.state,it,k,V),Mt=wt.getProgramCacheKey(_t),Dt=G.programs;G.environment=A.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(A.isMeshStandardMaterial?B:T).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Nt),Dt=new Map,G.programs=Dt);let Ft=Dt.get(Mt);if(Ft!==void 0){if(G.currentProgram===Ft&&G.lightsStateVersion===ft)return Yc(A,_t),Ft}else _t.uniforms=wt.getUniforms(A),A.onBeforeCompile(_t,v),Ft=wt.acquireProgram(_t,Mt),Dt.set(Mt,Ft),G.uniforms=_t.uniforms;let bt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(bt.clippingPlanes=nt.uniform),Yc(A,_t),G.needsLights=_f(A),G.lightsStateVersion=ft,G.needsLights&&(bt.ambientLightColor.value=z.state.ambient,bt.lightProbe.value=z.state.probe,bt.directionalLights.value=z.state.directional,bt.directionalLightShadows.value=z.state.directionalShadow,bt.spotLights.value=z.state.spot,bt.spotLightShadows.value=z.state.spotShadow,bt.rectAreaLights.value=z.state.rectArea,bt.ltc_1.value=z.state.rectAreaLTC1,bt.ltc_2.value=z.state.rectAreaLTC2,bt.pointLights.value=z.state.point,bt.pointLightShadows.value=z.state.pointShadow,bt.hemisphereLights.value=z.state.hemi,bt.directionalShadowMap.value=z.state.directionalShadowMap,bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,bt.spotShadowMap.value=z.state.spotShadowMap,bt.spotLightMatrix.value=z.state.spotLightMatrix,bt.spotLightMap.value=z.state.spotLightMap,bt.pointShadowMap.value=z.state.pointShadowMap,bt.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=Ft,G.uniformsList=null,Ft}function qc(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=is.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Yc(A,k){let V=At.get(A);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function vf(A,k,V,G,z){k.isScene!==!0&&(k=de),P.resetTextureUnits();let it=k.fog,ft=G.isMeshStandardMaterial?k.environment:null,_t=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ms,Mt=(G.isMeshStandardMaterial?B:T).get(G.envMap||ft),Dt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ft=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),bt=!!V.morphAttributes.position,Qt=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color,le=ei;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(le=v.toneMapping);let Ne=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ee=Ne!==void 0?Ne.length:0,Et=At.get(G),Cn=p.state.lights;if(tt===!0&&(pt===!0||A!==b)){let Ze=A===b&&G.id===w;nt.setState(G,A,Ze)}let ne=!1;G.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Cn.state.version||Et.outputColorSpace!==_t||z.isBatchedMesh&&Et.batching===!1||!z.isBatchedMesh&&Et.batching===!0||z.isBatchedMesh&&Et.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Et.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Et.instancing===!1||!z.isInstancedMesh&&Et.instancing===!0||z.isSkinnedMesh&&Et.skinning===!1||!z.isSkinnedMesh&&Et.skinning===!0||z.isInstancedMesh&&Et.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Et.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Et.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Et.instancingMorph===!1&&z.morphTexture!==null||Et.envMap!==Mt||G.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==Dt||Et.vertexTangents!==Ft||Et.morphTargets!==bt||Et.morphNormals!==Qt||Et.morphColors!==ae||Et.toneMapping!==le||Et.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Et.__version=G.version);let rn=Et.currentProgram;ne===!0&&(rn=xr(G,k,z));let Ni=!1,Ve=!1,Ps=!1,ce=rn.getUniforms(),yn=Et.uniforms;if(Ct.useProgram(rn.program)&&(Ni=!0,Ve=!0,Ps=!0),G.id!==w&&(w=G.id,Ve=!0),Ni||b!==A){Ct.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),xd(rt),vd(rt),ce.setValue(N,"projectionMatrix",rt)):ce.setValue(N,"projectionMatrix",A.projectionMatrix),ce.setValue(N,"viewMatrix",A.matrixWorldInverse);let $n=ce.map.cameraPosition;$n!==void 0&&$n.setValue(N,zt.setFromMatrixPosition(A.matrixWorld)),qt.logarithmicDepthBuffer&&ce.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ce.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Ve=!0,Ps=!0)}if(z.isSkinnedMesh){ce.setOptional(N,z,"bindMatrix"),ce.setOptional(N,z,"bindMatrixInverse");let Ze=z.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ce.setValue(N,"boneTexture",Ze.boneTexture,P))}z.isBatchedMesh&&(ce.setOptional(N,z,"batchingTexture"),ce.setValue(N,"batchingTexture",z._matricesTexture,P),ce.setOptional(N,z,"batchingIdTexture"),ce.setValue(N,"batchingIdTexture",z._indirectTexture,P),ce.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&ce.setValue(N,"batchingColorTexture",z._colorsTexture,P));let Is=V.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&Lt.update(z,V,rn),(Ve||Et.receiveShadow!==z.receiveShadow)&&(Et.receiveShadow=z.receiveShadow,ce.setValue(N,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(yn.envMap.value=Mt,yn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),Ve&&(ce.setValue(N,"toneMappingExposure",v.toneMappingExposure),Et.needsLights&&yf(yn,Ps),it&&G.fog===!0&&ht.refreshFogUniforms(yn,it),ht.refreshMaterialUniforms(yn,G,I,et,p.state.transmissionRenderTarget[A.id]),is.upload(N,qc(Et),yn,P)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(is.upload(N,qc(Et),yn,P),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ce.setValue(N,"center",z.center),ce.setValue(N,"modelViewMatrix",z.modelViewMatrix),ce.setValue(N,"normalMatrix",z.normalMatrix),ce.setValue(N,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Ze=G.uniformsGroups;for(let $n=0,Xn=Ze.length;$n<Xn;$n++){let Kc=Ze[$n];U.update(Kc,rn),U.bind(Kc,rn)}}return rn}function yf(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function _f(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,k,V){At.get(A.texture).__webglTexture=k,At.get(A.depthTexture).__webglTexture=V;let G=At.get(A);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){let V=At.get(A);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,V=0){R=A,M=k,S=V;let G=!0,z=null,it=!1,ft=!1;if(A){let Mt=At.get(A);if(Mt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Mt.__hasExternalTextures)P.rebindTextures(A,At.get(A.texture).__webglTexture,At.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let bt=A.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&At.has(bt)&&(A.width!==bt.image.width||A.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);let Ft=At.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?z=Ft[k][V]:z=Ft[k],it=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?z=At.get(A).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[V]:z=Ft,C.copy(A.viewport),D.copy(A.scissor),F=A.scissorTest}else C.copy(lt).multiplyScalar(I).floor(),D.copy(Y).multiplyScalar(I).floor(),F=mt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,z)&&G&&Ct.drawBuffers(A,z),Ct.viewport(C),Ct.scissor(D),Ct.setScissorTest(F),it){let Mt=At.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,V)}else if(ft){let Mt=At.get(A.texture),Dt=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.__webglTexture,V||0,Dt)}w=-1},this.readRenderTargetPixels=function(A,k,V,G,z,it,ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){Ct.bindFramebuffer(N.FRAMEBUFFER,_t);try{let Mt=A.texture,Dt=Mt.format,Ft=Mt.type;if(!qt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-G&&V>=0&&V<=A.height-z&&N.readPixels(k,V,G,z,Ht.convert(Dt),Ht.convert(Ft),it)}finally{let Mt=R!==null?At.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(A,k,V,G,z,it,ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){let Mt=A.texture,Dt=Mt.format,Ft=Mt.type;if(!qt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-G&&V>=0&&V<=A.height-z){Ct.bindFramebuffer(N.FRAMEBUFFER,_t);let bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.bufferData(N.PIXEL_PACK_BUFFER,it.byteLength,N.STREAM_READ),N.readPixels(k,V,G,z,Ht.convert(Dt),Ht.convert(Ft),0);let Qt=R!==null?At.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Qt);let ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gd(N,ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,it),N.deleteBuffer(bt),N.deleteSync(ae),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,V=0){A.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);let G=Math.pow(2,-V),z=Math.floor(A.image.width*G),it=Math.floor(A.image.height*G),ft=k!==null?k.x:0,_t=k!==null?k.y:0;P.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,ft,_t,z,it),Ct.unbindTexture()},this.copyTextureToTexture=function(A,k,V=null,G=null,z=0){A.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1],k=arguments[2],z=arguments[3]||0,V=null);let it,ft,_t,Mt,Dt,Ft,bt,Qt,ae,le=A.isCompressedTexture?A.mipmaps[z]:A.image;V!==null?(it=V.max.x-V.min.x,ft=V.max.y-V.min.y,_t=V.isBox3?V.max.z-V.min.z:1,Mt=V.min.x,Dt=V.min.y,Ft=V.isBox3?V.min.z:0):(it=le.width,ft=le.height,_t=le.depth||1,Mt=0,Dt=0,Ft=0),G!==null?(bt=G.x,Qt=G.y,ae=G.z):(bt=0,Qt=0,ae=0);let Ne=Ht.convert(k.format),ee=Ht.convert(k.type),Et;k.isData3DTexture?(P.setTexture3D(k,0),Et=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),Et=N.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),Et=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Cn=N.getParameter(N.UNPACK_ROW_LENGTH),ne=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ni=N.getParameter(N.UNPACK_SKIP_ROWS),Ve=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,le.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Mt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ft);let Ps=A.isDataArrayTexture||A.isData3DTexture,ce=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let yn=At.get(A),Is=At.get(k),Ze=At.get(yn.__renderTarget),$n=At.get(Is.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Xn=0;Xn<_t;Xn++)Ps&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(A).__webglTexture,z,Ft+Xn),A.isDepthTexture?(ce&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(k).__webglTexture,z,ae+Xn),N.blitFramebuffer(Mt,Dt,it,ft,bt,Qt,it,ft,N.DEPTH_BUFFER_BIT,N.NEAREST)):ce?N.copyTexSubImage3D(Et,z,bt,Qt,ae+Xn,Mt,Dt,it,ft):N.copyTexSubImage2D(Et,z,bt,Qt,ae+Xn,Mt,Dt,it,ft);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ce?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Et,z,bt,Qt,ae,it,ft,_t,Ne,ee,le.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Et,z,bt,Qt,ae,it,ft,_t,Ne,le.data):N.texSubImage3D(Et,z,bt,Qt,ae,it,ft,_t,Ne,ee,le):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,bt,Qt,it,ft,Ne,ee,le.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,bt,Qt,le.width,le.height,Ne,le.data):N.texSubImage2D(N.TEXTURE_2D,z,bt,Qt,it,ft,Ne,ee,le);N.pixelStorei(N.UNPACK_ROW_LENGTH,Cn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ne),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ni),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ve),z===0&&k.generateMipmaps&&N.generateMipmap(Et),Ct.unbindTexture()},this.copyTextureToTexture3D=function(A,k,V=null,G=null,z=0){return A.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,A=arguments[2],k=arguments[3],z=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,V,G,z)},this.initRenderTarget=function(A){At.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Ct.unbindTexture()},this.resetState=function(){M=0,S=0,R=null,Ct.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var la=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wn=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qh=new L,tu=new jt,eu=new jt,fx=new L,nu=new Gt,Vr=new L,zo=new Qe,iu=new Gt,No=new ta,ca=class extends Tt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingBox.expandByPoint(Vr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingSphere.expandByPoint(Vr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),t.ray.intersectsSphere(zo)!==!1&&(iu.copy(i).invert(),No.copy(t.ray).applyMatrix4(iu),!(this.boundingBox!==null&&No.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,No)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nc?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;tu.fromBufferAttribute(i.attributes.skinIndex,t),eu.fromBufferAttribute(i.attributes.skinWeight,t),Qh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=eu.getComponent(r);if(a!==0){let o=tu.getComponent(r);nu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(fx.copy(Qh).applyMatrix4(nu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},qs=class extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}},ha=class extends ke{constructor(t=null,e=1,n=1,i,r,a,o,l,c=$e,h=$e,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},su=new Gt,dx=new Gt,ua=class s{constructor(t=[],e=[]){this.uuid=gs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:dx;su.multiplyMatrices(o,e[r]),su.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ha(e,t,t,je,hn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new qs),this.bones.push(a),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},us=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ji=new Gt,ru=new Gt,Gr=[],au=new Sn,px=new Gt,Ns=new Tt,Fs=new Qe,fa=class extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),au.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Fs.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ji),ru.multiplyMatrices(n,ji),Ns.matrixWorld=ru,Ns.raycast(t,Gr);for(let a=0,o=Gr.length;a<o;a++){let l=Gr[a];l.instanceId=r,l.object=this,e.push(l)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(i*this.count),i,this.count,ac,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ri=class extends ke{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class s extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fs=class s extends Te{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,g=[],m=n/2,p=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(d,2));function _(){let v=new L,E=new L,M=0,S=(e-t)/n;for(let R=0;R<=r;R++){let w=[],b=R/r,C=b*(e-t)+t;for(let D=0;D<=i;D++){let F=D/i,H=F*l+o,X=Math.sin(H),O=Math.cos(H);E.x=C*X,E.y=-b*n+m,E.z=C*O,f.push(E.x,E.y,E.z),v.set(X,S,O).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-b),w.push(x++)}g.push(w)}for(let R=0;R<i;R++)for(let w=0;w<r;w++){let b=g[w][R],C=g[w+1][R],D=g[w+1][R+1],F=g[w][R+1];(t>0||w!==0)&&(h.push(b,C,F),M+=3),(e>0||w!==r-1)&&(h.push(C,D,F),M+=3)}c.addGroup(p,M,0),p+=M}function y(v){let E=x,M=new Bt,S=new L,R=0,w=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,m*b,0),u.push(0,b,0),d.push(.5,.5),x++;let C=x;for(let D=0;D<=i;D++){let H=D/i*l+o,X=Math.cos(H),O=Math.sin(H);S.x=w*O,S.y=m*b,S.z=w*X,f.push(S.x,S.y,S.z),u.push(0,b,0),M.x=X*.5+.5,M.y=O*.5*b+.5,d.push(M.x,M.y),x++}for(let D=0;D<i;D++){let F=E+D,H=C+D;v===!0?h.push(H,H+1,F):h.push(H+1,H,F),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class s extends fs{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vl=class s extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new L,v=new L,E=new L;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],v),d(e[M+2],E),l(y,v,E,_)}function l(_,y,v,E){let M=E+1,S=[];for(let R=0;R<=M;R++){S[R]=[];let w=_.clone().lerp(v,R/M),b=y.clone().lerp(v,R/M),C=M-R;for(let D=0;D<=C;D++)D===0&&R===M?S[R][D]=w:S[R][D]=w.clone().lerp(b,D/C)}for(let R=0;R<M;R++)for(let w=0;w<2*(M-R)-1;w++){let b=Math.floor(w/2);w%2===0?(u(S[R][b+1]),u(S[R+1][b]),u(S[R][b])):(u(S[R][b+1]),u(S[R+1][b+1]),u(S[R+1][b]))}}function c(_){let y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new L;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;a.push(v,1-E)}x(),f()}function f(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],E=a[_+4],M=Math.max(y,v,E),S=Math.min(y,v,E);M>.9&&S<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function x(){let _=new L,y=new L,v=new L,E=new L,M=new Bt,S=new Bt,R=new Bt;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),M.set(a[b+0],a[b+1]),S.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),E.copy(_).add(y).add(v).divideScalar(3);let C=m(E);g(M,b+0,_,C),g(S,b+2,y,C),g(R,b+4,v,C)}}function g(_,y,v,E){E<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var pa=class s extends Vl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ys=class s extends Te{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/i,d=new L,x=new Bt;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let g=0;g<i;g++){let m=g*(n+1);for(let p=0;p<n;p++){let _=p+m,y=_,v=_+n+1,E=_+n+2,M=_+1;o.push(y,v,M),o.push(v,E,M)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ai=class s extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let M=E/e;f.x=-t*Math.cos(i+M*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(i+M*r)*Math.sin(a+y*o),x.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(M+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],E=h[p+1][_],M=h[p+1][_+1];(p!==0||a>0)&&d.push(y,v,M),(p!==n-1||l<Math.PI)&&d.push(v,E,M)}this.setIndex(d),this.setAttribute("position",new te(x,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class extends Hn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Rt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var fe=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ks=class extends Hn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ds=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends ds{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=t,o=2*e-n;break;case rh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,l=2*n-e;break;case rh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(i-e),g=x*x,m=g*x,p=-u*m+2*u*g-u*x,_=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*x+1,y=(-1-d)*m+(1.5+d)*g+.5*x,v=d*m-d*g;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+_*a[c+E]+y*a[l+E]+v*a[f+E];return r}},Wl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},$l=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&mx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let g=e[f+x];if(g!==e[u+x]||g!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=wl;var wi=class extends dn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Zr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends dn{};Xl.prototype.ValueTypeName="color";var ql=class extends dn{};ql.prototype.ValueTypeName="number";var Yl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends dn{InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends dn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Zr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends dn{};Kl.prototype.ValueTypeName="vector";var ou={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Zl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},gx=new Zl,Zs=class{constructor(t){this.manager=t!==void 0?t:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jl=class extends Zs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ou.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=$s("img");function l(){h(),ou.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var xa=class extends Zs{constructor(t){super(t)}load(t,e,n,i){let r=new ke,a=new Jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Js=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ps=class extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fo=new Gt,lu=new L,cu=new L,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hu=new Gt,Os=new L,Oo=new L,jl=class extends va{constructor(){super(new we(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(t.matrixWorld),n.position.copy(Os),Oo.copy(n.position),Oo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oo),n.updateMatrixWorld(),i.makeTranslation(-Os.x,-Os.y,-Os.z),hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu)}},ya=class extends Js{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ql=class extends va{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fc="\\[\\]\\.:\\/",xx=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",vx="[^"+fc.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",dc),_x=/(WCOD+)?/.source.replace("WCOD",vx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Sx=new RegExp("^"+yx+_x+Mx+bx+"$"),wx=["material","materials","bones","map"],tc=class{constructor(t,e,n){let i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=tc;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ut=.03333333333333333,bs=9.81,Ai=.0125,Ta=1.5,pn=.31,gc=s=>.0106+.0134/(1+Math.exp((s-13)/2.2)),ot=(s,t,e)=>s<t?t:s>e?e:s,qe=(s,t,e)=>s+(t-s)*e,K=(s,t,e=0)=>Math.sqrt(s*s+t*t+e*e),nr=s=>1/(1+Math.exp(-s)),Ex=s=>Math.atan2(s.vz,s.vx),mn=(s,t)=>{let e=(s-t)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function Tx(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.n=()=>Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e()),e}var vs={b0:1.918,lnD:-1.299,a:1.533,head:-.344,press:-.639,lane:-.09};function Ms(s,t){let e=Math.max(52.5-s,.3),n=K(e,t),i=Math.atan2(3.66*2*e,e*e+t*t-3.66*3.66);return{d:n,ang:i<0?i+Math.PI:i}}function Iu(s,t,e=0,n=0,i=0){let{d:r,ang:a}=Ms(s,t);return ot(nr(vs.b0+vs.lnD*Math.log(r)+vs.a*a+vs.head*e+vs.press*n+vs.lane*i),.005,.95)}var ys=(s,t)=>{let e=K(52.5-s,t*.85);return .006+.02*((s+52.5)/(2*52.5))+.3*Math.exp(-e/13.5)*(.5+.5*Math.exp(-Math.abs(t)/13))},pc=(s,t)=>t?5.8:ot(6.4+s*.13,7,10),Sa=(s,t)=>{let e=Ta/Ai;return Math.sqrt((t*t+e)*Math.exp(2*Ai*s)-e)},Ax=(s,t)=>{let e=Ta/Ai,n=(s*s+e)*Math.exp(-2*Ai*t)-e;return n>0?Math.sqrt(n):0};function mc(s,t){let e=0,n=6;for(let i=0;i<n;i++){let r=Ax(s,(i+.5)*t/n);if(r<.4)return 9;e+=t/n/r}return e}function Rx(s,t,e,n,i,r){let a=t,o=0,l=0,c=0,h=0,f=1/50;for(;l<r&&h<5;){let u=K(a,e,o),d=1-gc(u)*u*f,x=-n*o,g=n*a;if(a=a*d+x*f,o=o*d+g*f,e=e*d-(bs+i*a)*f,l+=a*f,s+=e*f,c+=o*f,h+=f,a<1)return{t:5,y:s,z:c}}return{t:h,y:s,z:c}}function Lu(s,t,e,n,i,r,a){let o=(e-s)/(t/n)+.5*bs*(t/n),l=0;for(let c=0;c<5;c++){let h=Rx(s,n,o,i,r,t);a&&(n=ot(n*(h.t/a),4,40)),o+=(e-h.y)/Math.max(h.t,.1),l=-Math.atan2(h.z,t)}return{vh:n,vy:o,an:l}}var Cx=(s,t=0)=>(.8+.52*s-.0156*s*s)*(1-.36*t),Vn={fw:1.8,pr:.0018,dr:.0026,ls:.008,st:-5,rn:.5,sh:.5,tr:.02,rx:.2},Px=new Set(["pac","acc","agi","bal","str","jmp","sta","agg"]),Du={GK:{GK:1,DEF:.22,MID:.2,FWD:.18},DEF:{GK:.18,DEF:1,MID:.86,FWD:.66},MID:{GK:.16,DEF:.84,MID:1,FWD:.92},FWD:{GK:.15,DEF:.62,MID:.88,FWD:1}},Ix=()=>({touches:0,boxT:0,pass:0,passOk:0,fwd:0,fwdOk:0,longA:0,longOk:0,crossA:0,crossOk:0,thrA:0,thrOk:0,prog:0,f3:0,boxP:0,key:0,xa:0,assists:0,shots:0,sot:0,goals:0,xg:0,big:0,headS:0,drbA:0,dribbles:0,carry:0,carryD:0,progC:0,disp:0,mis:0,lost:0,tkA:0,tackles:0,past:0,inter:0,blk:0,clr:0,rec:0,press:0,pressW:0,duA:0,duW:0,aeA:0,aeW:0,fouls:0,fouled:0,yellow:0,off:0,dist:.001,hsr:.001,sprD:.001,spr:0,top:.001,saves:0,faced:0,conc:0,xgf:0,claim:0,heat:new Uint16Array(384),pos:[],def:[]}),wa=(s,t)=>K(52.5-s,t),_s=(s,t)=>s>52.5-16.5&&Math.abs(t)<20.16,xc=class{constructor(t,e,n,i,r,a){this.x=.01,this.z=.01,this.vx=.01,this.vz=.01,this.yaw=.01,this.px_=.01,this.pz_=.01,this.pyaw=.01,this.tx=.01,this.tz=.01,this.want=.01,this.au=.01,this.aw=.01,this.acc=.01,this.turn=.01,this.sta=.999,this.cool=.01,this.stun=.01,this.think=.01,this.hold=.01,this.run=.01,this.runW=.01,this.drb=.01,this.inGoal=0,this.k=e,this.team=n,this.a=i,this.fit=r,this.gk=a.cat==="GK",this.tier=ot((a.px-20)/55,0,1),this.w0=(a.py-50)/50*34,this.cat=a.cat,this.label=a.label,this.vmax=6.7+ot(i.pac-.45,0,.55)*4.9,this.amax=5.2+i.acc*3.4,this.foot=t.foot,this.wf=t.wf,this.h=t.h,this.id=t.id,this.name=t.name,this.full=t.full,this.num=t.num,this.ovr=t.ovr,this.src=t.src,this.yellow=0,this.look=null,this.act=null,this.dive=null,this.slide=null,this.setTarget=null,this.hands=!1,this.plan=null,this.dx=null,this.dz=null,this.jumpAt=0,this.offT=.01,this.offX=null,this.offZ=null,this.ph=.01,this.pph=.01,this.bd=.01,this.jock=.01,this.lag=.01,this.space=.01,this.moveCd=.01,this.tk=null,this.move=null,this.duel=null,this.prS=-1,this.prT=-99.5,this.cx=.01,this.cz=.01,this.fast=!1,this.st=Ix()}},Ss=class{constructor(t){this.r=Tx(t.seed??1),this.playTime=(t.minutes||6)*60,this.t=0,this.live=0,this.half=1,this.phase="dead",this.score=[0,0],this.events=[],this.outbox=[],this.shots=[],this.passes=[],this.control=null,this.level=t.level??1,this.ball={x:0,y:.11,z:0,vx:0,vy:0,vz:0,spin:0,top:0,knuckle:0,spell:0,spot:!1,owner:null,last:null,prevTouch:null,inNet:0,path:[]},this.teams=[t.home,t.away].map((e,n)=>this.makeTeam(e,n)),this.all=[...this.teams[0].players,...this.teams[1].players],this.restart({type:"kickoff",team:0,x:0,z:0},!0)}makeTeam(t,e){let n={i:e,name:t.name,side:e?-1:1,style:{press:.5,line:.5,width:.5,direct:.5,tempo:.5,...t.style},edge:t.edge||0,poss:0,lineU:-30,stats:{shots:0,sot:0,xg:0,pass:0,passOk:0,tackles:0,inter:0,corners:0,fouls:0,saves:0,yellow:0,off:0,dist:0,buildP:0,highD:0,f3T:0,wins:0}};return n.players=t.players.map((i,r)=>{let a=i.slot,o=(Du[i.cat||a.cat]||Du.MID)[a.cat],l={};for(let[f,u]of Object.entries(i.a))l[f]=ot(u*(Px.has(f)?1:qe(.72,1,o))/100,.05,1.05);l.fit=o;let c=(a.px-50)*.8,h=(a.py-50)/50*34;return new xc(i,r,e,l,o,a)}),n}get minute(){let t=this.playTime/2,e=(this.live-(this.half-1)*t)/t*45;return Math.min(Math.floor((this.half-1)*45+e)+1,this.half*45)}emit(t,e={}){let n={type:t,t:this.t,min:this.minute,...e};return this.events.push(n),this.outbox.push(n),n}U(t,e){return e*t.side}cut(t,e){let n=e.x-t.x,i=e.z-t.z,r=t.vmax*.93,a=e.vx*e.vx+e.vz*e.vz-r*r,o=n*e.vx+i*e.vz,l=n*n+i*i;return ot((a<-.01?(-o-Math.sqrt(Math.max(o*o-a*l,0)))/a:o<0?l/(-2*o):5)+Math.max(t.stun,0),0,5)}opp(t){return this.teams[1-t.i]}step(){let t=this.ball;this.t+=Ut;for(let e of this.all)e.px_=e.x,e.pz_=e.z,e.pyaw=e.yaw,e.pph=e.ph;if(t.px=t.x,t.py=t.y,t.pz=t.z,this.phase==="over"){for(let e of this.all)this.steer(e,e.x,e.z,0);return}this.phase==="dead"?this.stepDead():(this.live+=Ut,t.owner&&(this.teams[t.owner.team].poss+=Ut)),this.predict(),this.shape();for(let e of this.teams)this.teamBrain(e);t.owner&&this.phase==="live"&&this.ownerBrain(t.owner);for(let e of this.all)this.integrate(e);this.collide();for(let e=0;e<4;e++)this.ballStep(Ut/4);if(this.phase==="live"&&(this.contests(),this.bounds()),this.phase==="live"&&this.live>=this.playTime/2*this.half&&!this.danger()&&this.endHalf(),(this.tick=(this.tick||0)+1)%6===0&&this.phase==="live")for(let e of this.all){let n=this.teams[e.team],i=this.U(n,e.x),r=e.z*n.side;e.st.heat[ot((i+52.5)/(2*52.5)*24|0,0,23)*16+ot((r+34)/68*16|0,0,15)]++}}danger(){let t=this.ball;return this.live<this.playTime/2*this.half+6&&(t.shot||Math.abs(t.x)>34)}endHalf(){if(this.half===1){this.half=2,this.emit("half");for(let t of this.teams)t.side*=-1;for(let t of this.all)t.sta=Math.min(1,t.sta+.12);this.live=this.playTime/2,this.restart({type:"kickoff",team:1,x:0,z:0},!0)}else this.phase="over",this.ball.owner=null,this.emit("full")}predict(){let t=this.ball,e=t.path,{x:n,y:i,z:r,vx:a,vy:o,vz:l}=t,c=.1,h=t.spin,f=t.top;for(let u=0;u<30;u++){e[u]=e[u]||{},e[u].x=n,e[u].y=i,e[u].z=r;let d=K(a,o,l),x=1-(i>.25?gc(d):Ai)*d*c;if(a*=x,l*=x,o*=x,i>.11+.02||o>.5){if(h||f){let g=-h*l*c;l+=h*a*c,a+=g,o-=f*K(a,l)*c}o-=bs*c,i+=o*c,i<.11&&(i=.11,o=-o*.55,a*=.88,l*=.88,o<.8&&(o=0))}else{let g=K(a,l),m=Math.max(0,g-Ta*c);g>0&&(a*=m/g,l*=m/g)}n+=a*c,r+=l*c}}reach(t,e=1){let n=this.ball.path,i=t.vmax*.92;for(let a=0;a<30;a++){let o=n[a];if(o.y>e||Math.abs(o.x)>52.5+1||Math.abs(o.z)>35)continue;let l=K(o.x-t.x,o.z-t.z);if(Math.max(0,l-.45)/i+(t.stun>0?t.stun:.12)<=a*.1+.05)return{t:a*.1,x:o.x,z:o.z,y:o.y}}let r=n[29];return{t:3+K(r.x-t.x,r.z-t.z)/i,x:ot(r.x,-52.5,52.5),z:ot(r.z,-34,34),y:r.y}}shape(){let t=this.ball,e=t.owner?t.owner.team:t.last?t.last.team:0;for(let n of this.teams){let i=ot(this.U(n,t.x),-52.5,52.5),r=t.z*n.side,a=e===n.i,o=n.style,c=this.opp(n).players.filter(g=>!g.gk).map(g=>this.U(n,g.x)).sort((g,m)=>m-g);n.offside=Math.max(c[0],i,0),n.has=a,n.hasK=(n.hasK??.5)+((a?1:0)-(n.hasK??.5))*Vn.tr;let h=n.hasK,f=(o.line-.5)*12,u=qe(ot(i*.62-15+f,-39,-4+f),ot(i*.62-11+f,-30,10+f),h),d=qe(27,43,h),x=qe(.6+o.width*.08,.84+o.width*.2,h);n.lineU+=ot(u-n.lineU,-.25,.25);for(let g of n.players){if(g.gk)continue;let m=n.lineU+g.tier*d,p=g.w0*x+r*qe(.36,.1,h);g.cat==="DEF"&&Math.abs(g.w0)>18&&a&&(m+=11*o.width*ot((i+20)/40,0,1)*g.a.sta),a&&(m=Math.min(m,Math.max(n.offside-.8,i))),g.au=ot(m,-52.5+4,52.5-5),g.aw=ot(p,-34+1.5,34-1.5)}}}teamBrain(t){let e=this.ball,n=this.opp(t),i=e.owner,r=i&&i.team===t.i,a=this.phase==="live",o=this.control&&this.control.team===t.i?this.control.player:null,l=t.style,c=[];if(a&&!i){if(c=t.players.filter(u=>!u.gk||Math.abs(e.x+t.side*52.5)<20).map(u=>({p:u,r:this.reach(u,u.gk?2.4:2)})).sort((u,d)=>u.r.t-d.r.t),e.target&&e.target.team===t.i&&e.kickAge<2.5){let u=c.find(d=>d.p===e.target);u&&(c=[u,...c.filter(d=>d!==u)])}}else if(a&&!r){let u=this.U(t,e.x),d=K(i.vx,i.vz)<3;c=t.players.filter(g=>!g.gk&&g!==o).map(g=>({p:g,d:this.cut(g,i)+(this.U(t,g.x)>u+1?.55:0)+(g.cat==="DEF"&&u>5&&d?.8:0)-(g===t.first?.35:0)})).sort((g,m)=>g.d-m.d),t.first=c[0]?.p;let x=this.control;t.sit=o&&!x.second&&K(o.x-e.x,o.z-e.z)<9&&(this.U(t,o.x)<u+1.5||K(o.x-e.x,o.z-e.z)<2.2)}let h=new Map;if(a&&!r&&!t.has){let u=n.players.filter(x=>!x.gk&&x!==i).sort((x,g)=>ys(this.U(n,g.x),g.z)-ys(this.U(n,x.x),x.z)),d=new Set(t.players.filter(x=>!x.gk&&x!==c[0]?.p&&x!==c[1]?.p&&x!==o));for(let x of u.slice(0,7)){let g=null,m=13;for(let p of d){let _=K(p.au*t.side-x.x,p.aw*t.side-x.z)*.7+K(p.x-x.x,p.z-x.z)*.3;_<m&&(m=_,g=p)}g&&(h.set(g,x),d.delete(g))}}let f=this.U(t,e.x);a&&r&&(t.near=t.players.filter(u=>!u.gk&&u!==i&&u!==o).map(u=>({p:u,d:K(u.x-e.x,u.z-e.z)})).sort((u,d)=>u.d-d.d).slice(0,3).map(u=>u.p));for(let u of t.players){if(u===i)continue;if(u.setTarget){this.steer(u,u.setTarget.x,u.setTarget.z,u.setTarget.v??.6,u.setTarget.look);continue}if(u===o&&a){this.userMove(u);continue}if(u.gk){this.keeper(t,u,c);continue}let d=u.au*t.side,x=u.aw*t.side,g=.32;if(a&&!i&&c[0]){let _=c.findIndex(y=>y.p===u);if(_===0||_===1&&c[1].r.t<c[0].r.t+.5&&e.target!==c[0].p){let y=c[_].r;if(e.y>1.2&&this.t>(u.jumpAt||0))for(let v of[2,3]){let E=e.path[v];if(E.y>1.5&&E.y<2.5&&K(E.x-u.x-u.vx*v*.1,E.z-u.z-u.vz*v*.1)<1){u.jumpAt=this.t+1.6,this.outbox.push({type:"act",p:u,kind:"jump",c:v*.1});break}}this.steer(u,y.x,y.z,1,e);continue}}if(a&&i&&!r){let _=c.findIndex(v=>v.p===u);if(_===0&&!i.gk){this.engage(t,u,i,f,t.sit?4.2:0);continue}if(_===1&&!i.gk&&f<26){let v=-52.5*t.side-e.x,E=-e.z,M=K(v,E)||1,S=f<-20&&K(u.x-e.x,u.z-e.z)<8,R=S?2.3:5.5,w=this.U(t,u.x)>f;(S||K(u.x-e.x,u.z-e.z)<1.7)&&this.tryTackle(u,i,!1),this.steer(u,e.x+i.vx*.35+v/M*R,e.z+i.vz*.35+E/M*R-Math.sign(e.z||1)*1.2,w||K(i.vx,i.vz)>4?1:.85,e);continue}let y=h.get(u);if(y){let v=-52.5*t.side-y.x,E=-y.z,M=K(v,E)||1,S=ot(.16-this.U(t,y.x)/50,.05,.9),R=1.3+Math.min(3.2,K(e.x-y.x,e.z-y.z)*.085),w=y.x+v/M*R+(e.x-y.x)*.04,b=y.z+E/M*R+(e.z-y.z)*.04;d=qe(d,w,S),x=qe(x,b,S),g=.55+.4*S}f<-5&&(g=Math.max(g,.75)),this.U(t,u.x)>f+1&&f<18&&(g=Math.max(g,.92))}if(a&&r){let _=this.support(t,u,i,d,x);d=_.x,x=_.z,g=_.v}let m=K(d-u.x,x-u.z),p=K(u.x-e.x,u.z-e.z)>22;m>9&&(g=Math.max(g,p?.5:.72)),m>18&&(g=Math.max(g,.9)),m<5&&p&&(g=Math.min(g,.12+m*.05)),this.steer(u,d,x,g,e)}}engage(t,e,n,i,r=0){let a=this.ball;if(e.lag>0){e.lag-=Ut;return}if(e.tk)return;let o=-52.5*t.side-a.x,l=-a.z*.9,c=K(o,l)||1,h=o/c,f=l/c,u=e.x-a.x,d=e.z-a.z,x=K(u,d),g=K(n.vx,n.vz),m=u*h+d*f,p=!r&&(i<6+t.style.press*32||g>4||n.hold>3),_=p&&g<2.2&&e.jock>.7,y=r||(p?1.15:4.6);if(x<2.2?(e.prS!==a.spell&&(e.prS=a.spell,e.prT=this.t,e.st.press++),e.jock+=Ut):e.jock=0,_)this.steer(e,a.x+a.vx*.1,a.z+a.vz*.1,.9,a);else if(m>.2||x>3.4){let v=Math.min(this.cut(e,n),1.4)*(x>2.6?.9:.3);this.steer(e,a.x+n.vx*v+h*y,a.z+n.vz*v+f*y,x>y+1.6||g>4?1:.72,a)}else this.steer(e,n.x+n.vx*.4+h*.9,n.z+n.vz*.4+f*.9,1,null);p&&this.tryTackle(e,n,m<.2)}tryTackle(t,e,n){let i=this.ball,r=K(t.x-i.x,t.z-i.z);if(t.tk||t.cool>0||t.stun>0||t.slide||r>1.7){n&&!t.tk&&!t.slide&&t.stun<=0&&t.cool<=0&&r<2.4&&this.U(this.teams[t.team],i.x)<-14&&this.r()<Ut*.8*t.a.agg&&this.startSlide(t,i);return}let a=K(i.x-e.x,i.z-e.z)>.78?1:0,o=this.control&&this.control.team!==t.team?[.6,1,1.35][this.level]:1;this.r()<Ut*o*(1.5+2.2*t.a.agg+2*a+(n?.9:0)+Math.min(t.jock,1.6)*.8)*(e.act?1.7:1)&&this.startTackle(t)}startTackle(t){t.tk||t.slide||t.stun>0||t.act||t.cool>0||(t.tk={t:0,hit:!1},t.cool=.75+this.r()*.3,this.outbox.push({type:"act",p:t,kind:"tackle",c:.15}))}support(t,e,n,i,r){let a=this.ball,o=this.U(t,e.x),l=this.U(t,a.x),c=t.side,h=K(e.x-a.x,e.z-a.z);if(e.run=Math.max(0,e.run-Ut),e.run<=0&&e.tier>.5&&l>-25&&h<38&&this.r()<Ut*(Vn.rn+.5*e.a.pos*e.a.pac+.2*t.style.direct)){e.run=1.4+this.r()*1.6;let u=-1,d=this.opp(t).players;for(let x=0;x<5;x++){let g=ot(e.z*c+(x-2)*5,-27,27)*.85,m=(t.offside+3)*c,p=12;for(let _ of d)_.gk||(p=Math.min(p,K(_.x-m,_.z-g*c)));p+=this.r()*2-Math.abs(x-2)*.5,p>u&&(u=p,e.runW=g)}}if(e.run>0){let u=t.offside-.4;return{x:(a.passTo===e?52.5-6:o>u-.5?u:Math.min(u+6,52.5-7))*c,z:e.runW*c,v:1}}let f=t.near?t.near.indexOf(e):-1;if(f>=0&&!(l>Vn.st&&e.tier>.6&&f)){if(e.offT-=Ut,e.offT<=0){e.offT=.25+this.r()*.15;let u=-99,d=this.opp(t).players,x=12+3*f;for(let g=0;g<12;g++){let m=g/12*6.283,p=a.x+Math.cos(m)*x,_=a.z+Math.sin(m)*x;if(Math.abs(p)>52.5-3||Math.abs(_)>32)continue;let y=6,v=8;for(let M of d){let S=M.x+M.vx*.4,R=M.z+M.vz*.4;y=Math.min(y,Ea(S,R,a.x,a.z,p,_)),v=Math.min(v,K(S-p,R-_))}let E=Math.min(y,3.5)*1.1+Math.min(v,7)*.45-K(p-e.x,_-e.z)*.16-K(p-i,_-r)*.07+Math.cos(m)*c*Vn.fw;for(let M of t.near)M!==e&&M.offX!==null&&(E-=Math.max(0,9-K(M.offX-p,M.offZ-_))*.35);this.U(t,p)>t.offside-.5&&(E-=3),E>u&&(u=E,e.offX=p,e.offZ=_)}}if(e.offX!==null)return{x:e.offX,z:e.offZ,v:K(e.offX-e.x,e.offZ-e.z)>5||this.pressure(n)>.3?.95:.6}}else e.offX=null;if(l>26&&Math.abs(a.z)>13&&e.tier>.55){let u=[[46.5,-Math.sign(a.z*c)*-2.5],[45.5,Math.sign(a.z*c)*-4.5],[40.5,0],[35.5,Math.sign(a.z*c)*-6]],d=u[e.k%4];return{x:Math.min(d[0],Math.max(t.offside,l)-.3)*c,z:d[1]*c,v:.9}}if(h<26){let u=-9,d=i,x=r,g=this.opp(t);for(let m=0;m<5;m++){let p=m/5*6.283+e.k,_=m?4.5:0,y=ot(i+Math.cos(p)*_,-52.5+2,52.5-2),v=ot(r+Math.sin(p)*_,-33,33),E=9;for(let S of g.players){let R=Ea(S.x,S.z,a.x,a.z,y,v);R<E&&(E=R)}let M=Math.min(E,5)*.5-K(y-i,v-r)*.1-Math.abs(K(y-a.x,v-a.z)-13)*.05;M>u&&(u=M,d=y,x=v)}i=d,r=x}return{x:i,z:r,v:l>15?.6:.42}}keeper(t,e,n){let i=this.ball,r=-52.5*t.side,a=this.phase==="live";if(e.dive)return;if(a&&i.shot&&i.shot.team!==t.i&&!i.shot.done){let d=i.shot;if(d.react=d.react??.36-.19*e.a.gkRef+(d.set==="Penalty"?.17+this.r()*.2:0),this.t-d.t0<d.react){this.steer(e,e.x,e.z,0,i);return}let x=Math.sign(r),g=i.vx*x>1?(e.x+.25*-x-i.x)/i.vx:9;if(g>0&&g<1.3){let m=1-Ai*K(i.vx,i.vz)*g*.5,p=i.z+i.vz*m*g+.5*i.spin*i.vx*g*g,_=Math.max(.11,i.y+i.vy*g-.5*bs*g*g),y=p-e.z,v=Math.abs(y)-.35,E=(this.r()-.5)*.5*(1.1-e.a.gkPos);if(d.err=d.err??E,Math.abs(p)<3.66+.3&&_<2.44+.25){let M=v/(3.4+1.6*e.a.gkDiv)+.08;if(v<.15){this.steer(e,e.x,p,1,i),g<.35&&(e.dive={side:Math.sign(y)||1,t:0,dz:y+d.err,h:_,flat:!0,T:.2});return}if(g<=M+.06){e.dive={side:Math.sign(y)*1,t:0,dz:ot(y+d.err,-3.1,3.1),h:ot(_,.1,2.5),T:ot(g,.18,.62)},this.emit("dive",{p:e});return}this.steer(e,e.x,e.z+Math.sign(y)*1.2,.8,i);return}}}if(a&&!i.owner&&!i.shot&&n[0]&&Math.abs(r-i.x)<24){let d=n.find(g=>g.p===e),x=this.reachTeam(1-t.i);if(d&&Math.abs(d.r.x-r)<15.5&&Math.abs(d.r.z)<19&&d.r.t<x-.12+.25*(e.a.gkPos-.7)&&(d.r.t<(n.find(g=>g.p!==e)?.r.t??9)+.1||d.r.y>1.2)){this.steer(e,d.r.x,d.r.z,1,i);return}}let o=K(i.x-r,i.z),l=ot(1+(o<28?(28-o)*.16:(o-28)*.13),.9,o<28?4.6:11),c=a&&i.owner&&i.owner.team!==t.i&&o<17&&this.pressure(i.owner,3.5)<.12?1:0,h=Math.min(l+c*3.2,o-2.2),f=r+(i.x-r)/o*Math.max(h,.6),u=ot(i.z/o*Math.max(h,.6)*1.08,-4.6,4.6);this.steer(e,f,u,c?1:o<30?.7:.35,i)}reachTeam(t){let e=9;for(let n of this.teams[t].players)n.gk||(e=Math.min(e,this.reach(n,1.2).t));return e}laneCount(t,e){let n=0;for(let i of this.opp(e).players)!i.gk&&(i.x-t.x)*e.side>0&&Ea(i.x,i.z,t.x,t.z,52.5*e.side,ot(t.z,-2.5,2.5))<1.4&&n++;return Math.min(n,3)}pressure(t,e=4){let n=0;for(let i of this.teams[1-t.team].players){let r=K(i.x-t.x,i.z-t.z);r<e&&(n+=(1-r/e)**1.3*(i.stun>0?.3:1))}return Math.min(1,n)}footFor(t,e){let n=mn(e,t.yaw),i=n>0?1:0,r=t.foot==="L"?"L":"R",a=Math.abs(n)<.35?r:i?"R":"L",o=a!==r,l=(t.wf||3)/5;return o&&l<.75&&Math.abs(n)<1.1?{foot:r,pen:.12}:{foot:a,pen:o?(1-l)*.75:0}}ownerBrain(t){let e=this.teams[t.team],n=this.ball,i=e.style,r=this.U(e,t.x),a=t.z*e.side;if(t.hold=(t.hold||0)+Ut,this.judgeDuel(t),t.act){this.steer(t,t.x+t.vx*.3,t.z+t.vz*.3,.5,t.act.look);return}if(this.control&&this.control.player===t){this.userMove(t);return}if(t.gk){this.steer(t,ot(t.x+e.side*2,-52.5+1.5,52.5-1.5),t.z,t.hold<.8?.3:0,{x:0,z:t.z}),t.hold>1.1&&this.choosePass(t,e,!0);return}if(t.move){this.steer(t,t.x+Math.cos(t.move.dir)*5,t.z+Math.sin(t.move.dir)*5,1,null);return}t.think-=Ut;let o=this.pressure(t);if(t.think<=0){t.think=.16+.16*(1-t.a.rea)+(1-i.tempo)*.08;let h=this.options(t,e,o);t.plan=h;let f=.22+.25*(1-t.a.ctl);if(t.hold>f){if(h.shot>h.pass.v&&h.shot>h.drib.v){this.shoot(t,e,o);return}if(h.pass.v>h.drib.v&&h.pass.to&&(h.pass.ok>.4-.08*t.hold||r>0)){this.pass(t,e,h.pass);return}if(o>.45&&r<-18+t.hold*3&&h.drib.v<0&&h.pass.v<0){this.clear(t,e);return}}t.dx=h.drib.x,t.dz=h.drib.z,t.space=h.drib.far||0;let u=this.t>t.moveCd&&this.blocker(t,t.dx,t.dz);if(u&&this.r()<.12+.5*t.a.dri*t.a.dri){this.takeOn(t,u);return}}let l=t.dx??52.5*e.side,c=t.dz??t.z;this.steer(t,l,c,t.space>=8||o>.25||r>5?1:t.space>4?.88:.6,null)}blocker(t,e,n){let i=Math.atan2(n-t.z,e-t.x),r=null,a=2.7;for(let o of this.teams[1-t.team].players){let l=K(o.x-t.x,o.z-t.z);l<a&&l>.8&&o.stun<=0&&Math.abs(mn(Math.atan2(o.z-t.z,o.x-t.x),i))<.8&&(a=l,r=o)}return r}takeOn(t,e,n){let i=Math.atan2(e.z-t.z,e.x-t.x);if(n===void 0){let r=this.teams[t.team],a=o=>{let l=t.x+Math.cos(i+o)*5,c=t.z+Math.sin(i+o)*5,h=Math.min(6,34-Math.abs(c));for(let f of this.opp(r).players)f!==e&&(h=Math.min(h,K(f.x-l,f.z-c)));return h-Math.abs(mn(i+o,Math.atan2(-c*.5,52.5*r.side-l)))*1.2};n=i+(a(.95)>a(-.95)?.95:-.95)}t.move={t:0,dir:n},t.moveCd=this.t+1.6,e.lag=Math.max(0,.1+.3*t.a.dri+.12*t.a.agi-.2*e.a.rea),t.st.drbA++,t.duel={q:e,t:this.t+1},this.outbox.push({type:"act",p:t,kind:"feint",c:.1})}judgeDuel(t){let e=t.duel;if(!e||this.t<e.t)return;t.duel=null;let n=this.teams[t.team];(this.U(n,t.x)>this.U(n,e.q.x)-.4||K(t.x-e.q.x,t.z-e.q.z)>3)&&this.wonDuel(t,e.q)}wonDuel(t,e){t.st.dribbles++,t.st.duA++,t.st.duW++,e.st.duA++,e.st.past++}options(t,e,n){let i=this.opp(e),r=this.U(e,t.x),a=t.z*e.side,o=t.a,l=.008*(1.25-o.vis),c=e.style,{d:h,ang:f}=Ms(r,a),u=-9;if(h<30&&r<52.5-.5){let v=0;for(let S of i.players)S.gk||Ea(S.x,S.z,t.x,t.z,52.5*e.side,ot(t.z,-2,2))<.9&&(S.x-t.x)*e.side>0&&(v+=.35);let E=this.footFor(t,Math.atan2(52.5*e.side-t.x,-t.z)),M=h>18?o.lng*.75+o.fin*.25:o.fin;u=ot(nr(2.21-1.483*Math.log(h)+1.243*f-.57*n-.12*this.laneCount(t,e)),.005,.95)*(.45+.85*M)*(1-Math.min(v,.75))*(1-E.pen*.5)*qe(1.6,Vn.sh,ot((h-9)/13,0,1))+(h<11&&f>.5?.1:0)+this.r.n()*l}let d=this.bestPass(t,e,n,l),x={v:-1},g=Math.atan2(t.vz,t.vx),m=K(t.vx,t.vz),p=t.vmax*.84,_=Math.atan2(-t.z*.35,52.5*e.side-t.x),y=.012+ys(-r,t.z)*.7;for(let v=0;v<9;v++){let E=_+(v-4)*.55,M=m>3?Math.abs(mn(E,g))*.0022:0,S=1;for(let R of[4.5,9,15]){let w=t.x+Math.cos(E)*R,b=t.z+Math.sin(E)*R;if(Math.abs(w)>52.5-1||Math.abs(b)>34-1.5)break;let C=R/p+.1;for(let F of i.players){if(F.gk&&r<25)continue;let H=Math.max(0,K(F.x+F.vx*.25-w,F.z+F.vz*.25-b)-1.1)/(F.vmax*.85)+.15+Math.max(0,F.stun)-C;H<.9&&(S*=1-.6*nr(1.2-H*4.5)*(1.16-.62*o.dri-.18*o.pac+.16*F.a.tck))}let D=S*(ys(this.U(e,w),b)*1.08+Vn.dr*R*Math.cos(E-_))-(1-S)*y-M-Math.max(0,Math.abs(b)-25)*5e-4+this.r.n()*l*.4+(c.direct-.5)*.002;D>x.v&&(x={v:D,x:t.x+Math.cos(E)*Math.max(R,6),z:ot(t.z+Math.sin(E)*Math.max(R,6),1.5-34,34-1.5),keep:S,far:S>.75?R:0})}}return t.hold>2&&!(x.far>=8&&x.keep>.75)&&(x.v-=.006*(t.hold-2)),{shot:u,pass:d,drib:x}}passRisk(t,e,n,i,r,a,o){let l=1;for(let c of i.players){let h=9;for(let f=1;f<=5;f++){let u=f/5;if(o&&u<.75)continue;let d=qe(t.x,e,u),x=qe(t.z,n,u),g=o?o*u:mc(r,a*u),m=Math.max(0,K(c.x+c.vx*.25-d,c.z+c.vz*.25-x)-.75)/(c.vmax*.8)+Vn.rx;h=Math.min(h,m-g)}l*=nr((h+.05)*5.5+1.5)}return l}bestPass(t,e,n,i,r){let a=this.opp(e),o=t.a,l=e.style,c={v:-1,to:null},h=this.U(e,t.x);for(let f of e.players){if(f===t||f.gk&&(h>0||n<.3))continue;let u=this.U(e,f.x);if(u>e.offside+.1&&u>h)continue;let d=[.35,f.run>0||f.tier>.45&&u>0?1.25:0];for(let x=0;x<3;x++){let g,m,p=0,_="pass",y=K(f.x-t.x,f.z-t.z);if(y<4||y>62)continue;if(x===0){let O=y/18;g=f.x+f.vx*O*.8,m=f.z+f.vz*O*.8}else if(x===1){if(!d[1])continue;let O=7+f.a.pac*6;g=f.x+e.side*O,m=f.z*.9+f.vz*.7,_="through"}else{if(y<20)continue;let O=Math.abs(t.z)>15&&h>24&&Math.abs(f.z)<11&&u>34;_=O?"cross":"long",g=f.x+f.vx*.9,m=f.z+f.vz*.9,f.run>0&&!O&&(g+=e.side*7)}if(Math.abs(g)>52.5-1.5||Math.abs(m)>33)continue;let v=K(g-t.x,m-t.z),E,M;if(x===2)M=.82+v*.023,p=M,E=0;else{if(E=Sa(v,pc(v,x===1)),E>28)continue;M=mc(E,v)}let S=Math.max(0,K(f.x-g,f.z-m)-.8)/(f.vmax*.9),R=nr((M-S+.35)*5),w=x===2?_==="cross"?o.crs:o.lpa:o.pas,b=this.passRisk(t,g,m,a,E,v,p)*R*(1-(1.02-w)*(.1+v*.011)*(1+n*.8));_==="cross"?b=(.12+.26*o.crs)*(.7+.5*f.a.hea)*(1-.3*n):x===2&&(b*=.52);let C=this.U(e,g),D=(x===2?.6:1)*Vn.pr*ot(C-h,-15,25)+ys(C,m)*(_==="cross"?2.3:1)+(x===2?0:.0035),F=1-.35*this.pressure(f,3.2),H=(l.direct-.5)*(C-h)*22e-5,X=b*D*F-(1-b)*(Vn.ls+ys(-C,m)*.8)+H+this.r.n()*i+n*.004-(r&&C<-30,0);X>c.v&&Object.assign(c,{v:X,to:f,tx:g,tz:m,type:_,d:v,v0:E,ok:b,air:p})}}return c}choosePass(t,e,n){let i=this.bestPass(t,e,this.pressure(t),.004,!0);i.to?this.pass(t,e,i):n&&this.clear(t,e)}clear(t,e){this.pass(t,e,{to:null,tx:t.x+e.side*38,tz:ot(t.z*1.4+(this.r()-.5)*16,-39,39),type:"clear",d:40,air:1.8})}startAct(t,e,n,i,r,a){t.act={kind:e,t:0,c:n,look:i,fn:r,foot:a,done:!1},this.outbox.push({type:"act",p:t,kind:e,c:n,foot:a})}pass(t,e,n){let i=this.ball,r=Math.atan2(n.tz-t.z,n.tx-t.x),a=this.footFor(t,r);i.passTo=n.to;let o=t.gk&&t.hands&&n.d>6;this.startAct(t,o?n.air?"punt":"throw":n.air?"long":"pass",n.air?.22:.15,{x:n.tx,z:n.tz},()=>{let l=t.a,c=this.pressure(t),h=n.type==="cross"?l.crs:n.air?l.lpa:l.pas,f=(.012+.075*(1.02-h))*(1+c*.9+a.pen*1.6)*(1-.2*e.edge),u=n.tx,d=n.tz;if(n.to){let y=n.air||mc(n.v0,n.d);n.type==="pass"&&(u=n.to.x+n.to.vx*y*.8,d=n.to.z+n.to.vz*y*.8)}let x=u-i.x,g=d-i.z,m=Math.max(K(x,g),1),p=Math.atan2(g,x)+this.r.n()*f,_=1+this.r.n()*f*.9;if(i.top=i.knuckle=0,n.air){let y=(a.foot==="L"?1:-1)*(n.type==="cross"?.05+.1*l.crv:.02),v=n.type==="clear"?0:-.05,E=Lu(i.y,m,n.type==="cross"?1.6:.6,m/n.air,y,v,n.air);i.vx=Math.cos(p+E.an)*E.vh*_,i.vz=Math.sin(p+E.an)*E.vh*_,i.vy=E.vy*(1+this.r.n()*f*.5),i.spin=y,i.top=v}else{let y=Math.min(Sa(m,pc(m,n.type==="through")),29)*_;i.vx=Math.cos(p)*y,i.vz=Math.sin(p)*y,i.vy=.15+y*.012,i.spin=0}this.release(t,n.type==="clear"?null:n.to),n.type!=="clear"?(i.passFrom=t,this.logPass(t,e,n,u,d,c)):t.st.clr++,this.markOffside(e,t),this.outbox.push({type:"kick",p:t,kind:n.type,v:K(i.vx,i.vz)})},a.foot)}logPass(t,e,n,i,r,a){let o=e.side,l=t.st,c={p:t,team:e.i,x:t.x*o,z:t.z*o,tx:i*o,tz:r*o,type:n.type,est:n.ok,d:n.d,press:a,ok:0,min:this.minute},h=n.air&&n.type!=="cross"&&n.d>25;l.pass++,e.stats.pass++,c.x<10.5&&e.stats.buildP++,c.tx-c.x>1&&(l.fwd++,c.fwd=1),n.type==="cross"&&l.crossA++,n.type==="through"&&l.thrA++,h&&(l.longA++,c.far=1),this.ball.passInfo=c,this.passes.push(c)}completed(t){let e=this.ball,n=e.passFrom,i=e.passInfo,r=this.teams[t.team],a=n.st;if(a.passOk++,r.stats.passOk++,e.recvAge=0,!i||i.ok)return;let o=t.x*r.side,l=t.z*r.side;i.ok=1,i.to=t,i.tx=o,i.tz=l,i.fwd&&a.fwdOk++,i.type==="cross"&&a.crossOk++,i.type==="through"&&a.thrOk++,i.far&&a.longOk++,o>17.5&&i.x<=17.5&&a.f3++,_s(o,l)&&!_s(i.x,i.z)&&a.boxP++,o>-10.5&&(wa(i.x,i.z)-wa(o,l)>9.1||_s(o,l)&&!_s(i.x,i.z))&&(a.prog++,i.prog=1)}endCarry(t){let e=this.teams[t.team],n=e.side,i=K(t.x-t.cx,t.z-t.cz);if(i<3)return;let r=t.st,a=t.x*n,o=t.z*n;r.carry++,r.carryD+=i,a>-10.5&&wa(t.cx*n,t.cz*n)-wa(a,o)>9.1&&r.progC++}defAct(t,e,n=t.x,i=t.z){let r=this.teams[t.team];t.st[e]++,t.st.def.push([e,n*r.side,i*r.side]),n*r.side>-10.5&&r.stats.highD++}release(t,e){let n=this.ball;n.spot=!1,n.owner&&(this.endCarry(n.owner),n.owner.duel=n.owner.move=null),n.owner&&(n.owner.hold=0,n.owner.hands=!1),n.owner=null,n.last=t,n.target=e,n.kickAge=0,n.shot=null,t.cool=.35,t.hold=0,t.think=.1}markOffside(t,e){let n=Math.max(t.offside,0)+.25;this.off=this.phase==="live"&&!this.noOffside?new Set(t.players.filter(i=>i!==e&&this.U(t,i.x)>n)):null,this.noOffside=!1}shoot(t,e,n,i,r){let a=this.ball,o=t.a,l=this.U(e,t.x),c=t.z*e.side,{d:h}=Ms(l,c),f=Iu(l,c,0,n,this.laneCount(t,e)),u=52.5*e.side,d=this.opp(e).players.find(E=>E.gk),x=this.footFor(t,Math.atan2(-t.z,u-t.x)),g=Math.sign(-(d?d.z:0)||this.r()-.5),p=(this.r()<.72?g:-g)*3.66*(.62+.24*this.r()),_=this.r()<.62,y=_?.25+this.r()*.35:1.35+this.r()*.75,v=r?.how||(h>9&&h<21&&n<.5&&this.r()<o.crv*.55?"finesse":"power");this.startAct(t,"shot",.23,{x:u,z:r?.tz??p},()=>this.strike(t,e,{tz:r?.tz??p,ty:r?.ty??y,xg:f,press:this.pressure(t),pen:x.pen,d:h,power:i??.62+.38*this.r(),how:v,foot:x.foot}),x.foot)}strike(t,e,n){let i=this.ball,r=t.a,a=52.5*e.side,o=n.head?r.hea:n.d>18?r.lng*.65+r.fin*.35:r.fin,l=ot(o*.9+r.com*.1,.2,1.1),c=a-i.x,h=n.tz-i.z,f=K(c,h),u=n.head?11+6*r.hea+3*r.str:(18.5+13*r.shp*n.power)*(n.d<9?.86:1)*(n.how==="finesse"?.84:1),d=(.046+.142*(1.12-l))*(1+.65*n.press+.9*n.pen)*(n.head?1.3:qe(.74,1.42,ot((n.d-8)/16,0,1)))*(n.fk?.8:1)*(n.how==="finesse"?.9:1)*Math.exp(-.3*e.edge),x=n.head?0:n.fk&&n.set!=="Penalty"?.1+.12*r.crv:n.how==="finesse"?.08+.12*r.crv:.015,g=(n.foot==="L"?1:-1)*x,m=n.fk&&n.set!=="Penalty"?.09:n.how==="power"&&n.d>17?.05:0,p=Lu(i.y,f,n.ty,u,g,m),_=Math.atan2(h,c)+p.an+this.r.n()*d;i.vx=Math.cos(_)*u,i.vz=Math.sin(_)*u,i.vy=p.vy+this.r.n()*d*u*.72,i.spin=g,i.top=m,i.knuckle=n.how==="power"&&n.d>20&&this.r()<r.shp*.5?1.5+this.r()*2:0,i.kph=this.r()*6.28,this.release(t,null);let y={t0:this.t,team:e.i,p:t,xg:n.xg,u:this.U(e,t.x),w:t.z*e.side,min:this.minute,res:"off",head:!!n.head,press:n.press,lane:this.laneCount(t,e),set:n.set||null,half:this.half};i.shot=y,y.how=n.head?"header":n.how||"power",y.v=u,this.shots.push(y),t.st.shots++,t.st.xg+=n.xg,n.head&&t.st.headS++,n.xg>=.3&&t.st.big++,e.stats.shots++,e.stats.xg+=n.xg,i.passFrom&&i.passFrom.team===e.i&&i.passFrom!==t&&i.recvAge<6&&(y.assist=i.passFrom,i.passFrom.st.key++,i.passFrom.st.xa+=n.xg,i.passInfo&&(i.passInfo.key=1)),this.emit("shot",{p:t,team:e.i,xg:n.xg,d:n.d,shot:y}),this.outbox.push({type:"kick",p:t,kind:"shot",v:u})}userMove(t){let e=this.control,n=this.teams[t.team],i=this.ball,r=K(e.x,e.z),a=i.owner===t,o=e.sprint?1:.66,l=e.shot||e.kick;if(t.act)return;if(e.aim=a||i.target===t?this.pickPass(t,n,e.held==="through"?"through":e.held==="lob"?"long":"pass",e.heldPower):null,a){if(e.shot){let f=e.shot;e.shot=null,this.userShot(t,n,f);return}if(e.kick){let f=e.kick;if(e.kick=null,this.userPass(t,n,f))return}if(e.skill&&(e.skill=!1,this.t>t.moveCd)){let f=this.teams[1-t.team].players.reduce((d,x)=>K(x.x-t.x,x.z-t.z)<K(d.x-t.x,d.z-t.z)?x:d),u=r>.2?Math.atan2(e.z,e.x):void 0;K(f.x-t.x,f.z-t.z)<4.5?this.takeOn(t,f,u):(t.move={t:0,dir:u??t.yaw},t.moveCd=this.t+1.2)}if(t.move){this.steer(t,t.x+Math.cos(t.move.dir)*5,t.z+Math.sin(t.move.dir)*5,1,null);return}}else l&&(i.owner&&i.owner.team!==t.team||i.target!==t&&!(this.reach(t,1.8).t<.8))&&(e.shot=e.kick=null),e.tackle&&(e.tackle=!1,this.startTackle(t)),e.slide&&(e.slide=!1,this.startSlide(t,K(i.x-t.x,i.z-t.z)<4?i:null)),e.skill=!1;a&&(e.tackle=e.slide=!1);let c=i.owner&&i.owner.team!==t.team?i.owner:null,h=K(i.x-t.x,i.z-t.z);if(c&&h<2.2&&t.prS!==i.spell&&(t.prS=i.spell,t.prT=this.t,t.st.press++),c&&e.contain){t.lag=0;let f=h>2.4?2:1.45;this.engage(n,t,c,this.U(n,i.x),f);return}if(!a&&i.target===t&&!i.owner&&(r<.2||i.kickAge<.8)){let f=this.reach(t,1.9);this.steer(t,f.x,f.z,1,i);return}if(r>.15){let f=a||K(t.vx,t.vz)>4.2?null:i,u=e.x/r,d=e.z/r;if(c&&e.sprint&&h>1.2&&h<7){let x=Math.atan2(i.z+c.vz*.3-t.z,i.x+c.vx*.3-t.x),g=Math.atan2(d,u),m=mn(x,g);Math.abs(m)<.6&&(u=Math.cos(g+m*.5),d=Math.sin(g+m*.5))}this.steer(t,t.x+u*6,t.z+d*6,o*Math.min(1,r),f)}else if(a&&this.pressure(t,3)>.25){let f=this.teams[1-t.team].players.reduce((u,d)=>K(d.x-t.x,d.z-t.z)<K(u.x-t.x,u.z-t.z)?d:u);this.steer(t,t.x+(t.x-f.x)*.4,t.z+(t.z-f.z)*.4,.35,{x:t.x*2-f.x,z:t.z*2-f.z})}else this.steer(t,t.x,t.z,0,a?null:i)}pickPass(t,e,n,i=0){let r=this.control,a=K(r.x,r.z),o=a>.2?Math.atan2(r.z,r.x):t.yaw,l=n==="long"?24+26*i:n==="through"?14+18*i:9+26*i,c=n==="long"?62:44,h=null,f=-9;for(let u of e.players){if(u===t)continue;let d=K(u.x-t.x,u.z-t.z),x=Math.abs(mn(Math.atan2(u.z-t.z,u.x-t.x),o));if(d<3||d>c||x>1.3)continue;let g=1.6-x*2.1-Math.abs(d-l)*.024-(u.gk?.8:0)+(n==="through"&&u.run>0?.25:0);g>f&&(f=g,h=u)}return h}userPass(t,e,n){let i=this.control,r=n.kind,a=n.to||this.pickPass(t,e,r==="lob"?"long":r,n.power),o=K(i.x,i.z);if(!a)return!1;let l,c,h=r==="lob"?"long":r;if(h==="through"){let d=o>.2?Math.atan2(i.z,i.x):Math.atan2(0,e.side),x=6+7*n.power+2*a.a.pac;l=a.x+a.vx*.4+(Math.cos(d)*.35+e.side*.65)*x,c=a.z+a.vz*.4+Math.sin(d)*.5*x,a.run=Math.max(a.run,1.6),a.runW=c*e.side}else{let d=K(a.x-t.x,a.z-t.z)/18;l=a.x+a.vx*d*.8,c=a.z+a.vz*d*.8,h==="long"&&this.U(e,t.x)>22&&Math.abs(t.z)>13&&(h="cross",l=a.x+a.vx*.6)}l=ot(l,-52.5+1,52.5-1),c=ot(c,-33,33);let f=K(l-t.x,c-t.z),u=h==="long"?.82+f*.023:h==="cross"?.72+f*.02:0;return this.pass(t,e,{to:a,tx:l,tz:c,d:f,v0:Sa(f,pc(f,h==="through")),type:h,air:u}),a.gk||(i.player=a),!0}shotAim(t,e,n){let i=this.control,r=K(i.x,i.z)>.2?ot(i.z/K(i.x,i.z),-1,1):0,a=this.opp(e).players.find(c=>c.gk),o=Math.abs(r)>.15?Math.sign(r):Math.sign(-a.z)||1,l=ot(n.power,.1,1);return{tz:o*3.66*(.6+.25*Math.abs(r)),ty:n.how==="low"?.25:.3+l*l*2.15,how:n.how==="finesse"?"finesse":"power"}}userShot(t,e,n){this.shoot(t,e,this.pressure(t),.3+ot(n.power,.1,1)*.75,this.shotAim(t,e,n))}switchPlayer(t){let e=this.control,n=this.ball;if(!e)return;let i=this.teams[e.team],r=n.owner&&n.owner.team!==i.i?n.owner:null,a=this.U(i,n.x),o=c=>r?this.cut(c,r)+(this.U(i,c.x)>a+1?.7:0):this.reach(c,1.9).t,l=i.players.filter(c=>!c.gk&&(t||c!==e.player)).map(c=>[o(c),c]).sort((c,h)=>c[0]-h[0]);e.player=l[0][1]}startSlide(t,e){if(t.stun>0||t.act||t.slide||t.tk)return;let n=e?Math.atan2(e.z+(e.vz||0)*.25-t.z,e.x+(e.vx||0)*.25-t.x):t.yaw,i=Math.max(5.5,K(t.vx,t.vz));t.yaw=n,t.slide={t:0,vx:Math.cos(n)*i,vz:Math.sin(n)*i,hit:!1},t.stun=1.15,this.outbox.push({type:"act",p:t,kind:"slide",c:0})}steer(t,e,n,i,r){t.tx=e,t.tz=n,t.want=i,t.look=r===void 0?null:r}integrate(t){t.cool-=Ut,t.stun>0&&(t.stun-=Ut);let e=this.ball,n=e.owner===t,i=t.a;if(t.act){let g=t.act;g.t+=Ut,!g.done&&g.t>=g.c&&(g.done=!0,(n||g.free)&&g.fn()),(g.t>g.c+.28||g.done&&g.t>g.c+.16)&&(t.act=null),!g.done&&!n&&!g.free&&(t.act=null)}let r,a,o=K(t.vx,t.vz);if(t.dive)this.moveDive(t);else if(t.slide){let g=t.slide;g.t+=Ut,!g.hit&&g.t<.7&&e.owner&&e.owner.team!==t.team&&K(e.x-t.x,e.z-t.z)<1.25?(g.hit=!0,this.resolveTackle(t,!0)):!g.hit&&g.t>=.7&&(g.hit=!0,t.st.tkA++);let m=Math.max(0,1-g.t/.75);t.vx=g.vx*m,t.vz=g.vz*m,g.t>1.1&&(t.slide=null)}else{let g=t.tx-t.x,m=t.tz-t.z,p=K(g,m),_=.9+.1*t.sta,y=t.vmax*_*(n?(.8+.1*i.dri)*(1-this.shoulder(t)):1)*(t.stun>0?.35:1),v=t.want>=.99?y:t.want<=0?0:qe(1.3,y,t.want**1.25),E=t.amax*(1-.45*Math.min(1,o/t.vmax))*(t.move?1.5:1);p<.12&&(v=0),(t.want<.99||!n)&&(v=Math.min(v,Math.sqrt(2*4.2*p)+.15));let M=p>.001?g/p*v:0,S=p>.001?m/p*v:0;r=M-t.vx,a=S-t.vz;let R=K(r,a),w=E*(v<o?1.35:1)*Ut;R>w&&(r*=w/R,a*=w/R),t.vx+=r,t.vz+=a}if(t.tk){let g=t.tk;g.t+=Ut;let m=e.x-t.x,p=e.z-t.z,_=K(m,p)||1,y=ot(_*5,2.5,6);g.hit?g.t>.4&&(t.tk=null):(t.vx+=(m/_*y+e.vx*.35-t.vx)*.3,t.vz+=(p/_*y+e.vz*.35-t.vz)*.3,g.t>=.15&&(g.hit=!0,this.resolveTackle(t,!1)))}t.move&&((t.move.t+=Ut)>.42||!n)&&(t.move=null),t.x+=t.vx*Ut,t.z+=t.vz*Ut;let l=K(t.vx,t.vz),c=t.st;t.acc=(l-o)/Ut,c.dist+=l*Ut,l>c.top&&!t.tk&&!t.slide&&!t.dive&&(c.top=Math.min(l,t.vmax)),l>7?(c.sprD+=l*Ut,t.fast||(t.fast=!0,c.spr++)):(l>5.5&&(c.hsr+=l*Ut),l<6.2&&(t.fast=!1)),t.ph+=l*Ut/Cx(l,ot((Math.abs(mn(Ex(t),t.yaw))-.85)*2.5,0,1)),t.ph>1&&(t.ph-=1),t.sta=ot(t.sta-(l>5.5?1:l>3?.35:-.05)*Ut*(.0052-.0034*i.sta)*(360/this.playTime),.25,1);let h=null;t.act&&t.act.look?h=t.act.look:t.look&&(l<4.4||t.gk)&&(h=t.look);let f=Math.atan2(t.vz,t.vx),u=t.yaw;h?u=Math.atan2(h.z-t.z,h.x-t.x):l>.5&&(u=f),t.slide&&(u=t.yaw),t.dive&&(u=t.dive.yaw??(t.dive.yaw=Math.atan2(e.z-t.z,e.x-t.x)*.3+(t.x>0?Math.PI:0)*.7||t.yaw)),t.dive&&(u=t.x>0?Math.PI:0);let d=(6+5*i.agi)*(n?.9:1)*Ut,x=mn(u,t.yaw);t.turn=ot(x,-d,d),t.yaw+=t.turn,t.x=ot(t.x,-52.5-4.2,52.5+4.2),t.z=ot(t.z,-34-3.4,34+3.4),n&&!t.act?.done&&this.carry(t,l)}shoulder(t){let e=0;for(let n of this.teams[1-t.team].players){let i=K(n.x-t.x,n.z-t.z);i<1.15&&n.stun<=0&&(e=Math.max(e,(1.15-i)*ot(.38+(n.a.str-t.a.str)*.5,.12,.6)))}return Math.min(e,.26)}moveDive(t){let e=t.dive;e.t+=Ut;let n=e.flat?Math.abs(e.dz):Math.max(0,Math.abs(e.dz)-1.35),i=e.t<e.T?1:Math.max(0,1-(e.t-e.T)/.35),r=Math.min(n/e.T,4.2+t.a.gkDiv);t.vz=Math.sign(e.dz)*r*i,t.vx*=.85,e.t>(e.flat?.5:e.T+1.25)&&(t.dive=null,t.stun=.1)}carry(t,e){let n=this.ball;if(n.spot){n.vx=n.vy=n.vz=0;return}if(t.act?.kind==="throwin"){n.x=t.x,n.z=t.z,n.y=2.1,n.vx=n.vy=n.vz=0;return}if(t.gk&&t.hands){n.x=t.x+Math.cos(t.yaw)*.32,n.z=t.z+Math.sin(t.yaw)*.32,n.y+=(1.12-n.y)*.3,n.vx=t.vx,n.vz=t.vz,n.vy=0;return}let i=t.foot==="L",r=e<3.6||t.move,a=r?.5:1,o=((t.ph-(i?.92:.42)+1)%a/a)**.72,l=.44+e*(.036+.075*(1.1-t.a.dri))*(r?.6:1)*4*o*(1-o),c=e>1?Math.atan2(t.vz,t.vx):t.yaw;e<1&&(t.bd=t.yaw),t.bd+=ot(mn(c,t.bd),-1,1)*(o<.3||t.move?.45:.12);let h=ot(mn(t.bd,c),-.8,.8),f=c+h,u=(i?-1:1)*.11,d=t.x+Math.cos(f)*l-Math.sin(f)*u,x=t.z+Math.sin(f)*l+Math.cos(f)*u,g=1-Math.exp(-Ut*16),m=n.x,p=n.z;n.x+=(d-n.x)*g+t.vx*Ut*(1-g),n.z+=(x-n.z)*g+t.vz*Ut*(1-g),n.y=Math.max(.11,n.y+(.11-n.y)*.35),n.vx=(n.x-m)/Ut,n.vz=(n.z-p)/Ut,n.vy=0,n.last=t}collide(){let t=this.all;for(let e=0;e<2;e++){for(let n=0;n<22;n++)for(let i=n+1;i<22;i++){let r=t[n],a=t[i],o=a.x-r.x,l=a.z-r.z,c=o*o+l*l,h=pn*2;if(c<h*h){let f=Math.sqrt(c)||.01,u=o/f||1,d=l/f,x=(h-f)/2,g=ot(.5+(a.a.str-r.a.str)*.7,.25,.75);r.x-=u*x*2*g,r.z-=d*x*2*g,a.x+=u*x*2*(1-g),a.z+=d*x*2*(1-g);let m=(a.vx-r.vx)*u+(a.vz-r.vz)*d;m<0&&(r.vx+=u*m*g,r.vz+=d*m*g,a.vx-=u*m*(1-g),a.vz-=d*m*(1-g))}}for(let n of t)this.goalFrame(n)}}goalFrame(t){let e=Math.sign(t.x)||1,n=t.x*e,i=pn+.06;if(n<52.5-1.2){t.inGoal=0;return}for(let a of[-3.66,3.66]){let o=n-52.5,l=t.z-a,c=K(o,l);if(c<i){let h=c>1e-4?o/c:-1,f=c>1e-4?l/c:0;t.x=(52.5+h*i)*e,t.z=a+f*i;let u=t.vx*e*h+t.vz*f;u<0&&(t.vx-=u*h*e,t.vz-=u*f)}}let r=t.x*e;if(r<=52.5){t.inGoal=0;return}if(!t.inGoal&&Math.abs(t.z)<3.66-.2&&(t.px_*e<=52.5+.02||t.inGoal)&&(t.inGoal=1),t.inGoal)t.z=ot(t.z,-3.66+pn,3.66-pn),t.x=Math.min(r,52.5+2-pn-.15)*e;else if(r<52.5+2+pn&&Math.abs(t.z)<3.66+pn){let a=3.66+pn-Math.abs(t.z),o=52.5+2+pn-r;a<o?(t.z=Math.sign(t.z||1)*(3.66+pn),t.vz=0):(t.x=(52.5+2+pn)*e,t.vx=0)}}ballStep(t){let e=this.ball;if(e.kickAge=(e.kickAge??9)+t,e.recvAge=(e.recvAge??9)+t,e.owner||e.held)return;let n=e.x,i=e.y,r=e.z,a=e.y>.25,o=K(e.vx,e.vy,e.vz),l=1-(a?gc(o):Ai)*o*t;if(e.vx*=l,e.vy*=l,e.vz*=l,a){let m=-e.spin*e.vz*t;e.vz+=e.spin*e.vx*t,e.vx+=m,e.vy-=e.top*K(e.vx,e.vz)*t,e.knuckle&&o>17&&(e.vz+=Math.sin(e.kickAge*9+e.kph)*e.knuckle*t)}if(e.spin&&(e.spin*=1-.12*t),(e.y>.11+.001||e.vy>0)&&(e.vy-=bs*t),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<=.11)if(e.y=.11,e.vy<-.7){this.outbox.push({type:"bounce",v:-e.vy}),e.vy*=-.58;let m=.84+ot(e.top,-.08,.1);e.vx*=m,e.vz*=m,e.spin*=.4,e.top*=.3,e.knuckle=0}else{e.vy=0;let m=K(e.vx,e.vz),p=Math.max(0,m-Ta*t);m>0&&(e.vx*=p/m,e.vz*=p/m)}let c=Math.sign(e.x)||1,h=e.x*c,f=.06+.11;if(h>52.5-.6&&h<52.5+.6){if(e.y<2.44+f)for(let m of[-3.66,3.66]){let p=h-52.5,_=e.z-m,y=K(p,_);y<f&&this.bouncePost(c,p/(y||1),0,_/(y||1),f-y)}if(Math.abs(e.z)<3.66+.06){let m=e.x*c-52.5,p=e.y-2.44,_=K(m,p);_<f&&this.bouncePost(c,m/(_||1),p/(_||1),0,f-_)}}let u=e.x*c;if(n*c<=52.5+.11&&u>52.5+.11&&Math.abs(e.z)<3.66&&e.y<2.44&&(e.inNet=c),e.inNet===c){let m=54.38-e.y*.32;u>m&&(e.x=m*c,e.vx*c>2&&this.outbox.push({type:"net",x:e.x,y:e.y,z:e.z,v:e.vx*c}),e.vx*=-.08,e.vz*=.35,e.vy*=.4),Math.abs(e.z)>3.66-.12&&(e.z=Math.sign(e.z)*(3.66-.12),e.vz*=-.1,e.vx*=.5),e.y>2.44-.12&&(e.y=2.44-.12,e.vy*=-.1),u<52.5-.3&&(e.inNet=0)}else u>52.5+.02&&u<52.5+2&&Math.abs(e.z)<3.66+.11&&e.y<2.44&&(Math.abs(r)>=3.66+.11-.02||Math.abs(e.z)>3.66-.1?(e.z=Math.sign(e.z)*(3.66+.11),e.vz*=-.2,e.vx*=.6):n*c>=52.5+2?(e.x=(52.5+2)*c,e.vx*=-.2):i>=2.44&&(e.y=2.44+.11,e.vy*=-.2));let x=52.5+4.4,g=34+3.6;Math.abs(e.x)>x&&(e.x=Math.sign(e.x)*x,e.vx*=-.3),Math.abs(e.z)>g&&(e.z=Math.sign(e.z)*g,e.vz*=-.3),this.phase==="live"&&(e.shot&&!e.shot.done&&this.trySave(),this.touchBodies(n,r))}bouncePost(t,e,n,i,r){let a=this.ball;a.x+=e*r*t,a.y+=n*r,a.z+=i*r;let o=a.vx*t*e+a.vy*n+a.vz*i;o<0&&(a.vx-=1.62*o*e*t,a.vy-=1.62*o*n,a.vz-=1.62*o*i,-o>3&&(this.emit("post",{v:-o}),a.shot&&!a.shot.done&&(a.shot.res="post",a.shot.wood=!0)))}trySave(){let t=this.ball,e=t.shot,n=this.teams[1-e.team],i=n.players.find(u=>u.gk);if(!i||Math.abs(t.x-i.x)>.75)return;let a=i.a,o=i.dive,l;if(o&&!o.flat){let u=ot(o.t/Math.max(o.T,.1),0,1),d=.35+1.5*u,x=qe(1,o.h,u),g=i.z+Math.sign(o.dz)*d;l=Uu(t.x-i.x,t.y,t.z,0,.75,i.z,0,x,g)}else l=Uu(t.x-i.x,t.y,t.z,0,.1,i.z,0,1.95,i.z)-.18-(Math.abs(t.z-i.z)<.9?.12:0);let c=-.03+.18*a.gkDiv+.09*a.gkRef-this.teams[e.team].edge*.07;if(l>c)return;let h=K(t.vx,t.vy,t.vz);e.done=!0,e.res="saved",this.creditSot(e),i.st.saves++,n.stats.saves++;let f=this.r()<ot(1.35-h/27+(a.gkHan-.75)*1.2-(o&&!o.flat?.42:0),.04,.96);if(this.emit("save",{p:i,shot:e,hold:f}),f)this.take(i,!0),i.hands=!0;else{let u=Math.sign(t.z-i.z)||(this.r()<.5?1:-1),d=-Math.sign(i.x),x=this.r()<.78;t.vx=x?-d*(2+this.r()*3):d*(3+this.r()*5),t.vz=u*(3.5+this.r()*5),t.vy=1+this.r()*3,t.last=i,t.target=null,t.kickAge=0,i.cool=.4}}creditSot(t){if(!t.sot){t.sot=!0,t.p.st.sot++,this.teams[t.team].stats.sot++;let e=this.teams[1-t.team].players.find(n=>n.gk).st;e.faced++,e.xgf+=t.xg}}touchBodies(){let t=this.ball,e=K(t.vx,t.vy,t.vz),n=null,i=9;for(let h of this.all){if(h.cool>0||h.stun>.25||h.dive||t.last===h&&t.kickAge<.3)continue;let f=K(t.x-h.x,t.z-h.z),u=t.last&&t.last.team!==h.team,d=t.shot?u&&!h.gk?.56:h.gk&&u?.5:.3:u?.35+.22*h.a.int:.62+.28*h.a.ctl+(h===t.target?.2:0);f<d&&f<i&&t.y<(h.gk?2.5:1.95+(h.h?(h.h-180)/100:0))&&(i=f,n=h)}if(!n)return;let r=n,a=t.last&&t.last.team!==r.team,o=this.teams[r.team];if(this.off&&this.off.has(r)&&t.last&&t.last.team===r.team){o.stats.off++,r.st.off++,this.emit("offside",{p:r,team:r.team}),this.restart({type:"free",team:1-r.team,x:ot(r.x,-52.5+1,52.5-1),z:r.z,off:!0});return}if(t.shot&&!t.shot.done){if(r.gk&&a)return;t.shot.done=!0,a&&(t.shot.res="blocked",this.emit("block",{p:r,shot:t.shot}),this.defAct(r,"blk"));let h=.32;t.vx=-t.vx*h+(this.r()-.5)*5,t.vz=t.vz*.5+(this.r()-.5)*6,t.vy=1+this.r()*2.5,t.last=r,r.cool=.3,t.target=null;return}if(t.y>1.25){this.header(r,o,a);return}let l=ot((e-7)/24,0,1)+(t.y>.6?.12:0)+this.pressure(r,1.8)*.16,c=r.gk||this.r()<ot(1.06-l*(1.35-.95*r.a.ctl)-(a?.1-.12*r.a.int:0),.15,.995);a&&t.passFrom&&(this.defAct(r,"inter"),o.stats.inter++),c?this.take(r):(!a&&r===t.target&&(r.st.mis++,r.st.lost++),t.vx=t.vx*.25+r.vx*.5+(this.r()-.5)*3,t.vz=t.vz*.25+r.vz*.5+(this.r()-.5)*3,t.vy=this.r()*1.5,t.last=r,t.target=null,r.cool=.28,t.kickAge=.3,t.passFrom=null)}take(t,e){let n=this.ball,i=this.teams[t.team];if(n.passFrom&&n.passFrom.team===t.team&&n.passFrom!==t?this.completed(t):n.last&&n.last.team!==t.team&&(n.last.st.lost++,n.passFrom=null),n.spell++,this.side!==t.team){this.side=t.team,i.stats.wins++,!e&&!n.shot&&t.st.rec++;for(let o of i.players)this.t-o.prT<4&&(o.st.pressW++,o.prT=-99)}t.cx=t.x,t.cz=t.z,t.bd=t.yaw,t.move=t.duel=null,t.space=0,t.tk=null;let r=t.x*i.side;_s(r,t.z)&&t.st.boxT++,r>17.5&&i.stats.f3T++,n.owner=t,n.last=t,n.target=null,n.passTo=null,n.spin=0,n.inNet=0,n.shot&&(n.shot.done=!0),n.shot=null,this.off=null,t.hold=0,t.think=.05,t.st.touches++,t.st.pos.push([t.x*i.side,t.z*i.side]),t.run=0,t.drb=0,t.gk&&Math.abs(t.x)>52.5-16.5&&Math.abs(t.z)<20&&(e||n.y>.5||!n.passFrom)&&(t.hands=!0);let a=this.control;a&&(a.team===t.team?t.gk||(a.player=t):a.auto!==!1&&a.player&&K(a.player.x-t.x,a.player.z-t.z)>7&&this.switchPlayer(!0))}header(t,e,n){let i=this.ball,r=this.opp(e),a=t,o=-9;for(let x of this.all){let g=K(i.x-x.x,i.z-x.z);if(g>1.7||x.stun>0||x.cool>0)continue;let m=x.gk?Math.abs(x.x)>52.5-16?1.25+.5*x.a.gkPos:0:x.a.hea*.5+x.a.jmp*.35+((x.h||182)-175)*.018+x.a.str*.15-g*.25+this.r()*.5+(x===i.target?.3:0);m>o&&(o=m,a=x)}if(t=a,e=this.teams[t.team],n=i.last&&i.last.team!==t.team,!t.gk){for(let x of this.opp(e).players)if(!x.gk&&K(i.x-x.x,i.z-x.z)<1.9){t.st.aeA++,t.st.aeW++,t.st.duA++,t.st.duW++,x.st.aeA++,x.st.duA++;break}}if(this.off&&this.off.has(t)&&i.last.team===t.team){e.stats.off++,t.st.off++,this.emit("offside",{p:t,team:t.team}),this.restart({type:"free",team:1-t.team,x:t.x,z:t.z,off:!0});return}if(t.gk){this.take(t,!0),t.hands=!0,this.outbox.push({type:"act",p:t,kind:"catch",c:0}),this.emit("claim",{p:t}),t.st.claim++;return}if(i.y<1.7&&this.pressure(t,2.2)<.2&&this.r()<t.a.ctl){i.vx*=.1,i.vz*=.1,i.vy=-1,i.y=.9,this.take(t);return}this.outbox.push({type:"act",p:t,kind:"header",c:.05});let l=this.U(e,t.x),{d:c}=Ms(l,t.z);if(!n&&i.passFrom&&i.passFrom.team===t.team&&i.passFrom!==t&&this.completed(t),c<13.5&&l<52.5-.8){let x=this.pressure(t,2.2);i.passFrom=n?null:i.passFrom,this.strike(t,e,{head:!0,tz:(this.r()<.5?-1:1)*3.66*.68,ty:this.r()<.6?.5:1.7,xg:Iu(l,t.z*e.side,1,x,this.laneCount(t,e)),press:x,pen:0,d:c,power:.6,set:i.set});return}n&&(l<-22?this.defAct(t,"clr"):i.passFrom&&(this.defAct(t,"inter"),e.stats.inter++));let h=null,f=9;for(let x of e.players){if(x===t||x.gk)continue;let g=K(x.x-t.x,x.z-t.z),m=Math.abs(g-9)+(this.U(e,x.x)<l?3:0);g>4&&g<20&&m<f&&(f=m,h=x)}let u=h&&this.r()<.45+.4*t.a.hea?Math.atan2(h.z-t.z,h.x-t.x):Math.atan2(this.r.n()*.6,e.side),d=l<-25?13:8.5;i.vx=Math.cos(u)*d,i.vz=Math.sin(u)*d,i.vy=l<-25?5:1.5,i.last=t,i.target=h,i.kickAge=0,i.passFrom=null,t.cool=.4,this.off=null}contests(){let t=this.ball,e=t.owner;if(!e||e.gk)return;let n=this.teams[1-e.team],i=n.players.find(r=>r.gk);i.cool>0||i.stun>0||Math.abs(i.x-t.x)>1.4||K(t.x-i.x,t.z-i.z)>.95||(i.cool=.5+this.r()*.25,this.r()<.45+.35*i.a.gkRef?this.winBall(i,e,!0):(i.stun=.35+.35*e.a.dri,this.outbox.push({type:"beaten",p:i,by:e})))}resolveTackle(t,e){let n=this.ball,i=n.owner;if(t.st.tkA++,!i||i.team===t.team||i.gk&&i.hands){i||t.st.tkA--;return}let r=this.teams[i.team];if(K(n.x-t.x,n.z-t.z)>(e?1.4:1.08+.18*t.a.tck)){t.stun=.28;return}let o=this.control?this.control.team===t.team?.06:[-.12,0,.09][this.level]:0,l=Math.cos(mn(Math.atan2(t.z-i.z,t.x-i.x),i.yaw))<-.35,c=K(n.x-i.x,n.z-i.z)>.78,h=ot(.44+(t.a.tck*.65+t.a.str*.15+t.a.int*.2-(i.a.dri*.6+i.a.agi*.2+i.a.str*.2))*.95+(c?.16:0)+(l?-.16:.04)+(e?.08:0)+(i.act?.1:0)-(i.move?.22*i.a.dri:0)-r.edge*.05+o,.08,.88);if(this.r()<h){this.winBall(t,i,this.r()<.6);return}if(this.r()<(.14+(l?.18:0)+(e?.17:0))*(.6+.8*t.a.agg)*(_s(this.U(r,i.x),i.z)?.35:1)){this.foul(t,i);return}t.stun=.32+.3*i.a.dri,i.duel||i.st.drbA++,i.duel=null,this.wonDuel(i,t),this.outbox.push({type:"beaten",p:t,by:i})}winBall(t,e,n){let i=this.ball,r=this.teams[t.team];if(this.defAct(t,"tackles"),r.stats.tackles++,t.st.duA++,t.st.duW++,e.st.duA++,e.st.lost++,e.st.disp++,this.endCarry(e),this.emit("tackle",{p:t,on:e}),e.stun=.35,e.act=e.move=e.duel=null,i.passFrom=null,i.owner=null,i.last=t,i.target=null,i.kickAge=.4,n)e.cool=.6,this.take(t),t.gk&&(t.hands=!0);else{let a=Math.atan2(i.z-t.z,i.x-t.x)+this.r.n()*.6;i.vx=Math.cos(a)*5.5,i.vz=Math.sin(a)*5.5,i.vy=.8,e.cool=.4,t.cool=.25}}foul(t,e){let n=this.teams[t.team],i=this.teams[e.team];n.stats.fouls++;let r=this.U(i,e.x),a=r>52.5-16.5&&Math.abs(e.z)<20.15,o=this.r()<.13+(a?.1:0)&&!t.yellow;o&&(t.yellow=1,n.stats.yellow++,t.st.yellow++),this.defAct(t,"fouls"),e.st.fouled++,e.st.duA++,e.st.duW++,t.st.duA++,this.endCarry(e),this.emit("foul",{p:t,on:e,card:o,pen:a}),this.outbox.push({type:"act",p:e,kind:"fall",c:0}),e.stun=1.4,this.restart(a?{type:"penalty",team:i.i,x:(52.5-11)*i.side,z:0}:{type:"free",team:i.i,x:ot(e.x,-52.5+2,52.5-2),z:ot(e.z,-34+.5,34-.5)})}bounds(){let t=this.ball,e=Math.sign(t.x);if(!(t.owner&&!t.owner.act&&Math.abs(t.x)<=52.5+.11&&Math.abs(t.z)<=34+.11)&&t.owner?.act?.kind!=="throwin"){if(t.inNet&&Math.abs(t.x)>52.5+.11){this.goal(e);return}if(Math.abs(t.x)>52.5+.11){let n=this.teams.find(r=>-r.side===e),i=t.last?t.last.team:n.i;if(t.shot&&!t.shot.done&&(t.shot.done=!0),i===n.i){let r=this.opp(n);r.stats.corners++,this.emit("corner",{team:r.i}),this.restart({type:"corner",team:r.i,x:(52.5-.3)*e,z:(34-.3)*(Math.sign(t.z)||1)})}else this.emit("goalkick",{team:n.i,shot:t.shot}),this.restart({type:"goalkick",team:n.i,x:(52.5-5.5)*e,z:5*(Math.sign(t.z)||1)});return}if(Math.abs(t.z)>34+.11){let n=t.last?t.last.team:0;this.restart({type:"throw",team:1-n,x:ot(t.x,-52.5+1,52.5-1),z:Math.sign(t.z)*(34+.15)})}}}goal(t){let e=this.teams.find(o=>o.side===t),n=this.ball,i=n.shot&&n.shot.team===e.i?n.shot:this.shots.length&&this.t-this.shots.at(-1).t0<2.5&&this.shots.at(-1).team===e.i?this.shots.at(-1):null;this.score[e.i]++;let r=!1,a=i?i.p:n.last;i?(i.res="goal",i.done=!0,this.opp(e).players.find(o=>o.gk).st.conc++,this.creditSot(i),i.p.st.goals++,i.assist&&i.assist.st.assists++):a&&a.team!==e.i?r=!0:a&&a.st.goals++,this.emit("goal",{p:a,team:e.i,own:r,assist:i&&i.assist,shot:i,score:[...this.score]}),this.restart({type:"kickoff",team:1-e.i,x:0,z:0,after:4.2,scorer:a})}restart(t,e){let n=this.ball;n.owner&&(n.owner.hands=!1,n.owner.act=null);for(let r of this.all)r.tk=r.move=r.duel=null,r.lag=0;n.owner=null,n.spin=n.top=n.knuckle=0,n.shot=null,n.target=null,n.passFrom=null,n.set=null,this.off=null,this.phase="dead";let i=this.teams[t.team];t.t=0,t.placed=!1,t.wait=e?0:t.after||{throw:.7,goalkick:1.5,corner:1.5,free:1.6,penalty:2.2,kickoff:1}[t.type],t.cut=t.type!=="throw",t.go=t.wait+{throw:1.3,goalkick:1.3,corner:1.7,free:1.5,penalty:2.2,kickoff:e?1.6:1.3}[t.type],this.dead=t}stepDead(){let t=this.dead,e=this.ball,n=this.teams[t.team],i=this.opp(n);if(t.t+=Ut,t.scorer&&!t.placed){let l=t.scorer,c=this.teams[l.team];if(t.t<t.wait){let h=ot(l.x+0,-52.5,52.5);l.setTarget={x:t.cx??(t.cx=Math.sign(h)*(52.5-4)),z:t.cz??(t.cz=(Math.sign(l.z)||1)*29),v:.8};for(let f of c.players)f!==l&&!f.gk&&K(f.x-l.x,f.z-l.z)<35&&(f.setTarget={x:l.x+Math.cos(f.k*2)*1.5,z:l.z+Math.sin(f.k*2)*1.5,v:.8})}}if(t.t>=t.wait&&!t.placed&&(t.placed=!0,this.place(t,n,i),t.cut&&this.outbox.push({type:"cut",kind:t.type}),this.emit("restart",{kind:t.type,team:n.i})),!t.placed)return;e.held=!0,e.vx=e.vy=e.vz=0,t.type!=="throw"&&(e.x=t.x,e.z=t.z,e.y=.11);let r=t.taker,a=Math.atan2(-r.z,n.side*52.5-r.x);if(t.type==="throw")if(r.setTarget={x:t.x,z:t.z+Math.sign(t.z)*.25,v:.95,look:{x:t.x,z:0}},K(r.x-t.x,r.z-t.z)<.7)e.x+=(r.x-e.x)*.35,e.z+=(r.z-e.z)*.35,e.y+=(2.05-e.y)*.35;else{let l=t.x-e.x,c=t.z-e.z,h=Math.min(1,16*Ut/(K(l,c)||1));e.x+=l*h,e.z+=c*h,e.y=.11}else t.t<=t.go-(t.type==="kickoff"?0:.95)?r.setTarget={x:t.wx,z:t.wz,v:.2,look:e}:r.setTarget={x:e.x-Math.cos(t.aim??a)*.45,z:e.z-Math.sin(t.aim??a)*.45,v:.72,look:e};let o=this.control;if(o&&o.team===t.team&&(t.type==="penalty"||t.direct)&&!r.act){if(o.player=r,o.setPiece=t.type,t.aim=Math.atan2(ot(o.z,-1,1)*3,n.side*52.5-r.x),!o.shot&&t.t<t.go+9)return}else o&&(o.setPiece=null);t.t>=t.go&&(t.type!=="throw"||K(r.x-t.x,r.z-t.z)<.9||t.t>t.go+3)&&this.takeRestart(t,n,i)}place(t,e,n){let i=(c,h,f,u)=>{c.x=ot(h,-55,55),c.z=ot(f,-36.5,36.5),c.vx=c.vz=0,c.dive=c.slide=c.act=null,c.stun=0,c.run=0,c.yaw=c.pyaw=Math.atan2((u?.z??t.z)-c.z,(u?.x??t.x)-c.x),c.px_=c.x,c.pz_=c.z},r=e.side,a=this.ball;a.inNet=0;for(let c of this.all)c.setTarget=null,t.cut&&(c.dive=null,c.hands=!1);let o=c=>c.players.filter(h=>!h.gk),l=[e,n].map(c=>c.players.find(h=>h.gk));if(t.type==="kickoff"){for(let h of this.teams){h.lineU=-22,h.hasK=.5;for(let f of h.players){let u=f.gk?-49.5:Math.min(-1.2,-40+f.tier*38+5),d=f.w0*.85,x=u*h.side,g=d*h.side;if(h!==e&&K(x,g)<9.6){let m=9.6/(K(x,g)||1);x=x*m||-9.6*h.side,g*=m}i(f,x,g,{x:0,z:0})}}let c=o(e).sort((h,f)=>f.tier-h.tier);t.taker=c[0],i(c[0],-.45*r,.1,{x:0,z:0}),i(c[1],-1.5*r,7.5,{x:0,z:0})}else if(t.type==="corner"){let c=o(e),h=o(n),f=Math.sign(t.z),u=c.reduce((m,p)=>p.a.crs>m.a.crs&&p.cat!=="FWD"?p:m,c.find(m=>m.cat!=="FWD")||c[0]);t.taker=u,t.aim=Math.atan2(-f,-.45*r),i(u,t.x-Math.cos(t.aim)*2.5,t.z-Math.sin(t.aim)*2.5);let d=c.filter(m=>m!==u).sort((m,p)=>p.a.hea+(p.h||180)/200-m.a.hea-(m.h||180)/200),x=[[6.2,2.2],[7.5,-2.5],[9.5,.5],[11.5,-5],[12,4.5],[17.5,-1],[20,9]];d.forEach((m,p)=>p<7?i(m,(52.5-x[p][0])*r,x[p][1]*f+this.r()-.5):i(m,(3-p)*2.6*r,(p-8)*14)),h.sort((m,p)=>p.a.hea-m.a.hea).forEach((m,p)=>{p<6?i(m,(52.5-x[p][0]+1)*r,x[p][1]*f+.4):p===6?i(m,(52.5-.9)*r,3*f):p===7?i(m,(52.5-5)*r,5.5*f):p===8?i(m,(52.5-18)*r,6*f):i(m,(p-9)*6*r+4*r,(p-9)*10)}),i(l[1],(52.5-.9)*r,.4*f),i(l[0],(-52.5+14)*r,0)}else if(t.type==="goalkick"){for(let c of this.teams){c.lineU=c===e?-30:-6,c.hasK=c===e?1:0;for(let h of o(c)){let f=c===e?-33+h.tier*44:-14+h.tier*34;i(h,f*c.side,h.w0*.92*c.side)}}t.taker=l[0],i(l[0],t.x-1.6*r,t.z+.6,{x:0,z:0}),i(l[1],(52.5-7)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="penalty"){let c=o(e);t.taker=c.reduce((f,u)=>(u.a.pen||u.a.fin)>(f.a.pen||f.a.fin)?u:f,c[0]);let h=0;for(let f of[...c,...o(n)])f!==t.taker&&(i(f,(52.5-18.5-h%3*1.6)*r,-13+h*1.4),h++);i(t.taker,t.x-2.6*r,-.9*r),i(l[1],(52.5-.25)*r,0),i(l[0],(-52.5+6)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="free"){let c=this.U(e,t.x),h=K(52.5-c,t.z),f=o(e);t.direct=h<29&&Math.abs(t.z)<17&&!t.off,t.taker=t.direct?f.reduce((d,x)=>x.a.fk+x.a.crv*.4>d.a.fk+d.a.crv*.4?x:d,f[0]):f.reduce((d,x)=>K(x.x-t.x,x.z-t.z)<K(d.x-t.x,d.z-t.z)?x:d,f[0]);let u=Math.atan2(-t.z,r*52.5-t.x);t.aim=u;for(let d of this.teams){let x=d===e,g=this.U(d,t.x),m=ot(g*.62-(x?9:14),-38,12);d.lineU=m;for(let p of o(d)){let _=m+p.tier*(x?40:27),y=p.w0*(x?.9:.65)+t.z*d.side*.2;x&&(_=Math.min(_,52.5-9)),i(p,_*d.side,y*d.side)}}i(t.taker,t.x-Math.cos(u)*1.9-Math.sin(u)*.5,t.z-Math.sin(u)*1.9+Math.cos(u)*.5),t.direct&&(o(n).sort((x,g)=>x.tier-g.tier).slice(2,6).forEach((x,g)=>i(x,t.x+Math.cos(u)*9.2-Math.sin(u)*(g-1.5)*.66,t.z+Math.sin(u)*9.2+Math.cos(u)*(g-1.5)*.66)),i(l[1],(52.5-1.2)*r,-Math.sign(t.z||1)*-.9));for(let d of this.all)if(d.team!==e.i){let x=K(d.x-t.x,d.z-t.z);if(x<9.1){let g=9.15/(x||1);d.x=t.x+(d.x-t.x||1)*g,d.z=t.z+(d.z-t.z)*g,d.px_=d.x,d.pz_=d.z}}}else if(t.type==="throw"){let c=o(e);t.taker=c.reduce((h,f)=>{let u=d=>K(d.x-t.x,d.z-t.z)-(d.cat==="DEF"&&Math.abs(d.w0)>15?8:0)+(d.cat==="FWD"?6:0);return u(f)<u(h)?f:h},c[0])}t.cut&&this.collide(),t.wx=t.taker.x,t.wz=t.taker.z;for(let c of this.all)c.px_=c.x,c.pz_=c.z,t.cut&&c!==t.taker&&(c.setTarget={x:c.x,z:c.z,v:.2,look:{x:t.x,z:t.z}})}takeRestart(t,e,n){let i=this.ball,r=t.taker;i.held=!1,this.phase="live";for(let h of this.all)h.setTarget=null,h.think=.2;i.owner=r,i.last=r,r.hold=1,r.act=null,r.hands=!1,i.kickAge=0,i.spot=t.type!=="throw";let a=e.side;this.noOffside=t.type!=="free";let o=this.control?.team===e.i?this.control:null,l=o?.shot;if(o&&(o.setPiece=null,o.shot=o.kick=null),l&&(t.type==="penalty"||t.direct)){let h=t.type!=="penalty",f=Math.abs(o.z)>.15?Math.sign(o.z):this.r()<.5?-1:1,{d:u}=Ms(this.U(e,r.x),r.z),d=f*3.66*(.55+.32*Math.min(1,Math.abs(o.z))),x=Math.max(0,l.power-.85)*4;this.startAct(r,"shot",.18,{x:52.5*a,z:d},()=>this.strike(r,e,{tz:d,ty:(h?1.5:.3)+l.power*(h?.6:1.5)+x,xg:h?ot(.11-(u-18)*.005,.03,.12):.78,press:0,pen:0,d:u,power:h?.1+l.power*.45:.35+l.power*.6,fk:!0,set:h?"Free kick":"Penalty",foot:r.foot}),r.foot);return}if(t.type==="penalty"){let h=(this.r()<.5?-1:1)*3.66*(.6+.22*this.r());this.startAct(r,"shot",.18,{x:52.5*a,z:h},()=>this.strike(r,e,{tz:h,ty:this.r()<.6?.4:1.6,xg:.78,press:0,pen:0,d:11,power:.75,fk:!0,set:"Penalty"}),r.foot);return}if(t.type==="corner"){let h=Math.sign(t.z),f=e.players.filter(d=>d!==r&&!d.gk&&Math.hypot(d.x-52.5*a,d.z)<16),u=f[this.r()*f.length|0]||e.players[9];i.set="Corner",this.pass(r,e,{to:u,tx:u.x-.8*a,tz:u.z+h*.5,d:K(u.x-i.x,u.z-i.z),type:"cross",air:1.25});return}if(t.type==="free"&&t.direct&&this.r()<.72){let h=-Math.sign(t.z||1)*3.66*-.72*(this.r()<.6?1:-1),f=this.U(e,r.x),{d:u}=Ms(f,r.z);this.startAct(r,"shot",.18,{x:52.5*a,z:h},()=>{let d=r.a.fin;this.strike(r,e,{tz:h,ty:1.9,xg:ot(.11-(u-18)*.005,.03,.12),press:0,pen:0,d:u,power:.35,fk:!0,set:"Free kick",foot:r.foot})},r.foot);return}if(t.type==="throw"){let h=e.players.filter(x=>x!==r&&!x.gk).map(x=>({q:x,s:Math.abs(K(x.x-r.x,x.z-r.z)-11)+this.pressure(x,4)*9})).sort((x,g)=>x.s-g.s)[0].q,f=ot(h.x+h.vx*.5,-52.5+1,52.5-1),u=ot(h.z,-34+1.5,34-1.5),d=ot(K(f-r.x,u-r.z),4,24);i.owner=r,this.startAct(r,"throwin",.25,{x:f,z:u},()=>{let x=Math.atan2(u-i.z,f-i.x),g=.55+d*.025;i.y=2.1,i.vx=Math.cos(x)*d/g,i.vz=Math.sin(x)*d/g,i.vy=(.3-2.1)/g+.5*bs*g,this.release(r,h),i.passFrom=null,r.cool=.8,this.off=null},"R");return}if(t.type==="goalkick"&&this.r()<.45+.3*e.style.direct){let h=e.players.filter(u=>u.tier>.5),f=h[this.r()*h.length|0];this.pass(r,e,{to:f,tx:f.x,tz:f.z,d:K(f.x-i.x,f.z-i.z),type:"long",air:2.2});return}let c=this.bestPass(r,e,0,.002,!0);if(c.to)this.pass(r,e,c);else{let h=e.players.filter(u=>u!==r&&!u.gk).sort((u,d)=>K(u.x-r.x,u.z-r.z)-K(d.x-r.x,d.z-r.z))[0],f=K(h.x-i.x,h.z-i.z);this.pass(r,e,{to:h,tx:h.x,tz:h.z,d:f,v0:Sa(f,5),type:"pass"})}}finish(t=3600*30){let e=0;for(;this.phase!=="over"&&e++<t;)this.step(),this.outbox.length=0;return this}};function Ea(s,t,e,n,i,r){let a=i-e,o=r-n,l=ot(((s-e)*a+(t-n)*o)/(a*a+o*o||1),0,1);return K(s-e-a*l,t-n-o*l)}function Uu(s,t,e,n,i,r,a,o,l){let c=a-n,h=o-i,f=l-r,u=ot(((s-n)*c+(t-i)*h+(e-r)*f)/(c*c+h*h+f*f||1),0,1);return K(s-n-c*u,t-i-h*u,e-r-f*u)}var Lx={pos:Int16Array,delta:Int16Array,uv:Uint16Array,si:Uint8Array,sw:Uint8Array,mask:Uint8Array,pid:Uint16Array,q:Int16Array,hip:Int16Array},bv=Math.PI*2,En=(s,t,e)=>s<t?t:s>e?e:s,ve=(s,t,e)=>{let n=En((e-s)/(t-s),0,1);return n*n*(3-2*n)};function Ra(s,t,e,n,i,r){let a=e[n],o=e[n+1],l=e[n+2],c=e[n+3],h=i[r],f=i[r+1],u=i[r+2],d=i[r+3];s[t]=c*h+a*d+o*u-l*f,s[t+1]=c*f-a*u+o*d+l*h,s[t+2]=c*u+a*f-o*h+l*d,s[t+3]=c*d-a*h-o*f-l*u}var Ci=new Float32Array(4);function Dx(s,t,e,n){let i=Math.sin(n/2);return Ci[0]=s*i,Ci[1]=t*i,Ci[2]=e*i,Ci[3]=Math.cos(n/2),Ci}var Pa=class{constructor(t){let e=Uint8Array.from(atob(t.bin),r=>r.charCodeAt(0)).buffer,n=t.meta,i=(r,[a,o])=>new Lx[r](e,a,o);this.bones=n.bones,this.parents=n.parents,this.shapes=n.shapes,this.NB=n.bones.length,this.b=Object.fromEntries(n.bones.map((r,a)=>[r,a])),this.heads=Float32Array.from(n.heads.flat()),this.parts={};for(let[r,a]of Object.entries(n.parts)){let o={};for(let l of["pos","delta","uv","si","sw","mask","pid"])o[l]=i(l,a[l]);o.n=a.n,o.lod=a.idx.map(([l,c])=>new xe(new Uint16Array(e,l,c),1)),o.attr={uv:new xe(o.uv,2,!0),skinIndex:new xe(o.si,4),skinWeight:new xe(o.sw,4,!0),aMask:new xe(o.mask,4,!0)},this.parts[r]=o}this.clips={};for(let[r,a]of Object.entries(n.clips))this.clips[r]={...a,q:Float32Array.from(i("q",a.q),o=>o/32767),hip:Float32Array.from(i("hip",a.hip),o=>o/1e4)};this.tex=t.tex;for(let r of Object.keys(this.clips))(r.startsWith("kick")||r==="side")&&(this.clips[r+"L"]=this.mirror(this.clips[r]))}async loadTextures(t){let e=new xa,n=Math.min(4,t.capabilities.getMaxAnisotropy()),i=async(r,a)=>{let o=await e.loadAsync(r);return o.flipY=!1,o.anisotropy=n,a&&(o.colorSpace=_e),o};this.skinTex=await Promise.all(this.tex.skin.map(r=>i(r,!0))),this.hairTex=await i(this.tex.hair,!0),this.clothN=await i(this.tex.clothN,!1),this.clothAO=(await e.loadAsync(this.tex.clothAO)).image}mirror(t){let e=this.NB,n=new Float32Array(t.q.length),i=t.hip.slice(),r=this.bones.map((a,o)=>/[LR]$/.test(a)?this.b[a.slice(0,-1)+(a.endsWith("L")?"R":"L")]:o);for(let a=0;a<t.n;a++){i[a*3]*=-1;for(let o=0;o<e;o++){let l=(a*e+o)*4,c=(a*e+r[o])*4;n[l]=t.q[c],n[l+1]=-t.q[c+1],n[l+2]=-t.q[c+2],n[l+3]=t.q[c+3]}}return{...t,q:n,hip:i,foot:"L"}}sample(t,e,n){let i=this.NB*4,r=e*t.fps;r=t.loop?(r%t.n+t.n)%t.n:En(r,0,t.n-1);let a=Math.floor(r),o=t.loop?(a+1)%t.n:Math.min(a+1,t.n-1),l=r-a,c=t.q,h=n.q,f=a*i,u=o*i;for(let d=0;d<i;d+=4){let x=c[f+d]*c[u+d]+c[f+d+1]*c[u+d+1]+c[f+d+2]*c[u+d+2]+c[f+d+3]*c[u+d+3],g=x<0?-l:l;for(let m=0;m<4;m++)h[d+m]=c[f+d+m]*(1-l)+c[u+d+m]*g;Fu(h,d)}for(let d=0;d<3;d++)n.hip[d]=t.hip[a*3+d]*(1-l)+t.hip[o*3+d]*l}geometry(t,e){let n=this.parts[t],i=n.n,r=this.shapes.length,a=new Float32Array(i*3),o=new Float32Array(i*3),l=new Float32Array((Math.max(...n.pid)+1)*3),c=this.shapes.map(d=>(e[d]||0)/1e5);for(let d=0;d<i;d++)for(let x=0;x<3;x++){let g=n.pos[d*3+x]/16e3;for(let m=0;m<r;m++)c[m]&&(g+=c[m]*n.delta[(d*r+m)*3+x]);a[d*3+x]=g}let h=n.lod[0].array;for(let d=0;d<h.length;d+=3){let x=h[d]*3,g=h[d+1]*3,m=h[d+2]*3,p=a[g]-a[x],_=a[g+1]-a[x+1],y=a[g+2]-a[x+2],v=a[m]-a[x],E=a[m+1]-a[x+1],M=a[m+2]-a[x+2],S=_*M-y*E,R=y*v-p*M,w=p*E-_*v;for(let b of[h[d],h[d+1],h[d+2]]){let C=n.pid[b]*3;l[C]+=S,l[C+1]+=R,l[C+2]+=w}}for(let d=0;d<i;d++){let x=n.pid[d]*3,g=Math.hypot(l[x],l[x+1],l[x+2])||1;for(let m=0;m<3;m++)o[d*3+m]=l[x+m]/g}let f=new xe(a,3),u=new xe(o,3);return n.lod.map(d=>{let x=new Te;x.setIndex(d),x.setAttribute("position",f),x.setAttribute("normal",u);for(let g in n.attr)x.setAttribute(g,n.attr[g]);return x.boundingSphere=new Qe(new L(0,.9,0),1.6),x})}createPlayer(t,e){return new Mc(this,t,e)}};function Fu(s,t){let e=1/(Math.hypot(s[t],s[t+1],s[t+2],s[t+3])||1);s[t]*=e,s[t+1]*=e,s[t+2]*=e,s[t+3]*=e}var sr=class{constructor(t){this.kit=t,this.q=new Float32Array(t.NB*4),this.hip=new Float32Array(3),this.w=new Float32Array(t.NB*4),this.p=new Float32Array(t.NB*3)}blend(t,e,n){let i=this.q,r=t.q;for(let o=0,l=0;o<i.length;o+=4,l++){let c=n?e*n[l]:e;if(c<=0)continue;let h=i[o]*r[o]+i[o+1]*r[o+1]+i[o+2]*r[o+2]+i[o+3]*r[o+3],f=h<0?-c:c;for(let u=0;u<4;u++)i[o+u]=i[o+u]*(1-c)+r[o+u]*f;Fu(i,o)}let a=n?e*n[0]:e;for(let o=0;o<3;o++)this.hip[o]+=(t.hip[o]-this.hip[o])*a}turn(t,e,n,i,r,a){if(Math.abs(r)<1e-4)return;let o=t*4;Dx(e,n,i,r);let l=Ux;a?Ra(l,0,Ci,0,this.q,o):Ra(l,0,this.q,o,Ci,0);for(let c=0;c<4;c++)this.q[o+c]=l[c]}solve(){let{parents:t,heads:e,NB:n}=this.kit,{q:i,w:r,p:a}=this;for(let o=0;o<n;o++){let l=t[o],c=o*4,h=o*3;if(l<0){for(let M=0;M<4;M++)r[c+M]=i[c+M];for(let M=0;M<3;M++)a[h+M]=this.hip[M];continue}let f=l*4,u=r[f],d=r[f+1],x=r[f+2],g=r[f+3],m=e[h]-e[l*3],p=e[h+1]-e[l*3+1],_=e[h+2]-e[l*3+2],y=2*(d*_-x*p),v=2*(x*m-u*_),E=2*(u*p-d*m);a[h]=a[l*3]+m+g*y+d*E-x*v,a[h+1]=a[l*3+1]+p+g*v+x*y-u*E,a[h+2]=a[l*3+2]+_+g*E+u*v-d*y,Ra(r,c,r,f,i,c)}}write(t){let{heads:e,NB:n}=this.kit,{w:i,p:r}=this;for(let a=0;a<n;a++){let o=a*4,l=a*3,c=a*16,h=i[o],f=i[o+1],u=i[o+2],d=i[o+3],x=1-2*(f*f+u*u),g=2*(h*f+u*d),m=2*(h*u-f*d),p=2*(h*f-u*d),_=1-2*(h*h+u*u),y=2*(f*u+h*d),v=2*(h*u+f*d),E=2*(f*u-h*d),M=1-2*(h*h+f*f),S=e[l],R=e[l+1],w=e[l+2];t[c]=x,t[c+1]=g,t[c+2]=m,t[c+3]=0,t[c+4]=p,t[c+5]=_,t[c+6]=y,t[c+7]=0,t[c+8]=v,t[c+9]=E,t[c+10]=M,t[c+11]=0,t[c+12]=r[l]-(x*S+p*R+v*w),t[c+13]=r[l+1]-(g*S+_*R+E*w),t[c+14]=r[l+2]-(m*S+y*R+M*w),t[c+15]=1}}},Ux=new Float32Array(4),vc=(s,t)=>[s[t],s[t+1],s[t+2]],Aa=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],_c=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],ku=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Ri=s=>Math.sqrt(_c(s,s)),kx=(s,t)=>{let[e,n,i,r]=s,a=[2*(n*t[2]-i*t[1]),2*(i*t[0]-e*t[2]),2*(e*t[1]-n*t[0])];return[t[0]+r*a[0]+n*a[2]-i*a[1],t[1]+r*a[1]+i*a[0]-e*a[2],t[2]+r*a[2]+e*a[1]-n*a[0]]},ws=(s,t)=>{let e=[0,0,0,1];return Ra(e,0,s,0,t,0),e},yc=s=>[-s[0],-s[1],-s[2],s[3]],zu=(s,t)=>{let e=Ri(s)||1,n=Math.sin(t/2)/e;return[s[0]*n,s[1]*n,s[2]*n,Math.cos(t/2)]},Ca=(s,t)=>[s[t],s[t+1],s[t+2],s[t+3]];function Nu(s,t,e,n,i,r){let{w:a,p:o,q:l}=s,c=vc(o,t*3),h=vc(o,e*3),f=vc(o,n*3),u=Aa(h,c),d=Aa(f,h),x=Ri(u),g=Ri(d),m=Aa(i,c),p=Math.min(Ri(m),(x+g)*.997),_=ku(u,d),y=Math.acos(En(_c(u,d)/(x*g),-1,1)),v=Math.PI-Math.acos(En((x*x+g*g-p*p)/(2*x*g),-1,1)),E=zu(Ri(_)>1e-4?_:[1,0,0],v-y),M=Aa([h[0]+0,h[1],h[2]],c),S=kx(E,d),R=[M[0]+S[0],M[1]+S[1],M[2]+S[2]],w=ku(R,m),b=zu(Ri(w)>1e-6?w:[1,0,0],Math.atan2(Ri(w),_c(R,m))),C=ws(b,Ca(a,t*4)),D=ws(b,ws(E,Ca(a,e*4))),F=Ca(a,s.kit.parents[t]*4),H=(X,O)=>{l[O]=X[0],l[O+1]=X[1],l[O+2]=X[2],l[O+3]=X[3]};H(ws(yc(F),C),t*4),H(ws(yc(C),D),e*4),H(ws(yc(D),r),n*4)}var Ou=s=>`{ float rim=1.-saturate(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*rim*rim*rim*${s}; }
#include <opaque_fragment>`,zx=s=>t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMask; varying vec4 vMask;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMask=aMask;
transformed+=normal*uGlove.a*aMask.z*.006+normal*uSleeve.a*aMask.w*.008;`).replace("void main() {",`uniform vec4 uGlove; uniform vec4 uSleeve;
void main() {`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMask; uniform vec3 uTint; uniform vec4 uBeard; uniform vec4 uScalp; uniform vec4 uGlove; uniform vec4 uSleeve;`).replace("#include <map_fragment>",`#include <map_fragment>
      diffuseColor.rgb*=uTint;
      float grain=.82+.36*fract(sin(dot(floor(vMapUv*900.),vec2(12.9898,78.233)))*43758.5453);
      diffuseColor.rgb=mix(diffuseColor.rgb,uBeard.rgb*grain,clamp(vMask.x*uBeard.a,0.,1.));
      diffuseColor.rgb=mix(diffuseColor.rgb,uScalp.rgb*grain,clamp(vMask.y*uScalp.a,0.,1.));
      float slv=smoothstep(.45,.55,vMask.w)*(1.-smoothstep(.3,.5,vMask.z))*uSleeve.a;
      diffuseColor.rgb=mix(diffuseColor.rgb,uSleeve.rgb,slv);
      diffuseColor.rgb=mix(diffuseColor.rgb,uGlove.rgb,smoothstep(.3,.5,vMask.z)*uGlove.a);`).replace("#include <opaque_fragment>",Ou(".34"))},ir=(s,t)=>{let e=new Rt(s);return{value:new jt(e.r,e.g,e.b,t)}},Mc=class{constructor(t,e,n){this.kit=t,this.root=new bn,this.pose=new sr(t),this.tmp=new sr(t);let i=t.bones.map(()=>new qs);this.skel=new ua(i,i.map(()=>new Gt)),this.skel.computeBoneTexture(),this.skel.update=()=>{this.skel.boneTexture&&(this.skel.boneTexture.needsUpdate=!0)};let r=e.scale||1;this.scale=r,this.root.scale.setScalar(r);let a={uTint:{value:new Rt(...e.tint||[1,1,1])},uBeard:ir(e.hairColor,e.beard||0),uScalp:e.hair==="bald"?ir(e.scalpSkin||"#a9765a",.9):ir(e.hairColor,e.hair==="none"?.92:.8),uGlove:ir(e.gloves||"#ffffff",e.gloves?1:0),uSleeve:ir(e.sleeves||"#ffffff",e.sleeves?1:0)},o=new fe({map:t.skinTex[e.skin||0],roughness:.62,envMapIntensity:.55});o.onBeforeCompile=zx(a),o.customProgramCacheKey=()=>"txi-skin";let l=new fe({map:n,normalMap:t.clothN,normalScale:new Bt(1.5,-1.5),roughness:.82,side:me,envMapIntensity:.6}),c={value:new Rt(e.trim||"#ffffff")},h=this.uFl={value:new Bt(0,0)};l.onBeforeCompile=x=>{x.uniforms.uTrim=c,x.uniforms.uFl=h,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMask; varying vec4 vMask; uniform vec2 uFl;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        float loose=uFl.x*smoothstep(1.42,1.05,position.y)*smoothstep(.44,.56,position.y), w1=position.y*34.+position.x*19.+uFl.y*12., w2=position.y*19.-position.z*26.-uFl.y*8.; objectNormal+=vec3(cos(w2)*.35,cos(w1)*.5,-cos(w2)*.35)*loose;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMask=aMask; transformed+=normal*(sin(w1)+sin(w2))*.0065*loose;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMask; uniform vec3 uTrim;`).replace("#include <map_fragment>",`#include <map_fragment>
        float e=max(vMask.x,vMask.y*.68), w=fwidth(e)+1e-4; diffuseColor.rgb=mix(diffuseColor.rgb,uTrim*(gl_FrontFacing?1.:.45),smoothstep(.5-w,.5+w,e));
        if(!gl_FrontFacing) diffuseColor.rgb*=.55;`).replace("#include <opaque_fragment>",Ou(".28"))},l.customProgramCacheKey=()=>"txi-cloth";let f=new Rt(e.hairColor).multiplyScalar(4.2),u=new fe({map:t.hairTex,color:f,alphaTest:.38,side:me,roughness:.68,envMapIntensity:.5}),d=e.hair==="bald"||!t.parts["hair_"+e.hair]?"hair_none":"hair_"+e.hair;this.meshes=[["skin",o],["kit",l],[d,u]].map(([x,g])=>{let m=t.geometry(x,e.shape||{}),p=new ca(m[0],g);return p.bindMode=nc,p.bind(this.skel,new Gt),p.userData.lods=m,p.castShadow=x!==d||d!=="hair_none",p.receiveShadow=x==="kit",p.boundingSphere=new Qe(new L(0,.9,0),1.7),p.computeBoundingSphere=()=>{},this.root.add(p),p}),this.lod=0,this.phase=Math.random(),this.act=null,this.actW=0,this.idleT=Math.random()*5,this.lookYaw=0,this.hipYaw=0,this.lean=0,this.bank=0,this.v=0,this.sway=0,this.wSide=0,this.wBack=0,this.tmp2=new sr(t),this.feet=[0,1].map(()=>({on:!1,x:0,z:0,dx:0,dz:0}))}setLod(t){if(t!==this.lod){this.lod=t;for(let e of this.meshes)e.geometry=e.userData.lods[t]}}play(t,e={}){let n=this.kit.clips[t];this.prev=this.act&&this.actW>.05?this.act:null,this.act={c:n,name:t,t:e.from||0,to:e.to??(n.n-1)/n.fps,rate:e.rate||1,fi:e.fadeIn??.1,fo:e.fadeOut??.18,hold:e.hold||0,mask:e.mask||null,age:0,loop:!!e.loop,y:e.y,next:e.next}}stop(t=.2){this.act&&(this.act.loop=!1,this.act.hold=0,this.act.fo=t,this.act.to=Math.min(this.act.to,this.act.t))}gait(t){let e=this.kit.clips,n=this.kit.gaits||(this.kit.gaits=["walk","jog","run","fast","sprint"].map(o=>e[o])),i=0;for(;i<n.length-2&&t>n[i+1].speed;)i++;let r=n[i],a=n[i+1];return{a:r,b:a,k:ve(0,1,(t-r.speed)/(a.speed-r.speed))}}update(t){let e=this.kit,{idle:n,ready:i,back:r,side:a,sideL:o}=e.clips,l=this.pose,c=this.tmp,h=t.dt,f=e.b,u=40;this.v+=(t.speed-this.v)*Math.min(1,h*14);let d=this.v/this.scale,x=En(t.moveYaw||0,-Math.PI,Math.PI),g=Math.abs(x),m=Math.min(1,h*9);this.wSide+=(ve(.85,1.25,g)*(1-ve(1.95,2.35,g))*ve(.5,1.4,d)*(1-ve(3.6,4.8,d))-this.wSide)*m,this.wBack+=(ve(1.95,2.35,g)-this.wBack)*m;let p=g>2.1?x-Math.sign(x)*Math.PI:En(x,-1.2,1.2)*(1-this.wSide);this.hipYaw+=(p*ve(.3,1.5,d)-this.hipYaw)*m;let _=t.phase;_===void 0&&(_=this.phase=(this.phase+d*h/(.8+.52*d-.0156*d*d))%1);let y=this.gait(d),v=_*u;if(e.sample(y.a,v/u,l),y.k>0&&(e.sample(y.b,v/u,c),l.blend(c,y.k)),this.wBack>.01){let C=1-ve(1.2,2.4,d);if(e.sample(e.clips.jog,1-v/u,c),C>0){let D=this.tmp2;e.sample(r,v/u,D),c.blend(D,C)}l.blend(c,this.wBack)}this.wSide>.01&&(e.sample(x>0?o:a,v/u,c),l.blend(c,this.wSide*.9)),this.idleT+=h;let E=1-ve(.15,1.1,d);E>0&&(e.sample(n,this.idleT,c),l.blend(c,E)),t.ready&&(e.sample(i,this.idleT,c),l.blend(c,.5*t.ready*(1-.75*ve(.8,3,d)))),l.turn(0,0,1,0,this.hipYaw,!0),l.turn(f.spine,0,1,0,-this.hipYaw*.5),l.turn(f.chest,0,1,0,-this.hipYaw*.5);let M=this.act;if(M){M.age+=h,M.t+=h*M.rate,M.loop&&M.t>M.to&&(M.t-=M.to);let C=1;if(!M.loop&&M.t>M.to){let D=M.t-M.to;C=1-ve(M.hold,M.hold+M.fo,D),M.next&&D>M.hold&&(this.play(...M.next),this.act.age=this.act.fi,C=1),D>M.hold+M.fo&&!M.next&&(this.act=null)}this.actW=Math.min(ve(0,M.fi,M.age),C),e.sample(M.c,Math.min(M.t,M.to),c),M.y!==void 0&&(c.hip[1]=M.y),c.hip[0]=c.hip[2]=0,l.blend(c,this.actW,M.mask)}else this.actW=0;t.tackle&&this.lunge(l,t.tackle);let S=En((t.look||0)-En((t.turn||0)*.3,-.5,.5)*ve(1,3,d),-1.25,1.25)*(1-this.actW*.8);if(this.lookYaw+=(S-this.lookYaw)*Math.min(1,h*7),l.turn(f.chest,0,1,0,this.lookYaw*.22),l.turn(f.neck,0,1,0,this.lookYaw*.33),l.turn(f.head,0,1,0,this.lookYaw*.45),l.turn(f.head,1,0,0,(t.lookDown||0)*(1-this.actW)),t.dive&&this.dive(l,t.dive),t.arms){let C=t.arms;l.turn(f.uarmL,0,0,1,C,!0),l.turn(f.uarmR,0,0,1,-C,!0)}if(l.solve(),!t.dive&&!t.floor&&this.actW<.3){let C=Math.min(l.p[f.toeL*3+1],l.p[f.toeR*3+1])-e.heads[f.toeL*3+1];if(C<0){l.hip[1]-=C;for(let D=1;D<l.p.length;D+=3)l.p[D]-=C}}let R=t.dive||this.actW>.3||t.floor||t.tackle,w=En((t.accel||0)*.026,-.17,.2),b=En(Math.atan((t.turn||0)*this.v/9.81)*.55+(this.sway||0),-.4,.4);this.lean+=((R?0:w)-this.lean)*Math.min(1,h*7),this.bank+=((R?0:b)-this.bank)*Math.min(1,h*8),this.sway&&(this.sway*=Math.exp(-h*6)),t.x!==void 0&&this.plant(l,t,y,R,E),l.write(this.skel.boneMatrices),this.uFl.value.set(.12+.88*ve(1,6.5,d),this.idleT)}plant(t,e,n,i,r){let a=this.kit.b,o=Math.cos(e.yaw),l=Math.sin(e.yaw),c=this.scale,h=e.dt,f=Math.floor(e.phase*40)%40,u=this.feet,d=[],x=[],g=this.wBack<.4&&this.wSide<.4?(n.k>.5?n.b:n.a).con:this.wSide>=.4?this.kit.clips[(e.moveYaw||0)>0?"sideL":"side"].con:this.kit.clips.back.con;for(let m=0;m<2;m++){let p=(m?a.footR:a.footL)*3,_=t.p[p],y=t.p[p+2],v=e.x+(o*_+l*y)*c,E=e.z+(-l*_+o*y)*c,M=u[m];if(!i&&(r>.6||g[m][f]==="1")){M.on||(M.on=!0,M.x=v+M.dx,M.z=E+M.dz);let R=M.x-v,w=M.z-E,b=Math.sqrt(R*R+w*w),C=.17;b>.6?(M.on=!1,M.dx=M.dz=0):b>C&&(M.x=v+R/b*C,M.z=E+w/b*C),M.on&&(M.dx=M.x-v,M.dz=M.z-E)}else{M.on=!1;let R=Math.exp(-h*11);M.dx*=R,M.dz*=R}d.push([_+(o*M.dx-l*M.dz)/c,t.p[p+1],y+(l*M.dx+o*M.dz)/c]),x.push(Ca(t.w,(m?a.footR:a.footL)*4))}i&&Math.abs(this.lean)+Math.abs(this.bank)<.01||(t.turn(0,1,0,0,this.lean,!0),t.turn(0,0,0,1,this.bank,!0),t.hip[0]-=Math.sin(this.bank)*t.hip[1],t.hip[2]+=Math.sin(this.lean)*t.hip[1]*.6,t.hip[1]*=Math.cos(this.bank)*.995,t.solve(),!i&&(Nu(t,a.thighL,a.shinL,a.footL,d[0],x[0]),Nu(t,a.thighR,a.shinR,a.footR,d[1],x[1]),t.solve()))}lunge(t,e){let n=this.kit,i=n.b,r=this.tmp,a=ve(0,.13,e)*(1-ve(.24,.42,e));if(a<=0)return;let o=(c,h)=>r.turn(i[c],1,0,0,h,!0);n.sample(n.clips.idle,0,r),o("thighR",-1),o("shinR",.25),o("footR",-.35),o("thighL",.5),o("shinL",.75),o("footL",.2),o("spine",.35),r.turn(i.uarmL,0,0,1,.6,!0),r.turn(i.uarmR,0,0,1,-.5,!0),r.solve();let l=Math.min(r.p[i.toeL*3+1],r.p[i.toeR*3+1])-n.heads[i.toeL*3+1];r.hip[1]-=l,t.blend(r,a)}dive(t,e){let n=this.kit.b,i=1-ve(0,1,e.out||0),r=ve(0,.8,e.k)*i,a=ve(1,1.6,e.k)*i,o=ve(0,.3,e.k)*(1-ve(.4,.9,e.k))*i,l=e.side,c=e.h*(1-a),h=l>0?"L":"R",f=l>0?"R":"L";t.turn(0,0,0,1,-l*r*(1.38-.55*c+.12*a),!0),t.hip[1]=t.hip[1]*(1-r)+(.5+e.h*.62)*r,t.hip[1]=t.hip[1]*(1-a)+.16*a-.16*o,t.turn(n.spine,0,0,1,-l*.18*r*(1-a)),t.turn(n["uarm"+h],0,0,1,l*2.95*r,!0),t.turn(n["uarm"+f],0,0,1,-l*3.2*r,!0),t.turn(n["uarm"+f],1,0,0,-.35*r,!0);let u=(d,x,g)=>t.turn(n[d],1,0,0,x*g,!0);u("thigh"+h,-.55,o),u("shin"+h,1,o),u("thigh"+f,-.7,r*(1-.5*a)),u("shin"+f,1.1,r*(1-.4*a)),u("thigh"+h,.15,r),u("shin"+h,.35,r)}dispose(){for(let t of this.meshes)t.userData.lods.forEach(e=>e.dispose()),t.material.dispose();this.meshes[1].material.map?.dispose(),this.skel.dispose()}};var rr=1024,Bu=676,Nx=[8,14,344,404],Fx=[416,40,262,380],Ox=[[700,118,228,142],[700,278,236,142]],Bx=[0,434,790,242],Ia=[712,2,312,106],La=[800,455,214,210],ar=s=>{let t=parseInt(s.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255},Pi=(s,t,[e,n,i,r])=>{s.fillStyle=t,s.fillRect(e,n,i,r)};function or(s,t,e,n){let i=document.createElement("canvas");i.width=rr,i.height=Bu;let r=i.getContext("2d");Pi(r,s.shirt,[0,0,rr,434]);for(let[f,u]of[Nx,Fx].entries()){r.save(),r.beginPath(),r.rect(...u),r.clip();let[d,x,g,m]=u,p=f?548:180;if(r.fillStyle=s.trim,s.pattern==="stripes")for(let _=-4;_<=4;_++)r.fillRect(p+_*46-11.5,x,23,m);if(s.pattern==="pinstripes")for(let _=-8;_<=8;_++)r.fillRect(p+_*22-1.5,x,3,m);if(s.pattern==="hoops")for(let _=0;_<6;_++)r.fillRect(d,x+40+_*64,g,32);s.pattern==="halves"&&r.fillRect(p,x,g,m),s.pattern==="sash"&&(r.translate(p,x+m/2),r.rotate(-.7),r.fillRect(-400,-30,800,60)),s.pattern==="chest"&&r.fillRect(d,x+130,g,46),r.restore()}for(let f of Ox)Pi(r,s.sleeve||s.shirt,f);let a=r.createLinearGradient(0,0,0,434);a.addColorStop(0,"rgba(255,255,255,.07)"),a.addColorStop(1,"rgba(0,0,0,.09)"),r.fillStyle=a,r.fillRect(0,0,rr,434),Pi(r,s.shorts,Bx),Pi(r,s.shorts,[0,434,rr,242]),Pi(r,s.socks,Ia),Pi(r,s.trim,[Ia[0],Ia[1]+10,Ia[2],9]),Pi(r,s.boots||"#f4f6f8",[La[0]-14,La[1]-14,La[2]+24,La[3]+24]);let o=s.ink||(ar(s.shirt)>.55?"#111827":"#ffffff"),l=ar(o)>.5?"rgba(0,0,0,.45)":"rgba(255,255,255,.55)",c=(f,u,d,x,g,m="800")=>{r.font=`${m} ${x}px "TXI Display", "Arial Narrow", Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle";let p=r.measureText(f).width,_=Math.min(1,g/p);r.save(),r.translate(u,d),r.scale(_,1),s.pattern&&(r.lineWidth=x*.12,r.strokeStyle=l,r.lineJoin="round",r.strokeText(f,0,0)),r.fillStyle=o,r.fillText(f,0,0),r.restore()};t&&c(t.toUpperCase(),548,122,34,158),e&&(c(String(e),548,206,122,150),c(String(e),180,172,58,90)),n&&(r.globalCompositeOperation="multiply",r.drawImage(n,0,0,rr,Bu),r.globalCompositeOperation="source-over");let h=new ri(i);return h.flipY=!1,h.colorSpace=_e,h.anisotropy=4,h}var Hx={Arsenal:"#d8121d #ffffff #ffffff #d8121d - #ffffff","Aston Villa":"#6d1035 #95bfe5 #ffffff #95bfe5 - #95bfe5",Bournemouth:"#c8102e #101010 #101010 #101010 stripes",Brentford:"#d20f1f #ffffff #101010 #101010 stripes",Brighton:"#0057b8 #ffffff #0057b8 #ffffff stripes",Chelsea:"#0a3d91 #ffffff #0a3d91 #ffffff",Coventry:"#59bfe6 #ffffff #59bfe6 #59bfe6","Crystal Palace":"#1b458f #c4122e #1b458f #1b458f stripes",Everton:"#0a3c9e #ffffff #ffffff #ffffff",Fulham:"#f7f7f7 #111111 #111111 #f7f7f7",Hull:"#f5a12d #111111 #111111 #f5a12d stripes",Ipswich:"#1d4fb0 #ffffff #ffffff #1d4fb0",Leeds:"#f7f7f7 #ffcd00 #f7f7f7 #f7f7f7",Liverpool:"#c8102e #ffffff #c8102e #c8102e","Man City":"#6cabdd #ffffff #ffffff #6cabdd","Man United":"#da1a22 #111111 #ffffff #111111",Newcastle:"#f7f7f7 #111111 #111111 #111111 stripes","Nott'm Forest":"#d40e1b #ffffff #ffffff #d40e1b",Sunderland:"#e01a2b #ffffff #111111 #111111 stripes",Tottenham:"#f7f7f7 #132257 #132257 #f7f7f7","Real Madrid":"#f7f7f7 #c9a44b #f7f7f7 #f7f7f7","FC Barcelona":"#a50044 #154284 #154284 #a50044 stripes","Atl\xE9tico de Madrid":"#d3202f #ffffff #1c3a78 #d3202f stripes","Athletic Bilbao":"#d3202f #ffffff #111111 #111111 stripes","RC Deportivo":"#ffffff #1f5fbf #1f5fbf #1f5fbf stripes","Getafe CF":"#1456a8 #ffffff #1456a8 #1456a8","Valencia CF":"#f7f7f7 #111111 #111111 #f7f7f7","M\xE1laga CF":"#6fb4e8 #ffffff #1d4b8f #6fb4e8 stripes","Real Betis":"#ffffff #0b9447 #ffffff #0b9447 stripes","Rayo Vallecano":"#f7f7f7 #d3202f #f7f7f7 #f7f7f7 sash","Levante UD":"#1a4a9c #a3122a #1a4a9c #1a4a9c stripes",Alav\u00E9s:"#1360b5 #ffffff #1360b5 #ffffff stripes","Elche CF":"#f7f7f7 #0a7a3b #f7f7f7 #f7f7f7 chest","Sevilla FC":"#f7f7f7 #d3202f #f7f7f7 #111111","Celta Vigo":"#8ac3ee #ffffff #ffffff #8ac3ee","RCD Espanyol":"#1c74c4 #ffffff #1c74c4 #1c74c4 stripes","Real Sociedad":"#1a59b5 #ffffff #ffffff #1a59b5 stripes","Villarreal CF":"#f6e02d #1a4a9c #f6e02d #f6e02d","CA Osasuna":"#c8102e #14284f #14284f #14284f","Racing Santander":"#f7f7f7 #0a7a3b #111111 #0a7a3b","AC Milan":"#c8102e #111111 #ffffff #111111 stripes",Inter:"#0b4ea2 #111111 #111111 #111111 stripes",Juventus:"#f7f7f7 #111111 #ffffff #f7f7f7 stripes",Napoli:"#12a0d7 #ffffff #ffffff #12a0d7",Roma:"#8e1f2f #f0bc42 #8e1f2f #8e1f2f",Lazio:"#87d8f7 #ffffff #ffffff #87d8f7",Atalanta:"#1e71b8 #111111 #111111 #111111 stripes",Fiorentina:"#5b2c86 #ffffff #5b2c86 #5b2c86",Bologna:"#a21c26 #1a2f48 #ffffff #1a2f48 stripes",Torino:"#7d1b22 #ffffff #ffffff #111111",Genoa:"#a81c2b #12284c #12284c #a81c2b halves",Cagliari:"#a81c2b #12284c #12284c #12284c halves",Udinese:"#f7f7f7 #111111 #111111 #f7f7f7 stripes",Sassuolo:"#00a752 #111111 #111111 #111111 stripes",Como:"#1d56a5 #ffffff #1d56a5 #1d56a5",Venezia:"#111111 #f27a1a #111111 #111111",Frosinone:"#f6d32d #1d4b9f #1d4b9f #f6d32d",Lecce:"#f6d32d #c8102e #1d4b9f #f6d32d stripes",Monza:"#d3202f #ffffff #d3202f #d3202f",Parma:"#f7f7f7 #111111 #111111 #f7f7f7 chest","Bayern M\xFCnchen":"#dc052d #ffffff #dc052d #dc052d","Borussia Dortmund":"#fde100 #111111 #111111 #fde100","RB Leipzig":"#f7f7f7 #dd0741 #dd0741 #f7f7f7","Bayer Leverkusen":"#e32221 #111111 #111111 #e32221","Eintracht Frankfurt":"#111111 #e1000f #111111 #111111","VfB Stuttgart":"#f7f7f7 #e32219 #f7f7f7 #f7f7f7 chest","SC Freiburg":"#c8102e #111111 #111111 #c8102e","TSG Hoffenheim":"#1961b5 #ffffff #1961b5 #1961b5","1. FSV Mainz 05":"#c3141e #ffffff #ffffff #c3141e","1. FC K\xF6ln":"#f7f7f7 #ed1c24 #f7f7f7 #ed1c24","Union Berlin":"#d4011d #f5d400 #ffffff #d4011d",M\u00F6nchengladbach:"#f7f7f7 #1f9b48 #111111 #f7f7f7","SV Werder Bremen":"#1d9053 #ffffff #ffffff #1d9053","FC Augsburg":"#f7f7f7 #ba3733 #f7f7f7 #46714d","Hamburger SV":"#f7f7f7 #1d5cad #c8102e #1d5cad","FC Schalke 04":"#004d9d #ffffff #ffffff #004d9d","SC Paderborn 07":"#0a56a5 #111111 #111111 #0a56a5","SV Elversberg":"#111111 #f7f7f7 #111111 #111111 stripes"},qu=s=>{let[t,e,n,i,r,a]=s.split(" ");return{shirt:t,trim:e,shorts:n,socks:i,pattern:r&&r!=="-"?r:"",sleeve:a}},gn=s=>qu(Hx[s]||"#0f766e #facc15 #0b3b36 #0f766e chest"),Da=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),oi=(s,t)=>{let e=Da(s),n=Da(t);return Math.sqrt(2*(e[0]-n[0])**2+4*(e[1]-n[1])**2+3*(e[2]-n[2])**2)},Hu=["#f7f7f7 #1f2937 #f7f7f7 #f7f7f7","#111827 #e5e7eb #111827 #111827","#facc15 #111827 #111827 #facc15","#5eead4 #134e4a #134e4a #5eead4"].map(qu);function lr(s,t,e){let n=e||gn(s),i=gn(t),r=a=>{let o=l=>l.pattern==="stripes"||l.pattern==="halves"?[l.shirt,l.trim]:[l.shirt];return Math.min(...o(n).flatMap(l=>o(a).map(c=>oi(l,c))))<190&&oi(n.shirt,a.shirt)<330};return r(i)&&(i=Hu.filter(a=>!r(a)).sort((a,o)=>oi(o.shirt,n.shirt)-oi(a.shirt,n.shirt))[0]||Hu[1]),[n,i]}var Vu=["#22c55e","#f59e0b","#a855f7","#0ea5e9","#f472b6"];function cr(s,t,e){let n=Vu.slice(e?1:0).concat(Vu).sort((i,r)=>Math.min(oi(r,s.shirt),oi(r,t.shirt))-Math.min(oi(i,s.shirt),oi(i,t.shirt)))[e?1:0];return{shirt:n,trim:"#0f172a",shorts:n,socks:n,pattern:"",sleeve:n}}var Tn=s=>(ar(s.shirt)>.9||ar(s.shirt)<.08)&&s.pattern?s.trim:s.shirt,Yu={z:"none",b:"bald",s:"short04",w:"short02",c:"short01",a:"afro01",p:"ponytail01",l:"bob02"},Ua={k:"#15100d",d:"#2b1b12",m:"#4b3120",y:"#a67c45",r:"#7a3417",g:"#77716b"},Gu={1:[0,[1.06,1.05,1.05]],2:[0,[.98,.92,.87]],3:[0,[.82,.7,.6]],4:[1,[1.95,1.82,1.7]],5:[1,[1.32,1.26,1.22]]},Ku={skin:["1","2","3","4","5"],hair:Object.keys(Yu),colour:Object.keys(Ua),beard:["0","1","2"]},Sc={...Ua,1:"#efc6a4",2:"#d9a983",3:"#b98058",4:"#8a5a3b",5:"#4f3020"},Zu={z:"Buzz cut",b:"Shaved",s:"Short",w:"Wavy",c:"Textured",a:"Curly",p:"Tied back",l:"Long"},Ju=()=>{try{return JSON.parse(localStorage.getItem("txi-looks")||"{}")}catch{return{}}},ka=s=>Ju()[s.id]||s.look||"3sd0";function ju(s,t){try{let e=Ju();e[s]=t,localStorage.setItem("txi-looks",JSON.stringify(e))}catch{}}var Wu=["#f4f6f8","#111827","#f43f5e","#a3e635","#38bdf8","#fb923c"];function za(s,t,e){let n=ka(s),[i,r]=Gu[n[0]]||Gu[3],a=2166136261;for(let f of String(s.id))a=Math.imul(a^f.charCodeAt(0),16777619);let o=f=>(a>>>f*5&31)/31,l=(s.a?.str??70)/100,c=Yu[n[1]]||"short04",h=Ua[n[2]]||Ua.d;return{skin:i,tint:r,hair:c,hairColor:h,beard:[0,.38,.85][+n[3]||0],trim:e.trim,boots:Wu[(a>>>9)%Wu.length],scalpSkin:Sc[n[0]],gloves:t?"#e8f7ee":null,sleeves:t?e.shirt:null,scale:(s.h||181)/100/1.775,shape:{afr:{3:.12,4:.5,5:.85}[n[0]]||0,asi:n[4]==="e"?.95:0,strong:Math.max(0,Math.min(1,(l-.62)*2.6)),slim:Math.max(0,Math.min(1,(.72-l)*2.4)),jaw:o(0)*.9,oval:o(1)*.8,nose:(o(2)-.4)*.8,nose2:(o(3)-.45)*.9}}}var Vx=(s,t,e)=>"#"+Da(s).map((n,i)=>Math.round(n+(t[i]-n)*e).toString(16).padStart(2,"0")).join(""),Gx=s=>(s/=255)<=.04045?s/12.92:((s+.055)/1.055)**2.4,$u=s=>{let[t,e,n]=Da(s).map(Gx);return .2126*t+.7152*e+.0722*n},bc=(s,t)=>{let e=$u(s),n=$u(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)},Gn=s=>bc(s,"#0d1117")>=bc(s,"#ffffff")?"#0d1117":"#ffffff",Xu=(s,t)=>{let e=t?"#0d1720":"#ffffff",n=t?[255,255,255]:[13,17,23],i=s;for(let r=0;bc(i,e)<(t?3.5:3.2)&&r<.9;)i=Vx(s,n,r+=.05);return i};function wc(s,t,e,n=document.documentElement){let i=lr(s,t,e);return i.map(Tn).forEach((r,a)=>{let o="ha"[a];for(let[l,c]of[["",r],["t",Gn(r)],["m",Xu(r)],["d",Xu(r,!0)]])n.style.setProperty(`--${o}${l}`,c)}),i}var Es=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},Ts=(s,t={})=>{let e=new ri(s);return e.colorSpace=t.data?cn:_e,t.repeat&&(e.wrapS=e.wrapT=Gs),e.anisotropy=t.aniso??8,e},Na=7,ze=()=>(Na=Na*16807%2147483647,Na/2147483647),Qu={day:{sky:["#3f7fc4","#a9cdea","#e6eef2"],sun:["#fff3df",3.1],sunPos:[38,62,34],hemi:["#cfe4ff","#5d7a4a",1.25],fog:"#c4d8e6",exp:.92,lamps:0,env:.75},night:{sky:["#040814","#0d1a33","#24344f"],sun:["#eef4ff",3],sunPos:[26,58,40],hemi:["#a9c1ea","#31482c",1.05],fog:"#0b1526",exp:1.02,lamps:1,env:.5}},Fa=class{constructor(t,e,n){this.scene=t,this.t=0,this.excite=.15,this.u={uTime:{value:0},uExcite:{value:.15}},Na=7;let i=Qu[n.time]||Qu.night;e.toneMappingExposure=i.exp,t.fog=new la(i.fog,110,330);let r=new Tt(new ai(320,24,16),new en({side:Ee,depthWrite:!1,fog:!1,uniforms:{a:{value:new Rt(i.sky[0])},b:{value:new Rt(i.sky[1])},c:{value:new Rt(i.sky[2])}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c;void main(){float h=clamp(p.y,0.,1.);vec3 k=mix(c,b,smoothstep(0.,.22,h));k=mix(k,a,smoothstep(.18,.8,h));gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));t.add(r);let a=new si(e),o=new wn;o.add(r.clone());let l=new Tt(new Si(300,20),new Ae({color:"#2c4a26"}));if(l.rotation.x=-Math.PI/2,l.position.y=-2,o.add(l),i.lamps)for(let[h,f]of[[-70,-55],[70,-55],[-70,55],[70,55]]){let u=new Tt(new ai(9),new Ae({color:new Rt(9,9.5,10)}));u.position.set(h,42,f),o.add(u)}this.env=a.fromScene(o,.02).texture,t.environment=this.env,t.environmentIntensity=i.env,a.dispose(),t.add(new ps(...i.hemi));let c=this.sun=new Ti(...i.sun);this.sunPos=new L(...i.sunPos),c.castShadow=!0,c.shadow.mapSize.set(n.shadow||2048,n.shadow||2048),Object.assign(c.shadow.camera,{left:-34,right:34,top:26,bottom:-26,near:20,far:150}),c.shadow.bias=-4e-4,c.shadow.normalBias=.035,c.shadow.radius=i.lamps?5:2.5,t.add(c,c.target),this.pitch(t),this.goals(t),this.stands(t,n,i),this.boards(t,n),this.ballMesh(t)}pitch(t){let n=Es(512,512,g=>{g.fillStyle="#5b8f3e",g.fillRect(0,0,512,512);for(let m=0;m<26e3;m++){let p=ze()*512,_=ze()*512,y=3+ze()*7,v=84+ze()*30,E=34+ze()*20,M=24+ze()*26;g.strokeStyle=`hsla(${v},${E}%,${M}%,.5)`,g.lineWidth=.8+ze();for(let[S,R]of[[0,0],[512,0],[0,512],[-512,0],[0,-512]])p+S<-9||p+S>521||_+R<-9||_+R>521||(g.beginPath(),g.moveTo(p+S,_+R),g.lineTo(p+S+(ze()-.5)*3,_+R-y),g.stroke())}}),i=Ts(n,{repeat:!0,aniso:8});i.repeat.set(46,32);let r=Ts(Es(64,64,g=>{let m=g.createImageData(64,64);for(let p=0;p<4096;p++)m.data[p*4]=m.data[p*4+1]=m.data[p*4+2]=ze()*255,m.data[p*4+3]=255;g.putImageData(m,0,0)}),{repeat:!0,aniso:1});r.colorSpace=cn;let a=new Ks({map:i});a.onBeforeCompile=g=>{g.uniforms.nz={value:r},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position.xy;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vP; uniform sampler2D nz; float vn(vec2 p){return texture2D(nz,p/64.).r;}`).replace("#include <map_fragment>",`
      vec4 t1=texture2D(map,vMapUv), t2=texture2D(map,vMapUv*.237+vec2(.3,.7)); vec3 gc=mix(t1.rgb,t2.rgb,.42);
      float inside=step(abs(vP.x),${(52.5+0).toFixed(1)}), st=sin((vP.x+${52.5.toFixed(1)})*3.14159/5.25), band=smoothstep(-.12,.12,st);
      float cross_=smoothstep(-.12,.12,sin((vP.y+34.)*3.14159/8.5));
      gc*=mix(.80,1.13,band)*mix(.965,1.035,cross_); gc*=.86+.28*vn(vP*.13)*.6+.10*vn(vP*.9);
      float wear=smoothstep(7.,1.,length(vec2(abs(vP.x)-47.5,vP.y)*vec2(1.,.55)))*.35*vn(vP*1.7); gc=mix(gc,vec3(.33,.30,.15),wear);
      gc=mix(vec3(dot(gc,vec3(.3,.6,.1))),gc,.80); diffuseColor.rgb*=gc*vec3(.80,.80,.70);`)};let o=new Tt(new Xe(2*52.5+24,88),a);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,t.add(o);let l=[],c=(g,m,p,_)=>{let y=g-p/2,v=g+p/2,E=m-_/2,M=m+_/2;l.push(y,0,E,y,0,M,v,0,M,y,0,E,v,0,M,v,0,E)},h=.12,f=(g,m,p,_)=>{c((g+p)/2,m,Math.abs(p-g)+h,h),c((g+p)/2,_,Math.abs(p-g)+h,h),c(g,(m+_)/2,h,Math.abs(_-m)),c(p,(m+_)/2,h,Math.abs(_-m))},u=(g,m,p,_,y)=>{let v=Math.max(10,Math.ceil(Math.abs(y-_)*p*1.6));for(let E=0;E<v;E++){let M=_+(y-_)*E/v,S=_+(y-_)*(E+1)/v,R=p-h/2,w=p+h/2,b=Math.cos,C=Math.sin,D=[g+b(M)*R,m+C(M)*R],F=[g+b(M)*w,m+C(M)*w],H=[g+b(S)*w,m+C(S)*w],X=[g+b(S)*R,m+C(S)*R];l.push(D[0],0,D[1],H[0],0,H[1],F[0],0,F[1],D[0],0,D[1],X[0],0,X[1],H[0],0,H[1])}};f(-52.5,-34,52.5,34),c(0,0,h,68),u(0,0,9.15,0,6.2832),u(0,0,.11,0,6.2832);for(let g of[-1,1]){f(g*52.5,-20.16,g*(52.5-16.5),20.16),f(g*52.5,-9.16,g*(52.5-5.5),9.16),u(g*(52.5-11),0,.11,0,6.2832);let m=Math.acos(5.5/9.15);g>0?u(52.5-11,0,9.15,Math.PI-m,Math.PI+m):u(-52.5+11,0,9.15,-m,m);for(let p of[-34,34]){let _=g>0?p<0?Math.PI/2:Math.PI:p<0?0:-Math.PI/2;u(g*52.5,p,1,_,_+Math.PI/2)}}let d=new Te;d.setAttribute("position",new te(l,3)),d.setAttribute("normal",new te(l.map((g,m)=>m%3===1?1:0),3));let x=new Tt(d,new fe({color:"#eef3ea",roughness:.95,side:me,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,transparent:!0,opacity:.9}));x.position.y=.006,x.receiveShadow=!0,t.add(x);for(let g of[-52.5,52.5])for(let m of[-34,34]){let p=new Tt(new fs(.02,.02,1.5,6),new fe({color:"#f3f4f6"}));p.position.set(g,.75,m);let _=new Tt(new Xe(.42,.3,4,1),new fe({color:"#10b981",side:me}));_.position.set(-Math.sign(g)*.21,.58,0),p.add(_),t.add(p)}}goals(t){let e=new fe({color:"#ffffff",roughness:.35}),n=new fe({color:"#cfd6dd",roughness:.5});this.nets=[];let i=Ts(Es(64,64,o=>{o.clearRect(0,0,64,64),o.strokeStyle="rgba(255,255,255,1)",o.lineWidth=5,o.strokeRect(0,0,64,64)}),{repeat:!0,aniso:8});i.generateMipmaps=!0;let r=(o,l,c,h)=>{let f=new L().subVectors(l,o),u=new Tt(new fs(c,c,f.length(),14),h);u.position.copy(o).addScaledVector(f,.5),u.quaternion.setFromUnitVectors(new L(0,1,0),f.normalize()),u.castShadow=!0,t.add(u)},a=(o,l,c)=>new L(o,l,c);for(let o of[-1,1]){let l=o*52.5,c=1.1,h=o*(52.5+2),f=o*(52.5+c);for(let y of[-3.66-.06,3.66+.06])r(a(l,0,y),a(l,2.44+.12,y),.06,e),r(a(l,2.44+.04,y),a(f,2.44+.02,y),.022,n),r(a(f,2.44+.02,y),a(h,.02,y),.022,n),r(a(l,.02,y),a(h,.02,y),.022,n);r(a(l,2.44+.06,-3.66-.12),a(l,2.44+.06,3.66+.12),.06,e),r(a(h,.02,-3.66),a(h,.02,3.66),.022,n),r(a(f,2.44+.02,-3.66),a(f,2.44+.02,3.66),.022,n);let u=36,d=18,x=new Xe(1,1,u,d),g=x.attributes.position,m=x.attributes.uv;for(let y=0;y<=d;y++)for(let v=0;v<=u;v++){let E=y*(u+1)+v,M=-3.66+2*3.66*v/u,S=y/d,R,w;if(S<.3)R=52.5+c*S/.3,w=2.44+.03;else{let b=(S-.3)/.7;R=52.5+c+(2-c)*b,w=2.44*(1-b)+.02}g.setXYZ(E,R*o,w,M),m.setXY(E,M/.12,S*3.55/.12)}let p=new fe({map:i,transparent:!0,alphaTest:.05,opacity:.62,side:me,depthWrite:!1,roughness:.9}),_=new Tt(x,p);_.renderOrder=2,t.add(_),this.nets.push({s:o,G:x,base:g.array.slice(),hit:null});for(let y of[-3.66,3.66]){let v=new Te;v.setAttribute("position",new te([l,0,y,l,2.44,y,f,2.44,y,l,0,y,f,2.44,y,h,0,y],3));let E=(S,R)=>[S/.12,R/.12];v.setAttribute("uv",new te([...E(0,0),...E(0,2.44),...E(c,2.44),...E(0,0),...E(c,2.44),...E(2,0)],2)),v.computeVertexNormals();let M=new Tt(v,p);M.renderOrder=2,t.add(M)}}}netHit(t){let e=this.nets.find(n=>n.s===Math.sign(t.x));e&&(e.hit={t:0,y:t.y,z:t.z,a:Math.min(.55,t.v*.022)})}stands(t,e,n){let r=(S,R,w,b,C)=>({len:S,x:R,z:w,ry:b,big:C}),a=[r(118,0,-34-9.5,0,1),r(118,0,34+9.5,Math.PI,0),r(80,-52.5-11,0,Math.PI/2,0),r(80,52.5+11,0,-Math.PI/2,0)],o=Ts(Es(1024,256,S=>{let R=["#f1c9a5","#d9a47a","#a86f45","#6b4327","#e8b98f"],w=["#1a1410","#3a2618","#6b4a2a","#c9a35c","#8a8a8a"];for(let b=0;b<16;b++){let C=b%8*128+64,D=(b/8|0)*128,F=b%4===3;S.fillStyle="#fff",S.beginPath(),S.ellipse(C,D+112,38,52,0,Math.PI,0),S.fill(),S.fillRect(C-38,D+110,76,18),S.fillStyle="rgba(0,0,0,.16)",S.fillRect(C-3,D+70,6,58),S.fillStyle=R[b%5],F&&(S.save(),S.lineWidth=13,S.lineCap="round",S.strokeStyle=R[b%5],S.beginPath(),S.moveTo(C-30,D+80),S.lineTo(C-44,D+20),S.moveTo(C+30,D+80),S.lineTo(C+44,D+20),S.stroke(),S.restore()),S.beginPath(),S.ellipse(C,D+42,17,21,0,0,7),S.fill(),S.fillStyle=w[b*3%5],S.beginPath(),S.ellipse(C,D+33,18,16,0,Math.PI,0),S.fill()}}),{aniso:4}),l=a.reduce((S,R)=>S+26*Math.floor(R.len/.62),0),c=new Xe(.72,.95),h=new Ks({map:o,alphaTest:.5,side:me}),f=this.u;h.onBeforeCompile=S=>{Object.assign(S.uniforms,f),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float seat; uniform float uTime,uExcite; varying float vTint;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float id=floor(seat*16.); vMapUv=(uv+vec2(mod(id,8.),floor(id/8.)))*vec2(.125,.5);`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=fract(seat*917.3)*6.283; transformed.y+=max(0.,sin(uTime*(5.+3.*fract(seat*71.))+ph))*uExcite*.34; transformed.x+=sin(uTime*1.3+ph)*.03; vTint=smoothstep(.02,.32,uv.y)*(1.-smoothstep(.40,.46,uv.y));`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float vTint;`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(vec3(1.),vColor,smoothstep(.45,.75,min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b)))*.82;")};let u=new fa(c,h,l),d=new Float32Array(l),x=new Gt,g=new Rt,m=0,p=[e.home,e.home,e.home,"#9aa3b0","#334155","#1f2937",e.home],_=[e.away,e.away,"#8a93a0","#1f2937"],y=new fe({color:n.lamps?"#4a5568":"#8d99a8",roughness:.95}),v=new fe({color:n.lamps?"#1e293b":"#9fb0c2",roughness:.85,side:me}),E=new fe({color:"#d5dde6",roughness:.6,side:me});for(let S of a){let R=new bn;R.position.set(S.x,0,S.z),R.rotation.y=S.ry;let w=[],b=[],C=1.1,D=0,F=(I,q,st,lt)=>{let Y=-S.len/2,mt=S.len/2,W=[0,lt===q?0:1,lt===q?1:0];w.push(Y,I,q,mt,I,q,mt,st,lt,Y,I,q,mt,st,lt,Y,st,lt);for(let tt=0;tt<6;tt++)b.push(...W)};F(0,0,1.1,0);for(let I=0;I<26;I++){let q=.34+I*.012+(I===12?2.4:0),st=I===12?1.6:.86;F(C,D,C,D-st),D-=st;for(let lt=0,Y=Math.floor(S.len/.62);lt<Y;lt++){let mt=-S.len/2+.31+lt*.62;if(Math.abs((mt+200)%15-7.5)<.6||ze()<.05)continue;x.makeRotationY(S.ry);let tt=mt+(ze()-.5)*.12,pt=D+.42;x.setPosition(S.x+tt*Math.cos(S.ry)+pt*Math.sin(S.ry),C+.5,S.z-tt*Math.sin(S.ry)+pt*Math.cos(S.ry)),u.setMatrixAt(m,x),d[m]=ze();let rt=S.x>0&&S.len<100&&mt>8;g.set((rt?_:p)[ze()*(rt?4:7)|0]),ze()<.18&&g.setHSL(ze(),.35,.45),u.setColorAt(m,g),m++}F(C,D,C+q,D),C+=q}let H=new Te;H.setAttribute("position",new te(w,3)),H.setAttribute("normal",new te(b,3)),y.side=me,R.add(new Tt(H,y));let X=new Tt(new Xe(S.len,9),v);X.position.set(0,C+3.5,D-.2),R.add(X);let O=new Tt(new tn(S.len+4,.5,23),E);O.position.set(0,C+8,D+10.5),O.rotation.x=.07,R.add(O);let et=new Tt(new tn(S.len+4,1.5,.3),new fe({color:e.home,roughness:.5}));if(et.position.set(0,C+7.4,D+22),R.add(et),n.lamps){let I=new Ae({color:new Rt(2.6,2.75,3),fog:!1});for(let q=-4;q<=4;q++){let st=new Tt(new tn(5.2,.7,.3),I);st.position.set(q*S.len/9.4,C+6.3,D+22.1),R.add(st)}}S.ry===Math.PI&&(O.visible=et.visible=X.visible=!1,R.children.filter(I=>I.material?.fog===!1).forEach(I=>I.visible=!1)),t.add(R)}u.count=m,c.setAttribute("seat",new us(d,1)),u.frustumCulled=!1,t.add(u),this.crowd=u;let M=new Tt(new Xe(400,400),new fe({color:"#27303b",roughness:1}));M.rotation.x=-Math.PI/2,M.position.y=-.05,t.add(M)}boards(t,e){let n=["TOUCHLINE XI","PLAY THE DATA",e.homeName.toUpperCase(),"xG TELLS THE STORY","EVERY PASS COUNTS",e.awayName.toUpperCase()],i=Es(4096,64,o=>{o.fillStyle="#07101f",o.fillRect(0,0,4096,64),o.font='850 46px "TXI Display", "Arial Narrow", Arial, sans-serif',o.textBaseline="middle",n.forEach((l,c)=>{let h=c*683,f=c%3<2?"#0d1720":c===2?e.home:e.away;o.fillStyle=f,o.fillRect(h,0,683,64),o.fillStyle=Gn(f),o.textAlign="center",o.fillText(l,h+341,34)})}),r=Ts(i,{repeat:!0,aniso:8});this.boardTex=[];let a=(o,l,c,h)=>{let f=r.clone();f.repeat.set(o/62,1),f.needsUpdate=!0,this.boardTex.push(f);let u=new Tt(new tn(o,.92,.12),[0,1,2,3,4,5].map(d=>d===4?new fe({map:f,emissive:"#ffffff",emissiveMap:f,emissiveIntensity:.75,roughness:.6}):new fe({color:"#0b1220"})));u.position.set(l,.46,c),u.rotation.y=h,u.castShadow=!1,t.add(u)};a(2*52.5+8,0,-34-4.6,0),a(2*52.5+8,0,34+4.6,Math.PI),a(76,-52.5-5.4,0,Math.PI/2),a(76,52.5+5.4,0,-Math.PI/2)}ballMesh(t){let e=new pa(1,0).attributes.position,n=[];for(let l=0;l<e.count;l++){let c=new L().fromBufferAttribute(e,l);n.some(h=>h.distanceTo(c)<.1)||n.push(c.normalize())}let i=[];for(let l=0;l<e.count;l+=3)i.push(new L().fromBufferAttribute(e,l).add(new L().fromBufferAttribute(e,l+1)).add(new L().fromBufferAttribute(e,l+2)).normalize());let r=512,a=256,o=Es(r,a,l=>{let c=l.createImageData(r,a),h=new L;for(let f=0;f<a;f++)for(let u=0;u<r;u++){let d=f/a*Math.PI,x=u/r*2*Math.PI;h.set(-Math.cos(x)*Math.sin(d),Math.cos(d),Math.sin(x)*Math.sin(d));let g=-1,m=-1,p=!1;for(let E of n){let M=h.dot(E)*1;M>g?(m=g,g=M,p=!0):M>m&&(m=M)}for(let E of i){let M=h.dot(E)*.9855;M>g?(m=g,g=M,p=!1):M>m&&(m=M)}let _=Math.min(1,(g-m)/.012),y=p?[22,26,34]:[244,246,248],v=(f*r+u)*4;for(let E=0;E<3;E++)c.data[v+E]=y[E]*(p?1:.55+.45*_);c.data[v+3]=255}l.putImageData(c,0,0)});this.ball=new Tt(new ai(.11,28,20),new fe({map:Ts(o),roughness:.42})),this.ball.castShadow=!0,t.add(this.ball),this.spot=new Tt(new Si(.16,16),new Ae({color:"#000",transparent:!0,opacity:.32,depthWrite:!1})),this.spot.rotation.x=-Math.PI/2,this.spot.position.y=.012,t.add(this.spot)}update(t,e,n){this.t+=t,this.u.uTime.value=this.t,this.u.uExcite.value+=(this.excite-this.u.uExcite.value)*Math.min(1,t*2.5);for(let i of this.boardTex)i.offset.x=this.t*.012%1;this.ball.position.copy(e),this.spot.position.set(e.x,.012,e.z),this.spot.material.opacity=.34/(1+e.y*.8),this.spot.scale.setScalar(1+e.y*.25),this.sun.target.position.set(n.x,0,n.z),this.sun.position.copy(this.sunPos).add(this.sun.target.position);for(let i of this.nets)if(i.hit){let r=i.hit,a=i.G.attributes.position;r.t+=t;let o=r.a*Math.exp(-r.t*3.2)*Math.cos(r.t*9);for(let l=0;l<a.count;l++){let c=i.base[l*3+1],h=i.base[l*3+2],f=(c-r.y)**2+(h-r.z)**2,u=o*Math.exp(-f/.8);a.array[l*3]=i.base[l*3]+i.s*u}a.needsUpdate=!0,r.t>1.6&&(a.array.set(i.base),i.hit=null)}}};var Oa=class{constructor(){this.muted=!1;try{let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0),r=0;for(let l=0;l<e;l++)r=r*.97+(Math.random()*2-1)*.12,i[l]=r;this.noise=n,this.out=t.createGain(),this.out.gain.value=.55,this.out.connect(t.destination);let a=t.createBufferSource();a.buffer=n,a.loop=!0;let o=this.f=t.createBiquadFilter();o.type="bandpass",o.frequency.value=520,o.Q.value=.5,this.g=t.createGain(),this.g.gain.value=0,a.connect(o).connect(this.g).connect(this.out),a.start()}catch{this.c=null}}crowd(t){this.c&&(this.g.gain.setTargetAtTime(.1+t*.75,this.c.currentTime,.35),this.f.frequency.setTargetAtTime(430+t*520,this.c.currentTime,.4))}burst(t,e,n,i,r="bandpass"){if(!this.c)return;let a=this.c,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain(),h=a.currentTime;o.buffer=this.noise,l.type=r,l.frequency.value=t,l.Q.value=e,c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+i),o.connect(l).connect(c).connect(this.out),o.start(h,Math.random()*2,i)}tone(t,e,n,i,r="sine"){if(!this.c)return;let a=this.c,o=a.createOscillator(),l=a.createGain(),c=a.currentTime+n;return o.type=r,o.frequency.value=t,l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(e,c+.02),l.gain.setValueAtTime(e,c+i-.04),l.gain.linearRampToValueAtTime(0,c+i),o.connect(l).connect(this.out),o.start(c),o.stop(c+i+.02),o}kick(t){this.burst(160+t*6,.8,.35+t*.03,.11,"lowpass")}net(){this.burst(2600,.7,.5,.28)}post(){this.tone(610,.25,0,.35,"triangle"),this.tone(1240,.1,0,.25,"triangle")}whistle(t){let e=Math.max(1,Math.round(t));for(let n=0;n<e;n++){let i=t<1?.22:n===e-1?.7:.25;this.tone(2350,.05,n*.4,i,"square"),this.tone(2420,.05,n*.4,i,"square")}}goal(){this.burst(700,.4,2.6,2.9)}ooh(){this.burst(480,.8,1.2,.9)}toggle(){return this.muted=!this.muted,this.c&&(this.out.gain.value=this.muted?0:.55),this.muted}stop(){this.c?.close?.()}};var Ga="var(--hm)",Wa="var(--am)",Cc=["var(--hd)","var(--ad)"],$x="#dfe8ee",Ba="#ff8a4c",tf="#ffe04a",Ac=(s,t)=>t?Math.round(100*s/t)+"%":"-",Ii=(s,t)=>t?`${s}/${t}`:"0",Rc=s=>s?String(Math.round(s)):"0",nf=s=>s.toFixed(1),li=s=>s.toFixed(2),sf=s=>(s*3.6).toFixed(1);function Xx(s,t){let e=s.st,n;return s.gk?n=6.4+(e.xgf-e.conc)*.9+e.saves*.22+e.claim*.08-(e.pass>3?Math.max(0,.6-e.passOk/e.pass):0):(n=6+e.goals*1+e.assists*.65+(e.xg-e.goals)*-.25+e.xa*.7+e.key*.08+e.prog*.05+e.progC*.06+e.boxP*.05+e.dribbles*.07+e.tackles*.14+e.inter*.07+e.blk*.15+e.clr*.05+e.rec*.02+e.pressW*.03+e.aeW*.03-e.past*.07-e.disp*.09-e.mis*.06-e.fouls*.06+e.fouled*.05-e.yellow*.35+(e.pass>3?(e.passOk/e.pass-.8)*1.6:0),s.cat==="DEF"&&(n+=t===0?.5:-t*.14)),Math.max(3.5,Math.min(10,6+(n-6)*.85))}var Be=(s,t,e,n)=>({h:s,tip:t,v:e,t:n||((i,r,a)=>Rc(e(i,r,a)))}),xn=(s,t,e,n)=>Be(s,t,i=>i[e]+i[n]*.001,i=>Ii(i[e],i[n])),hr=(s,t,e,n)=>Be(s,t,i=>i[n]?i[e]/i[n]:-1,i=>Ac(i[e],i[n])),kt=(s,t,e)=>Be(s,t,n=>n[e]),Tc={Summary:[Be("Rating","Out of 10, from everything he did in the match",(s,t,e)=>e,(s,t,e)=>nf(e)),kt("Goals","Goals scored","goals"),kt("Assists","Last pass before a goal","assists"),kt("Shots","All attempts at goal","shots"),hr("Pass %","Share of his passes that found a team-mate","passOk","pass"),kt("Key passes","Passes that led straight to a shot","key"),kt("Dribbles","Opponents taken on and beaten","dribbles"),kt("Tackles","Tackles that won the ball or knocked it loose","tackles"),kt("Intercept.","Opponents' passes he cut out","inter"),xn("Duels","One-against-one contests won, out of all he was in","duW","duA"),kt("Fouls","Fouls committed","fouls"),kt("Touches","Times he took the ball under control","touches")],Passing:[xn("Passes","Completed passes out of all passes","passOk","pass"),hr("Accuracy","Share of passes that found a team-mate","passOk","pass"),xn("Forward","Passes played towards the opponent's goal","fwdOk","fwd"),xn("Long","Lofted passes of more than 25 m","longOk","longA"),xn("Crosses","Balls into the box from the wing","crossOk","crossA"),xn("Through","Passes into the space behind the defence","thrOk","thrA"),kt("Progressive","Completed passes that brought the ball at least 9 m closer to goal, or into the box","prog"),kt("Final third","Completed passes into the last third of the pitch","f3"),kt("Into box","Completed passes into the penalty area","boxP"),kt("Key","Passes that led straight to a shot","key"),Be("xA","Expected assists: how good the chances were that he set up",s=>s.xa,s=>li(s.xa)),kt("Assists","Last pass before a goal","assists")],Attacking:[kt("Goals","Goals scored","goals"),Be("xG","Expected goals: how many an average player would score from his shots",s=>s.xg,s=>li(s.xg)),kt("Shots","All attempts at goal","shots"),kt("On target","Shots that went in or needed a save","sot"),kt("Big chances","Shots with at least a 30% chance of a goal","big"),kt("Headers","Shots with the head","headS"),xn("Dribbles","Opponents beaten, out of those he took on","dribbles","drbA"),kt("Carries","Runs of 3 m or more with the ball","carry"),Be("Carry m","Metres run with the ball",s=>s.carryD),kt("Prog. carries","Carries that brought the ball at least 9 m closer to goal","progC"),kt("Box touches","Touches in the opponent's penalty area","boxT"),kt("Offside","Times caught offside","off")],Defending:[xn("Tackles","Tackles won out of tackles tried","tackles","tkA"),hr("Tackle %","Share of his tackles that won the ball","tackles","tkA"),kt("Beaten","Times an opponent went past him","past"),kt("Intercept.","Opponents' passes he cut out","inter"),kt("Blocks","Shots he got in the way of","blk"),kt("Clearances","Balls sent away from danger","clr"),kt("Recoveries","Times he won back a ball that belonged to nobody or to the opponent","rec"),kt("Pressures","Times he closed down the man on the ball","press"),kt("Press won","Pressures after which his team had the ball within 4 seconds","pressW"),xn("Duels","One-against-one contests won, out of all he was in","duW","duA"),xn("Aerial","Headers won against an opponent","aeW","aeA")],"Ball losses and fouls":[kt("Touches","Times he took the ball under control","touches"),kt("Lost","Times his team lost the ball through him","lost"),kt("Tackled","Times the ball was taken off him","disp"),kt("Bad touches","Passes to him that he failed to control","mis"),kt("Fouls","Fouls committed","fouls"),kt("Fouled","Fouls won","fouled"),kt("Yellow","Yellow cards","yellow"),kt("Offside","Times caught offside","off")],Running:[Be("Distance","Kilometres covered in this match",s=>s.dist,s=>li(s.dist/1e3)+" km"),Be("Fast running","Metres at 20 to 25 km/h",s=>s.hsr,s=>Rc(s.hsr)+" m"),Be("Sprinting","Metres above 25 km/h",s=>s.sprD,s=>Rc(s.sprD)+" m"),kt("Sprints","Number of runs above 25 km/h","spr"),Be("Top speed","Fastest moment, in km/h",s=>s.top,s=>sf(s.top)),Be("Energy left","Stamina at the end",(s,t)=>t.sta,(s,t)=>Math.round(t.sta*100)+"%")],Goalkeeping:[kt("Faced","Shots on target against him","faced"),kt("Saves","Shots saved","saves"),hr("Save %","Share of shots on target saved","saves","faced"),kt("Conceded","Goals let in from shots","conc"),Be("xG faced","How many goals those shots on target were worth",s=>s.xgf,s=>li(s.xgf)),Be("Prevented","Expected goals faced minus goals conceded. Above zero: he saved more than an average keeper",s=>s.xgf-s.conc,s=>li(s.xgf-s.conc)),kt("Claims","High balls caught","claim"),xn("Passes","Completed passes out of all passes","passOk","pass"),hr("Pass %","Share of passes that found a team-mate","passOk","pass")]};function $a(s,t,e,n){let i="Summary",r=-1,a=0,o=!0,l=null,c=t.all.map(g=>({p:g,r:Xx(g,t.score[1-g.team])})),h=new Map(t.all.map((g,m)=>[g,m])),f=()=>c.filter(({p:g})=>(r<0||g.team===r)&&(i!=="Goalkeeping"||g.gk)).sort((g,m)=>{let p=Tc[i][a].v,_=p(m.p.st,m.p,m.r)-p(g.p.st,g.p,g.r);return(o?_:-_)||m.r-g.r}),u=()=>{let g=Tc[i];s.innerHTML=`<div class="stb"><div role="tablist" aria-label="Statistics">${Object.keys(Tc).map(m=>`<button role="tab" data-g="${m}" aria-selected="${m===i}">${m}</button>`).join("")}</div><div><select class="sel" aria-label="Team">${["Both teams",...e].map((m,p)=>`<option value="${p-1}" ${r===p-1?"selected":""}>${xt(m)}</option>`).join("")}</select><button class="link" data-csv>Download all as CSV</button></div></div>
      <div class="tw"><table class="big"><thead><tr><th>Player</th>${g.map((m,p)=>`<th aria-sort="${p===a?o?"descending":"ascending":"none"}"><button data-s="${p}" data-tip="${xt(m.tip)}">${m.h}</button></th>`).join("")}</tr></thead><tbody>${f().map(({p:m,r:p})=>`<tr tabindex="0" role="button" data-p="${h.get(m)}" class="${m===l?"on":""}"><td><i style="background:${m.team?Wa:Ga}"></i>${xt(m.name)} <small>${m.label}</small></td>${g.map((_,y)=>`<td class="${y===a?"s":""}">${_.t(m.st,m,p)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`},d=g=>{l=t.all[+g.dataset.p],s.querySelectorAll("tr.on").forEach(m=>m.classList.remove("on")),g.classList.add("on"),n?.(l,c.find(m=>m.p===l).r)};s.onclick=g=>{let m=g.target.closest("button"),p=g.target.closest("tr[data-p]");if(m?.dataset.g)i=m.dataset.g,a=0,o=!0,u();else if(m?.dataset.s){let _=+m.dataset.s;o=_===a?!o:!0,a=_,u()}else m&&"csv"in m.dataset?qx(t,e,c):p&&d(p)},s.onkeydown=g=>{let m=g.target.closest("tr[data-p]");m&&g.target===m&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),d(m))},s.onchange=g=>{r=+g.target.value,u()},u();let x=[...c].sort((g,m)=>m.r-g.r)[0];return n&&d(s.querySelector(`[data-p="${h.get(x.p)}"]`)),x}function qx(s,t,e){let n=Object.keys(s.all[0].st).filter(l=>typeof s.all[0].st[l]=="number"),i=l=>/[",\n]/.test(l)?`"${l.replace(/"/g,'""')}"`:l,r={pass:"passes",passOk:"passes_completed",fwd:"forward_passes",fwdOk:"forward_completed",longA:"long_passes",longOk:"long_completed",crossA:"crosses",crossOk:"crosses_completed",thrA:"through_balls",thrOk:"through_completed",prog:"progressive_passes",f3:"passes_into_final_third",boxP:"passes_into_box",key:"key_passes",sot:"shots_on_target",big:"big_chances",headS:"headed_shots",drbA:"dribbles_tried",dribbles:"dribbles_won",carry:"carries",carryD:"carry_metres",progC:"progressive_carries",disp:"dispossessed",mis:"bad_touches",lost:"possession_lost",boxT:"touches_in_box",tkA:"tackles_tried",tackles:"tackles_won",past:"dribbled_past",inter:"interceptions",blk:"blocks",clr:"clearances",rec:"recoveries",press:"pressures",pressW:"pressures_won",duA:"duels",duW:"duels_won",aeA:"aerial_duels",aeW:"aerial_won",off:"offsides",dist:"distance_m",hsr:"fast_running_m",sprD:"sprint_m",spr:"sprints",top:"top_speed_ms",faced:"shots_on_target_faced",conc:"goals_conceded",xgf:"xg_faced",claim:"high_claims",yellow:"yellow_cards"},a=[["club","player","position","rating",...n.map(l=>r[l]||l)].join(","),...e.map(({p:l,r:c})=>[i(t[l.team]),i(l.name),l.label,c.toFixed(2),...n.map(h=>+l.st[h].toFixed(2))].join(","))].join(`
`),o=document.createElement("a");o.href=URL.createObjectURL(new Blob(["\uFEFF"+a],{type:"text/csv"})),o.download=`${t[0]} v ${t[1]} player stats.csv`,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),2e3)}var Ye=6,He=s=>(s+52.5)*Ye,De=s=>(s+34)*Ye,Li=2*52.5*Ye,Di=68*Ye,Va=(s,t)=>`<svg viewBox="-6 -6 ${Li+12} ${Di+12}" role="img" aria-label="${xt(s)}"><rect width="${Li}" height="${Di}" fill="#0d1720"/><g fill="none" stroke="#43535f" stroke-width="1.5"><rect width="${Li}" height="${Di}"/><path d="M${Li/2} 0V${Di}"/><circle cx="${Li/2}" cy="${Di/2}" r="${9.15*Ye}"/><rect y="${De(-20.16)}" width="${16.5*Ye}" height="${40.32*Ye}"/><rect x="${He(52.5-16.5)}" y="${De(-20.16)}" width="${16.5*Ye}" height="${40.32*Ye}"/><rect y="${De(-9.16)}" width="${5.5*Ye}" height="${18.32*Ye}"/><rect x="${He(52.5-5.5)}" y="${De(-9.16)}" width="${5.5*Ye}" height="${18.32*Ye}"/></g>${t}</svg>`;function Yx(s){let t=Math.max(...s.st.heat,1),e=Li/24,n=Di/16,i="";for(let r=0;r<24;r++)for(let a=0;a<16;a++){let o=s.st.heat[r*16+a]/t;o>.02&&(i+=`<rect x="${r*e}" y="${a*n}" width="${e}" height="${n}" fill="${Cc[s.team]}" fill-opacity="${(.1+o*.85).toFixed(2)}"/>`)}return Va(`Where ${s.name} played`,i)}var Ha={tackles:["Tackle won","M-7 0L0 -7L7 0L0 7Z"],inter:["Interception","M0 -7L7 6L-7 6Z"],blk:["Block","M-6 -6H6V6H-6Z"],clr:["Clearance","M-2 -7H2V-2H7V2H2V7H-2V2H-7V-2H-2Z"],fouls:["Foul","M-6 -4L-4 -6L0 -2L4 -6L6 -4L2 0L6 4L4 6L0 2L-4 6L-6 4L-2 0Z"]},Kx={goal:"goal",saved:"saved",off:"off target",blocked:"blocked",post:"hit the post"};function Xa(s,t,e,n,i){let r=n.st,a=Cc[n.team],o=t.passes.filter(u=>u.p===n),l=t.shots.filter(u=>u.p===n),c=o.sort((u,d)=>u.key||0-(d.key||0)).map(u=>{let d=u.key?tf:u.ok?$x:Ba;return`<g data-tip="${xt(`${u.min}' ${{pass:"Pass",through:"Through ball",long:"Long ball",cross:"Cross"}[u.type]||"Pass"}${u.to?" to "+u.to.name:", lost"}${u.key?", led to a shot":""}`)}"><line x1="${He(u.x)}" y1="${De(u.z)}" x2="${He(u.tx)}" y2="${De(u.tz)}" stroke="transparent" stroke-width="10"/><line x1="${He(u.x)}" y1="${De(u.z)}" x2="${He(u.tx)}" y2="${De(u.tz)}" stroke="${d}" stroke-width="2.4" ${u.ok?"":'stroke-dasharray="6 5"'}/><circle cx="${He(u.tx)}" cy="${De(u.tz)}" r="4" fill="${d}"/></g>`}).join(""),h=r.def.map(([u,d,x])=>`<path d="${Ha[u][1]}" transform="translate(${He(d)} ${De(x)})" fill="${u==="fouls"?Ba:"#cbd5e1"}" data-tip="${Ha[u][0]}"/>`).join("")+l.map(u=>`<circle cx="${He(u.u)}" cy="${De(u.w)}" r="${5+Math.sqrt(u.xg)*15}" fill="${a}" fill-opacity="${u.res==="goal"?1:.25}" stroke="${u.res==="goal"?"#fff":a}" stroke-width="2" data-tip="${xt(`${u.min}' shot, ${Kx[u.res]}: ${Math.round(u.xg*100)}% chance`)}"/>`).join(""),f=n.gk?[["Saves",Ii(r.saves,r.faced)],["Goals prevented",li(r.xgf-r.conc)],["High balls caught",r.claim],["Passes",Ii(r.passOk,r.pass)]]:[["Passes",`${Ii(r.passOk,r.pass)} (${Ac(r.passOk,r.pass)})`],["Key passes",r.key],["Expected goals",li(r.xg)],["Dribbles won",Ii(r.dribbles,r.drbA)],["Tackles won",Ii(r.tackles,r.tkA)],["Duels won",`${Ii(r.duW,r.duA)} (${Ac(r.duW,r.duA)})`],["Ball won back",r.rec],["Ball lost",r.lost]];f.push(["Distance",li(r.dist/1e3)+" km"],["Top speed",sf(r.top)+" km/h"]),s.innerHTML=`<div class="pp"><div class="ph"><b style="background:${n.team?Wa:Ga}">${nf(i)}</b><div><h4>${xt(n.full||n.name)}</h4><p>${xt(e[n.team])}, ${n.label}${r.goals?`, ${r.goals} goal${r.goals>1?"s":""}`:""}${r.assists?`, ${r.assists} assist${r.assists>1?"s":""}`:""}</p></div></div><dl>${f.map(([u,d])=>`<div><dt>${u}</dt><dd>${d}</dd></div>`).join("")}</dl>
    <div class="maps"><figure><figcaption><b>Passes</b><span class="lg"><i style="background:#7f8b95"></i>Found a team-mate <i style="background:${Ba}"></i>Lost (dashed) <i style="background:${tf}"></i>Led to a shot</span></figcaption>${Va("Passes by "+n.name,c||ef("No passes"))}</figure>
    <figure><figcaption><b>Shots and defending</b><span class="lg">${[...new Set(r.def.map(u=>u[0]))].map(u=>`<svg viewBox="-9 -9 18 18"><path d="${Ha[u][1]}" fill="${u==="fouls"?Ba:"#56606c"}"/></svg>${Ha[u][0]} `).join("")}${l.length?`<i style="background:${a}"></i>Shot`:""}</span></figcaption>${Va("Shots and defensive actions by "+n.name,h||ef("Nothing to show"))}</figure>
    <figure><figcaption><b>Where he played</b><span class="lg">Brighter: more time there</span></figcaption>${Yx(n)}</figure></div><p class="cap">All three maps show his team attacking from left to right.</p></div>`}var ef=s=>`<text x="${Li/2}" y="${Di/2+6}" text-anchor="middle" fill="#94a3b8" font-size="20">${s}</text>`;function rf(s,t,e){let n=s.teams[t],i=Cc[t],r=n.players.map(c=>{let h=c.st.pos;return h.length?[h.reduce((f,u)=>f+u[0],0)/h.length,h.reduce((f,u)=>f+u[1],0)/h.length]:null}),a={};for(let c of s.passes)if(c.ok&&c.team===t){let h=[c.p.k,c.to.k].sort((f,u)=>f-u).join();a[h]=(a[h]||0)+1}let o=Object.entries(a).filter(([,c])=>c>1).sort((c,h)=>c[1]-h[1]),l=Math.max(...o.map(c=>c[1]),1);return Va(`Passing network of ${e}`,o.map(([c,h])=>{let[f,u]=c.split(",").map(Number),d=r[f],x=r[u];return d&&x?`<line x1="${He(d[0])}" y1="${De(d[1])}" x2="${He(x[0])}" y2="${De(x[1])}" stroke="${i}" stroke-opacity="${(.25+.6*h/l).toFixed(2)}" stroke-width="${(1+7*h/l).toFixed(1)}" data-tip="${xt(`${n.players[f].name} and ${n.players[u].name}: ${h} passes`)}"/>`:""}).join("")+r.map((c,h)=>{if(!c)return"";let f=n.players[h];return`<g data-tip="${xt(`${f.name}: ${f.st.touches} touches, ${f.st.passOk} of ${f.st.pass} passes`)}"><circle cx="${He(c[0])}" cy="${De(c[1])}" r="${11+Math.min(f.st.touches,24)*.45}" fill="#0d1720" stroke="${i}" stroke-width="3"/><text x="${He(c[0])}" y="${De(c[1])+6}" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">${f.num??""}</text><text x="${He(c[0])}" y="${De(c[1])+36}" text-anchor="middle" fill="#cbd5e1" font-size="13">${xt(f.name)}</text></g>`}).join(""))}function Zx(s){let[t,e]=s.teams,n=[t.stats,e.stats],i=f=>s.teams.map(u=>u.players.reduce((d,x)=>d+x.st[f],0)),r=t.poss/Math.max(1,t.poss+e.poss),a=(f,u)=>[0,1].map(d=>100*f[d]/Math.max(1,u[d])),o=f=>[n[0][f],n[1][f]],l=n[0].f3T+n[1].f3T,c=[0,1].map(f=>n[1-f].buildP/Math.max(1,n[f].highD)),h=(f,u,d="",x=0,g="")=>({n:f,v:u,u:d,d:x,tip:g});return[["Attack",[h("Possession",[r*100,100-r*100],"%"),h("Shots",o("shots")),h("On target",o("sot")),h("Expected goals",o("xg"),"",2,"How many goals an average team would score from these shots"),h("Big chances",i("big"),"",0,"Shots with at least a 30% chance of a goal"),h("Touches in the box",i("boxT")),h("Field tilt",[l?100*n[0].f3T/l:50,l?100*n[1].f3T/l:50],"%",0,"Share of all final-third touches: who played in the other team's end"),h("Dribbles won",i("dribbles")),h("Corners",o("corners")),h("Offsides",o("off"))]],["Passing",[h("Passes",o("pass")),h("Pass accuracy",a(o("passOk"),o("pass")),"%"),h("Progressive passes",i("prog"),"",0,"Completed passes that brought the ball at least 9 m closer to goal"),h("Passes into the box",i("boxP")),h("Crosses completed",i("crossOk")),h("Through balls completed",i("thrOk")),h("Long balls completed",i("longOk"))]],["Defending",[h("Tackles won",o("tackles")),h("Tackle success",a(i("tackles"),i("tkA")),"%"),h("Interceptions",o("inter")),h("Blocks",i("blk")),h("Clearances",i("clr")),h("Ball won back",i("rec")),h("Duels won",a(i("duW"),i("duA")),"%"),h("Headers won",i("aeW")),h("Passes allowed per defensive action",c,"",1,"PPDA. Lower means harder pressing high up the pitch"),h("Saves",o("saves")),h("Fouls",o("fouls")),h("Yellow cards",o("yellow")),h("Distance run",i("dist").map(f=>f/1e3)," km",1)]]]}var qa=s=>Zx(s).map(([t,e])=>`<h4>${t}</h4>${e.map(({n,v:[i,r],u:a,d:o,tip:l})=>`<div class="st" ${l?`tabindex="0" data-tip="${xt(l)}"`:""}><b>${i.toFixed(o)}${a}</b><span>${n}</span><b>${r.toFixed(o)}${a}</b><div><i style="flex:${i+1e-4}"></i><i style="flex:${r+1e-4}"></i></div></div>`).join("")}`).join("");var ur="var(--hm)",fr="var(--am)",vn=s=>Math.round(s*100)+"%",An=s=>s.toFixed(2);function Jx(s,t,e,n){let[i,r]=s.teams,a=e.map(xt),[o,l]=[i.stats,r.stats],c=s.score,h=i.poss/Math.max(1,i.poss+r.poss),f=[],u=o.xg-l.xg,d=c[0]===c[1]?-1:c[0]>c[1]?0:1,x=t[0]>t[1]?0:1,g=Math.abs(u)<.35?-1:u>0?0:1;d<0?f.push(g<0?`A fair draw: both sides created about the same (${An(o.xg)} v ${An(l.xg)} expected goals).`:`${a[g]} made the better chances but could not turn them into a win.`):g===d?f.push(`${a[d]} deserved it. Their chances were worth ${An(s.teams[d].stats.xg)} goals, against ${An(s.teams[1-d].stats.xg)} for ${a[1-d]}.`):g<0?f.push(`A close game decided by finishing: the chances were almost equal (${An(o.xg)} v ${An(l.xg)}).`):f.push(`${a[d]} won against the run of play. ${a[1-d]} created more (${An(s.teams[1-d].stats.xg)} v ${An(s.teams[d].stats.xg)}) and would win this one more often than not.`);let m=As(t,[0,0],0,n);d>=0&&d!==x&&m[d?2:0]<.34?f.push(`An upset: before kick-off the model gave ${a[d]} only ${vn(m[d?2:0])}.`):d===x&&f.push(`The model expected this: ${a[d]} were favourites at ${vn(m[d?2:0])}.`);for(let _ of[0,1]){let y=s.teams[_],v=y.stats,E=s.shots.filter(R=>R.team===_),M=E.filter(R=>Math.hypot(52.5-R.u,R.w)>18).length;E.length>=5&&M/E.length>.55&&f.push(`${a[_]} shot from too far out: ${M} of ${E.length} shots came from more than 18 m. Work the ball into the box.`),y.stats.pass>25&&v.passOk/v.pass<.74&&f.push(`${a[_]} gave the ball away too easily (${vn(v.passOk/v.pass)} of passes found a team-mate). Offer shorter options.`);let S=s.teams[1-_].players.find(R=>R.gk);S.st.saves>=5&&f.push(`${xt(S.name)} kept ${a[1-_]} in it with ${S.st.saves} saves.`)}if(Math.abs(h-.5)>.08){let _=h>.5?0:1;f.push(`${a[_]} had ${vn(_?1-h:h)} of the ball${d===_?"":d<0?" but no winner to show for it":", but having the ball is not the same as creating chances"}.`)}let p=s.shots.filter(_=>_.res==="goal"&&_.set);return p.length&&f.push(`Set pieces mattered: ${p.length} goal${p.length>1?"s":""} came from ${[...new Set(p.map(_=>_.set.toLowerCase()))].join(" and ")}.`),f.slice(0,6)}var af={goal:"Goal",saved:"Saved",off:"Off target",blocked:"Blocked",post:"Hit the post"};function jx(s,t){let n=(2*52.5+4)*7,i=504,r=h=>(h+52.5+2)*7,a=h=>(h+34+2)*7,o='fill="none" stroke="#43535f" stroke-width="1.5"',l=h=>`<rect x="${r(h>0?52.5-16.5:-52.5)}" y="${a(-20.16)}" width="${16.5*7}" height="${40.32*7}" ${o}/><rect x="${r(h>0?52.5-5.5:-52.5)}" y="${a(-9.16)}" width="${5.5*7}" height="${18.32*7}" ${o}/><rect x="${h>0?r(52.5):r(-52.5)-8}" y="${a(-3.66)}" width="8" height="${7.32*7}" fill="#cbd5e1"/>`,c=[...s.shots].sort((h,f)=>f.xg-h.xg).map(h=>{let f=h.team?-1:1,u=5+Math.sqrt(h.xg)*19,d=h.team?"var(--ad)":"var(--hd)",x=h.res==="goal";return`<circle cx="${r(h.u*f)}" cy="${a(h.w*f)}" r="${u.toFixed(1)}" fill="${d}" fill-opacity="${x?1:.22}" stroke="${x?"#fff":d}" stroke-width="2" tabindex="0" data-tip="${xt(`${h.min}' ${h.p.name} (${t[h.team]}): ${af[h.res]}. ${vn(h.xg)} chance${h.head?", header":""}${h.set?", "+h.set.toLowerCase():""}`)}"/>`}).join("");return`<svg viewBox="0 0 ${n} ${i}" role="img" aria-label="Shot map"><rect width="${n}" height="${i}" fill="#0d1720"/><rect x="${r(-52.5)}" y="${a(-34)}" width="${2*52.5*7}" height="${476}" ${o}/><line x1="${r(0)}" x2="${r(0)}" y1="${a(-34)}" y2="${a(34)}" stroke="#43535f" stroke-width="1.5"/><circle cx="${r(0)}" cy="${a(0)}" r="${9.15*7}" ${o}/>${l(1)}${l(-1)}${c}<text x="${r(-52.5)+10}" y="${a(34)-12}" fill="#94a3b8" font-size="16">${xt(t[1])} attack this way</text><text x="${r(52.5)-10}" y="${a(34)-12}" fill="#94a3b8" font-size="16" text-anchor="end">${xt(t[0])} attack this way</text></svg>`}function Qx(s,t){let l=Math.max(1,Math.ceil(Math.max(s.teams[0].stats.xg,s.teams[1].stats.xg)*1.1*2)/2),c=d=>38+d/90*602,h=d=>270-d/l*254,f="";for(let d=0;d<=l+1e-6;d+=l>3?1:.5)f+=`<line x1="38" x2="640" y1="${h(d)}" y2="${h(d)}" stroke="#cdd4da"/><text x="30" y="${h(d)+4}" fill="#56606c" font-size="13" text-anchor="end">${d}</text>`;for(let d of[0,15,30,45,60,75,90])f+=`<text x="${c(d)}" y="291" fill="#56606c" font-size="13" text-anchor="middle">${d}'</text>`;let u=[];for(let d of[0,1]){let x=0,g=`M${c(0)} ${h(0)}`,m="";for(let p of s.shots.filter(_=>_.team===d))g+=`H${c(p.min).toFixed(1)}`,x+=p.xg,g+=`V${h(x).toFixed(1)}`,m+=`<circle cx="${c(p.min)}" cy="${h(x)}" r="${p.res==="goal"?7:4}" fill="${p.res==="goal"?d?fr:ur:"#eceff1"}" stroke="${p.res==="goal"?"#0d1117":d?fr:ur}" stroke-width="2" tabindex="0" data-tip="${xt(`${p.min}' ${p.p.name}: ${af[p.res]}, ${vn(p.xg)} chance. Total ${An(x)}`)}"/>`;f+=`<path d="${g}H${c(90)}" fill="none" stroke="${d?fr:ur}" stroke-width="2.5"/>${m}`,u.push([h(x),d,x])}if(Math.abs(u[0][0]-u[1][0])<18){let d=u[0][0]<=u[1][0]?0:1,x=(u[0][0]+u[1][0])/2;u[d][0]=x-9,u[1-d][0]=x+9}for(let[d,x,g]of u)f+=`<circle cx="${c(90)+10}" cy="${d}" r="5" fill="${x?fr:ur}"/><text x="${c(90)+20}" y="${d+5}" fill="#0d1117" font-size="15" font-weight="650">${xt(t[x])} ${An(g)}</text>`;return`<svg viewBox="0 0 760 300" role="img" aria-label="Expected goals over time">${f}</svg>`}function of(s,t,e){let n=e.clubs,i=t.events.filter(c=>c.type==="goal"),r=As(e.lam,[0,0],0,e.probs);s.innerHTML=`<div class="rep"><header><h2><span class="c">${xt(n[0])}</span><span class="s">${t.score[0]}-${t.score[1]}</span><span class="c">${xt(n[1])}</span></h2></header><p class="gl">${i.map(c=>`${xt(c.p?.name||"")} ${c.min}'${c.own?" (own goal)":""}`).join(", ")||"No goals"}. <b class="potm"></b></p>
  <section class="card"><h3>What this match tells you</h3><ul class="ins">${Jx(t,e.lam,n,e.probs).map(c=>`<li>${c}</li>`).join("")}</ul></section>
  <div class="two"><div class="col"><section class="card"><h3>Shot map</h3><p class="sub">Bigger circle: better chance. Solid with white edge: goal.</p>${jx(t,n)}</section>
  <section class="card"><h3>How the chances built up</h3><p class="sub">Expected goals: how many goals an average team would score from the same chances. Large dots are goals.</p>${Qx(t,n)}</section>
  <section class="card"><h3>Was it a typical result?</h3><p class="sub">One match is one roll of the dice. Before kick-off the statistical model gave ${xt(n[0])} ${vn(r[0])}, draw ${vn(r[1])}, ${xt(n[1])} ${vn(r[2])}.</p><button class="btn" data-many>Play it 30 more times</button><div class="many" aria-live="polite"></div></section></div>
  <section class="card"><h3>Match numbers</h3><div class="key"><span style="--c:${ur}">${xt(n[0])}</span><span style="--c:${fr}">${xt(n[1])}</span></div>${qa(t)}</section></div>
  <section class="card"><h3>Every player, every number</h3><p class="sub">Click a heading to sort, hover over it for what it means, and choose a player to see his maps below. A match here is ${Math.round(t.playTime/60)} minutes of real play, so counts are smaller than in a full 90 minutes. The percentages can be compared.</p><div class="stt"></div><div class="ppg"></div></section>
  <section class="card"><h3>Who passed to whom</h3><p class="sub">Each circle stands at the player's average position and grows with his touches. A thicker line means more passes between the two. Both teams attack from left to right.</p><div class="two">${[0,1].map(c=>`<figure><figcaption><b>${xt(n[c])}</b></figcaption>${rf(t,c,n[c])}</figure>`).join("")}</div></section></div>`,Ui(s);let a=s.querySelector(".ppg"),o=$a(s.querySelector(".stt"),t,n,(c,h)=>Xa(a,t,n,c,h));s.querySelector(".potm").textContent=`Player of the match: ${o.p.name} (${o.r.toFixed(1)}).`;let l=s.querySelector("[data-many]");l.onclick=async()=>{l.disabled=!0;let c=s.querySelector(".many"),h=30,f=[];for(let u=0;u<h&&c.isConnected;u++){let d=new Ss({home:e.home,away:e.away,seed:e.seed*977+u*7919+13>>>0,minutes:6});for(;d.phase!=="over";){for(let x=0;x<900&&d.phase!=="over";x++)d.step(),d.outbox.length=0;await new Promise(x=>setTimeout(x,0))}f.push(d.score),tv(c,f,h,n,t.score,r)}l.remove()}}function tv(s,t,e,n,i,r){let a=t.length,o=[t.filter(d=>d[0]>d[1]).length,t.filter(d=>d[0]===d[1]).length,t.filter(d=>d[0]<d[1]).length],l=[0,1].map(d=>t.reduce((x,g)=>x+g[d],0)/a),c=Math.sign(i[0]-i[1]),h=c>0?0:c<0?2:1,f={};t.forEach(d=>f[d.join("-")]=(f[d.join("-")]||0)+1);let u=Object.entries(f).sort((d,x)=>x[1]-d[1]).slice(0,3);s.innerHTML=`<table><thead><tr><th></th><th>${xt(n[0])} win</th><th>Draw</th><th>${xt(n[1])} win</th></tr></thead><tbody><tr><td>3D matches (${a}${a<e?` of ${e}`:""})</td>${o.map(d=>`<td><b>${vn(d/a)}</b></td>`).join("")}</tr><tr><td>Statistical model</td>${r.map(d=>`<td>${vn(d)}</td>`).join("")}</tr></tbody></table><p>Average score ${l[0].toFixed(1)}-${l[1].toFixed(1)}. Most common: ${u.map(([d,x])=>`${d} (${x}x)`).join(", ")}.${a===e?` The same outcome as your match came up ${o[h]} times in ${e}.`:""}</p>`}function Ui(s,t=document.body){let e=document.querySelector(".txtip");e||(e=document.createElement("div"),e.className="txtip");let n=()=>e.style.opacity=0,i=r=>{e.parentNode!==t&&t.append(e);let a=r.getBoundingClientRect();e.textContent=r.dataset.tip,e.style.opacity=1;let o=e.offsetWidth;e.style.left=Math.max(8,Math.min(innerWidth-o-8,a.left+a.width/2-o/2))+"px",e.style.top=Math.max(8,a.top-e.offsetHeight-8)+"px"};s.addEventListener("pointerover",r=>r.target.dataset?.tip?i(r.target):n()),s.addEventListener("focusin",r=>r.target.dataset?.tip?i(r.target):n()),s.addEventListener("pointerleave",n),s.addEventListener("focusout",n)}var Ya={KeyJ:"pass",KeyI:"through",KeyL:"lob",KeyK:"shoot",Space:"shoot",KeyU:"finesse",KeyE:"skill",KeyQ:"switch"},ev=(s,t)=>{let e=s.$(".txg-pow");if(!e)return;let n=t&&s.held?s.power():0;e.style.opacity=n?1:0,e.firstChild.style.width=n*100+"%",e.classList.toggle("hot",n>.86)},he=(s,t,e)=>Math.max(t,Math.min(e,s)),Wn=(s,t,e)=>s+(t-s)*e,Ka=(s,t,e)=>{let n=(t-s)%6.28318;return n>3.14159&&(n-=6.28318),n<-3.14159&&(n+=6.28318),s+n*e},Pc=s=>(s%=6.28318,s>3.14159?s-6.28318:s<-3.14159?s+6.28318:s),xt=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),dr=null;async function Dc(s){return await document.fonts.load('800 60px "TXI Display"',"\xD810\u0161").catch(()=>{}),dr||(dr=new Pa(window.TXI_BODY)),await dr.loadTextures(s),dr}var Za=[[1.5,2048,1,9],[1.25,2048,1,9],[1,2048,1,9],[1,1024,1,6],[1,1024,2,5],[.85,1024,2,4],[.7,1024,3,3],[.55,512,4,2]],Ic={get:()=>{try{return Math.min(Za.length-1,+localStorage.getItem("txi-quality")||0)}catch{return 0}},set:s=>{try{localStorage.setItem("txi-quality",s)}catch{}}},Ja=class{constructor(t,e){this.root=t,this.cfg=e,this.speed=1,this.paused=!1,this.cam=e.side==null?"tv":"play",this.keys={},this.acc=0,this.rec=[],this.replay=null,this.feed=[],this.held=null,this.dead=!1}async start(){let{root:t,cfg:e}=this;t.innerHTML=iv(e),t.classList.add("txg"),this.$=l=>t.querySelector(l);let n=l=>this.$(".txg-load p").textContent=l;await new Promise(l=>setTimeout(l,30));try{this.renderer=new hs({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.test})}catch{throw new Error("This browser could not start 3D graphics (WebGL). Turn on hardware acceleration in the browser settings, or try Chrome or Edge.")}let i=this.renderer;i.toneMapping=Qs,i.shadowMap.enabled=!0,i.shadowMap.type=js,this.ratio=Math.min(window.devicePixelRatio||1,1.5),i.setPixelRatio(this.ratio),this.$(".txg-view").prepend(i.domElement),this.scene=new wn,this.camera=new we(26,16/9,.3,700),this.camP=new L(0,24,64),this.camT=new L(0,0,0),this.fov=26,this.kits=lr(e.clubs[0],e.clubs[1],e.homeKit),this.gk=[cr(...this.kits,0),cr(...this.kits,1)],this.colours=this.kits.map(Tn),n("Building the stadium"),await Lc(),this.stadium=new Fa(this.scene,i,{time:e.time,home:this.kits[0].shirt,home2:this.kits[0].trim,away:this.kits[1].shirt,homeName:e.clubs[0],awayName:e.clubs[1]}),n("Loading the players"),await Lc();let r=await Dc(i);if(this.dead)return;this.match=new Ss({home:e.home,away:e.away,seed:e.seed,minutes:e.minutes,level:e.level});let a=this.match;this.models=[];for(let l=0;l<120&&!a.dead?.placed;l++)a.step();a.outbox.length=0;for(let l of a.all){if(l.k%4===0&&(n(`Dressing the players: ${a.teams[l.team].name}`),await Lc(),this.dead))return;let c=l.gk?this.gk[l.team]:this.kits[l.team],h=za(l.src||l,l.gk,c),f=r.createPlayer(h,or({...c,boots:h.boots},l.name,l.num,r.clothAO));this.scene.add(f.root),this.models.push(f),l.model=f,this.scene.add(f.tag=nv(c,l.num))}let o={shirt:"#111827",trim:"#facc15",shorts:"#111827",socks:"#111827",pattern:""};this.ref=r.createPlayer({skin:0,tint:[.95,.88,.82],hair:"short04",hairColor:"#2b1b12",beard:0,trim:o.trim,scale:1.02,shape:{}},or(o,"","",r.clothAO)),this.scene.add(this.ref.root),this.refS={x:-6,z:-8,yaw:0,v:0},this.ring=new Tt(new Ys(.42,.54,40),new Ae({color:"#facc15",transparent:!0,opacity:.95,depthWrite:!1,side:me})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.02,this.ring.visible=!1,this.scene.add(this.ring),this.ring2=new Tt(new Ys(.5,.58,40),new Ae({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1})),this.ring2.rotation.x=-Math.PI/2,this.arrow=new Tt(new da(.16,.3,4),new Ae({color:"#facc15"})),this.arrow.rotation.x=Math.PI,this.aimDot=new Tt(new ai(.17,16,12),new Ae({color:"#facc15",transparent:!0,opacity:.85,depthTest:!1}));for(let l of[this.ring2,this.arrow,this.aimDot])l.visible=!1,this.scene.add(l);e.side!=null&&(a.control={team:e.side,player:a.teams[e.side].players[9],x:0,z:0,sprint:!1}),this.ballQ=new un,this.ballV=new L,this.sound=new Oa,this.bind(),this.resize(),n("Kick-off"),this.camera.position.copy(this.camP),this.tick(.001,!0),await i.compileAsync?.(this.scene,this.camera).catch(()=>{}),this.$(".txg-load").remove(),this.$(".txg-ctl").inert=!1,this.sound.whistle(1),this.say("Kick-off. "+(e.side==null?"Sit back and watch, or press 4x to speed up.":"You control the player with the yellow ring.")),this.last=performance.now(),e.test||(Ic.get()&&this.quality(Ic.get()),this.loop())}loop=()=>{if(this.dead)return;this.raf=requestAnimationFrame(this.loop);let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,!document.hidden&&(this.tick(e),this.adapt(e))};adapt(t){if(this.ft=(this.ft??.0166)*.95+t*.05,this.adaptT=(this.adaptT||0)+t,this.adaptT<1.5)return;this.adaptT=0;let e=Za.length-1,n=this.q??0,i=n;this.ft>.0203?i=Math.min(e,n+(this.ft>.03?2:1)):this.ft<.0178&&n>0&&(this.calm=(this.calm||0)+1)>4&&(i=n-1,this.calm=0),this.ft>.0178&&(this.calm=0),i!==n&&(this.quality(i),Ic.set(i)),this.$(".txg-fps").textContent=`${Math.round(1/this.ft)} fps`}quality(t){let[e,n,i]=Za[this.q=t],r=this.stadium.sun.shadow;this.ratio=Math.min(window.devicePixelRatio||1,e),this.renderer.setPixelRatio(this.ratio),r.mapSize.x!==n&&(r.mapSize.set(n,n),r.map?.dispose(),r.map=null),this.shadowEvery=i,this.renderer.shadowMap.autoUpdate=i===1,this.renderer.shadowMap.needsUpdate=!0}tick(t,e){let n=this.match,i=!this.paused&&!this.replay,r=0;if(i){this.input(),this.acc+=t*this.speed;let d=this.speed>1?14:4;for(;this.acc>=Ut&&r<d&&n.phase!=="stopped";)n.step(),this.acc-=Ut,r++,this.consume();r===d&&(this.acc=0)}if(this.replay){this.drawReplay(t);return}let a=he(this.acc/Ut,0,1),o=n.ball,l=Wn(o.px??o.x,o.x,a),c=Wn(o.py??o.y,o.y,a),h=Wn(o.pz??o.z,o.z,a),f=i?t*this.speed:0;for(let d of n.all)this.pose(d,a,f,l,h);this.poseRef(f,l,h);let u=this.ballV.set(l-(this.bx??l),c-(this.by??c),h-(this.bz??h));if(u.length()<3){let d=Math.hypot(u.x,u.z);if(d>1e-4){let x=new un().setFromAxisAngle(new L(u.z/d,0,-u.x/d),d/.11);this.stadium.ball.quaternion.premultiply(x)}}this.bx=l,this.by=c,this.bz=h,this.cameraMove(e?9:t,l,c,h),this.stadium.excite=n.phase==="over"?.6:this.goalT>0?1:he(.1+(Math.abs(l)-25)/50,.1,.55)+(o.shot?.35:0),this.goalT=Math.max(0,(this.goalT||0)-f),this.stadium.update(t,this.tmpB?this.tmpB.set(l,c,h):this.tmpB=new L(l,c,h),{x:he(this.camT.x,-36,36),z:he(this.camT.z*.6,-14,14)}),this.lods();for(let d of n.all){let x=d.model.tag;x.visible=this.cam==="top",x.position.set(d.model.root.position.x,2.2,d.model.root.position.z)}this.marks(),this.shadowEvery>1&&(this.fr=(this.fr||0)+1)%this.shadowEvery===0&&(this.renderer.shadowMap.needsUpdate=!0),i&&this.record(),this.sound.crowd(this.stadium.u.uExcite.value),this.renderer.render(this.scene,this.camera),this.hudT=(this.hudT||0)+t,(this.hudT>.1||e)&&(this.hudT=0,this.hud())}pose(t,e,n,i,r){let a=t.model,o=Wn(t.px_,t.x,e),l=Wn(t.pz_,t.z,e),c=Ka(t.pyaw??t.yaw,t.yaw,e),h=Math.hypot(t.vx,t.vz);a.root.position.set(o,0,l),a.root.rotation.y=Math.PI/2-c;let f=t.pph+((t.ph-t.pph+1.5)%1-.5)*e;f-=Math.floor(f);let u=t.dive,d=this.match,x=null;if(u){let p=u.t/Math.max(u.T,.15);x={k:u.flat?0:p<1?p:1+he((u.t-u.T)/.4,0,1),side:-Math.sign(u.dz)*Math.sign(Math.cos(c)||1),h:he(u.h/2.4,0,1)},u.t>u.T+.75&&(x.out=he((u.t-u.T-.75)/.5,0,1)),u.flat&&(x=null)}let g=d.phase==="dead"&&d.dead.scorer&&!d.dead.placed&&t.team===d.dead.scorer.team,m=d.phase==="dead"&&d.dead.type==="throw"&&d.dead.taker===t&&Math.hypot(t.x-d.dead.x,t.z-d.dead.z)<.9;a.update({x:o,z:l,yaw:a.root.rotation.y,phase:f,floor:!!t.slide||t.stun>.9,tackle:t.tk?t.tk.t+e*Ut:0,speed:u||t.slide?0:h,moveYaw:h>.6?-Pc(Math.atan2(t.vz,t.vx)-c):0,look:-Pc(Math.atan2(r-l,i-o)-c),lookDown:d.ball.owner===t&&!t.hands?.28:.04,dt:n,accel:t.acc||0,turn:(t.turn||0)/Ut,ready:t.gk&&Math.abs(i-o)<34&&!u?.75:t.team!==(d.ball.owner?.team??-1)&&d.ball.owner&&Math.hypot(i-o,r-l)<5?.5:0,dive:x,arms:g?1.15:m?2.7:t.hands?0:t.catchT>0?2.5:0,hold:t.hands||m}),t.catchT>0&&(t.catchT-=n)}poseRef(t,e,n){let i=this.refS,r=he(e*.86-7,-44,44),a=he(n*.55-9,-26,26),o=r-i.x,l=a-i.z,c=Math.hypot(o,l),h=c>2.5?Math.min(6.4,c*.7):0;i.v+=he(h-i.v,-6*t,5*t),c>.1&&(i.x+=o/c*i.v*t,i.z+=l/c*i.v*t);for(let u of this.match.all){let d=i.x-u.x,x=i.z-u.z,g=Math.hypot(d,x);g<.75&&g>0&&(i.x=u.x+d/g*.75,i.z=u.z+x/g*.75)}let f=i.v>1.2?Math.atan2(l,o):Math.atan2(n-i.z,e-i.x);i.yaw=Ka(i.yaw,f,Math.min(1,t*6)),this.ref.root.position.set(i.x,0,i.z),this.ref.root.rotation.y=Math.PI/2-i.yaw,this.ref.update({speed:i.v,moveYaw:0,look:-Pc(Math.atan2(n-i.z,e-i.x)-i.yaw),dt:t})}lods(){let t=this.camera.position,e=26/this.camera.fov;this.models.map(i=>[i,i.root.position.distanceTo(t)/e]).sort((i,r)=>i[1]-r[1]).forEach(([i,r],a)=>i.setLod(r<24&&a<Za[this.q??0][3]?0:1)),this.ref.setLod(1)}cameraMove(t,e,n,i){let r=this.match,a=this.cam,o=1-Math.exp(-t*(a==="close"?3.2:2.6)),l=this.tP||(this.tP=new L),c=this.tT||(this.tT=new L),h=24,f=he(r.ball.vx*.25,-5,5),u=he((Math.abs(e)-26)/18,0,1);if(a==="tv"||a==="play"){let g=a==="play"?1:0;c.set(he(e+f,-40,40),.6,i*.55-1),l.set(he(e*.86+f*.5,-38,38),17.5-g,61),h=(g?16:16.5)-u*2}else if(a==="close")c.set(he(e+f,-50,50),1,i*.94),l.set(he(e*.95,-46,46),6.4,he(i+21,12,41)),h=27;else if(a==="player"){let g=this.follow(),m=g.model.root.position,p=this.camYaw=Ka(this.camYaw??g.yaw,Math.atan2(i-m.z,e-m.x),Math.min(1,t*1.6));l.set(m.x-Math.cos(p)*6.2,2.7,m.z-Math.sin(p)*6.2),c.set(m.x+Math.cos(p)*7,1.1,m.z+Math.sin(p)*7),h=48}else if(a==="top")c.set(e*.25,0,i*.1),l.set(e*.25,92,i*.1+9),h=43;else if(a==="free"){let g=this.freeCam||(this.freeCam={a:.6,e:.35,d:26});c.set(e,.8,i),l.set(e+Math.sin(g.a)*Math.cos(g.e)*g.d,.8+Math.sin(g.e)*g.d,i+Math.cos(g.a)*Math.cos(g.e)*g.d),h=34}this.camP.lerp(l,o),this.camT.lerp(c,Math.min(1,o*1.25)),this.fov+=(h-this.fov)*o;let d=this.camera;d.position.copy(this.camP),d.lookAt(this.camT);let x=d.aspect<1.2?1.2/d.aspect:1;Math.abs(d.fov-this.fov*x)>.01&&(d.fov=Math.min(75,this.fov*x),d.updateProjectionMatrix())}follow(){let t=this.match;return t.control?.player?t.control.player:(t.ball.owner&&(this.fol=t.ball.owner),this.fol||t.teams[0].players[9])}snap(){this.cameraMove(9,this.match.ball.x,.1,this.match.ball.z)}consume(){let t=this.match,e=dr.clips;for(let n of t.outbox){let i=n.p?.model;if(n.type==="act"){let r=n.foot==="L"?"L":"",a=(o,l)=>{let c=e[o+r],h=c.contact/c.fps,f=1.25;i.play(o+r,{from:Math.max(0,h-n.c*f),to:h+l,rate:f,fadeIn:Math.min(.09,n.c*.6),fadeOut:.22})};n.kind==="pass"?a("kickD",.16):n.kind==="long"||n.kind==="punt"?a("kickE",.3):n.kind==="shot"?a("kickF",.36):n.kind==="throwin"||n.kind==="throw"?i.play("throw",{from:.35,to:1,rate:1.3,fadeIn:.1}):n.kind==="jump"?i.play("jump",{from:.52,to:1.05,rate:1.25,fadeIn:.1,fadeOut:.3}):n.kind==="slide"?i.play("slide",{from:.3,to:.83,rate:1.7,fadeIn:.12,hold:.32,next:["slideup",{rate:1.05,fadeIn:.05,fadeOut:.2}]}):n.kind==="fall"?i.play("knock",{from:.1,rate:1.1,fadeIn:.08,hold:1,fadeOut:.6}):n.kind==="catch"?n.p.catchT=.5:n.kind==="feint"&&(i.sway=.3*(Math.sign(Math.sin((n.p.move?.dir??0)-n.p.yaw))||1))}else n.type==="beaten"?i.play("hit",{rate:.9,fadeIn:.1,fadeOut:.25}):n.type==="kick"?this.sound.kick(n.v):n.type==="net"?(this.stadium.netHit(n),this.sound.net()):n.type==="cut"?(this.wipe(),this.cutNow=!0):this.story(n)}if(t.outbox.length=0,this.cutNow){this.cutNow=!1;for(let n of t.all)n.model.stop(.01);this.snap()}}wipe(){let t=this.$(".txg-wipe");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}say(t,e=""){let n=this.$(".txg-feed"),i=document.createElement("div");for(i.className=e,i.innerHTML=t,n.prepend(i);n.children.length>4;)n.lastChild.remove()}story(t){let e=this.match,n=o=>xt(e.teams[o].name),i=o=>`<b>${xt(o.name)}</b>`,r=`<i>${t.min}'</i> `,a=o=>Math.round(o*100)+"%";t.type==="goal"?(this.goalT=6,this.sound.goal(),this.banner(t),this.say(`${r}<b>GOAL!</b> ${t.own?`Own goal by ${i(t.p)}`:i(t.p)}, ${n(t.team)}. ${t.score[0]}-${t.score[1]}.${t.shot?` A chance like that goes in ${a(t.shot.xg)} of the time.`:""}`,"goal"),this.speed<=2&&!this.cfg.test&&setTimeout(()=>this.startReplay(),2300)):t.type==="save"?(this.sound.ooh(),this.say(`${r}${i(t.p)} ${t.hold?"holds":"saves"} from ${i(t.shot.p)} (${a(t.shot.xg)} chance).`)):t.type==="post"?(this.sound.post(),this.say(`${r}Off the woodwork!`)):t.type==="shot"?setTimeout(()=>{t.shot.res==="off"&&!this.dead&&(this.sound.ooh(),this.say(`${r}${i(t.p)} misses from ${Math.round(t.d)} m (${a(t.xg)} chance).`))},1300/this.speed):t.type==="tackle"?Math.random()<.5&&this.say(`${r}${i(t.p)} wins the ball from ${i(t.on)}.`):t.type==="foul"?(this.sound.whistle(.4),this.say(`${r}${t.pen?"<b>Penalty!</b> ":""}Foul by ${i(t.p)} on ${i(t.on)}.${t.card?' <span class="card"></span> Yellow card.':""}`)):t.type==="offside"?(this.sound.whistle(.4),this.say(`${r}Offside, ${i(t.p)}.`)):t.type==="corner"?this.say(`${r}Corner to ${n(t.team)}.`):t.type==="half"?(this.sound.whistle(2),this.say(`Half-time: ${n(0)} ${e.score[0]}-${e.score[1]} ${n(1)}. The teams change ends.`),this.flash("HALF-TIME",`${e.score[0]} - ${e.score[1]}`)):t.type==="full"&&(this.sound.whistle(3),this.flash("FULL-TIME",`${e.score[0]} - ${e.score[1]}`),setTimeout(()=>!this.dead&&this.cfg.onEnd?.(e,this),this.cfg.test?0:2600))}banner(t){this.flash(t.own?"OWN GOAL":"GOAL",`${xt(t.p.name)} ${t.min}'`,this.colours[t.team])}flash(t,e,n){let i=this.$(".txg-flash");i.innerHTML=`<strong>${t}</strong><span>${e}</span>`,i.style.setProperty("--c",n||"#ffe04a"),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}record(){let t=this.models.length,e=this.rec.length>330?this.rec.shift():{b:[0,0,0],q:[0,0,0,1],p:new Float32Array(t*3),m:this.models.map(n=>new Float32Array(n.skel.boneMatrices.length))};e.b[0]=this.bx,e.b[1]=this.by,e.b[2]=this.bz,this.stadium.ball.quaternion.toArray(e.q);for(let n=0;n<t;n++){let i=this.models[n],r=i.root;e.p[n*3]=r.position.x,e.p[n*3+1]=r.position.z,e.p[n*3+2]=r.rotation.y,e.m[n].set(i.skel.boneMatrices)}this.rec.push(e)}startReplay(){if(this.dead||this.replay||this.paused||this.rec.length<60)return;let t=this.match.shots.at(-1),e=Math.sign(this.match.dead?.scorer?this.rec.at(-60).b[0]:1),n=this.rec.length-1;for(let i=this.rec.length-1;i>0;i--)if(Math.abs(this.rec[i].b[0])<52.5){n=Math.min(this.rec.length-1,i+35);break}this.replay={f:Math.max(0,n-190),end:n,sd:Math.sign(this.rec[n].b[0])||e,view:(t?.min||0)%2},this.wipe(),this.$(".txg-replay").hidden=!1}endReplay(){this.replay&&(this.replay=null,this.$(".txg-replay").hidden=!0,this.wipe(),this.rec.length=0,this.snap())}drawReplay(t){let e=this.replay;if(e.f+=t*60*.5,e.f>=e.end){this.endReplay();return}let n=Math.floor(e.f),i=this.rec[n],r=this.rec[Math.min(n+1,this.rec.length-1)],a=e.f-n,o=i.b.map((h,f)=>Wn(h,r.b[f],a));this.models.forEach((h,f)=>{let u=f*3,d=h.root;d.position.set(Wn(i.p[u],r.p[u],a),0,Wn(i.p[u+1],r.p[u+1],a)),d.rotation.y=Ka(i.p[u+2],r.p[u+2],a);let x=h.skel.boneMatrices,g=i.m[f],m=r.m[f];for(let p=0;p<x.length;p++)x[p]=g[p]+(m[p]-g[p])*a}),this.stadium.ball.quaternion.fromArray(i.q);let l=this.camera,c=o[0];e.view===0?(l.position.set(e.sd*(52.5+6.5),3.4,he(o[2]*.4,-5,5)+5.5),l.lookAt(c,.8,o[2]),l.fov=36):(l.position.set(Wn(c,e.sd*38,.5),3.2,he(o[2]+13,6,32)),l.lookAt(c,.9,o[2]),l.fov=34),l.updateProjectionMatrix(),this.stadium.update(t*.5,this.tmpB.set(...o),{x:he(c,-36,36),z:he(o[2]*.6,-14,14)}),this.lods();for(let h of[this.ring,this.ring2,this.arrow,this.aimDot])h.visible=!1;for(let h of this.models)h.tag.visible=!1;this.renderer.render(this.scene,l)}hud(){let t=this.match,e=this.$;e(".txg-s0").textContent=t.score[0],e(".txg-s1").textContent=t.score[1],e(".txg-min").textContent=t.phase==="over"?"FT":`${Math.max(1,t.minute)}'`;let n=t.control?.player||t.ball.owner;if(n&&n!==this.card){this.card=n;let f=n.src||n,u=f.face||[],d=n.gk,x=d?["DIV","HAN","KIC","REF","SPD","POS"]:["PAC","SHO","PAS","DRI","DEF","PHY"],g=Array.isArray(f.styles)?f.styles:io(f.styles);e(".txg-card").innerHTML=`<div class="ov" style="--c:${this.colours[n.team]}">${n.ovr}<small>${n.label}</small></div><div><b>${xt(n.name)}</b><em>${n.foot==="L"?"Left":"Right"} foot \xB7 weak foot ${"\u2605".repeat(f.wf||3)}${"\u2606".repeat(5-(f.wf||3))}</em><div class="six">${x.map((m,p)=>`<span>${m}<b>${u[p]??"-"}</b></span>`).join("")}</div>${g.length?`<p>${g.slice(0,3).map(m=>xt(m.name)+(m.plus?"+":"")).join(" \xB7 ")}</p>`:""}</div>`}if(t.control){let f=this.attacking(),u=e("[data-a]");u.hidden===f&&(u.hidden=!f,e("[data-d]").hidden=f),t.control.setPiece&&!this.spSaid&&(this.spSaid=!0,this.say(`${t.control.setPiece==="penalty"?"Penalty":"Free kick"}: aim with W and S, hold K for power, let go to shoot.`)),t.control.setPiece||(this.spSaid=!1)}n&&(e(".txg-sta").style.width=`${Math.round(n.sta*100)}%`);let i=As(this.cfg.lam,t.score,he(t.live/t.playTime,0,1),this.cfg.probs);["h","d","a"].forEach((f,u)=>{let d=e(`.txg-odds .${f}`);d.style.flexGrow=Math.max(i[u],.02),d.textContent=i[u]>.09?Math.round(i[u]*100)+"%":""});let r=e(".txg-radar"),a=r.getContext("2d"),o=r.width,l=r.height,c=f=>(f+52.5+2)/(2*52.5+4)*o,h=f=>(f+34+2)/72*l;a.clearRect(0,0,o,l),a.fillStyle="rgba(6,40,28,.72)",a.fillRect(0,0,o,l),a.strokeStyle="rgba(255,255,255,.45)",a.lineWidth=1.5,a.strokeRect(c(-52.5),h(-34),c(52.5)-c(-52.5),h(34)-h(-34)),a.beginPath(),a.moveTo(c(0),h(-34)),a.lineTo(c(0),h(34)),a.stroke(),a.beginPath(),a.arc(c(0),h(0),9.15/(2*52.5+4)*o,0,7),a.stroke();for(let f of[-1,1])a.strokeRect(c(f>0?52.5-16.5:-52.5),h(-20.16),c(16.5)-c(0),h(20.16)-h(-20.16));for(let f of t.all)a.beginPath(),a.arc(c(f.x),h(f.z),f===t.control?.player?7:5,0,7),a.fillStyle=f.gk?this.gk[f.team].shirt:this.colours[f.team],a.fill(),a.strokeStyle=f===t.control?.player?"#facc15":"rgba(255,255,255,.85)",a.lineWidth=f===t.control?.player?3:1.2,a.stroke();a.beginPath(),a.arc(c(t.ball.x),h(t.ball.z),3.6,0,7),a.fillStyle="#fff",a.fill(),a.strokeStyle="#000",a.lineWidth=1,a.stroke()}bind(){let t=this.root,e=(o,l,c,h)=>{o.addEventListener(l,c,h),(this.offs=this.offs||[]).push(()=>o.removeEventListener(l,c,h))};e(window,"resize",()=>this.resize()),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.$(".txg-view")),e(document,"fullscreenchange",()=>setTimeout(()=>this.resize(),60));let n=o=>/INPUT|SELECT|TEXTAREA/.test(o.target.tagName)&&o.target.type!=="range",i=/^(Arrow|Space|Key[WASDJKLIUEQP]|Shift|Escape|Tab)/;e(window,"keydown",o=>{if(!(n(o)||!t.isConnected||t.offsetParent===null)){if(i.test(o.code)&&o.code!=="Escape"&&o.preventDefault(),this.replay){this.endReplay();return}o.repeat||(this.keys[o.code]=!0,o.code==="KeyP"&&this.toggle(),o.code==="Tab"&&this.showStats(),this.match.control&&Ya[o.code]&&this.press(Ya[o.code]))}}),e(window,"keyup",o=>{this.keys[o.code]=!1,Ya[o.code]&&this.letGo(Ya[o.code])}),e(window,"blur",()=>{this.keys={},this.held=null}),t.querySelectorAll("[data-cam]").forEach(o=>e(o,"click",()=>this.setCam(o.dataset.cam))),t.querySelectorAll("[data-spd]").forEach(o=>e(o,"click",()=>{this.speed=+o.dataset.spd,t.querySelectorAll("[data-spd]").forEach(l=>l.classList.toggle("on",l===o))})),e(this.$(".txg-pause"),"click",()=>this.toggle()),e(this.$("[data-stats]"),"click",()=>this.showStats()),e(this.$(".txg-skip"),"click",()=>this.skip()),e(this.$(".txg-mute"),"click",o=>{let l=this.sound.toggle();o.currentTarget.textContent=l?"Sound off":"Sound on"}),e(this.$(".txg-full"),"click",()=>document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?.()),e(this.$(".txg-exit"),"click",()=>{document.fullscreenElement&&document.exitFullscreen(),this.cfg.onExit?.()});let r=this.$(".txg-view"),a=null;e(r,"pointerdown",o=>{if(this.replay){this.endReplay();return}this.cam==="free"&&(a=[o.clientX,o.clientY])}),e(window,"pointermove",o=>{if(!a)return;let l=this.freeCam;l.a-=(o.clientX-a[0])*.006,l.e=he(l.e+(o.clientY-a[1])*.005,.06,1.45),a=[o.clientX,o.clientY]}),e(window,"pointerup",()=>a=null),e(r,"wheel",o=>{this.cam==="free"&&(o.preventDefault(),this.freeCam.d=he(this.freeCam.d*(1+Math.sign(o.deltaY)*.1),5,70))},{passive:!1}),this.setCam(this.cam)}setCam(t){this.cam=t,this.root.querySelectorAll("[data-cam]").forEach(e=>e.classList.toggle("on",e.dataset.cam===t||t==="play"&&e.dataset.cam==="tv")),this.match&&this.snap()}toggle(){this.paused=!this.paused,this.$(".txg-pause").textContent=this.paused?"Resume":"Pause"}attacking(){let t=this.match,e=t.ball,n=t.control.team;return!!t.control.setPiece||(e.owner?e.owner.team===n:e.target?e.target.team===n:e.last?.team===n)}press(t){let e=this.match.control;if(t==="switch"){this.match.switchPlayer();return}if(this.attacking()){t==="skill"?e.skill=!0:this.held={k:t,t:performance.now()};return}t==="shoot"?e.tackle=!0:t==="lob"?e.slide=!0:t==="skill"&&(e.tackle=!0)}power(){return this.held?he((performance.now()-this.held.t)/850,.05,1):0}letGo(t){let e=this.match?.control,n=this.held;if(!e||!n||n.k!==t)return;let i=this.power();this.held=null,t==="shoot"||t==="finesse"?e.shot={power:i,how:t==="finesse"?"finesse":"power"}:e.kick={kind:t,power:Math.max(0,i-.15)/.85}}input(){let t=this.match.control;if(!t)return;let e=this.keys,n=(e.ArrowRight||e.KeyD?1:0)-(e.ArrowLeft||e.KeyA?1:0),i=(e.ArrowDown||e.KeyS?1:0)-(e.ArrowUp||e.KeyW?1:0),r=e.ShiftLeft||e.ShiftRight,a=e.KeyJ,o=e.KeyI,l=navigator.getGamepads?.()[0];if(l){Math.hypot(l.axes[0],l.axes[1])>.22&&(n=l.axes[0],i=l.axes[1]);let h=this.pad=this.pad||{};for(let[f,u]of[[0,"pass"],[1,"shoot"],[2,"lob"],[3,"through"],[5,"finesse"],[4,"switch"],[11,"skill"]]){let d=!!l.buttons[f]?.pressed;d&&!h[f]?this.press(u):!d&&h[f]&&this.letGo(u),h[f]=d}r=r||l.buttons[7]?.pressed,a=a||l.buttons[0]?.pressed,o=o||l.buttons[5]?.pressed}if(this.cam==="player"){let h=t.player,f=this.camYaw??h.yaw,u=-i,d=n;n=Math.cos(f)*u-Math.sin(f)*d,i=Math.sin(f)*u+Math.cos(f)*d}let c=this.attacking();c||(this.held=null),this.held&&performance.now()-this.held.t>1150&&this.letGo(this.held.k),t.x=n,t.z=i,t.sprint=!!r,t.contain=!c&&!!a,t.second=!c&&!!o,t.held=this.held?.k,t.heldPower=Math.max(0,this.power()-.15)/.85}marks(){let t=this.match,e=t.control,n=!!e&&!!e.player&&(t.phase==="live"||e.setPiece);if(this.ring.visible=this.arrow.visible=n,this.ring2.visible=this.aimDot.visible=!1,ev(this,n),!n)return;let i=e.player.model.root.position;if(this.ring.position.set(i.x,.02,i.z),this.arrow.position.set(i.x,2.25,i.z),this.held&&(this.held.k==="shoot"||this.held.k==="finesse")){let a=t.teams[e.team],o=e.setPiece?{tz:(Math.abs(e.z)>.15?Math.sign(e.z):0)*3.66*(.55+.32*Math.min(1,Math.abs(e.z))),ty:.3+this.power()*2}:t.shotAim(e.player,a,{power:this.power(),how:this.held.k});this.aimDot.visible=Math.abs(i.x-a.side*52.5)<40,this.aimDot.position.set(a.side*(52.5-.1),o.ty,o.tz)}else if(e.aim&&this.attacking()){let a=e.aim.model.root.position;this.ring2.visible=!0,this.ring2.position.set(a.x,.02,a.z)}}showStats(){let t=this.$(".txg-stats");if(t.hidden){this.wasPaused=this.paused,this.paused||this.toggle(),t.hidden=!1;let n=this.cfg.clubs;t.innerHTML=`<div class="rep"><header><h2>${xt(n[0])} ${this.match.score[0]}-${this.match.score[1]} ${xt(n[1])}, ${Math.max(1,this.match.minute)}'</h2><button data-x>Back to the match</button></header><div class="live"><section class="card"><div class="key"><span style="--c:${Ga}">${xt(n[0])}</span><span style="--c:${Wa}">${xt(n[1])}</span></div>${qa(this.match)}</section><section class="card"><div class="stt"></div><div class="ppg"></div></section></div></div>`;let i=t.querySelector(".ppg");$a(t.querySelector(".stt"),this.match,n,(r,a)=>Xa(i,this.match,n,r,a)),Ui(t),t.querySelector("[data-x]").onclick=()=>this.showStats(),t.querySelector("[data-x]").focus()}else t.hidden=!0,t.innerHTML="",!this.wasPaused&&this.paused&&this.toggle()}skip(){this.match.phase!=="over"&&(this.endReplay(),this.match.control=null,this.match.finish(),this.match.emit("skipped"),this.match.outbox.length=0,this.hud(),this.cfg.onEnd?.(this.match,this))}resize(){let t=this.$(".txg-view");if(!t||!this.renderer)return;let e=Math.max(320,t.clientWidth),n=Math.max(200,t.clientHeight);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.fov+=.001}dispose(){this.dead=!0,cancelAnimationFrame(this.raf),this.offs?.forEach(t=>t()),this.ro?.disconnect(),this.sound?.stop(),this.models?.forEach(t=>t.dispose()),this.ref?.dispose(),this.scene?.traverse(t=>{t.geometry?.dispose?.(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose?.(),e.dispose?.()})}),this.renderer?.dispose(),this.renderer?.forceContextLoss?.(),this.root.innerHTML=""}};function nv(s,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=parseInt(s.shirt.slice(1,3),16)*.3+parseInt(s.shirt.slice(3,5),16)*.59+parseInt(s.shirt.slice(5,7),16)*.11>150;n.beginPath(),n.arc(48,48,43,0,7),n.fillStyle=s.shirt,n.fill(),n.lineWidth=6,n.strokeStyle=i?"#0f172a":"#ffffff",n.stroke(),n.fillStyle=i?"#0f172a":"#ffffff",n.font="800 48px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(t,48,51);let r=new ri(e);r.colorSpace=_e;let a=new Tt(new Xe(2.9,2.9),new Ae({map:r,transparent:!0,depthTest:!1,toneMapped:!1,fog:!1}));return a.rotation.x=-Math.PI/2,a.renderOrder=5,a.visible=!1,a}var Lc=()=>new Promise(s=>setTimeout(s,0)),lf=s=>{let t=[],e=Math.exp(-s);for(let n=0;n<9;n++)t.push(e),e*=s/(n+1);return t};function As(s,t,e,n){let i=(o,l)=>{let c=lf(Math.max(1e-4,s[0]*(1-l))),h=lf(Math.max(1e-4,s[1]*(1-l))),f=[0,0,0];for(let u=0;u<9;u++)for(let d=0;d<9;d++){let x=o[0]+u-o[1]-d;f[x>0?0:x<0?2:1]+=c[u]*h[d]}return f},r=i(t,e);if(n){let o=i([0,0],0);r=r.map((l,c)=>l*(n[c]/o[c])**(1-e))}let a=r[0]+r[1]+r[2];return r.map(o=>o/a)}function iv(s){let t={"Your XI":"YOU","Man City":"MCI","Man United":"MUN","Aston Villa":"AVL","Crystal Palace":"CRY","Nott'm Forest":"NFO","Real Madrid":"RMA","Real Betis":"BET","Real Sociedad":"RSO","AC Milan":"MIL","Bayer Leverkusen":"B04","Borussia Dortmund":"BVB","Bayern M\xFCnchen":"FCB","Union Berlin":"FCU"},e=n=>xt(t[n]||n.replace(/^(FC|RC|SC|SV|CA|VfB|TSG|RB|1\. FC|1\. FSV)\s/,"").slice(0,3).toUpperCase());return`<div class="txg-view"><div class="txg-load"><b>${xt(s.clubs[0])} v ${xt(s.clubs[1])}</b><p>Starting</p></div><div class="txg-wipe"></div>
  <div class="txg-top"><div class="txg-score"><span>${e(s.clubs[0])}</span><b class="txg-s0">0</b><i>-</i><b class="txg-s1">0</b><span>${e(s.clubs[1])}</span><em class="txg-min">1'</em></div><div class="txg-odds" title="Live chance of a home win, draw and away win"><u class="h"></u><u class="d"></u><u class="a"></u></div></div>
  <div class="txg-feed" aria-live="polite"></div><div class="txg-flash"></div><div class="txg-replay" hidden>REPLAY <small>press any key to skip</small></div>
  <div class="txg-bl"><div class="txg-card"></div><div class="txg-bar"><div class="txg-sta"></div></div></div><canvas class="txg-radar" width="300" height="204"></canvas>
  ${s.side!=null?'<div class="txg-pow"><i></i></div><div class="txg-help"><div data-a><b>With the ball</b> <kbd>J</kbd> pass <kbd>I</kbd> through ball <kbd>L</kbd> long / cross <kbd>K</kbd> shoot <kbd>U</kbd> placed shot <kbd>E</kbd> skill move. Hold for more power</div><div data-d hidden><b>Defending</b> <kbd>J</kbd> hold: stay in front <kbd>K</kbd> tackle <kbd>L</kbd> slide <kbd>I</kbd> hold: call a second man <kbd>Q</kbd> switch player</div><div><kbd>WASD</kbd> move <kbd>Shift</kbd> sprint</div></div>':""}<div class="txg-stats" hidden></div></div>
  <div class="txg-ctl" inert><div>${[["tv","TV"],["close","Pitchside"],["player","Player"],["top","Tactical"],["free","Free"]].map(([n,i])=>`<button data-cam="${n}">${i}</button>`).join("")}</div><div>${[1,2,4].map(n=>`<button data-spd="${n}" class="${n===1?"on":""}">${n}x</button>`).join("")}</div><div><button class="txg-pause">Pause</button><button data-stats>Statistics</button><button class="txg-skip">Skip to result</button><button class="txg-mute">Sound on</button><button class="txg-full">Full screen</button><button class="txg-exit">Leave match</button><span class="txg-fps" title="Frames per second"></span></div></div>`}var pr={c:.253,home:.198,slope:.055},Uc=(s,t)=>{let e=s.filter(t);return e.reduce((n,i)=>n+i.r,0)/e.length};function cf(s,t){let e=qn[t],n=s.map((i,r)=>({r:i.ovr+Math.min(0,_r(i,e.labels[r])),c:e.cats[r]}));return{att:Uc(n,i=>i.c==="MID"||i.c==="FWD"),def:Uc(n,i=>i.c==="DEF"||i.c==="GK"),ovr:Uc(n,()=>!0)}}var zc=(s,t)=>[Math.exp(pr.c+pr.home+pr.slope*(s.att-t.def)),Math.exp(pr.c+pr.slope*(t.att-s.def))];function hf(s,t=Math.random){let e=Math.exp(-s),n=0,i=t();for(;i>e;)n++,i*=t();return n}function uf(s,t=Math.random){let e=s.map(a=>({...a,w:0,d:0,l:0,gf:0,ga:0,pts:0})),n=[],i=(a,o,l)=>{a.gf+=o,a.ga+=l,o>l?(a.w++,a.pts+=3):o===l?(a.d++,a.pts++):a.l++};for(let a=0;a<e.length;a++)for(let o=0;o<e.length;o++)if(a!==o){let l=zc(e[a],e[o]),c=[hf(l[0],t),hf(l[1],t)];i(e[a],c[0],c[1]),i(e[o],c[1],c[0]),(!a||!o)&&n.push({home:!a,opp:e[a||o].name,gf:c[a?1:0],ga:c[a?0:1]})}for(let a=n.length-1;a>0;a--){let o=Math.floor(t()*(a+1));[n[a],n[o]]=[n[o],n[a]]}let r=[...e].sort((a,o)=>o.pts-a.pts||o.gf-o.ga-(a.gf-a.ga)||o.gf-a.gf);return{me:e[0],pos:r.indexOf(e[0])+1,table:r,games:n}}var kc={Easy:[3,!0],Normal:[1,!0],Hard:[0,!1]};function ff(s,t,e){let n={league:"England",formation:"4-3-3",level:"Normal"},i=null,r=!1,a=()=>qn[n.formation],o=(y,v,E)=>`<button data-set="${y}" data-v="${v}" class="${v===E?"on":""}">${v}</button>`,l=()=>{i={xi:Array(11).fill(null)},s.innerHTML=`<div class="dr two"><section class="card"><h2>Build a team that never loses</h2><p class="lead">Spin the wheel, take one player from the club it lands on, and repeat until your team is full. Then see if it can go unbeaten.</p><h3>League</h3><div class="opts">${["England","Spain","Italy","Germany","All four"].map(y=>o("league",y,n.league)).join("")}</div><h3>Formation</h3><div class="opts">${Object.keys(qn).map(y=>o("formation",y,n.formation)).join("")}</div><h3>Difficulty</h3><div class="opts">${Object.keys(kc).map(y=>o("level",y,n.level)).join("")}</div><p class="sub">${{Easy:"Three re-spins.",Normal:"One re-spin.",Hard:"No re-spins, ratings hidden until the end."}[n.level]}</p><button class="btn big" data-start>Start draft</button></section><section class="card">${d()}</section></div>`,s.querySelectorAll("[data-set]").forEach(y=>y.onclick=()=>{n[y.dataset.set]=y.dataset.v,l()}),s.querySelector("[data-start]").onclick=()=>{i={xi:Array(11).fill(null),respin:kc[n.level][0],show:kc[n.level][1],club:null,used:new Set},x()}},c=()=>n.league==="All four"?Object.keys(t.clubs):t.leagueClubs(n.league),h=()=>a().labels.map((y,v)=>i.xi[v]?-1:v).filter(y=>y>=0),f=y=>h().map(v=>[v,_r(y,a().labels[v])]).filter(v=>v[1]>-9).sort((v,E)=>E[1]-v[1]),u=y=>t.clubs[y].players.filter(v=>!i.used.has(v.id)&&f(v).length),d=()=>`<div class="dp">${a().coords.map(([y,v],E)=>{let M=i.xi[E];return`<div class="${M?"full":""}" style="left:${v}%;top:${96-y*1.12}%"><b>${M?i.show||i.done?M.ovr:"?":a().labels[E]}</b><span>${M?xt(M.name):""}</span></div>`}).join("")}</div>`;async function x(){if(r)return;r=!0;let y=c().filter(S=>u(S).length),v=y[Math.floor(Math.random()*y.length)];g('<div class="reel" aria-live="polite"><span></span></div>');let E=s.querySelector(".reel span");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let S=0;S<16;S++){let R=y[Math.floor(Math.random()*y.length)];if(E.textContent=R,E.style.setProperty("--c",Tn(gn(R))),await new Promise(w=>setTimeout(w,40+S*S*.9)),!E.isConnected){r=!1;return}}i.club=v,r=!1,m()}function g(y){s.innerHTML=`<div class="dr two"><section class="card"><h3>Your XI <small>${11-h().length} of 11</small></h3>${d()}</section><section class="card side">${y}</section></div>`}function m(){let y=i.club,v=Tn(gn(y)),E=u(y);g(`<div class="clb" style="--c:${v};--ct:${Gn(v)}"><h2>${xt(y)}</h2><button data-re ${i.respin?"":"disabled"}>Spin again (${i.respin} left)</button></div><p class="sub">Pick one player. The buttons show where he fits.</p><div class="plist">${E.map(M=>`<div class="pl"><b class="o">${i.show?M.ovr:"?"}</b><div><strong>${xt(M.name)}</strong><small>${M.pos}${M.alt.length?", "+M.alt.join(", "):""} \xB7 ${M.foot==="L"?"left":"right"} foot${i.show?` \xB7 weak foot ${M.wf}/5 \xB7 pace ${M.pos==="GK"?"-":M.face[0]}`:""}${M.styles.length?` \xB7 ${M.styles.slice(0,2).map(S=>xt(S.name)).join(", ")}`:""}</small></div><span>${f(M).slice(0,3).map(([S])=>`<button data-p="${M.id}" data-i="${S}">${a().labels[S]}</button>`).join("")}</span></div>`).join("")}</div>`),s.querySelector("[data-re]").onclick=()=>{i.respin--,x()},s.querySelectorAll("[data-p]").forEach(M=>M.onclick=()=>{let S=t.byId.get(M.dataset.p);i.xi[+M.dataset.i]=S,i.used.add(S.id),h().length?x():p()})}function p(){i.done=!0;let y=cf(i.xi,n.formation);g(`<h2>Your team is ready</h2><div class="kpi"><div><b>${y.att.toFixed(0)}</b>Attack and midfield</div><div><b>${y.def.toFixed(0)}</b>Defence and keeper</div></div><p class="sub">Next: every club in the league plays every other club home and away. Your team replaces the weakest club.</p><button class="btn" data-sim>Play the season</button> <button class="link" data-new>Start again</button>`),s.querySelector("[data-sim]").onclick=()=>_(y),s.querySelector("[data-new]").onclick=l}function _(y){let v=n.league==="All four"?"England":n.league,E=t.leagueClubs(v).map(I=>({name:I,...cf(t.lineup(I,"4-3-3"),"4-3-3")})).sort((I,q)=>q.ovr-I.ovr).slice(0,-1),M=[{name:"Your XI",...y},...E],S=uf(M),R=500,w=Array.from({length:R},()=>uf(M)),b=S.me,C=S.games.length,D=I=>{let q=w.filter(I).length;return q===0?`<${(100/R).toFixed(1)}%`:(100*q/R).toFixed(q<R/20?1:0)+"%"},F=w.map(I=>I.me.pts).sort((I,q)=>I-q),H=i.xi.map((I,q)=>({p:I,w:{GK:0,DEF:.12,MID:.55,FWD:1.5}[a().cats[q]]*(I.a.fin/75)**3})),X=H.reduce((I,q)=>I+q.w,0),O=new Map;for(let I=0;I<b.gf;I++){let q=Math.random()*X,st=H.find(lt=>(q-=lt.w)<=0)||H[10];O.set(st.p,(O.get(st.p)||0)+1)}let et=b.l===0&&b.d===0?"A perfect season. Every game won.":b.l===0?"Unbeaten. The record books will remember this team.":S.pos===1?"Champions.":S.pos<=4?"A Champions League place.":S.pos>M.length-3?"Relegated.":"A mid-table season.";s.innerHTML=`<div class="dr"><section class="card hero2"><div class="rec">${b.w}-${b.d}-${b.l}</div><h2>${et}</h2><p>${b.pts} points, ${S.pos}${["th","st","nd","rd"][S.pos%10<4&&~~(S.pos%100/10)!==1?S.pos%10:0]} place, ${b.gf} scored, ${b.ga} conceded in ${C} games.</p><button class="btn" data-again>Play the season again</button> <button class="link" data-new>New draft</button></section>
    <div class="two"><section class="card"><h3>Is that what this team is worth?</h3><p class="sub">The same season played ${R} times.</p><div class="kpi"><div><b>${F[R/2]}</b>typical points</div><div><b>${F[R*.1]}-${F[R*.9]}</b>usual range</div><div><b>${D(I=>I.pos===1)}</b>win the league</div><div><b>${D(I=>I.me.l===0)}</b>go unbeaten</div><div><b>${D(I=>I.me.w===C)}</b>win all ${C}</div></div><p class="sub">Goals come from squad ratings and chance. A one-point gap between attack and defence changes expected goals by about 5%.</p><h3>Top scorers</h3><ol class="sco">${[...O].sort((I,q)=>q[1]-I[1]).slice(0,5).map(([I,q])=>`<li>${xt(I.name)} <b>${q}</b></li>`).join("")}</ol></section>
    <section class="card"><h3>Final table</h3><div class="tw"><table><thead><tr><th>#</th><th>Club</th><th>W-D-L</th><th>GD</th><th>Pts</th></tr></thead><tbody>${S.table.map((I,q)=>`<tr class="${I===b?"on":""}"><td>${q+1}</td><td>${xt(I.name)}</td><td>${I.w}-${I.d}-${I.l}</td><td>${I.gf-I.ga>0?"+":""}${I.gf-I.ga}</td><td><b>${I.pts}</b></td></tr>`).join("")}</tbody></table></div></section></div>
    <section class="card"><h3>Every game</h3><p class="sub">Choose any fixture to play it as a 3D match. It is a new match, so the score can be different.</p><div class="games">${S.games.map((I,q)=>`<button data-g="${q}" ><span class="wdl ${I.gf>I.ga?"W":I.gf===I.ga?"D":"L"}">${I.gf>I.ga?"W":I.gf===I.ga?"D":"L"}</span><b>${I.gf}-${I.ga}</b><span class="o">${xt(I.opp)} (${I.home?"H":"A"})</span></button>`).join("")}</div></section></div>`,s.querySelector("[data-again]").onclick=()=>_(y),s.querySelector("[data-new]").onclick=l,s.querySelectorAll("[data-g]").forEach(I=>I.onclick=()=>{let q=S.games[+I.dataset.g],st=M.find(Y=>Y.name===q.opp),lt=q.home?zc(y,st):zc(st,y);e({xi:i.xi,formation:n.formation,opp:q.opp,home:q.home,lam:lt})}),s.scrollIntoView({block:"start"})}l()}var mr={c:.345,home:.098,att:.053,def:-.016,gk:-.015},sv=.36,rv={"4-3-3":-.04,"4-2-3-1":.08,"3-4-2-1":.05,"4-4-2":-.03,"3-5-2":-.06},av={"4-3-3":.06,"4-2-3-1":.06,"3-4-2-1":0,"4-4-2":-.13,"3-5-2":.01},Nc=(s,t)=>{let e=s.filter(n=>t(n.slot.cat));return e.reduce((n,i)=>n+i.ovr,0)/e.length};function df(s,t,e,n){let i=(r,a,o,l)=>{let c=mr.c+mr.home*l+mr.att*(Nc(a.players,h=>h==="MID"||h==="FWD")-78)+mr.def*(Nc(o.players,h=>h==="DEF")-78)+mr.gk*(Nc(o.players,h=>h==="GK")-80)+(rv[a.formation]??0)+(av[o.formation]??0);return Math.max(-2.6,Math.min(2.6,(Math.log(r)-c)/sv))};return[i(s,e,n,1),i(t,n,e,0)]}var ja=class extends wn{constructor(){super();let t=new tn;t.deleteAttribute("uv");let e=new fe({side:Ee}),n=new fe,i=new ya(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Tt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Tt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Tt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Tt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Tt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Tt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Tt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new Tt(t,Rs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Tt(t,Rs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let x=new Tt(t,Rs(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);let g=new Tt(t,Rs(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new Tt(t,Rs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Tt(t,Rs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rs(s){let t=new Ae;return t.color.setScalar(s),t}var ov=s=>.8+.52*s-.0156*s*s,Fc=class{async start(){let t=this.r=new hs({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.toneMapping=Qs,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=js,this.el=t.domElement;let e=this.scene=new wn;e.environment=new si(t).fromScene(new ja,.04).texture,e.environmentIntensity=.5,e.add(new ps("#eaf2ff","#8a8f96",.9));let n=this.key=new Ti("#fff4e2",3.1),i=this.rim=new Ti("#dfeaff",2.2);return n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-1.6,right:1.6,top:2.2,bottom:-1}),n.shadow.bias=-6e-4,n.shadow.normalBias=.02,e.add(n,n.target,i,i.target),this.floor=new Tt(new Si(3,48),new ma({opacity:.3})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,e.add(this.floor),this.cam=new we(20,1,.1,40),this.kit=await Dc(t),this}dress(t,e,n){this.m&&(this.scene.remove(this.m.root),this.m.dispose());let i=t.pos==="GK",r=n||gn(t.club),a=i?cr(r,r,0):r,o=za(t,i,a);this.m=this.kit.createPlayer(o,or({...a,boots:o.boots},t.name,e,this.kit.clothAO)),this.scene.add(this.m.root),this.x=0,this.v=0,this.ph=.1,this.hands=i,this.h=(t.h||181)/100;for(let l=0;l<20;l++)this.step(.05,0)}step(t,e){this.v+=(e-this.v)*Math.min(1,t*5),this.x+=this.v*t,this.ph=(this.ph+this.v*t/ov(this.v))%1;let n=this.m;n.root.position.set(this.x,0,0),n.root.rotation.y=Math.PI/2,n.update({x:this.x,z:0,yaw:Math.PI/2,phase:this.ph,speed:this.v,moveYaw:0,look:this.look||0,dt:t})}pose(t,e){this.m.root.position.set(this.x=0,0,0),this.m.v=t;for(let n=0;n<40;n++)this.m.update({phase:e,speed:t,moveYaw:0,look:this.look||0,dt:.05})}draw(t,e,n,{fov:i=20,y:r=.93,fill:a=1.22,sun:o=5}={}){let l=this.r,c=n,h=Math.max(this.h,1.8)*a,f=h/2/Math.tan(i*Math.PI/360),u=this.cam;(this.el.width!==t||this.el.height!==e)&&l.setSize(t,e,!1),u.fov=i,u.aspect=t/e,u.updateProjectionMatrix(),u.position.set(this.x+Math.cos(c)*f,r+.12,Math.sin(c)*f),u.lookAt(this.x,r,0),this.floor.position.set(this.x,.002,0);for(let[d,x,g,m]of[[this.key,.7,o,o>9?2.4:4],[this.rim,Math.PI+.5,3,4]])d.position.set(this.x+Math.cos(c+x)*m,g,Math.sin(c+x)*m),d.target.position.set(this.x,.9,0);l.render(this.scene,u)}},pf=null,Qa=()=>pf||=new Fc().start().catch(s=>{throw pf=null,s});var lv=["Pace","Shooting","Passing","Dribbling","Defending","Physical"],cv=["Diving","Handling","Kicking","Reflexes","Speed","Positioning"],hv={Pace:{acc:"Acceleration",pac:"Sprint speed"},Shooting:{fin:"Finishing",pos:"Movement in the box",shp:"Shot power",lng:"Long shots",pen:"Penalties"},Passing:{pas:"Short passing",lpa:"Long passing",vis:"Vision",crs:"Crossing",crv:"Curve",fk:"Free kicks"},Dribbling:{dri:"Dribbling",ctl:"Ball control",agi:"Agility",bal:"Balance",rea:"Reactions",com:"Composure"},Defending:{tck:"Tackling",int:"Interceptions",awr:"Awareness",hea:"Heading"},Physical:{str:"Strength",sta:"Stamina",jmp:"Jumping",agg:"Aggression"}},uv={Goalkeeping:{gkDiv:"Diving",gkHan:"Handling",gkRef:"Reflexes",gkPos:"Positioning",gkKic:"Kicking"},"With the ball":{pas:"Short passing",lpa:"Long passing",ctl:"Ball control",com:"Composure"},Physical:{acc:"Acceleration",jmp:"Jumping",str:"Strength",rea:"Reactions"}},Cs={GK:"goalkeepers",CB:"centre-backs",LB:"full-backs",RB:"full-backs",LWB:"full-backs",RWB:"full-backs",CDM:"holding midfielders",CM:"central midfielders",CAM:"attacking midfielders",LM:"wide players",RM:"wide players",LW:"wide players",RW:"wide players",ST:"strikers",CF:"strikers"},ki={GK:"Goalkeeper",LB:"Left-back",RB:"Right-back",CB:"Centre-back",LCB:"Left centre-back",RCB:"Right centre-back",LWB:"Left wing-back",RWB:"Right wing-back",CDM:"Holding midfielder",LDM:"Holding midfielder, left",RDM:"Holding midfielder, right",CM:"Central midfielder",LCM:"Central midfielder, left",RCM:"Central midfielder, right",CAM:"Attacking midfielder",LAM:"Attacking midfielder, left",RAM:"Attacking midfielder, right",LM:"Left midfielder",RM:"Right midfielder",LW:"Left winger",RW:"Right winger",ST:"Striker",LS:"Striker, left",RS:"Striker, right",CF:"Second striker"},fv=(s,t)=>[...s.byId.values()].filter(e=>Cs[e.pos]===Cs[t.pos]&&s.clubs[e.club].league===s.clubs[t.club].league);function mf(s,t,e){let n=s.length-1;return n<1?50:Math.round(100*s.filter(i=>e(i)<t).length/n)}function dv(s,t,e){let i=(a,o,l=92)=>{let c=o/6*2*Math.PI-Math.PI/2;return[Math.cos(c)*l*a/100,Math.sin(c)*l*a/100]},r=a=>a.map((o,l)=>i(o,l).map(c=>c.toFixed(1)).join()).join(" ");return`<svg viewBox="-150 -118 300 236" role="img" aria-label="Six main ratings">${[25,50,75,100].map(a=>`<polygon points="${r(Array(6).fill(a))}" class="g"/>`).join("")}${e?`<polygon points="${r(e)}" class="b"/>`:""}<polygon points="${r(t)}" class="a"/>${s.map((a,o)=>{let[l,c]=i(100,o,105);return`<text x="${l.toFixed(1)}" y="${(c+4).toFixed(1)}" text-anchor="${Math.abs(l)<5?"middle":l>0?"start":"end"}">${a}</text>`}).join("")}</svg>`}function gf(s){let t=s.i,e=null,n=.55,i="stand",r=0,a=!0,o=null,l=0,c=null,h=document.createElement("dialog");h.className="ply",document.body.append(h);let f=v=>h.querySelector(v),u=()=>h.close();h.onclose=()=>{a=!1,cancelAnimationFrame(r),h.remove()},h.onclick=v=>{v.target===h&&u()},h.onkeydown=v=>{/SELECT|INPUT/.test(v.target.tagName)||(v.key==="ArrowRight"&&d(1),v.key==="ArrowLeft"&&d(-1))};let d=v=>{t=(t+v+s.list.length)%s.list.length,e=null,g(),_()},x=(v,E)=>`<span role="img" aria-label="${v} out of 5">${"\u2605".repeat(v)}<i>${"\u2605".repeat(5-v)}</i></span>`;function g(v){let{p:E,slot:M,kit:S}=s.list[t],R=S||gn(E.club),w=E.pos==="GK",b=w?uv:hv,C=w?cv:lv,D=fv(s.db,E),F=Y=>D.reduce((mt,W)=>mt+W.a[Y],0)/D.length,H=E.dob?Math.floor((Date.now()-new Date(E.dob))/315576e5):null,X=Tn(R),O=e&&s.db.byId.get(e),et=v?f(".ply-r").scrollTop:0,I=Object.values(b).flatMap(Object.entries).map(([Y,mt])=>({n:mt,v:E.a[Y],b:mf(D,E.a[Y],W=>W.a[Y])})),q=[...I].sort((Y,mt)=>mt.b-Y.b||mt.v-Y.v),st=ka(E),lt=(Y,mt,W,tt)=>{let pt=Y==="skin"||Y==="colour";return`<div class="lk"><span>${W}</span>${Ku[Y].map(rt=>`<button data-look="${mt}" data-v="${rt}" aria-pressed="${st[mt]===rt}" ${pt?`class="sw" style="background:${Sc[rt]}" aria-label="${tt(rt)}"`:""}>${pt?"":tt(rt)}</button>`).join("")}</div>`};h.setAttribute("aria-label",E.full),h.style.cssText=`--c:${X};--ct:${Gn(X)}`,h.innerHTML=`<div class="ply-l"><div class="ply-n" aria-hidden="true">${xt(E.name)}</div><div class="ply-v"><p>Loading him in 3D</p></div>
      <div class="ply-o"><b>${E.ovr}</b><span>${E.pos}</span></div><div class="ply-m">${[["stand","Stand"],["run","Run"],["kick",w?"Goal kick":"Shoot"]].map(([Y,mt])=>`<button data-act="${Y}" aria-pressed="${Y===i}">${mt}</button>`).join("")}<small>Drag to turn him</small></div></div>
    <div class="ply-r" tabindex="-1"><nav><button data-go="-1" aria-label="Previous player">\u2190</button><button data-go="1" aria-label="Next player">\u2192</button><span>${t+1} of ${s.list.length}</span><button data-close aria-label="Close">Close</button></nav>
      <h2>${xt(E.full)}</h2><p class="who">${xt(E.club)}, ${ki[E.pos].toLowerCase()}${M&&!ki[M].startsWith(ki[E.pos])&&!ki[M].endsWith(ki[E.pos].toLowerCase())?`. Plays here as ${ki[M].toLowerCase()}`:""}</p>
      <dl class="facts">${[["Age",H],["Height",E.h&&`${E.h} cm`],["Country",E.nat&&xt(E.nat)],["Strong foot",E.foot==="L"?"Left":"Right"],["Weak foot",x(E.wf)],["Skill moves",x(E.sm)],["Also plays",E.alt.map(Y=>ki[Y]||Y).join(", ")]].filter(Y=>Y[1]).map(([Y,mt])=>`<div><dt>${Y}</dt><dd>${mt}</dd></div>`).join("")}</dl>
      <div class="six6">${C.map((Y,mt)=>`<div><b>${E.face[mt]}</b>${Y}</div>`).join("")}</div>
      <div class="cmp"><div>${dv(C,E.face,O?.face)}</div><div><h3>For the coach</h3><p><b>Use him for:</b> ${q.slice(0,3).map(Y=>Y.n.toLowerCase()).join(", ")}. ${q[0].b>99?`No other ${Cs[E.pos].replace(/s$/,"")} in his league is better at ${q[0].n.toLowerCase()}`:`He is better at ${q[0].n.toLowerCase()} than ${q[0].b}% of the ${Cs[E.pos]} in his league`}.</p><p><b>Be careful with:</b> ${q.slice(-3).reverse().map(Y=>Y.n.toLowerCase()).join(", ")}.</p>
        <label>Compare with <select data-cmp><option value="">Nobody</option>${s.list.filter(Y=>Y.p.pos==="GK"===w&&Y.p!==E).map(Y=>`<option value="${Y.p.id}" ${e===Y.p.id?"selected":""}>${xt(Y.p.name)} (${Y.p.club})</option>`).join("")}</select></label>${s.onSwap?`<label>Swap places with <select data-swap><option value="">Choose a team-mate</option>${s.list.map((Y,mt)=>mt===t||Y.side!==s.list[t].side?"":`<option value="${mt}">${xt(Y.p.name)}, ${Y.slot}</option>`).join("")}</select></label>`:""}</div></div>
      ${E.styles.length?`<h3>Play styles</h3><ul class="psl">${E.styles.map(Y=>`<li class="${Y.plus?"plus":""}"><b>${xt(Y.name)}${Y.plus?"+":""}</b>${xt(Y.text)}</li>`).join("")}</ul>`:""}
      <h3>All ratings</h3><p class="note">The line on each bar is the average of ${D.length} ${Cs[E.pos]} in his league.${O?` The second number is ${xt(O.name)}.`:""}</p>
      <div class="grp">${Object.entries(b).map(([Y,mt])=>`<section><h4>${Y}</h4>${Object.entries(mt).map(([W,tt])=>`<div class="ab" data-tip="Better than ${mf(D,E.a[W],pt=>pt.a[W])}% of ${Cs[E.pos]} in his league"><span>${tt}</span><b>${E.a[W]}</b>${O?`<em class="${O.a[W]>E.a[W]?"up":""}">${O.a[W]}</em>`:""}<div><i style="width:${E.a[W]}%"></i><u style="left:${F(W).toFixed(1)}%"></u></div></div>`).join("")}</section>`).join("")}</div>
      <details ${v?"open":""}><summary>Change how he looks in 3D</summary>${lt("skin",0,"Skin",Y=>"Shade "+Y)}${lt("hair",1,"Hair",Y=>Zu[Y])}${lt("colour",2,"Hair colour",Y=>({k:"Black",d:"Dark brown",m:"Brown",y:"Blond",r:"Red",g:"Grey"})[Y])}${lt("beard",3,"Beard",Y=>["None","Stubble","Full"][+Y])}</details>
      ${E.est?'<p class="note">He is not in the ratings file yet. These numbers are the average for his position at this club.</p>':""}</div>`,f(".ply-r").scrollTop=et,o&&p(),Ui(h,h),h.querySelectorAll("[data-go]").forEach(Y=>Y.onclick=()=>d(+Y.dataset.go)),f("[data-close]").onclick=u,f("[data-cmp]").onchange=Y=>{e=Y.target.value||null,g(),f("[data-cmp]").focus()},s.onSwap&&(f("[data-swap]").onchange=Y=>{let mt=+Y.target.value;u(),s.onSwap(t,mt)}),h.querySelectorAll("[data-act]").forEach(Y=>Y.onclick=()=>{i=Y.dataset.act,h.querySelectorAll("[data-act]").forEach(mt=>mt.setAttribute("aria-pressed",mt===Y)),o&&(o.m.stop(.1),i==="kick"&&m())}),h.querySelectorAll("[data-look]").forEach(Y=>Y.onclick=()=>{let mt=ka(E).split("");mt[+Y.dataset.look]=Y.dataset.v,ju(E.id,mt.join("")),g(!0),_(),s.onLook?.()})}let m=()=>{let v=o.kit.clips.kickD.contact/30;o.m.play("kickD",{from:Math.max(0,v-.55),to:v+.4,rate:.9,fadeIn:.15,hold:.1,fadeOut:.4})};function p(){let v=f(".ply-v");v.replaceChildren(o.el),o.el.style.cssText="",v.onpointerdown=E=>{c={x:E.clientX,t:n},v.setPointerCapture(E.pointerId)},v.onpointermove=E=>{c&&(n=c.t+(E.clientX-c.x)*.01)},v.onpointerup=v.onpointercancel=()=>c=null}function _(){if(!o)return;let{p:v,num:E,kit:M}=s.list[t];o.look=0,o.dress(v,E,M)}let y=v=>{if(!a)return;r=requestAnimationFrame(y);let E=Math.min(.05,(v-(l||v))/1e3);l=v;let M=f(".ply-v"),S=Math.min(devicePixelRatio||1,1.5);o.step(E,i==="run"?6:0),M.clientWidth&&o.draw(Math.round(M.clientWidth*S),Math.round(M.clientHeight*S),n)};return g(),h.showModal(),f(".ply-r").focus({preventScroll:!0}),s.bodies().then(Qa).then(v=>{a&&(o=v,p(),_(),r=requestAnimationFrame(y))}).catch(v=>{console.error(v);let E=f(".ply-v p");E&&(E.textContent="3D is not available in this browser. All his numbers are on the right.")}),h}var xf=new vr(window.TXI_PLAYERS),zi=null;function Hc(){return window.TXI_BODY?Promise.resolve():new Promise((s,t)=>{let e=document.createElement("script");e.src="assets/body3d.js",e.onload=s,e.onerror=()=>t(new Error("The file assets/body3d.js is missing. Keep the assets folder next to index.html.")),document.head.append(e)})}async function pv(s,t,e,n){Bc(),t.innerHTML="",wc(e.clubs[0],e.clubs[1],e.homeKit);let i=e.seed??Math.random()*2**31|0,r=[0,1].map(h=>Jc(e.clubs[h],e.lineups[h],e.formations[h],{style:e.styles?.[h]})),a=Math.log((e.minutes||6)/6),o=df(...e.lam,r[0],r[1]).map(h=>h-a/.36);r[0].edge=o[0],r[1].edge=o[1];let l={...e,home:r[0],away:r[1],seed:i,onExit:()=>{Bc(),n?.()},onEnd:h=>{of(t,h,l),t.scrollIntoView({behavior:"smooth",block:"start"})}},c=zi=new Ja(s,l);try{s.innerHTML='<p class="txg-wait">Loading the 3D match</p>',await Hc(),zi===c&&await c.start()}catch(h){console.error(h),c.dispose(),zi===c&&(zi=null),s.innerHTML=`<p class="txg-wait">${xt(h.message)}</p>`}return c}function Bc(){zi&&(zi.dispose(),zi=null)}var Oc=0;async function mv(s){let t=++Oc;s.forEach(e=>e.canvas.classList.remove("on"));try{await Hc();let e=await Qa();if(t!==Oc||document.querySelector("dialog[open]"))return;for(let[n,{canvas:i,p:r,num:a,kit:o}]of s.entries()){let l=i.clientHeight,c=Math.min(devicePixelRatio||1,1.5),h=Math.round(l*c),f=Math.round(h*.56);if(e.look=n?-.35:.35,e.dress(r,a,o),e.pose(6.5,n?.62:.12),e.draw(f,h,n?.62:-.62,{fill:1.16,y:.9,sun:14}),i.width=f,i.height=h,i.getContext("2d").drawImage(e.el,0,0),i.classList.add("on"),await new Promise(u=>setTimeout(u)),t!==Oc)return}}catch(e){console.warn("No 3D poster:",e.message)}}var gv=s=>gf({db:xf,bodies:Hc,...s});return Tf(xv);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
