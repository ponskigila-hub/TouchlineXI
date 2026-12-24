/* TouchlineXI 3D match. Source: match3d/src. Includes three.js (MIT). */
var TXI=(()=>{var ra=Object.defineProperty;var su=Object.getOwnPropertyDescriptor;var ru=Object.getOwnPropertyNames;var au=Object.prototype.hasOwnProperty;var ou=(s,t)=>{for(var e in t)ra(s,e,{get:t[e],enumerable:!0})},lu=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ru(t))!au.call(s,i)&&i!==e&&ra(s,i,{get:()=>t[i],enumerable:!(n=su(t,i))||n.enumerable});return s};var cu=s=>lu(ra({},"__esModule",{value:!0}),s);var Bg={};ou(Bg,{FORMATIONS:()=>Dn,SHIRT:()=>aa,STYLES:()=>Fs,assign:()=>la,db:()=>Dg,esc:()=>Rt,leave:()=>Fl,mountDraft:()=>Kh,play:()=>Ng,playerCard:()=>kg,tips:()=>Pl});var Dn={"4-3-3":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[46,23],[42,50],[46,77],[70,17],[75,50],[70,83]],labels:["GK","LB","LCB","RCB","RB","LCM","CDM","RCM","LW","ST","RW"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","FWD","FWD","FWD"],links:[[1,5],[2,6],[3,6],[4,7],[5,8],[6,5],[6,7],[6,9],[5,9],[7,9],[7,10]],shotMod:.6,defMod:.1},"4-2-3-1":{coords:[[8,50],[25,14],[22,38],[22,62],[25,86],[39,35],[39,65],[58,17],[59,50],[58,83],[75,50]],labels:["GK","LB","LCB","RCB","RB","LDM","RDM","LAM","CAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,5],[2,5],[3,6],[4,6],[5,6],[5,7],[5,8],[6,8],[6,9],[7,10],[8,10],[9,10]],shotMod:.3,defMod:-.15},"3-4-2-1":{coords:[[8,50],[22,24],[20,50],[22,76],[42,13],[40,38],[40,62],[42,87],[60,33],[60,67],[75,50]],labels:["GK","LCB","CB","RCB","LWB","LCM","RCM","RWB","LAM","RAM","ST"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD"],links:[[1,4],[1,5],[2,5],[2,6],[3,6],[3,7],[4,8],[5,8],[6,9],[7,9],[8,10],[9,10]],shotMod:.4,defMod:-.2},"4-4-2":{coords:[[8,50],[24,14],[22,38],[22,62],[24,86],[46,15],[44,39],[44,61],[46,85],[72,34],[72,66]],labels:["GK","LB","LCB","RCB","RB","LM","LCM","RCM","RM","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,5],[2,6],[3,7],[4,8],[5,9],[6,7],[6,9],[7,10],[8,10],[9,10]],shotMod:.1,defMod:-.25},"3-5-2":{coords:[[8,50],[22,24],[20,50],[22,76],[44,13],[41,34],[37,50],[41,66],[44,87],[72,34],[72,66]],labels:["GK","LCB","CB","RCB","LWB","LCM","CDM","RCM","RWB","LS","RS"],cats:["GK","DEF","DEF","DEF","DEF","MID","MID","MID","MID","FWD","FWD"],links:[[1,4],[2,6],[3,8],[6,5],[6,7],[4,9],[5,9],[7,10],[8,10],[9,10]],shotMod:.2,defMod:-.3}},aa={GK:1,RB:2,RWB:2,LB:3,LWB:3,LCB:5,RCB:4,CB:6,CDM:6,LDM:6,RDM:8,LCM:8,RCM:10,CAM:10,LM:11,RM:7,LW:11,RW:7,LAM:11,RAM:7,ST:9,LS:9,RS:14},$l={GK:"GK",CB:"DEF",LB:"DEF",RB:"DEF",LWB:"DEF",RWB:"DEF",CDM:"MID",CM:"MID",CAM:"MID",LM:"MID",RM:"MID",LW:"FWD",RW:"FWD",ST:"FWD",CF:"FWD"},hu={GK:["GK"],LB:["LB","LWB"],RB:["RB","RWB"],LCB:["CB"],RCB:["CB"],CB:["CB"],LWB:["LWB","LB","LM"],RWB:["RWB","RB","RM"],LCM:["CM","CDM","CAM"],RCM:["CM","CAM","CDM"],CDM:["CDM","CM"],LDM:["CDM","CM"],RDM:["CM","CDM"],CAM:["CAM","CM","CF"],LAM:["LM","LW","CAM"],RAM:["RM","RW","CAM"],LM:["LM","LW"],RM:["RM","RW"],LW:["LW","LM"],RW:["RW","RM"],ST:["ST","CF"],LS:["ST","CF","LW"],RS:["ST","CF","RW"]},Fs={"Finesse Shot":["Bends shots into the corners",{crv:6,fin:2}],"Low Driven Shot":["Hard, low finishes",{fin:3,shp:3}],"Power Shot":["Strikes the ball very hard",{shp:8}],"Chip Shot":["Lifts it over the keeper",{fin:2,com:3}],"Precision Header":["Dangerous in the air",{hea:7}],Acrobatic:["Volleys and awkward finishes",{fin:2,agi:3}],Gamechanger:["Produces the unexpected finish",{fin:3,crv:4,com:3}],"Dead Ball":["Set-piece specialist",{fk:8,crs:2,crv:3}],"Incisive Pass":["Splits defences with through balls",{vis:4,pas:3}],"Pinged Pass":["Fast, accurate ground passes",{pas:4,lpa:2}],"Long Ball Pass":["Accurate over distance",{lpa:7}],"Tiki Taka":["Quick one-touch passing",{pas:4,ctl:2}],"Whipped Pass":["Whips in dangerous crosses",{crs:7}],Inventive:["Creative, disguised passes",{vis:5,crv:2}],Jockey:["Shepherds attackers well",{tck:3,agi:2}],Block:["Gets in the way of shots",{int:4}],Intercept:["Reads and cuts out passes",{int:6}],Anticipate:["Wins the ball standing up",{tck:5}],"Slide Tackle":["Clean, long slide tackles",{tck:4}],"Aerial Fortress":["Dominates aerial duels",{hea:4,jmp:5}],Technical:["Controlled dribbling at speed",{dri:5}],Rapid:["Very fast with the ball",{dri:2,pac:3}],"First Touch":["Kills the ball instantly",{ctl:6}],Trickster:["Beats defenders with skills",{dri:5,agi:2}],"Press Proven":["Keeps the ball under pressure",{com:5,str:2,ctl:2}],"Quick Step":["Explosive first yards",{acc:6}],Relentless:["Does not tire",{sta:8}],"Long Throw":["Launches throw-ins",{}],Bruiser:["Wins physical duels",{str:6}],Enforcer:["Strong shoulder-to-shoulder",{str:5,tck:2}],"Far Throw":["Starts attacks with long throws",{gkKic:4}],Footwork:["Saves with the feet",{gkRef:4}],"Cross Claimer":["Comes for crosses",{gkPos:5}],"Rush Out":["Quick off the line",{gkPos:3,acc:4}],"Far Reach":["Reaches the far corners",{gkDiv:5}],Deflector:["Pushes shots to safety",{gkDiv:2,gkRef:3}]};function oa(s){return s?s.split(",").map(t=>t.trim()).filter(Boolean).map(t=>{let e=t.endsWith("+"),n=e?t.slice(0,-1).trim():t;return{name:n,plus:e,text:(Fs[n]||["Special ability"])[0]}}):[]}var Ns=class{constructor(t){this.cols=t.cols,this.xi=t.xi,this.clubs={},this.byId=new Map;for(let[e,n]of Object.entries(t.clubs)){let i=n.players.map(r=>{let a={id:r[0],name:r[1],full:r[2],pos:r[3],alt:r[4]?r[4].split(" "):[],nat:r[5],foot:r[6],wf:r[7],sm:r[8],dob:r[9],h:r[10],styles:oa(r[11]),look:r[12],ovr:r[13],face:r[14],a:Object.fromEntries(t.cols.map((o,l)=>[o,r[15][l]])),est:!!r[16],club:e,cat:$l[r[3]]||"MID"};return this.byId.set(a.id,a),a});this.clubs[e]={name:e,league:n.league,players:i}}}leagueClubs(t){return Object.values(this.clubs).filter(e=>e.league===t).map(e=>e.name).sort()}lineup(t,e){let n=this.clubs[t],i=this.xi[t],r=i&&i.length===11?i.map(a=>this.byId.get(a)):n.players;return la(r,e)}};function zs(s,t){let e=hu[t],n=e.indexOf(s.pos);if(t==="GK")return s.pos==="GK"?0:-60;if(s.pos==="GK")return-60;let i,r=s.alt.findIndex(a=>e.includes(a));if(n===0)i=0;else if(n>0)i=-1.5*n;else if(r>=0)i=-2.5;else{let a=$l[e[0]];i=-8-7*Math.abs(["DEF","MID","FWD"].indexOf(a)-["DEF","MID","FWD"].indexOf(s.cat))}return/^L/.test(t)&&s.foot==="L"&&(i+=t==="LW"?.2:.8),/^R/.test(t)&&s.foot==="R"&&(i+=t==="RW"?.2:.8),i}function la(s,t){let e=Dn[t].labels,n=[],i=new Set,r=(a,o)=>a.ovr+zs(a,e[o])*1.6;e.forEach((a,o)=>{let l=null;for(let c of s)!i.has(c)&&(!l||r(c,o)>r(l,o))&&(l=c);i.add(l),n.push(l)});for(let a=!0,o=0;a&&o<60;o++){a=!1;for(let l=0;l<11;l++){for(let c=l+1;c<11;c++)r(n[c],l)+r(n[l],c)>r(n[l],l)+r(n[c],c)+1e-6&&([n[l],n[c]]=[n[c],n[l]],a=!0);for(let c of s)!n.includes(c)&&r(c,l)>r(n[l],l)+1e-6&&(n[l]=c,a=!0)}}return n}function uu(s){let t={...s.a};for(let e of s.styles){let n=(Fs[e.name]||[0,{}])[1];for(let i in n)t[i]=Math.min(99,t[i]+n[i]*(e.plus?1.6:1))}return t}function Xl(s,t,e,n={}){let i=Dn[e],r=new Set;return{name:s,formation:e,style:n.style,edge:n.edge||0,players:t.map((a,o)=>{let l=aa[i.labels[o]];for(;r.has(l);)l++;return r.add(l),{id:a.id,name:a.name,full:a.full,num:l,pos:a.pos,cat:a.cat,foot:a.foot,wf:a.wf,h:a.h||181,ovr:a.ovr,look:a.look,src:a,a:uu(a),slot:{px:i.coords[o][0],py:i.coords[o][1],cat:i.cats[o],label:i.labels[o]}}})}}var fu=0,ql=1,du=2;var rh=1,sl=2,wn=3,Vn=0,Te=1,de=2,Bn=0,Di=1,Yl=2,Zl=3,Kl=4,pu=5,ei=100,mu=101,gu=102,xu=103,vu=104,_u=200,yu=201,Mu=202,bu=203,Va=204,Ga=205,Su=206,wu=207,Eu=208,Tu=209,Au=210,Ru=211,Cu=212,Iu=213,Pu=214,Wa=0,$a=1,Xa=2,zi=3,qa=4,Ya=5,Za=6,Ka=7,rl=0,Lu=1,Du=2,Hn=0,Uu=1,Nu=2,Fu=3,al=4,zu=5,Ou=6,ku=7,Jl="attached",ol="detached",ah=300,Oi=301,ki=302,Ja=303,ja=304,kr=306,ms=1e3,si=1001,Qa=1002,ke=1003,Bu=1004;var Os=1005;var un=1006,ca=1007;var ri=1008;var Rn=1009,oh=1010,lh=1011,gs=1012,ll=1013,ai=1014,en=1015,Ss=1016,cl=1017,hl=1018,Bi=1020,ch=35902,hh=1021,uh=1022,$e=1023,fh=1024,dh=1025,Ui=1026,Hi=1027,ul=1028,fl=1029,ph=1030,dl=1031;var pl=1033,lr=33776,cr=33777,hr=33778,ur=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37808,lo=37809,co=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,xo=37817,vo=37818,_o=37819,yo=37820,Mo=37821,fr=36492,bo=36494,So=36495,mh=36283,wo=36284,Eo=36285,To=36286;var dr=2300,Ao=2301,ha=2302,jl=2400,Ql=2401,tc=2402;var Hu=3200,Vu=3201;var ml=0,Gu=1,hn="",ve="srgb",Yi="srgb-linear",Br="linear",ne="srgb";var xi=7680;var ec=519,Wu=512,$u=513,Xu=514,gh=515,qu=516,Yu=517,Zu=518,Ku=519,nc=35044;var ic="300 es",Tn=2e3,pr=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,Ro=180/Math.PI;function Zi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[s&255]+we[s>>8&255]+we[s>>16&255]+we[s>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function Ju(s,t){return(s%t+t)%t}function fa(s,t,e){return(1-e)*s+e*t}function rs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function De(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],_=i[4],v=i[7],A=i[2],E=i[5],b=i[8];return r[0]=a*x+o*y+l*A,r[3]=a*m+o*_+l*E,r[6]=a*p+o*v+l*b,r[1]=c*x+h*y+u*A,r[4]=c*m+h*_+u*E,r[7]=c*p+h*v+u*b,r[2]=f*x+d*y+g*A,r[5]=f*m+d*_+g*E,r[8]=f*p+d*v+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},da=new Nt;function xh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function xs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ju(){let s=xs("canvas");return s.style.display="block",s}var sc={};function fs(s){s in sc||(sc[s]=!0,console.warn(s))}function Qu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function tf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ef(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?Br:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function An(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ni(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rc=[.64,.33,.3,.6,.15,.06],ac=[.2126,.7152,.0722],oc=[.3127,.329],lc=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Yi]:{primaries:rc,whitePoint:oc,transfer:Br,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:ac,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:rc,whitePoint:oc,transfer:ne,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:ac,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}});var vi,Co=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=xs("canvas")),vi.width=t.width,vi.height=t.height;let n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nf=0,mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(pa(i[a].image)):r.push(pa(i[a]))}else r=pa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function pa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sf=0,Pe=class s extends Gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=si,i=si,r=un,a=ri,o=$e,l=Rn,c=s.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Zi(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=ah;Pe.DEFAULT_ANISOTROPY=1;var ie=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,A=(p+1)/2,E=(h+f)/4,b=(u+x)/4,C=(g+m)/4;return _>v&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=E/n,r=b/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=C/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=b/r,i=C/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends Gn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Pe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),E=Math.atan2(A,p*y);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}let v=o*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new D,hc=new nn,dn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(r,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Bs.subVectors(this.max,as),_i.subVectors(t.a,as),yi.subVectors(t.b,as),Mi.subVectors(t.c,as),Un.subVectors(yi,_i),Nn.subVectors(Mi,yi),Yn.subVectors(_i,Mi);let e=[0,-Un.z,Un.y,0,-Nn.z,Nn.y,0,-Yn.z,Yn.y,Un.z,0,-Un.x,Nn.z,0,-Nn.x,Yn.z,0,-Yn.x,-Un.y,Un.x,0,-Nn.y,Nn.x,0,-Yn.y,Yn.x,0];return!ga(e,_i,yi,Mi,Bs)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,_i,yi,Mi,Bs))?!1:(Hs.crossVectors(Un,Nn),e=[Hs.x,Hs.y,Hs.z],ga(e,_i,yi,Mi,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_n=[new D,new D,new D,new D,new D,new D,new D,new D],je=new D,ks=new dn,_i=new D,yi=new D,Mi=new D,Un=new D,Nn=new D,Yn=new D,as=new D,Bs=new D,Hs=new D,Zn=new D;function ga(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Zn.fromArray(s,r);let o=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),l=t.dot(Zn),c=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rf=new dn,os=new D,xa=new D,Xe=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);let e=os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(xa)),this.expandByPoint(os.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},yn=new D,va=new D,Vs=new D,Fn=new D,_a=new D,Gs=new D,ya=new D,xr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){va.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(va);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vs),o=Fn.dot(this.direction),l=-Fn.dot(Vs),c=Fn.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(va).addScaledVector(Vs,f),d}intersectSphere(t,e){yn.subVectors(t.center,this.origin);let n=yn.dot(this.direction),i=yn.dot(yn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,i,r){_a.subVectors(e,t),Gs.subVectors(n,t),ya.crossVectors(_a,Gs);let a=this.direction.dot(ya),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,t);let l=o*this.direction.dot(Gs.crossVectors(Fn,Gs));if(l<0)return null;let c=o*this.direction.dot(_a.cross(Fn));if(c<0||l+c>a)return null;let h=-o*Fn.dot(ya);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),a=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,n){let i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),zn.crossVectors(n,ze),zn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),zn.crossVectors(n,ze)),zn.normalize(),Ws.crossVectors(ze,zn),i[0]=zn.x,i[4]=Ws.x,i[8]=ze.x,i[1]=zn.y,i[5]=Ws.y,i[9]=ze.y,i[2]=zn.z,i[6]=Ws.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],A=n[15],E=i[0],b=i[4],C=i[8],w=i[12],M=i[1],I=i[5],z=i[9],O=i[13],G=i[2],Y=i[6],V=i[10],j=i[14],P=i[3],q=i[7],nt=i[11],ut=i[15];return r[0]=a*E+o*M+l*G+c*P,r[4]=a*b+o*I+l*Y+c*q,r[8]=a*C+o*z+l*V+c*nt,r[12]=a*w+o*O+l*j+c*ut,r[1]=h*E+u*M+f*G+d*P,r[5]=h*b+u*I+f*Y+d*q,r[9]=h*C+u*z+f*V+d*nt,r[13]=h*w+u*O+f*j+d*ut,r[2]=g*E+x*M+m*G+p*P,r[6]=g*b+x*I+m*Y+p*q,r[10]=g*C+x*z+m*V+p*nt,r[14]=g*w+x*O+m*j+p*ut,r[3]=y*E+_*M+v*G+A*P,r[7]=y*b+_*I+v*Y+A*q,r[11]=y*C+_*z+v*V+A*nt,r[15]=y*w+_*O+v*j+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,_=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,v=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,A=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,E=e*y+n*_+i*v+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return t[0]=y*b,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*b,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*b,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*b,t[4]=_*b,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*b,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*b,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*b,t[8]=v*b,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*b,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*b,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*b,t[12]=A*b,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*b,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*b,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,_=l*h,v=l*u,A=n.x,E=n.y,b=n.z;return i[0]=(1-(x+p))*A,i[1]=(d+v)*A,i[2]=(g-_)*A,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(f+p))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+_)*b,i[9]=(m-y)*b,i[10]=(1-(f+x))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=bi.set(i[0],i[1],i[2]).length(),a=bi.set(i[4],i[5],i[6]).length(),o=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Qe.copy(this);let c=1/r,h=1/a,u=1/o;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,e.setFromRotationMatrix(Qe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Tn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(o===Tn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Tn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*c,d=(n+i)*h,g,x;if(o===Tn)g=(a+r)*u,x=-2*u;else if(o===pr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bi=new D,Qe=new kt,af=new D(0,0,0),of=new D(1,1,1),zn=new D,Ws=new D,ze=new D,uc=new kt,fc=new nn,sn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fc.setFromEuler(this),this.setFromQuaternion(fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lf=0,dc=new D,Si=new nn,Mn=new kt,$s=new D,ls=new D,cf=new D,hf=new nn,pc=new D(1,0,0),mc=new D(0,1,0),gc=new D(0,0,1),xc={type:"added"},uf={type:"removed"},wi={type:"childadded",child:null},Ma={type:"childremoved",child:null},Ae=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new sn,n=new nn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new Nt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(pc,t)}rotateY(t){return this.rotateOnAxis(mc,t)}rotateZ(t){return this.rotateOnAxis(gc,t)}translateOnAxis(t,e){return dc.copy(t).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pc,t)}translateY(t){return this.translateOnAxis(mc,t)}translateZ(t){return this.translateOnAxis(gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(ls,$s,this.up):Mn.lookAt($s,ls,this.up),this.quaternion.setFromRotationMatrix(Mn),i&&(Mn.extractRotation(i.matrixWorld),Si.setFromRotationMatrix(Mn),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xc),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xc),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ae.DEFAULT_UP=new D(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new D,bn=new D,ba=new D,Sn=new D,Ei=new D,Ti=new D,vc=new D,Sa=new D,wa=new D,Ea=new D,Ta=new ie,Aa=new ie,Ra=new ie,ni=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),tn.subVectors(t,e),i.cross(tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){tn.subVectors(i,e),bn.subVectors(n,e),ba.subVectors(t,e);let a=tn.dot(tn),o=tn.dot(bn),l=tn.dot(ba),c=bn.dot(bn),h=bn.dot(ba),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ta,r.x),a.addScaledVector(Aa,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(t,e,n,i){return tn.subVectors(n,e),bn.subVectors(t,e),tn.cross(bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),tn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ei.subVectors(i,n),Ti.subVectors(r,n),Sa.subVectors(t,n);let l=Ei.dot(Sa),c=Ti.dot(Sa);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,i);let h=Ei.dot(wa),u=Ti.dot(wa);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ei,a);Ea.subVectors(t,r);let d=Ei.dot(Ea),g=Ti.dot(Ea);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ti,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return vc.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(vc,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Ei,a).addScaledVector(Ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=Ju(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ca(a,r,t+1/3),this.g=Ca(a,r,t),this.b=Ca(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Yt.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Ue(Ee.r*255,0,255))*65536+Math.round(Ue(Ee.g*255,0,255))*256+Math.round(Ue(Ee.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ee.copy(this),e);let n=Ee.r,i=Ee.g,r=Ee.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=ve){Yt.fromWorkingColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,i=Ee.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Xs);let n=fa(On.h,Xs.h,e),i=fa(On.s,Xs.s,e),r=fa(On.l,Xs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new Et;Et.NAMES=vh;var ff=0,Wn=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Zi(),this.name="",this.blending=Di,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qe=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new D,qs=new Ot,ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}};var _r=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},df=0,We=new kt,Ia=new Ae,Ai=new D,Oe=new dn,cs=new dn,Me=new D,be=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xh(t)?yr:_r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Oe.min,cs.min),Oe.expandByPoint(Me),Me.addVectors(Oe.max,cs.max),Oe.expandByPoint(Me)):(Oe.expandByPoint(cs.min),Oe.expandByPoint(cs.max))}Oe.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(t,c),Me.add(Ai)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;let c=new D,h=new D,u=new D,f=new Ot,d=new Ot,g=new Ot,x=new D,m=new D;function p(C,w,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(x),o[w].add(x),o[M].add(x),l[C].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){let M=y[C],I=M.start,z=M.count;for(let O=I,G=I+z;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new D,v=new D,A=new D,E=new D;function b(C){A.fromBufferAttribute(i,C),E.copy(A);let w=o[C];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(E,w);let I=v.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,w=y.length;C<w;++C){let M=y[C],I=M.start,z=M.count;for(let O=I,G=I+z;O<G;O+=3)b(t.getX(O+0)),b(t.getX(O+1)),b(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_c=new kt,Kn=new xr,Ys=new Xe,yc=new D,Zs=new D,Ks=new D,Js=new D,Pa=new D,js=new D,Mc=new D,Qs=new D,Ht=class extends Ae{constructor(t=new be,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Pa.fromBufferAttribute(u,t),a?js.addScaledVector(Pa,h):js.addScaledVector(Pa.sub(e),h))}e.add(js)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(Ys.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Ys,yc)===null||Kn.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(_c.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(_c),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=_;v<A;v+=3){let E=o.getX(v),b=o.getX(v+1),C=o.getX(v+2);i=tr(this,p,t,n,c,h,u,E,b,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);i=tr(this,a,t,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=_;v<A;v+=3){let E=v,b=v+1,C=v+2;i=tr(this,p,t,n,c,h,u,E,b,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;i=tr(this,a,t,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function pf(s,t,e,n,i,r,a,o){let l;if(t.side===Te?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Vn,o),l===null)return null;Qs.copy(o),Qs.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qs);return c<e.near||c>e.far?null:{distance:c,point:Qs.clone(),object:s}}function tr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Zs),s.getVertexPosition(l,Ks),s.getVertexPosition(c,Js);let h=pf(s,t,e,n,Zs,Ks,Js,Mc);if(h){let u=new D;ni.getBarycoord(Mc,Zs,Ks,Js,u),i&&(h.uv=ni.getInterpolatedAttribute(i,o,l,c,u,new Ot)),r&&(h.uv1=ni.getInterpolatedAttribute(r,o,l,c,u,new Ot)),a&&(h.normal=ni.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};ni.getNormal(Zs,Ks,Js,f.normal),h.face=f,h.barycoord=u}return h}var pn=class s extends be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,m,p,y,_,v,A,E,b,C,w){let M=v/b,I=A/C,z=v/2,O=A/2,G=E/2,Y=b+1,V=C+1,j=0,P=0,q=new D;for(let nt=0;nt<V;nt++){let ut=nt*I-O;for(let Ct=0;Ct<Y;Ct++){let Vt=Ct*M-z;q[x]=Vt*y,q[m]=ut*_,q[p]=G,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ct/b),u.push(1-nt/C),j+=1}}for(let nt=0;nt<C;nt++)for(let ut=0;ut<b;ut++){let Ct=f+ut+Y*nt,Vt=f+ut+Y*(nt+1),$=f+(ut+1)+Y*(nt+1),Q=f+(ut+1)+Y*nt;l.push(Ct,Vt,Q),l.push(Vt,$,Q),P+=6}o.addGroup(d,P,w),d+=P,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ce(s){let t={};for(let e=0;e<s.length;e++){let n=Vi(s[e]);for(let i in n)t[i]=n[i]}return t}function mf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _h(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var gf={clone:Vi,merge:Ce},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Wn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Mr=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Tn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kn=new D,bc=new Ot,Sc=new Ot,Ie=class extends Mr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Sc),e.subVectors(Sc,bc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ua*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ri=-90,Ci=1,Lo=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ie(Ri,Ci,t,e);i.layers=this.layers,this.add(i);let r=new Ie(Ri,Ci,t,e);r.layers=this.layers,this.add(r);let a=new Ie(Ri,Ci,t,e);a.layers=this.layers,this.add(a);let o=new Ie(Ri,Ci,t,e);o.layers=this.layers,this.add(o);let l=new Ie(Ri,Ci,t,e);l.layers=this.layers,this.add(l);let c=new Ie(Ri,Ci,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},br=class extends Pe{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Oi,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Do=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new br(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:Bn});r.uniforms.tEquirect.value=e;let a=new Ht(i,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=un),new Lo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},La=new D,_f=new D,yf=new Nt,En=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=La.subVectors(n,e).cross(_f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yf.getNormalMatrix(t),i=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new Xe,er=new D,vs=class{constructor(t=new En,e=new En,n=new En,i=new En,r=new En,a=new En){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],_=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+a,f+h,m+g,v+y).normalize(),n[3].setComponents(l-a,f-h,m-g,v-y).normalize(),n[4].setComponents(l-o,f-u,m-x,v-_).normalize(),e===Tn)n[5].setComponents(l+o,f+u,m+x,v+_).normalize();else if(e===pr)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(er.x=i.normal.x>0?t.max.x:t.min.x,er.y=i.normal.y>0?t.max.y:t.min.y,er.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Be=class s extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let _=y+c*p,v=y+c*(p+1),A=y+1+c*(p+1),E=y+1+c*p;d.push(_,v,E),d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cd=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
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
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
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
#endif`,yd=`struct PhysicalMaterial {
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
}`,Md=`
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wd=`#ifdef USE_NORMALMAP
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
#endif`,$d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ap=`float getShadowMask() {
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
}`,op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
}`,Cp=`#define DISTANCE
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
}`,Ip=`#define DISTANCE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`uniform float scale;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Fp=`uniform vec3 diffuse;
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
}`,zp=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,kp=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Vp=`#define NORMAL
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
}`,Gp=`#define PHONG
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
}`,Wp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define TOON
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
}`,Yp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,Qp=`uniform float rotation;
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
}`,tm=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:bf,alphahash_pars_fragment:Sf,alphamap_fragment:wf,alphamap_pars_fragment:Ef,alphatest_fragment:Tf,alphatest_pars_fragment:Af,aomap_fragment:Rf,aomap_pars_fragment:Cf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Uf,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Bf,color_fragment:Hf,color_pars_fragment:Vf,color_pars_vertex:Gf,color_vertex:Wf,common:$f,cube_uv_reflection_fragment:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Yf,displacementmap_vertex:Zf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Jf,colorspace_fragment:jf,colorspace_pars_fragment:Qf,envmap_fragment:td,envmap_common_pars_fragment:ed,envmap_pars_fragment:nd,envmap_pars_vertex:id,envmap_physical_pars_fragment:pd,envmap_vertex:sd,fog_vertex:rd,fog_pars_vertex:ad,fog_fragment:od,fog_pars_fragment:ld,gradientmap_pars_fragment:cd,lightmap_pars_fragment:hd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:fd,lights_pars_begin:dd,lights_toon_fragment:md,lights_toon_pars_fragment:gd,lights_phong_fragment:xd,lights_phong_pars_fragment:vd,lights_physical_fragment:_d,lights_physical_pars_fragment:yd,lights_fragment_begin:Md,lights_fragment_maps:bd,lights_fragment_end:Sd,logdepthbuf_fragment:wd,logdepthbuf_pars_fragment:Ed,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:Ad,map_fragment:Rd,map_pars_fragment:Cd,map_particle_fragment:Id,map_particle_pars_fragment:Pd,metalnessmap_fragment:Ld,metalnessmap_pars_fragment:Dd,morphinstance_vertex:Ud,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:zd,morphtarget_vertex:Od,normal_fragment_begin:kd,normal_fragment_maps:Bd,normal_pars_fragment:Hd,normal_pars_vertex:Vd,normal_vertex:Gd,normalmap_pars_fragment:Wd,clearcoat_normal_fragment_begin:$d,clearcoat_normal_fragment_maps:Xd,clearcoat_pars_fragment:qd,iridescence_pars_fragment:Yd,opaque_fragment:Zd,packing:Kd,premultiplied_alpha_fragment:Jd,project_vertex:jd,dithering_fragment:Qd,dithering_pars_fragment:tp,roughnessmap_fragment:ep,roughnessmap_pars_fragment:np,shadowmap_pars_fragment:ip,shadowmap_pars_vertex:sp,shadowmap_vertex:rp,shadowmask_pars_fragment:ap,skinbase_vertex:op,skinning_pars_vertex:lp,skinning_vertex:cp,skinnormal_vertex:hp,specularmap_fragment:up,specularmap_pars_fragment:fp,tonemapping_fragment:dp,tonemapping_pars_fragment:pp,transmission_fragment:mp,transmission_pars_fragment:gp,uv_pars_fragment:xp,uv_pars_vertex:vp,uv_vertex:_p,worldpos_vertex:yp,background_vert:Mp,background_frag:bp,backgroundCube_vert:Sp,backgroundCube_frag:wp,cube_vert:Ep,cube_frag:Tp,depth_vert:Ap,depth_frag:Rp,distanceRGBA_vert:Cp,distanceRGBA_frag:Ip,equirect_vert:Pp,equirect_frag:Lp,linedashed_vert:Dp,linedashed_frag:Up,meshbasic_vert:Np,meshbasic_frag:Fp,meshlambert_vert:zp,meshlambert_frag:Op,meshmatcap_vert:kp,meshmatcap_frag:Bp,meshnormal_vert:Hp,meshnormal_frag:Vp,meshphong_vert:Gp,meshphong_frag:Wp,meshphysical_vert:$p,meshphysical_frag:Xp,meshtoon_vert:qp,meshtoon_frag:Yp,points_vert:Zp,points_frag:Kp,shadow_vert:Jp,shadow_frag:jp,sprite_vert:Qp,sprite_frag:tm},it={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},cn={basic:{uniforms:Ce([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ce([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Et(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ce([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ce([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ce([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Et(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ce([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ce([it.points,it.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ce([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ce([it.common,it.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ce([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ce([it.sprite,it.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ce([it.common,it.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ce([it.lights,it.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};cn.physical={uniforms:Ce([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var nr={r:0,b:0,g:0},jn=new sn,em=new kt;function nm(s,t,e,n,i,r,a){let o=new Et(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=g(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),_=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===kr)?(h===void 0&&(h=new Ht(new pn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Vi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),jn.copy(_.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(jn)),h.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ne,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ht(new Be(2,2),new Ye({name:"BackgroundMaterial",uniforms:Vi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(nr,_h(s)),n.buffers.color.setClear(nr.r,nr.g,nr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m}}function im(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(M,I,z,O,G){let Y=!1,V=u(O,z,I);r!==V&&(r=V,c(r.object)),Y=d(M,O,z,G),Y&&g(M,O,z,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(M,I,z,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,z){let O=z.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Y=G[I.id];Y===void 0&&(Y={},G[I.id]=Y);let V=Y[O];return V===void 0&&(V=f(l()),Y[O]=V),V}function f(M){let I=[],z=[],O=[];for(let G=0;G<e;G++)I[G]=0,z[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,I,z,O){let G=r.attributes,Y=I.attributes,V=0,j=z.getAttributes();for(let P in j)if(j[P].location>=0){let nt=G[P],ut=Y[P];if(ut===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),nt===void 0||nt.attribute!==ut||ut&&nt.data!==ut.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(M,I,z,O){let G={},Y=I.attributes,V=0,j=z.getAttributes();for(let P in j)if(j[P].location>=0){let nt=Y[P];nt===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));let ut={};ut.attribute=nt,nt&&nt.data&&(ut.data=nt.data),G[P]=ut,V++}r.attributes=G,r.attributesNum=V,r.index=O}function x(){let M=r.newAttributes;for(let I=0,z=M.length;I<z;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let z=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;z[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),G[M]!==I&&(s.vertexAttribDivisor(M,I),G[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let z=0,O=I.length;z<O;z++)I[z]!==M[z]&&(s.disableVertexAttribArray(z),I[z]=0)}function _(M,I,z,O,G,Y,V){V===!0?s.vertexAttribIPointer(M,I,z,G,Y):s.vertexAttribPointer(M,I,z,O,G,Y)}function v(M,I,z,O){x();let G=O.attributes,Y=z.getAttributes(),V=I.defaultAttributeValues;for(let j in Y){let P=Y[j];if(P.location>=0){let q=G[j];if(q===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let nt=q.normalized,ut=q.itemSize,Ct=t.get(q);if(Ct===void 0)continue;let Vt=Ct.buffer,$=Ct.type,Q=Ct.bytesPerElement,mt=$===s.INT||$===s.UNSIGNED_INT||q.gpuType===ll;if(q.isInterleavedBufferAttribute){let st=q.data,At=st.stride,Lt=q.offset;if(st.isInstancedInterleavedBuffer){for(let Bt=0;Bt<P.locationSize;Bt++)p(P.location+Bt,st.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Bt=0;Bt<P.locationSize;Bt++)m(P.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let Bt=0;Bt<P.locationSize;Bt++)_(P.location+Bt,ut/P.locationSize,$,nt,At*Q,(Lt+ut/P.locationSize*Bt)*Q,mt)}else{if(q.isInstancedBufferAttribute){for(let st=0;st<P.locationSize;st++)p(P.location+st,q.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let st=0;st<P.locationSize;st++)m(P.location+st);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let st=0;st<P.locationSize;st++)_(P.location+st,ut/P.locationSize,$,nt,ut*Q,ut/P.locationSize*st*Q,mt)}}else if(V!==void 0){let nt=V[j];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(P.location,nt);break;case 3:s.vertexAttrib3fv(P.location,nt);break;case 4:s.vertexAttrib4fv(P.location,nt);break;default:s.vertexAttrib1fv(P.location,nt)}}}}y()}function A(){C();for(let M in n){let I=n[M];for(let z in I){let O=I[z];for(let G in O)h(O[G].object),delete O[G];delete I[z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let z in I){let O=I[z];for(let G in O)h(O[G].object),delete O[G];delete I[z]}delete n[M.id]}function b(M){for(let I in n){let z=n[I];if(z[M.id]===void 0)continue;let O=z[M.id];for(let G in O)h(O[G].object),delete O[G];delete z[M.id]}}function C(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function sm(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(b){return!(b!==$e&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let C=b===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Rn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==en&&!C)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function am(s){let t=this,e=null,n=0,i=!1,r=!1,a=new En,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,d);for(let A=0;A!==_;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function om(s){let t=new WeakMap;function e(a,o){return o===Ja?a.mapping=Oi:o===ja&&(a.mapping=ki),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ja||o===ja)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Do(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Sr=class extends Mr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Li=4,wc=[.125,.215,.35,.446,.526,.582],ii=20,Da=new Sr,Ec=new Et,Ua=null,Na=0,Fa=0,za=!1,ti=(1+Math.sqrt(5))/2,Ii=1/ti,Tc=[new D(-ti,Ii,0),new D(ti,Ii,0),new D(-Ii,0,ti),new D(Ii,0,ti),new D(0,ti,-Ii),new D(0,ti,Ii),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Gi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=za,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Ss,format:$e,colorSpace:Yi,depthBuffer:!1},i=Ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(r)),this._blurMaterial=cm(r,t,e)}return i}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,i){let o=new Ie(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ec),h.toneMapping=Hn,h.autoClear=!1;let d=new qe({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),g=new Ht(new pn,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Ec),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;ir(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Oi||t.mapping===ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rc());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tc[(i-r-1)%Tc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ii-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ii;m>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ii}`);let p=[],y=0;for(let b=0;b<ii;++b){let C=b/x,w=Math.exp(-C*C/2);p.push(w),b===0?y+=w:b<m&&(y+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[i],A=3*v*(i>_-Li?i-_+Li:0),E=4*(this._cubeSize-v);ir(e,A,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Da)}};function lm(s){let t=[],e=[],n=[],i=s,r=s-Li+1+wc.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Li?l=wc[a-s+Li-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let b=E%3*2/3-1,C=E>2?0:-1,w=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];y.set(w,x*g*E),_.set(f,m*g*E);let M=[E,E,E,E,E,E];v.set(M,p*g*E)}let A=new be;A.setAttribute("position",new ge(y,x)),A.setAttribute("uv",new ge(_,m)),A.setAttribute("faceIndex",new ge(v,p)),t.push(A),i>Li&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ac(s,t,e){let n=new Cn(s,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function cm(s,t,e){let n=new Float32Array(ii),i=new D(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Rc(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Cc(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function hm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ja||l===ja,h=l===Oi||l===ki;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Gi(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Gi(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function um(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function fm(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let A=y[_+0],E=y[_+1],b=y[_+2];f.push(A,E,E,b,b,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let A=_+0,E=_+1,b=_+2;f.push(A,E,E,b,b,A)}}else return;let m=new(xh(f)?yr:_r)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dm(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function mm(s,t,e){let n=new WeakMap,i=new ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*A*4*u),b=new gr(E,v,A,u);b.type=en,b.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let I=m[M],z=p[M],O=y[M],G=v*A*4*M;for(let Y=0;Y<I.count;Y++){let V=Y*C;d===!0&&(i.fromBufferAttribute(I,Y),E[G+V+0]=i.x,E[G+V+1]=i.y,E[G+V+2]=i.z,E[G+V+3]=0),g===!0&&(i.fromBufferAttribute(z,Y),E[G+V+4]=i.x,E[G+V+5]=i.y,E[G+V+6]=i.z,E[G+V+7]=0),x===!0&&(i.fromBufferAttribute(O,Y),E[G+V+8]=i.x,E[G+V+9]=i.y,E[G+V+10]=i.z,E[G+V+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:b,size:new Ot(v,A)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function gm(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var wr=class extends Pe{constructor(t,e,n,i,r,a,o,l,c,h=Ui){if(h!==Ui&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=ai),n===void 0&&h===Hi&&(n=Bi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ke,this.minFilter=l!==void 0?l:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mh=new Pe,Ic=new wr(1,1),bh=new gr,Sh=new Po,wh=new br,Pc=[],Lc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Nc=new Float32Array(4);function Ki(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Pc[i];if(r===void 0&&(r=new Float32Array(i),Pc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function _e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hr(s,t){let e=Lc[t];e===void 0&&(e=new Int32Array(t),Lc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function xm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function _m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function ym(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function Mm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Nc.set(n),s.uniformMatrix2fv(this.addr,!1,Nc),ye(e,n)}}function bm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Uc.set(n),s.uniformMatrix3fv(this.addr,!1,Uc),ye(e,n)}}function Sm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Dc.set(n),s.uniformMatrix4fv(this.addr,!1,Dc),ye(e,n)}}function wm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Em(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function Tm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function Am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function Rm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function Im(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function Pm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function Lm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ic.compareFunction=gh,r=Ic):r=Mh,e.setTexture2D(t||r,i)}function Dm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Sh,i)}function Um(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wh,i)}function Nm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||bh,i)}function Fm(s){switch(s){case 5126:return xm;case 35664:return vm;case 35665:return _m;case 35666:return ym;case 35674:return Mm;case 35675:return bm;case 35676:return Sm;case 5124:case 35670:return wm;case 35667:case 35671:return Em;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Rm;case 36294:return Cm;case 36295:return Im;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Nm}}function zm(s,t){s.uniform1fv(this.addr,t)}function Om(s,t){let e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function km(s,t){let e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function Bm(s,t){let e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function Hm(s,t){let e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vm(s,t){let e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gm(s,t){let e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Wm(s,t){s.uniform1iv(this.addr,t)}function $m(s,t){s.uniform2iv(this.addr,t)}function Xm(s,t){s.uniform3iv(this.addr,t)}function qm(s,t){s.uniform4iv(this.addr,t)}function Ym(s,t){s.uniform1uiv(this.addr,t)}function Zm(s,t){s.uniform2uiv(this.addr,t)}function Km(s,t){s.uniform3uiv(this.addr,t)}function Jm(s,t){s.uniform4uiv(this.addr,t)}function jm(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Mh,r[a])}function Qm(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Sh,r[a])}function t0(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||wh,r[a])}function e0(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||bh,r[a])}function n0(s){switch(s){case 5126:return zm;case 35664:return Om;case 35665:return km;case 35666:return Bm;case 35674:return Hm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return $m;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Km;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}var Uo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}},No=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n0(e.type)}},Fo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Oa=/(\w+)(\])?(\[|\.)?/g;function Fc(s,t){s.seq.push(t),s.map[t.id]=t}function i0(s,t,e){let n=s.name,i=n.length;for(Oa.lastIndex=0;;){let r=Oa.exec(n),a=Oa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Fc(e,c===void 0?new Uo(o,s,t):new No(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Fo(o),Fc(e,u)),e=u}}}var Fi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);i0(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function zc(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var s0=37297,r0=0;function a0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Oc=new Nt;function o0(s){Yt._getMatrix(Oc,Yt.workingColorSpace,s);let t=`mat3( ${Oc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Br:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kc(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+a0(s.getShaderSource(t),a)}else return i}function l0(s,t){let e=o0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c0(s,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case al:e="ACESFilmic";break;case Ou:e="AgX";break;case ku:e="Neutral";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sr=new D;function h0(){Yt.getLuminanceCoefficients(sr);let s=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function f0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ds(s){return s!==""}function Bc(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(s){return s.replace(p0,g0)}var m0=new Map;function g0(s,t){let e=zt[t];if(e===void 0){let n=m0.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zo(e)}var x0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(s){return s.replace(x0,v0)}function v0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function _0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function y0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Oi:case ki:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ki:t="ENVMAP_MODE_REFRACTION";break}return t}function b0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rl:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function S0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function w0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_0(e),c=y0(e),h=M0(e),u=b0(e),f=S0(e),d=u0(e),g=f0(r),x=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(m=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Hn?c0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,l0("linearToOutputTexel",e.outputColorSpace),h0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),a=zo(a),a=Bc(a,e),a=Hc(a,e),o=zo(o),o=Bc(o,e),o=Hc(o,e),a=Vc(a),o=Vc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+a,v=y+p+o,A=zc(i,i.VERTEX_SHADER,_),E=zc(i,i.FRAGMENT_SHADER,v);i.attachShader(x,A),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function b(I){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),O=i.getShaderInfoLog(A).trim(),G=i.getShaderInfoLog(E).trim(),Y=!0,V=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,E);else{let j=kc(i,A,"vertex"),P=kc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+j+`
`+P)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||G==="")&&(V=!1);V&&(I.diagnostics={runnable:Y,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(A),i.deleteShader(E),C=new Fi(i,x),w=d0(i,x)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,s0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var E0=0,Oo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ko(t),e.set(t,n)),n}},ko=class{constructor(t){this.id=E0++,this.code=t,this.usedTimes=0}};function T0(s,t,e,n,i,r,a){let o=new vr,l=new Oo,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,z,O){let G=z.fog,Y=O.geometry,V=w.isMeshStandardMaterial?z.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),P=j&&j.mapping===kr?j.image.height:null,q=g[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ut=nt!==void 0?nt.length:0,Ct=0;Y.morphAttributes.position!==void 0&&(Ct=1),Y.morphAttributes.normal!==void 0&&(Ct=2),Y.morphAttributes.color!==void 0&&(Ct=3);let Vt,$,Q,mt;if(q){let ee=cn[q];Vt=ee.vertexShader,$=ee.fragmentShader}else Vt=w.vertexShader,$=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),mt=l.getFragmentShaderID(w);let st=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Bt=O.isBatchedMesh===!0,ue=!!w.map,Xt=!!w.matcap,me=!!j,F=!!w.aoMap,Ve=!!w.lightMap,Gt=!!w.bumpMap,Wt=!!w.normalMap,wt=!!w.displacementMap,oe=!!w.emissiveMap,St=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,k=w.clearcoat>0,Z=w.dispersion>0,J=w.iridescence>0,X=w.sheen>0,yt=w.transmission>0,ot=S&&!!w.anisotropyMap,ft=k&&!!w.clearcoatMap,qt=k&&!!w.clearcoatNormalMap,tt=k&&!!w.clearcoatRoughnessMap,dt=J&&!!w.iridescenceMap,Tt=J&&!!w.iridescenceThicknessMap,It=X&&!!w.sheenColorMap,pt=X&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Ft=!!w.specularColorMap,se=!!w.specularIntensityMap,L=yt&&!!w.transmissionMap,at=yt&&!!w.thicknessMap,W=!!w.gradientMap,K=!!w.alphaMap,ht=w.alphaTest>0,lt=!!w.alphaHash,Dt=!!w.extensions,fe=Hn;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(fe=s.toneMapping);let Se={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:Vt,fragmentShader:$,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Bt,batchingColor:Bt&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Yi,alphaToCoverage:!!w.alphaToCoverage,map:ue,matcap:Xt,envMap:me,envMapMode:me&&j.mapping,envMapCubeUVHeight:P,aoMap:F,lightMap:Ve,bumpMap:Gt,normalMap:Wt,displacementMap:f&&wt,emissiveMap:oe,normalMapObjectSpace:Wt&&w.normalMapType===Gu,normalMapTangentSpace:Wt&&w.normalMapType===ml,metalnessMap:St,roughnessMap:R,anisotropy:S,anisotropyMap:ot,clearcoat:k,clearcoatMap:ft,clearcoatNormalMap:qt,clearcoatRoughnessMap:tt,dispersion:Z,iridescence:J,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:X,sheenColorMap:It,sheenRoughnessMap:pt,specularMap:$t,specularColorMap:Ft,specularIntensityMap:se,transmission:yt,transmissionMap:L,thicknessMap:at,gradientMap:W,opaque:w.transparent===!1&&w.blending===Di&&w.alphaToCoverage===!1,alphaMap:K,alphaTest:ht,alphaHash:lt,combine:w.combine,mapUv:ue&&x(w.map.channel),aoMapUv:F&&x(w.aoMap.channel),lightMapUv:Ve&&x(w.lightMap.channel),bumpMapUv:Gt&&x(w.bumpMap.channel),normalMapUv:Wt&&x(w.normalMap.channel),displacementMapUv:wt&&x(w.displacementMap.channel),emissiveMapUv:oe&&x(w.emissiveMap.channel),metalnessMapUv:St&&x(w.metalnessMap.channel),roughnessMapUv:R&&x(w.roughnessMap.channel),anisotropyMapUv:ot&&x(w.anisotropyMap.channel),clearcoatMapUv:ft&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(w.sheenRoughnessMap.channel),specularMapUv:$t&&x(w.specularMap.channel),specularColorMapUv:Ft&&x(w.specularColorMap.channel),specularIntensityMapUv:se&&x(w.specularIntensityMap.channel),transmissionMapUv:L&&x(w.transmissionMap.channel),thicknessMapUv:at&&x(w.thicknessMap.channel),alphaMapUv:K&&x(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Wt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ue||K),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:ue&&w.map.isVideoTexture===!0&&Yt.getTransfer(w.map.colorSpace)===ne,decodeVideoTextureEmissive:oe&&w.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(w.emissiveMap.colorSpace)===ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===de,flipSided:w.side===Te,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let M=g[w.type],I;if(M){let z=cn[M];I=gf.clone(z.uniforms)}else I=w.uniforms;return I}function A(w,M){let I;for(let z=0,O=h.length;z<O;z++){let G=h[z];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new w0(s,M,w,r),h.push(I)),I}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function b(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:C}}function A0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function R0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $c(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||R0),n.length>1&&n.sort(f||Wc),i.length>1&&i.sort(f||Wc)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function C0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new $c,s.set(n,[a])):i>=r.length?(a=new $c,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function I0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Et};break;case"SpotLight":e={position:new D,direction:new D,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function P0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var L0=0;function D0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function U0(s){let t=new I0,e=P0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new kt,a=new kt;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,A=0,E=0,b=0;c.sort(D0);for(let w=0,M=c.length;w<M;w++){let I=c[w],z=I.color,O=I.intensity,G=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],O);b++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,P=e.get(I);P.shadowIntensity=j.intensity,P.shadowBias=j.bias,P.shadowNormalBias=j.normalBias,P.shadowRadius=j.radius,P.shadowMapSize=j.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=V,d++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(z).multiplyScalar(O),V.distance=G,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[x]=V;let j=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,j.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let P=e.get(I);P.shadowIntensity=j.intensity,P.shadowBias=j.bias,P.shadowNormalBias=j.normalBias,P.shadowRadius=j.radius,P.shadowMapSize=j.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=Y,v++}x++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(z).multiplyScalar(O),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let j=I.shadow,P=e.get(I);P.shadowIntensity=j.intensity,P.shadowBias=j.bias,P.shadowNormalBias=j.normalBias,P.shadowRadius=j.radius,P.shadowMapSize=j.mapSize,P.shadowCameraNear=j.camera.near,P.shadowCameraFar=j.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(O),V.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=b,n.version=L0++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Xc(s){let t=new U0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function N0(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Xc(s),t.set(i,[o])):r>=a.length?(o=new Xc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bo=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z0=`uniform sampler2D shadow_pass;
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
}`;function O0(s,t,e){let n=new vs,i=new Ot,r=new Ot,a=new ie,o=new Bo({depthPacking:Vu}),l=new Ho,c={},h=e.maxTextureSize,u={[Vn]:Te,[Te]:Vn,[de]:de},f=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:F0,fragmentShader:z0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let p=this.type;this.render=function(E,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Bn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=p!==wn&&this.type===wn,G=p===wn&&this.type!==wn;for(let Y=0,V=E.length;Y<V;Y++){let j=E[Y],P=j.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let q=P.getFrameExtents();if(i.multiply(q),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,P.mapSize.y=r.y)),P.map===null||O===!0||G===!0){let ut=this.type!==wn?{minFilter:ke,magFilter:ke}:{};P.map!==null&&P.map.dispose(),P.map=new Cn(i.x,i.y,ut),P.map.texture.name=j.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();let nt=P.getViewportCount();for(let ut=0;ut<nt;ut++){let Ct=P.getViewport(ut);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),z.viewport(a),P.updateMatrices(j,ut),n=P.getFrustum(),v(b,C,P.camera,j,this.type)}P.isPointLightShadow!==!0&&this.type===wn&&y(P,C),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,I)};function y(E,b){let C=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Cn(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(b,null,C,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(b,null,C,d,x,null)}function _(E,b,C,w){let M=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?l:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let z=M.uuid,O=b.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let Y=G[O];Y===void 0&&(Y=M.clone(),G[O]=Y,b.addEventListener("dispose",A)),M=Y}if(M.visible=b.visible,M.wireframe=b.wireframe,w===wn?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=s.properties.get(M);z.light=C}return M}function v(E,b,C,w,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=t.update(E),G=E.material;if(Array.isArray(G)){let Y=O.groups;for(let V=0,j=Y.length;V<j;V++){let P=Y[V],q=G[P.materialIndex];if(q&&q.visible){let nt=_(E,q,w,M);E.onBeforeShadow(s,E,b,C,O,nt,P),s.renderBufferDirect(C,null,O,nt,E,P),E.onAfterShadow(s,E,b,C,O,nt,P)}}}else if(G.visible){let Y=_(E,G,w,M);E.onBeforeShadow(s,E,b,C,O,Y,null),s.renderBufferDirect(C,null,O,Y,E,null),E.onAfterShadow(s,E,b,C,O,Y,null)}}let z=E.children;for(let O=0,G=z.length;O<G;O++)v(z[O],b,C,w,M)}function A(E){E.target.removeEventListener("dispose",A);for(let C in c){let w=c[C],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var k0={[Wa]:$a,[Xa]:Za,[qa]:Ka,[zi]:Ya,[$a]:Wa,[Za]:Xa,[Ka]:qa,[Ya]:zi};function B0(s,t){function e(){let L=!1,at=new ie,W=null,K=new ie(0,0,0,0);return{setMask:function(ht){W!==ht&&!L&&(s.colorMask(ht,ht,ht,ht),W=ht)},setLocked:function(ht){L=ht},setClear:function(ht,lt,Dt,fe,Se){Se===!0&&(ht*=fe,lt*=fe,Dt*=fe),at.set(ht,lt,Dt,fe),K.equals(at)===!1&&(s.clearColor(ht,lt,Dt,fe),K.copy(at))},reset:function(){L=!1,W=null,K.set(-1,0,0,0)}}}function n(){let L=!1,at=!1,W=null,K=null,ht=null;return{setReversed:function(lt){if(at!==lt){let Dt=t.get("EXT_clip_control");at?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let fe=ht;ht=null,this.setClear(fe)}at=lt},getReversed:function(){return at},setTest:function(lt){lt?st(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(lt){W!==lt&&!L&&(s.depthMask(lt),W=lt)},setFunc:function(lt){if(at&&(lt=k0[lt]),K!==lt){switch(lt){case Wa:s.depthFunc(s.NEVER);break;case $a:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Ya:s.depthFunc(s.GEQUAL);break;case Za:s.depthFunc(s.GREATER);break;case Ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ht!==lt&&(at&&(lt=1-lt),s.clearDepth(lt),ht=lt)},reset:function(){L=!1,W=null,K=null,ht=null,at=!1}}}function i(){let L=!1,at=null,W=null,K=null,ht=null,lt=null,Dt=null,fe=null,Se=null;return{setTest:function(ee){L||(ee?st(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(ee){at!==ee&&!L&&(s.stencilMask(ee),at=ee)},setFunc:function(ee,Ke,xn){(W!==ee||K!==Ke||ht!==xn)&&(s.stencilFunc(ee,Ke,xn),W=ee,K=Ke,ht=xn)},setOp:function(ee,Ke,xn){(lt!==ee||Dt!==Ke||fe!==xn)&&(s.stencilOp(ee,Ke,xn),lt=ee,Dt=Ke,fe=xn)},setLocked:function(ee){L=ee},setClear:function(ee){Se!==ee&&(s.clearStencil(ee),Se=ee)},reset:function(){L=!1,at=null,W=null,K=null,ht=null,lt=null,Dt=null,fe=null,Se=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,A=null,E=null,b=new Et(0,0,0),C=0,w=!1,M=null,I=null,z=null,O=null,G=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(P)[1]),V=j>=1):P.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),V=j>=2);let q=null,nt={},ut=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Vt=new ie().fromArray(ut),$=new ie().fromArray(Ct);function Q(L,at,W,K){let ht=new Uint8Array(4),lt=s.createTexture();s.bindTexture(L,lt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<W;Dt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(at+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return lt}let mt={};mt[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(zi),Gt(!1),Wt(ql),st(s.CULL_FACE),F(Bn);function st(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Lt(L,at){return u[L]!==at?(s.bindFramebuffer(L,at),u[L]=at,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Bt(L,at){let W=d,K=!1;if(L){W=f.get(at),W===void 0&&(W=[],f.set(at,W));let ht=L.textures;if(W.length!==ht.length||W[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Dt=ht.length;lt<Dt;lt++)W[lt]=s.COLOR_ATTACHMENT0+lt;W.length=ht.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function ue(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let Xt={[ei]:s.FUNC_ADD,[mu]:s.FUNC_SUBTRACT,[gu]:s.FUNC_REVERSE_SUBTRACT};Xt[xu]=s.MIN,Xt[vu]=s.MAX;let me={[_u]:s.ZERO,[yu]:s.ONE,[Mu]:s.SRC_COLOR,[Va]:s.SRC_ALPHA,[Au]:s.SRC_ALPHA_SATURATE,[Eu]:s.DST_COLOR,[Su]:s.DST_ALPHA,[bu]:s.ONE_MINUS_SRC_COLOR,[Ga]:s.ONE_MINUS_SRC_ALPHA,[Tu]:s.ONE_MINUS_DST_COLOR,[wu]:s.ONE_MINUS_DST_ALPHA,[Ru]:s.CONSTANT_COLOR,[Cu]:s.ONE_MINUS_CONSTANT_COLOR,[Iu]:s.CONSTANT_ALPHA,[Pu]:s.ONE_MINUS_CONSTANT_ALPHA};function F(L,at,W,K,ht,lt,Dt,fe,Se,ee){if(L===Bn){x===!0&&(At(s.BLEND),x=!1);return}if(x===!1&&(st(s.BLEND),x=!0),L!==pu){if(L!==m||ee!==w){if((p!==ei||v!==ei)&&(s.blendEquation(s.FUNC_ADD),p=ei,v=ei),ee)switch(L){case Di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yl:s.blendFunc(s.ONE,s.ONE);break;case Zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,_=null,A=null,E=null,b.set(0,0,0),C=0,m=L,w=ee}return}ht=ht||at,lt=lt||W,Dt=Dt||K,(at!==p||ht!==v)&&(s.blendEquationSeparate(Xt[at],Xt[ht]),p=at,v=ht),(W!==y||K!==_||lt!==A||Dt!==E)&&(s.blendFuncSeparate(me[W],me[K],me[lt],me[Dt]),y=W,_=K,A=lt,E=Dt),(fe.equals(b)===!1||Se!==C)&&(s.blendColor(fe.r,fe.g,fe.b,Se),b.copy(fe),C=Se),m=L,w=!1}function Ve(L,at){L.side===de?At(s.CULL_FACE):st(s.CULL_FACE);let W=L.side===Te;at&&(W=!W),Gt(W),L.blending===Di&&L.transparent===!1?F(Bn):F(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let K=L.stencilWrite;o.setTest(K),K&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function Wt(L){L!==fu?(st(s.CULL_FACE),L!==I&&(L===ql?s.cullFace(s.BACK):L===du?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),I=L}function wt(L){L!==z&&(V&&s.lineWidth(L),z=L)}function oe(L,at,W){L?(st(s.POLYGON_OFFSET_FILL),(O!==at||G!==W)&&(s.polygonOffset(at,W),O=at,G=W)):At(s.POLYGON_OFFSET_FILL)}function St(L){L?st(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function R(L){L===void 0&&(L=s.TEXTURE0+Y-1),q!==L&&(s.activeTexture(L),q=L)}function S(L,at,W){W===void 0&&(q===null?W=s.TEXTURE0+Y-1:W=q);let K=nt[W];K===void 0&&(K={type:void 0,texture:void 0},nt[W]=K),(K.type!==L||K.texture!==at)&&(q!==W&&(s.activeTexture(W),q=W),s.bindTexture(L,at||mt[L]),K.type=L,K.texture=at)}function k(){let L=nt[q];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(L){Vt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Vt.copy(L))}function pt(L){$.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function $t(L,at){let W=c.get(at);W===void 0&&(W=new WeakMap,c.set(at,W));let K=W.get(L);K===void 0&&(K=s.getUniformBlockIndex(at,L.name),W.set(L,K))}function Ft(L,at){let K=c.get(at).get(L);l.get(at)!==K&&(s.uniformBlockBinding(at,K,L.__bindingPointIndex),l.set(at,K))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},q=null,nt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,A=null,E=null,b=new Et(0,0,0),C=0,w=!1,M=null,I=null,z=null,O=null,G=null,Vt.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:At,bindFramebuffer:Lt,drawBuffers:Bt,useProgram:ue,setBlending:F,setMaterial:Ve,setFlipSided:Gt,setCullFace:Wt,setLineWidth:wt,setPolygonOffset:oe,setScissorTest:St,activeTexture:R,bindTexture:S,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:dt,texImage3D:Tt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:qt,texStorage3D:tt,texSubImage2D:X,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:It,viewport:pt,reset:se}}function qc(s,t,e,n){let i=H0(n);switch(e){case hh:return s*t;case fh:return s*t;case dh:return s*t*2;case ul:return s*t/i.components*i.byteLength;case fl:return s*t/i.components*i.byteLength;case ph:return s*t*2/i.components*i.byteLength;case dl:return s*t*2/i.components*i.byteLength;case uh:return s*t*3/i.components*i.byteLength;case $e:return s*t*4/i.components*i.byteLength;case pl:return s*t*4/i.components*i.byteLength;case lr:case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(s,16)*Math.max(t,8)/4;case to:case no:return Math.max(s,8)*Math.max(t,8)/2;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fr:case bo:case So:return Math.ceil(s/4)*Math.ceil(t/4)*16;case mh:case wo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Eo:case To:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H0(s){switch(s){case Rn:case oh:return{byteLength:1,components:1};case gs:case lh:case Ss:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case ai:case ll:case en:return{byteLength:4,components:1};case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function V0(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):xs("canvas")}function x(R,S,k){let Z=1,J=St(R);if((J.width>k||J.height>k)&&(Z=k/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let X=Math.floor(Z*J.width),yt=Math.floor(Z*J.height);u===void 0&&(u=g(X,yt));let ot=S?g(X,yt):u;return ot.width=X,ot.height=yt,ot.getContext("2d").drawImage(R,0,0,X,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+yt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(R,S,k,Z,J=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=S;if(S===s.RED&&(k===s.FLOAT&&(X=s.R32F),k===s.HALF_FLOAT&&(X=s.R16F),k===s.UNSIGNED_BYTE&&(X=s.R8)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.R8UI),k===s.UNSIGNED_SHORT&&(X=s.R16UI),k===s.UNSIGNED_INT&&(X=s.R32UI),k===s.BYTE&&(X=s.R8I),k===s.SHORT&&(X=s.R16I),k===s.INT&&(X=s.R32I)),S===s.RG&&(k===s.FLOAT&&(X=s.RG32F),k===s.HALF_FLOAT&&(X=s.RG16F),k===s.UNSIGNED_BYTE&&(X=s.RG8)),S===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RG8UI),k===s.UNSIGNED_SHORT&&(X=s.RG16UI),k===s.UNSIGNED_INT&&(X=s.RG32UI),k===s.BYTE&&(X=s.RG8I),k===s.SHORT&&(X=s.RG16I),k===s.INT&&(X=s.RG32I)),S===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGB8UI),k===s.UNSIGNED_SHORT&&(X=s.RGB16UI),k===s.UNSIGNED_INT&&(X=s.RGB32UI),k===s.BYTE&&(X=s.RGB8I),k===s.SHORT&&(X=s.RGB16I),k===s.INT&&(X=s.RGB32I)),S===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),k===s.UNSIGNED_INT&&(X=s.RGBA32UI),k===s.BYTE&&(X=s.RGBA8I),k===s.SHORT&&(X=s.RGBA16I),k===s.INT&&(X=s.RGBA32I)),S===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),S===s.RGBA){let yt=J?Br:Yt.getTransfer(Z);k===s.FLOAT&&(X=s.RGBA32F),k===s.HALF_FLOAT&&(X=s.RGBA16F),k===s.UNSIGNED_BYTE&&(X=yt===ne?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(R,S){let k;return R?S===null||S===ai||S===Bi?k=s.DEPTH24_STENCIL8:S===en?k=s.DEPTH32F_STENCIL8:S===gs&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ai||S===Bi?k=s.DEPTH_COMPONENT24:S===en?k=s.DEPTH_COMPONENT32F:S===gs&&(k=s.DEPTH_COMPONENT16),k}function A(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==un?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&h.delete(S)}function b(R){let S=R.target;S.removeEventListener("dispose",b),M(S)}function C(R){let S=n.get(R);if(S.__webglInit===void 0)return;let k=R.source,Z=f.get(k);if(Z){let J=Z[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(R),Object.keys(Z).length===0&&f.delete(k)}n.remove(R)}function w(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let k=R.source,Z=f.get(k);delete Z[S.__cacheKey],a.memory.textures--}function M(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let J=0;J<S.__webglFramebuffer[Z].length;J++)s.deleteFramebuffer(S.__webglFramebuffer[Z][J]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=R.textures;for(let Z=0,J=k.length;Z<J;Z++){let X=n.get(k[Z]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(R)}let I=0;function z(){I=0}function O(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function G(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Y(R,S){let k=n.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,R,S);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function V(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){$(k,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function j(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){$(k,R,S);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function P(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Q(k,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}let q={[ms]:s.REPEAT,[si]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},nt={[ke]:s.NEAREST,[Bu]:s.NEAREST_MIPMAP_NEAREST,[Os]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[ca]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},ut={[Wu]:s.NEVER,[Ku]:s.ALWAYS,[$u]:s.LESS,[gh]:s.LEQUAL,[Xu]:s.EQUAL,[Zu]:s.GEQUAL,[qu]:s.GREATER,[Yu]:s.NOTEQUAL};function Ct(R,S){if(S.type===en&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===un||S.magFilter===ca||S.magFilter===Os||S.magFilter===ri||S.minFilter===un||S.minFilter===ca||S.minFilter===Os||S.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,q[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,q[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,q[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,nt[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,nt[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ke||S.minFilter!==Os&&S.minFilter!==ri||S.type===en&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Vt(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let Z=S.source,J=f.get(Z);J===void 0&&(J={},f.set(Z,J));let X=G(S);if(X!==R.__cacheKey){J[X]===void 0&&(J[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[X].usedTimes++;let yt=J[R.__cacheKey];yt!==void 0&&(J[R.__cacheKey].usedTimes--,yt.usedTimes===0&&w(S)),R.__cacheKey=X,R.__webglTexture=J[X].texture}return k}function $(R,S,k){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let J=Vt(R,S),X=S.source;e.bindTexture(Z,R.__webglTexture,s.TEXTURE0+k);let yt=n.get(X);if(X.version!==yt.__version||J===!0){e.activeTexture(s.TEXTURE0+k);let ot=Yt.getPrimaries(Yt.workingColorSpace),ft=S.colorSpace===hn?null:Yt.getPrimaries(S.colorSpace),qt=S.colorSpace===hn||ot===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let tt=x(S.image,!1,i.maxTextureSize);tt=oe(S,tt);let dt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),It=_(S.internalFormat,dt,Tt,S.colorSpace,S.isVideoTexture);Ct(Z,S);let pt,$t=S.mipmaps,Ft=S.isVideoTexture!==!0,se=yt.__version===void 0||J===!0,L=X.dataReady,at=A(S,tt);if(S.isDepthTexture)It=v(S.format===Hi,S.type),se&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,It,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,It,tt.width,tt.height,0,dt,Tt,null));else if(S.isDataTexture)if($t.length>0){Ft&&se&&e.texStorage2D(s.TEXTURE_2D,at,It,$t[0].width,$t[0].height);for(let W=0,K=$t.length;W<K;W++)pt=$t[W],Ft?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,dt,Tt,pt.data):e.texImage2D(s.TEXTURE_2D,W,It,pt.width,pt.height,0,dt,Tt,pt.data);S.generateMipmaps=!1}else Ft?(se&&e.texStorage2D(s.TEXTURE_2D,at,It,tt.width,tt.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,dt,Tt,tt.data)):e.texImage2D(s.TEXTURE_2D,0,It,tt.width,tt.height,0,dt,Tt,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,It,$t[0].width,$t[0].height,tt.depth);for(let W=0,K=$t.length;W<K;W++)if(pt=$t[W],S.format!==$e)if(dt!==null)if(Ft){if(L)if(S.layerUpdates.size>0){let ht=qc(pt.width,pt.height,S.format,S.type);for(let lt of S.layerUpdates){let Dt=pt.data.subarray(lt*ht/pt.data.BYTES_PER_ELEMENT,(lt+1)*ht/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,lt,pt.width,pt.height,1,dt,Dt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,tt.depth,dt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,It,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,tt.depth,dt,Tt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,It,pt.width,pt.height,tt.depth,0,dt,Tt,pt.data)}else{Ft&&se&&e.texStorage2D(s.TEXTURE_2D,at,It,$t[0].width,$t[0].height);for(let W=0,K=$t.length;W<K;W++)pt=$t[W],S.format!==$e?dt!==null?Ft?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,It,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,dt,Tt,pt.data):e.texImage2D(s.TEXTURE_2D,W,It,pt.width,pt.height,0,dt,Tt,pt.data)}else if(S.isDataArrayTexture)if(Ft){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,It,tt.width,tt.height,tt.depth),L)if(S.layerUpdates.size>0){let W=qc(tt.width,tt.height,S.format,S.type);for(let K of S.layerUpdates){let ht=tt.data.subarray(K*W/tt.data.BYTES_PER_ELEMENT,(K+1)*W/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,dt,Tt,ht)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,Tt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,It,tt.width,tt.height,tt.depth,0,dt,Tt,tt.data);else if(S.isData3DTexture)Ft?(se&&e.texStorage3D(s.TEXTURE_3D,at,It,tt.width,tt.height,tt.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,Tt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,It,tt.width,tt.height,tt.depth,0,dt,Tt,tt.data);else if(S.isFramebufferTexture){if(se)if(Ft)e.texStorage2D(s.TEXTURE_2D,at,It,tt.width,tt.height);else{let W=tt.width,K=tt.height;for(let ht=0;ht<at;ht++)e.texImage2D(s.TEXTURE_2D,ht,It,W,K,0,dt,Tt,null),W>>=1,K>>=1}}else if($t.length>0){if(Ft&&se){let W=St($t[0]);e.texStorage2D(s.TEXTURE_2D,at,It,W.width,W.height)}for(let W=0,K=$t.length;W<K;W++)pt=$t[W],Ft?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,dt,Tt,pt):e.texImage2D(s.TEXTURE_2D,W,It,dt,Tt,pt);S.generateMipmaps=!1}else if(Ft){if(se){let W=St(tt);e.texStorage2D(s.TEXTURE_2D,at,It,W.width,W.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Tt,tt)}else e.texImage2D(s.TEXTURE_2D,0,It,dt,Tt,tt);m(S)&&p(Z),yt.__version=X.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Q(R,S,k){if(S.image.length!==6)return;let Z=Vt(R,S),J=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+k);let X=n.get(J);if(J.version!==X.__version||Z===!0){e.activeTexture(s.TEXTURE0+k);let yt=Yt.getPrimaries(Yt.workingColorSpace),ot=S.colorSpace===hn?null:Yt.getPrimaries(S.colorSpace),ft=S.colorSpace===hn||yt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let qt=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!qt&&!tt?dt[K]=x(S.image[K],!0,i.maxCubemapSize):dt[K]=tt?S.image[K].image:S.image[K],dt[K]=oe(S,dt[K]);let Tt=dt[0],It=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),$t=_(S.internalFormat,It,pt,S.colorSpace),Ft=S.isVideoTexture!==!0,se=X.__version===void 0||Z===!0,L=J.dataReady,at=A(S,Tt);Ct(s.TEXTURE_CUBE_MAP,S);let W;if(qt){Ft&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,$t,Tt.width,Tt.height);for(let K=0;K<6;K++){W=dt[K].mipmaps;for(let ht=0;ht<W.length;ht++){let lt=W[ht];S.format!==$e?It!==null?Ft?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,lt.width,lt.height,It,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,$t,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,lt.width,lt.height,It,pt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,$t,lt.width,lt.height,0,It,pt,lt.data)}}}else{if(W=S.mipmaps,Ft&&se){W.length>0&&at++;let K=St(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,$t,K.width,K.height)}for(let K=0;K<6;K++)if(tt){Ft?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,It,pt,dt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,dt[K].width,dt[K].height,0,It,pt,dt[K].data);for(let ht=0;ht<W.length;ht++){let Dt=W[ht].image[K].image;Ft?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Dt.width,Dt.height,It,pt,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,$t,Dt.width,Dt.height,0,It,pt,Dt.data)}}else{Ft?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,It,pt,dt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,$t,It,pt,dt[K]);for(let ht=0;ht<W.length;ht++){let lt=W[ht];Ft?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,It,pt,lt.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,$t,It,pt,lt.image[K])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),X.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function mt(R,S,k,Z,J,X){let yt=r.convert(k.format,k.colorSpace),ot=r.convert(k.type),ft=_(k.internalFormat,yt,ot,k.colorSpace),qt=n.get(S),tt=n.get(k);if(tt.__renderTarget=S,!qt.__hasExternalTextures){let dt=Math.max(1,S.width>>X),Tt=Math.max(1,S.height>>X);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,X,ft,dt,Tt,S.depth,0,yt,ot,null):e.texImage2D(J,X,ft,dt,Tt,0,yt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Wt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,J,tt.__webglTexture,0,Gt(S)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,J,tt.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(R,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let Z=S.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,X=v(S.stencilBuffer,J),yt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Gt(S);Wt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,X,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,X,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,X,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,R)}else{let Z=S.textures;for(let J=0;J<Z.length;J++){let X=Z[J],yt=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),ft=_(X.internalFormat,yt,ot,X.colorSpace),qt=Gt(S);k&&Wt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,ft,S.width,S.height):Wt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,ft,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ft,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);let J=Z.__webglTexture,X=Gt(S);if(S.depthTexture.format===Ui)Wt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(S.depthTexture.format===Hi)Wt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Lt(R){let S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Z}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");At(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=s.createRenderbuffer(),st(S.__webglDepthbuffer[Z],R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),st(S.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(R,S,k){let Z=n.get(R);S!==void 0&&mt(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Lt(R)}function ue(R){let S=R.texture,k=n.get(R),Z=n.get(S);R.addEventListener("dispose",b);let J=R.textures,X=R.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,a.memory.textures++),X){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let ft=0;ft<S.mipmaps.length;ft++)k.__webglFramebuffer[ot][ft]=s.createFramebuffer()}else k.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)k.__webglFramebuffer[ot]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ot=0,ft=J.length;ot<ft;ot++){let qt=n.get(J[ot]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Wt(R)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){let ft=J[ot];k.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);let qt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),dt=_(ft.internalFormat,qt,tt,ft.colorSpace,R.isXRRenderTarget===!0),Tt=Gt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,dt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),st(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)mt(k.__webglFramebuffer[ot][ft],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else mt(k.__webglFramebuffer[ot],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,ft=J.length;ot<ft;ot++){let qt=J[ot],tt=n.get(qt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Ct(s.TEXTURE_2D,qt),mt(k.__webglFramebuffer,R,qt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),m(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Ct(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)mt(k.__webglFramebuffer[ft],R,S,s.COLOR_ATTACHMENT0,ot,ft);else mt(k.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,ot,0);m(S)&&p(ot),e.unbindTexture()}R.depthBuffer&&Lt(R)}function Xt(R){let S=R.textures;for(let k=0,Z=S.length;k<Z;k++){let J=S[k];if(m(J)){let X=y(R),yt=n.get(J).__webglTexture;e.bindTexture(X,yt),p(X),e.unbindTexture()}}}let me=[],F=[];function Ve(R){if(R.samples>0){if(Wt(R)===!1){let S=R.textures,k=R.width,Z=R.height,J=s.COLOR_BUFFER_BIT,X=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(R),ot=S.length>1;if(ot)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let qt=n.get(S[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,k,Z,0,0,k,Z,J,s.NEAREST),l===!0&&(me.length=0,F.length=0,me.push(s.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.resolveDepthBuffer===!1&&(me.push(X),F.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let qt=n.get(S[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Gt(R){return Math.min(i.maxSamples,R.samples)}function Wt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function oe(R,S){let k=R.colorSpace,Z=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Yi&&k!==hn&&(Yt.getTransfer(k)===ne?(Z!==$e||J!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=P,this.rebindTextures=Bt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Wt}function G0(s,t){function e(n,i=hn){let r,a=Yt.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===cl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return s.BYTE;if(n===lh)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===ll)return s.INT;if(n===ai)return s.UNSIGNED_INT;if(n===en)return s.FLOAT;if(n===Ss)return s.HALF_FLOAT;if(n===hh)return s.ALPHA;if(n===uh)return s.RGB;if(n===$e)return s.RGBA;if(n===fh)return s.LUMINANCE;if(n===dh)return s.LUMINANCE_ALPHA;if(n===Ui)return s.DEPTH_COMPONENT;if(n===Hi)return s.DEPTH_STENCIL;if(n===ul)return s.RED;if(n===fl)return s.RED_INTEGER;if(n===ph)return s.RG;if(n===dl)return s.RG_INTEGER;if(n===pl)return s.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===bo||n===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===wo||n===Eo||n===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Vo=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fn=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},W0={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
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

}`,Go=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Pe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:$0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wo=class extends Gn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new Go,m=e.getContextAttributes(),p=null,y=null,_=[],v=[],A=new Ot,E=null,b=new Ie;b.viewport=new ie;let C=new Ie;C.viewport=new ie;let w=[b,C],M=new Vo,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=_[$];return Q===void 0&&(Q=new ps,_[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=_[$];return Q===void 0&&(Q=new ps,_[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=_[$];return Q===void 0&&(Q=new ps,_[$]=Q),Q.getHandSpace()};function O($){let Q=v.indexOf($.inputSource);if(Q===-1)return;let mt=_[Q];mt!==void 0&&(mt.update($.inputSource,$.frame,c||a),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Y);for(let $=0;$<_.length;$++){let Q=v[$];Q!==null&&(v[$]=null,_[$].disconnect(Q))}I=null,z=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Cn(d.framebufferWidth,d.framebufferHeight,{format:$e,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,mt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Hi:Ui,mt=m.stencil?Bi:ai);let At={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(At),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Cn(f.textureWidth,f.textureHeight,{format:$e,type:Rn,depthTexture:new wr(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y($){for(let Q=0;Q<$.removed.length;Q++){let mt=$.removed[Q],st=v.indexOf(mt);st>=0&&(v[st]=null,_[st].disconnect(mt))}for(let Q=0;Q<$.added.length;Q++){let mt=$.added[Q],st=v.indexOf(mt);if(st===-1){for(let Lt=0;Lt<_.length;Lt++)if(Lt>=v.length){v.push(mt),st=Lt;break}else if(v[Lt]===null){v[Lt]=mt,st=Lt;break}if(st===-1)break}let At=_[st];At&&At.connect(mt)}}let V=new D,j=new D;function P($,Q,mt){V.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(mt.matrixWorld);let st=V.distanceTo(j),At=Q.projectionMatrix.elements,Lt=mt.projectionMatrix.elements,Bt=At[14]/(At[10]-1),ue=At[14]/(At[10]+1),Xt=(At[9]+1)/At[5],me=(At[9]-1)/At[5],F=(At[8]-1)/At[0],Ve=(Lt[8]+1)/Lt[0],Gt=Bt*F,Wt=Bt*Ve,wt=st/(-F+Ve),oe=wt*-F;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(oe),$.translateZ(wt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let St=Bt+wt,R=ue+wt,S=Gt-oe,k=Wt+(st-oe),Z=Xt*ue/R*St,J=me*ue/R*St;$.projectionMatrix.makePerspective(S,k,Z,J,St,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function q($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Q=$.near,mt=$.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),M.near=C.near=b.near=Q,M.far=C.far=b.far=mt,(I!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,z=M.far),b.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,M.layers.mask=b.layers.mask|C.layers.mask;let st=$.parent,At=M.cameras;q(M,st);for(let Lt=0;Lt<At.length;Lt++)q(At[Lt],st);At.length===2?P(M,b,C):M.projectionMatrix.copy(b.projectionMatrix),nt($,M,st)};function nt($,Q,mt){mt===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ro*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ut=null;function Ct($,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let st=!1;mt.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let Lt=0;Lt<mt.length;Lt++){let Bt=mt[Lt],ue=null;if(d!==null)ue=d.getViewport(Bt);else{let me=u.getViewSubImage(f,Bt);ue=me.viewport,Lt===0&&(t.setRenderTargetTextures(y,me.colorTexture,f.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(y))}let Xt=w[Lt];Xt===void 0&&(Xt=new Ie,Xt.layers.enable(Lt),Xt.viewport=new ie,w[Lt]=Xt),Xt.matrix.fromArray(Bt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Bt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ue.x,ue.y,ue.width,ue.height),Lt===0&&(M.matrix.copy(Xt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(Xt)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){let Lt=u.getDepthInformation(mt[0]);Lt&&Lt.isValid&&Lt.texture&&x.init(t,Lt,i.renderState)}}for(let mt=0;mt<_.length;mt++){let st=v[mt],At=_[mt];st!==null&&At!==void 0&&At.update(st,Q,c||a)}ut&&ut($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Vt=new yh;Vt.setAnimationLoop(Ct),this.setAnimationLoop=function($){ut=$},this.dispose=function(){}}},Qn=new sn,q0=new kt;function Y0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_h(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Te&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Te&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Qn.copy(v),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),m.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(Qn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Te&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Z0(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",m));let A=_.program;n.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let v=s.createBuffer(),A=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=i[y.id],v=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,b=v.length;E<b;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=C.length;w<M;w++){let I=C[w];if(d(I,E,w,A)===!0){let z=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],G=0;for(let Y=0;Y<O.length;Y++){let V=O[Y],j=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,z+G,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,v,A){let E=y.value,b=_+"_"+v;if(A[b]===void 0)return typeof E=="number"||typeof E=="boolean"?A[b]=E:A[b]=E.clone(),!0;{let C=A[b];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[b]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){let _=y.uniforms,v=0,A=16;for(let b=0,C=_.length;b<C;b++){let w=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,I=w.length;M<I;M++){let z=w[M],O=Array.isArray(z.value)?z.value:[z.value];for(let G=0,Y=O.length;G<Y;G++){let V=O[G],j=x(V),P=v%A,q=P%j.boundary,nt=P+q;v+=q,nt!==0&&A-nt<j.storage&&(v+=A-nt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=j.storage}}}let E=v%A;return E>0&&(v+=A-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Er=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Hn,this.toneMappingExposure=1;let v=this,A=!1,E=0,b=0,C=null,w=-1,M=null,I=new ie,z=new ie,O=null,G=new Et(0),Y=0,V=e.width,j=e.height,P=1,q=null,nt=null,ut=new ie(0,0,V,j),Ct=new ie(0,0,V,j),Vt=!1,$=new vs,Q=!1,mt=!1,st=new kt,At=new kt,Lt=new D,Bt=new ie,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function me(){return C===null?P:1}let F=n;function Ve(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),F===null){let U="webgl2";if(F=Ve(U,T),F===null)throw Ve(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Gt,Wt,wt,oe,St,R,S,k,Z,J,X,yt,ot,ft,qt,tt,dt,Tt,It,pt,$t,Ft,se,L;function at(){Gt=new um(F),Gt.init(),Ft=new G0(F,Gt),Wt=new rm(F,Gt,t,Ft),wt=new B0(F,Gt),Wt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),oe=new pm(F),St=new A0,R=new V0(F,Gt,wt,St,Wt,Ft,oe),S=new om(v),k=new hm(v),Z=new Mf(F),se=new im(F,Z),J=new fm(F,Z,oe,se),X=new gm(F,J,Z,oe),It=new mm(F,Wt,R),tt=new am(St),yt=new T0(v,S,k,Gt,Wt,se,tt),ot=new Y0(v,St),ft=new C0,qt=new N0(Gt),Tt=new nm(v,S,k,wt,X,d,l),dt=new O0(v,X,Wt),L=new Z0(F,oe,Wt,wt),pt=new sm(F,Gt,oe),$t=new dm(F,Gt,oe),oe.programs=yt.programs,v.capabilities=Wt,v.extensions=Gt,v.properties=St,v.renderLists=ft,v.shadowMap=dt,v.state=wt,v.info=oe}at();let W=new Wo(v,F);this.xr=W,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(T){T!==void 0&&(P=T,this.setSize(V,j,!1))},this.getSize=function(T){return T.set(V,j)},this.setSize=function(T,U,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,j=U,e.width=Math.floor(T*P),e.height=Math.floor(U*P),B===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(V*P,j*P).floor()},this.setDrawingBufferSize=function(T,U,B){V=T,j=U,P=B,e.width=Math.floor(T*B),e.height=Math.floor(U*B),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,U,B,H){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,U,B,H),wt.viewport(I.copy(ut).multiplyScalar(P).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,U,B,H){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,U,B,H),wt.scissor(z.copy(Ct).multiplyScalar(P).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(T){wt.setScissorTest(Vt=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(T=!0,U=!0,B=!0){let H=0;if(T){let N=!1;if(C!==null){let et=C.texture.format;N=et===pl||et===dl||et===fl}if(N){let et=C.texture.type,ct=et===Rn||et===ai||et===gs||et===Bi||et===cl||et===hl,xt=Tt.getClearColor(),vt=Tt.getClearAlpha(),Pt=xt.r,Ut=xt.g,_t=xt.b;ct?(g[0]=Pt,g[1]=Ut,g[2]=_t,g[3]=vt,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Pt,x[1]=Ut,x[2]=_t,x[3]=vt,F.clearBufferiv(F.COLOR,0,x))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),B&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ft.dispose(),qt.dispose(),St.dispose(),S.dispose(),k.dispose(),X.dispose(),se.dispose(),L.dispose(),yt.dispose(),W.dispose(),W.removeEventListener("sessionstart",zl),W.removeEventListener("sessionend",Ol),qn.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=oe.autoReset,U=dt.enabled,B=dt.autoUpdate,H=dt.needsUpdate,N=dt.type;at(),oe.autoReset=T,dt.enabled=U,dt.autoUpdate=B,dt.needsUpdate=H,dt.type=N}function lt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Dt(T){let U=T.target;U.removeEventListener("dispose",Dt),fe(U)}function fe(T){Se(T),St.remove(T)}function Se(T){let U=St.get(T).programs;U!==void 0&&(U.forEach(function(B){yt.releaseProgram(B)}),T.isShaderMaterial&&yt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,B,H,N,et){U===null&&(U=ue);let ct=N.isMesh&&N.matrixWorld.determinant()<0,xt=eu(T,U,B,H,N);wt.setMaterial(H,ct);let vt=B.index,Pt=1;if(H.wireframe===!0){if(vt=J.getWireframeAttribute(B),vt===void 0)return;Pt=2}let Ut=B.drawRange,_t=B.attributes.position,Kt=Ut.start*Pt,re=(Ut.start+Ut.count)*Pt;et!==null&&(Kt=Math.max(Kt,et.start*Pt),re=Math.min(re,(et.start+et.count)*Pt)),vt!==null?(Kt=Math.max(Kt,0),re=Math.min(re,vt.count)):_t!=null&&(Kt=Math.max(Kt,0),re=Math.min(re,_t.count));let le=re-Kt;if(le<0||le===1/0)return;se.setup(N,H,xt,B,vt);let Le,Qt=pt;if(vt!==null&&(Le=Z.get(vt),Qt=$t,Qt.setIndex(Le)),N.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*me()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(N.isLine){let Mt=H.linewidth;Mt===void 0&&(Mt=1),wt.setLineWidth(Mt*me()),N.isLineSegments?Qt.setMode(F.LINES):N.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else N.isPoints?Qt.setMode(F.POINTS):N.isSprite&&Qt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Mt=N._multiDrawStarts,vn=N._multiDrawCounts,te=N._multiDrawCount,Je=vt?Z.get(vt).bytesPerElement:1,gi=St.get(H).currentProgram.getUniforms();for(let Fe=0;Fe<te;Fe++)gi.setValue(F,"_gl_DrawID",Fe),Qt.render(Mt[Fe]/Je,vn[Fe])}else if(N.isInstancedMesh)Qt.renderInstances(Kt,le,N.count);else if(B.isInstancedBufferGeometry){let Mt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,vn=Math.min(B.instanceCount,Mt);Qt.renderInstances(Kt,le,vn)}else Qt.render(Kt,le)};function ee(T,U,B){T.transparent===!0&&T.side===de&&T.forceSinglePass===!1?(T.side=Te,T.needsUpdate=!0,Us(T,U,B),T.side=Vn,T.needsUpdate=!0,Us(T,U,B),T.side=de):Us(T,U,B)}this.compile=function(T,U,B=null){B===null&&(B=T),p=qt.get(B),p.init(U),_.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==B&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let H=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let et=N.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){let xt=et[ct];ee(xt,B,N),H.add(xt)}else ee(et,B,N),H.add(et)}),_.pop(),p=null,H},this.compileAsync=function(T,U,B=null){let H=this.compile(T,U,B);return new Promise(N=>{function et(){if(H.forEach(function(ct){St.get(ct).currentProgram.isReady()&&H.delete(ct)}),H.size===0){N(T);return}setTimeout(et,10)}Gt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Ke=null;function xn(T){Ke&&Ke(T)}function zl(){qn.stop()}function Ol(){qn.start()}let qn=new yh;qn.setAnimationLoop(xn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(T){Ke=T,W.setAnimationLoop(T),T===null?qn.stop():qn.start()},W.addEventListener("sessionstart",zl),W.addEventListener("sessionend",Ol),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,U,C),p=qt.get(T,_.length),p.init(U),_.push(p),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(At),mt=this.localClippingEnabled,Q=tt.init(this.clippingPlanes,mt),m=ft.get(T,y.length),m.init(),y.push(m),W.enabled===!0&&W.isPresenting===!0){let et=v.xr.getDepthSensingMesh();et!==null&&sa(et,U,-1/0,v.sortObjects)}sa(T,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(q,nt),Xt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Xt&&Tt.addToRenderList(m,T),this.info.render.frame++,Q===!0&&tt.beginShadows();let B=p.state.shadowsArray;dt.render(B,T,U),Q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let et=U.cameras;if(N.length>0)for(let ct=0,xt=et.length;ct<xt;ct++){let vt=et[ct];Bl(H,N,T,vt)}Xt&&Tt.render(T);for(let ct=0,xt=et.length;ct<xt;ct++){let vt=et[ct];kl(m,T,vt,vt.viewport)}}else N.length>0&&Bl(H,N,T,U),Xt&&Tt.render(T),kl(m,T,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,U),se.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Q===!0&&tt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function sa(T,U,B,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){H&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(At);let ct=X.update(T),xt=T.material;xt.visible&&m.push(T,ct,xt,B,Bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let ct=X.update(T),xt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Bt.copy(ct.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(At)),Array.isArray(xt)){let vt=ct.groups;for(let Pt=0,Ut=vt.length;Pt<Ut;Pt++){let _t=vt[Pt],Kt=xt[_t.materialIndex];Kt&&Kt.visible&&m.push(T,ct,Kt,B,Bt.z,_t)}}else xt.visible&&m.push(T,ct,xt,B,Bt.z,null)}}let et=T.children;for(let ct=0,xt=et.length;ct<xt;ct++)sa(et[ct],U,B,H)}function kl(T,U,B,H){let N=T.opaque,et=T.transmissive,ct=T.transparent;p.setupLightsView(B),Q===!0&&tt.setGlobalState(v.clippingPlanes,B),H&&wt.viewport(I.copy(H)),N.length>0&&Ds(N,U,B),et.length>0&&Ds(et,U,B),ct.length>0&&Ds(ct,U,B),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Bl(T,U,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Cn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Ss:Rn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let et=p.state.transmissionRenderTarget[H.id],ct=H.viewport||I;et.setSize(ct.z,ct.w);let xt=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(G),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&Tt.render(B);let vt=v.toneMapping;v.toneMapping=Hn;let Pt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Q===!0&&tt.setGlobalState(v.clippingPlanes,H),Ds(T,B,H),R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let _t=0,Kt=U.length;_t<Kt;_t++){let re=U[_t],le=re.object,Le=re.geometry,Qt=re.material,Mt=re.group;if(Qt.side===de&&le.layers.test(H.layers)){let vn=Qt.side;Qt.side=Te,Qt.needsUpdate=!0,Hl(le,B,H,Le,Qt,Mt),Qt.side=vn,Qt.needsUpdate=!0,Ut=!0}}Ut===!0&&(R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et))}v.setRenderTarget(xt),v.setClearColor(G,Y),Pt!==void 0&&(H.viewport=Pt),v.toneMapping=vt}function Ds(T,U,B){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,et=T.length;N<et;N++){let ct=T[N],xt=ct.object,vt=ct.geometry,Pt=H===null?ct.material:H,Ut=ct.group;xt.layers.test(B.layers)&&Hl(xt,U,B,vt,Pt,Ut)}}function Hl(T,U,B,H,N,et){T.onBeforeRender(v,U,B,H,N,et),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(v,U,B,H,T,et),N.transparent===!0&&N.side===de&&N.forceSinglePass===!1?(N.side=Te,N.needsUpdate=!0,v.renderBufferDirect(B,U,H,N,T,et),N.side=Vn,N.needsUpdate=!0,v.renderBufferDirect(B,U,H,N,T,et),N.side=de):v.renderBufferDirect(B,U,H,N,T,et),T.onAfterRender(v,U,B,H,N,et)}function Us(T,U,B){U.isScene!==!0&&(U=ue);let H=St.get(T),N=p.state.lights,et=p.state.shadowsArray,ct=N.state.version,xt=yt.getParameters(T,N.state,et,U,B),vt=yt.getProgramCacheKey(xt),Pt=H.programs;H.environment=T.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(T.isMeshStandardMaterial?k:S).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Pt===void 0&&(T.addEventListener("dispose",Dt),Pt=new Map,H.programs=Pt);let Ut=Pt.get(vt);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===ct)return Gl(T,xt),Ut}else xt.uniforms=yt.getUniforms(T),T.onBeforeCompile(xt,v),Ut=yt.acquireProgram(xt,vt),Pt.set(vt,Ut),H.uniforms=xt.uniforms;let _t=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(_t.clippingPlanes=tt.uniform),Gl(T,xt),H.needsLights=iu(T),H.lightsStateVersion=ct,H.needsLights&&(_t.ambientLightColor.value=N.state.ambient,_t.lightProbe.value=N.state.probe,_t.directionalLights.value=N.state.directional,_t.directionalLightShadows.value=N.state.directionalShadow,_t.spotLights.value=N.state.spot,_t.spotLightShadows.value=N.state.spotShadow,_t.rectAreaLights.value=N.state.rectArea,_t.ltc_1.value=N.state.rectAreaLTC1,_t.ltc_2.value=N.state.rectAreaLTC2,_t.pointLights.value=N.state.point,_t.pointLightShadows.value=N.state.pointShadow,_t.hemisphereLights.value=N.state.hemi,_t.directionalShadowMap.value=N.state.directionalShadowMap,_t.directionalShadowMatrix.value=N.state.directionalShadowMatrix,_t.spotShadowMap.value=N.state.spotShadowMap,_t.spotLightMatrix.value=N.state.spotLightMatrix,_t.spotLightMap.value=N.state.spotLightMap,_t.pointShadowMap.value=N.state.pointShadowMap,_t.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function Vl(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Fi.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Gl(T,U){let B=St.get(T);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function eu(T,U,B,H,N){U.isScene!==!0&&(U=ue),R.resetTextureUnits();let et=U.fog,ct=H.isMeshStandardMaterial?U.environment:null,xt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yi,vt=(H.isMeshStandardMaterial?k:S).get(H.envMap||ct),Pt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),_t=!!B.morphAttributes.position,Kt=!!B.morphAttributes.normal,re=!!B.morphAttributes.color,le=Hn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(le=v.toneMapping);let Le=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Qt=Le!==void 0?Le.length:0,Mt=St.get(H),vn=p.state.lights;if(Q===!0&&(mt===!0||T!==M)){let Ge=T===M&&H.id===w;tt.setState(H,T,Ge)}let te=!1;H.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==vn.state.version||Mt.outputColorSpace!==xt||N.isBatchedMesh&&Mt.batching===!1||!N.isBatchedMesh&&Mt.batching===!0||N.isBatchedMesh&&Mt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Mt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Mt.instancing===!1||!N.isInstancedMesh&&Mt.instancing===!0||N.isSkinnedMesh&&Mt.skinning===!1||!N.isSkinnedMesh&&Mt.skinning===!0||N.isInstancedMesh&&Mt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Mt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Mt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Mt.instancingMorph===!1&&N.morphTexture!==null||Mt.envMap!==vt||H.fog===!0&&Mt.fog!==et||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==tt.numPlanes||Mt.numIntersection!==tt.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Ut||Mt.morphTargets!==_t||Mt.morphNormals!==Kt||Mt.morphColors!==re||Mt.toneMapping!==le||Mt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Mt.__version=H.version);let Je=Mt.currentProgram;te===!0&&(Je=Us(H,U,N));let gi=!1,Fe=!1,is=!1,ce=Je.getUniforms(),ln=Mt.uniforms;if(wt.useProgram(Je.program)&&(gi=!0,Fe=!0,is=!0),H.id!==w&&(w=H.id,Fe=!0),gi||M!==T){wt.buffers.depth.getReversed()?(st.copy(T.projectionMatrix),tf(st),ef(st),ce.setValue(F,"projectionMatrix",st)):ce.setValue(F,"projectionMatrix",T.projectionMatrix),ce.setValue(F,"viewMatrix",T.matrixWorldInverse);let Pn=ce.map.cameraPosition;Pn!==void 0&&Pn.setValue(F,Lt.setFromMatrixPosition(T.matrixWorld)),Wt.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Fe=!0,is=!0)}if(N.isSkinnedMesh){ce.setOptional(F,N,"bindMatrix"),ce.setOptional(F,N,"bindMatrixInverse");let Ge=N.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ce.setValue(F,"boneTexture",Ge.boneTexture,R))}N.isBatchedMesh&&(ce.setOptional(F,N,"batchingTexture"),ce.setValue(F,"batchingTexture",N._matricesTexture,R),ce.setOptional(F,N,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",N._indirectTexture,R),ce.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",N._colorsTexture,R));let ss=B.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&It.update(N,B,Je),(Fe||Mt.receiveShadow!==N.receiveShadow)&&(Mt.receiveShadow=N.receiveShadow,ce.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ln.envMap.value=vt,ln.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),Fe&&(ce.setValue(F,"toneMappingExposure",v.toneMappingExposure),Mt.needsLights&&nu(ln,is),et&&H.fog===!0&&ot.refreshFogUniforms(ln,et),ot.refreshMaterialUniforms(ln,H,P,j,p.state.transmissionRenderTarget[T.id]),Fi.upload(F,Vl(Mt),ln,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fi.upload(F,Vl(Mt),ln,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(F,"center",N.center),ce.setValue(F,"modelViewMatrix",N.modelViewMatrix),ce.setValue(F,"normalMatrix",N.normalMatrix),ce.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ge=H.uniformsGroups;for(let Pn=0,Ln=Ge.length;Pn<Ln;Pn++){let Wl=Ge[Pn];L.update(Wl,Je),L.bind(Wl,Je)}}return Je}function nu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function iu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,U,B){St.get(T.texture).__webglTexture=U,St.get(T.depthTexture).__webglTexture=B;let H=St.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let B=St.get(T);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,B=0){C=T,E=U,b=B;let H=!0,N=null,et=!1,ct=!1;if(T){let vt=St.get(T);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(vt.__hasExternalTextures)R.rebindTextures(T,St.get(T.texture).__webglTexture,St.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let _t=T.depthTexture;if(vt.__boundDepthTexture!==_t){if(_t!==null&&St.has(_t)&&(T.width!==_t.image.width||T.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ct=!0);let Ut=St.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][B]:N=Ut[U],et=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?N=St.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[B]:N=Ut,I.copy(T.viewport),z.copy(T.scissor),O=T.scissorTest}else I.copy(ut).multiplyScalar(P).floor(),z.copy(Ct).multiplyScalar(P).floor(),O=Vt;if(wt.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&wt.drawBuffers(T,N),wt.viewport(I),wt.scissor(z),wt.setScissorTest(O),et){let vt=St.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,B)}else if(ct){let vt=St.get(T.texture),Pt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,B||0,Pt)}w=-1},this.readRenderTargetPixels=function(T,U,B,H,N,et,ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){wt.bindFramebuffer(F.FRAMEBUFFER,xt);try{let vt=T.texture,Pt=vt.format,Ut=vt.type;if(!Wt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&B>=0&&B<=T.height-N&&F.readPixels(U,B,H,N,Ft.convert(Pt),Ft.convert(Ut),et)}finally{let vt=C!==null?St.get(C).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(T,U,B,H,N,et,ct){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){let vt=T.texture,Pt=vt.format,Ut=vt.type;if(!Wt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-H&&B>=0&&B<=T.height-N){wt.bindFramebuffer(F.FRAMEBUFFER,xt);let _t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.bufferData(F.PIXEL_PACK_BUFFER,et.byteLength,F.STREAM_READ),F.readPixels(U,B,H,N,Ft.convert(Pt),Ft.convert(Ut),0);let Kt=C!==null?St.get(C).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Kt);let re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qu(F,re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,et),F.deleteBuffer(_t),F.deleteSync(re),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,B=0){T.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);let H=Math.pow(2,-B),N=Math.floor(T.image.width*H),et=Math.floor(T.image.height*H),ct=U!==null?U.x:0,xt=U!==null?U.y:0;R.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,B,0,0,ct,xt,N,et),wt.unbindTexture()},this.copyTextureToTexture=function(T,U,B=null,H=null,N=0){T.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,B=null);let et,ct,xt,vt,Pt,Ut,_t,Kt,re,le=T.isCompressedTexture?T.mipmaps[N]:T.image;B!==null?(et=B.max.x-B.min.x,ct=B.max.y-B.min.y,xt=B.isBox3?B.max.z-B.min.z:1,vt=B.min.x,Pt=B.min.y,Ut=B.isBox3?B.min.z:0):(et=le.width,ct=le.height,xt=le.depth||1,vt=0,Pt=0,Ut=0),H!==null?(_t=H.x,Kt=H.y,re=H.z):(_t=0,Kt=0,re=0);let Le=Ft.convert(U.format),Qt=Ft.convert(U.type),Mt;U.isData3DTexture?(R.setTexture3D(U,0),Mt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Mt=F.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Mt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let vn=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Je=F.getParameter(F.UNPACK_SKIP_PIXELS),gi=F.getParameter(F.UNPACK_SKIP_ROWS),Fe=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,le.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ut);let is=T.isDataArrayTexture||T.isData3DTexture,ce=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ln=St.get(T),ss=St.get(U),Ge=St.get(ln.__renderTarget),Pn=St.get(ss.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,Ge.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Ln=0;Ln<xt;Ln++)is&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(T).__webglTexture,N,Ut+Ln),T.isDepthTexture?(ce&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(U).__webglTexture,N,re+Ln),F.blitFramebuffer(vt,Pt,et,ct,_t,Kt,et,ct,F.DEPTH_BUFFER_BIT,F.NEAREST)):ce?F.copyTexSubImage3D(Mt,N,_t,Kt,re+Ln,vt,Pt,et,ct):F.copyTexSubImage2D(Mt,N,_t,Kt,re+Ln,vt,Pt,et,ct);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ce?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Mt,N,_t,Kt,re,et,ct,xt,Le,Qt,le.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Mt,N,_t,Kt,re,et,ct,xt,Le,le.data):F.texSubImage3D(Mt,N,_t,Kt,re,et,ct,xt,Le,Qt,le):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,_t,Kt,et,ct,Le,Qt,le.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,_t,Kt,le.width,le.height,Le,le.data):F.texSubImage2D(F.TEXTURE_2D,N,_t,Kt,et,ct,Le,Qt,le);F.pixelStorei(F.UNPACK_ROW_LENGTH,vn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Je),F.pixelStorei(F.UNPACK_SKIP_ROWS,gi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Fe),N===0&&U.generateMipmaps&&F.generateMipmap(Mt),wt.unbindTexture()},this.copyTextureToTexture3D=function(T,U,B=null,H=null,N=0){return T.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,B,H,N)},this.initRenderTarget=function(T){St.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){E=0,b=0,C=null,wt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Tr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wi=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Yc=new D,Zc=new ie,Kc=new ie,K0=new D,Jc=new kt,rr=new D,ka=new Xe,jc=new kt,Ba=new xr,Ar=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rr),this.boundingSphere.expandByPoint(rr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),t.ray.intersectsSphere(ka)!==!1&&(jc.copy(i).invert(),Ba.copy(t.ray).applyMatrix4(jc),!(this.boundingBox!==null&&Ba.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ba)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ol?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Zc.fromBufferAttribute(i.attributes.skinIndex,t),Kc.fromBufferAttribute(i.attributes.skinWeight,t),Yc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Kc.getComponent(r);if(a!==0){let o=Zc.getComponent(r);Jc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(K0.copy(Yc).applyMatrix4(Jc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},_s=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rr=class extends Pe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ke,h=ke,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qc=new kt,J0=new kt,Cr=class s{constructor(t=[],e=[]){this.uuid=Zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:J0;Qc.multiplyMatrices(o,e[r]),Qc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Rr(e,t,t,$e,en);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new _s),this.bones.push(a),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},$i=class extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pi=new kt,th=new kt,ar=[],eh=new dn,j0=new kt,hs=new Ht,us=new Xe,Ir=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,j0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),eh.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(eh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),us.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pi),th.multiplyMatrices(n,Pi),hs.matrixWorld=th,hs.raycast(t,ar);for(let a=0,o=ar.length;a<o;a++){let l=ar[a];l.instanceId=r,l.object=this,e.push(l)}ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(i*this.count),i,this.count,ul,en));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $n=class extends Pe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class s extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ms=class s extends be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function y(){let v=new D,A=new D,E=0,b=(e-t)/n;for(let C=0;C<=r;C++){let w=[],M=C/r,I=M*(e-t)+t;for(let z=0;z<=i;z++){let O=z/i,G=O*l+o,Y=Math.sin(G),V=Math.cos(G);A.x=I*Y,A.y=-M*n+m,A.z=I*V,u.push(A.x,A.y,A.z),v.set(Y,b,V).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-M),w.push(g++)}x.push(w)}for(let C=0;C<i;C++)for(let w=0;w<r;w++){let M=x[w][C],I=x[w+1][C],z=x[w+1][C+1],O=x[w][C+1];(t>0||w!==0)&&(h.push(M,I,O),E+=3),(e>0||w!==r-1)&&(h.push(I,z,O),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let A=g,E=new Ot,b=new D,C=0,w=v===!0?t:e,M=v===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let I=g;for(let z=0;z<=i;z++){let G=z/i*l+o,Y=Math.cos(G),V=Math.sin(G);b.x=w*V,b.y=m*M,b.z=w*Y,u.push(b.x,b.y,b.z),f.push(0,M,0),E.x=Y*.5+.5,E.y=V*.5*M+.5,d.push(E.x,E.y),g++}for(let z=0;z<i;z++){let O=A+z,G=I+z;v===!0?h.push(G,G+1,O):h.push(G+1,G,O),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $o=class s extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new D,v=new D,A=new D;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],A),l(_,v,A,y)}function l(y,_,v,A){let E=A+1,b=[];for(let C=0;C<=E;C++){b[C]=[];let w=y.clone().lerp(v,C/E),M=_.clone().lerp(v,C/E),I=E-C;for(let z=0;z<=I;z++)z===0&&C===E?b[C][z]=w:b[C][z]=w.clone().lerp(M,z/I)}for(let C=0;C<E;C++)for(let w=0;w<2*(E-C)-1;w++){let M=Math.floor(w/2);w%2===0?(f(b[C][M+1]),f(b[C+1][M]),f(b[C][M])):(f(b[C][M+1]),f(b[C+1][M+1]),f(b[C+1][M]))}}function c(y){let _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(v,1-A)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],A=a[y+4],E=Math.max(_,v,A),b=Math.min(_,v,A);E>.9&&b<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let y=new D,_=new D,v=new D,A=new D,E=new Ot,b=new Ot,C=new Ot;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(a[M+0],a[M+1]),b.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),A.copy(y).add(_).add(v).divideScalar(3);let I=m(A);x(E,M+0,y,I),x(b,M+2,_,I),x(C,M+4,v,I)}}function x(y,_,v,A){A<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Pr=class s extends $o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Lr=class s extends be{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new D,g=new Ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,_=y,v=y+n+1,A=y+n+2,E=y+1;o.push(_,v,E),o.push(v,A,E)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xi=class s extends be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(i+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],A=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&d.push(_,v,E),(p!==n-1||l<Math.PI)&&d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pe=class extends Wn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Dr=class extends Wn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function or(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Q0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,o=2*e-n;break;case tc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=t,l=2*n-e;break;case tc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+_*a[l+A]+v*a[u+A];return r}},qo=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Yo=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Q0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Ao;var oi=class extends rn{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=dr;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends rn{};Zo.prototype.ValueTypeName="color";var Ko=class extends rn{};Ko.prototype.ValueTypeName="number";var Jo=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends rn{InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends rn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=dr;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends rn{};jo.prototype.ValueTypeName="vector";var nh={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Qo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},tg=new Qo,bs=class{constructor(t){this.manager=t!==void 0?t:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var tl=class extends bs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=nh.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=xs("img");function l(){h(),nh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Nr=class extends bs{constructor(t){super(t)}load(t,e,n,i){let r=new Pe,a=new tl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Fr=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zr=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ha=new kt,ih=new D,sh=new D,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sh),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nl=class extends el{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new nl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xl="\\[\\]\\.:\\/",eg=new RegExp("["+xl+"]","g"),vl="[^"+xl+"]",ng="[^"+xl.replace("\\.","")+"]",ig=/((?:WC+[\/:])*)/.source.replace("WC",vl),sg=/(WCOD+)?/.source.replace("WCOD",ng),rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),og=new RegExp("^"+ig+sg+rg+ag+"$"),lg=["material","materials","bones","map"],il=class{constructor(t,e,n){let i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(t){let e=og.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=il;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Jt=.03333333333333333,Ji=9.81,ci=.0125,$r=1.5,an=.31,gt=(s,t,e)=>s<t?t:s>e?e:s,He=(s,t,e)=>s+(t-s)*e,rt=(s,t,e=0)=>Math.sqrt(s*s+t*t+e*e),Ml=s=>1/(1+Math.exp(-s)),ji=(s,t)=>{let e=(s-t)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function cg(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.n=()=>Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e()),e}var Qi={b0:4.63,lnD:-2.2,a:.03,head:-.9,press:-.42,lane:0};function ws(s,t){let e=Math.max(52.5-s,.3),n=rt(e,t),i=Math.atan2(3.66*2*e,e*e+t*t-3.66*3.66);return{d:n,ang:i<0?i+Math.PI:i}}function _l(s,t,e=0,n=0,i=0){let{d:r,ang:a}=ws(s,t);return gt(Ml(Qi.b0+Qi.lnD*Math.log(r)+Qi.a*a+Qi.head*e+Qi.press*n+Qi.lane*i),.005,.95)}var ts=(s,t)=>{let e=rt(52.5-s,t*.85);return .008+.014*((s+52.5)/(2*52.5))+.3*Math.exp(-e/12)*(.5+.5*Math.exp(-Math.abs(t)/13))},Gr=(s,t)=>{let e=$r/ci;return Math.sqrt((t*t+e)*Math.exp(2*ci*s)-e)},hg=(s,t)=>{let e=$r/ci,n=(s*s+e)*Math.exp(-2*ci*t)-e;return n>0?Math.sqrt(n):0};function yl(s,t){let e=0,n=6;for(let i=0;i<n;i++){let r=hg(s,(i+.5)*t/n);if(r<.4)return 9;e+=t/n/r}return e}var ug=new Set(["pac","acc","agi","bal","str","jmp","sta","agg"]),Eh={GK:{GK:1,DEF:.22,MID:.2,FWD:.18},DEF:{GK:.18,DEF:1,MID:.86,FWD:.66},MID:{GK:.16,DEF:.84,MID:1,FWD:.92},FWD:{GK:.15,DEF:.62,MID:.88,FWD:1}},bl=class{constructor(t,e,n,i,r,a){this.x=.01,this.z=.01,this.vx=.01,this.vz=.01,this.yaw=.01,this.px_=.01,this.pz_=.01,this.pyaw=.01,this.tx=.01,this.tz=.01,this.want=.01,this.au=.01,this.aw=.01,this.acc=.01,this.turn=.01,this.sta=.999,this.cool=.01,this.stun=.01,this.think=.01,this.hold=.01,this.run=.01,this.runW=.01,this.drb=.01,this.inGoal=0,this.k=e,this.team=n,this.a=i,this.fit=r,this.gk=a.cat==="GK",this.tier=gt((a.px-20)/55,0,1),this.w0=(a.py-50)/50*34,this.cat=a.cat,this.label=a.label,this.vmax=6.7+gt(i.pac-.45,0,.55)*4.9,this.amax=5.2+i.acc*3.4,this.foot=t.foot,this.wf=t.wf,this.h=t.h,this.id=t.id,this.name=t.name,this.full=t.full,this.num=t.num,this.ovr=t.ovr,this.src=t.src,this.yellow=0,this.look=null,this.act=null,this.dive=null,this.slide=null,this.setTarget=null,this.hands=!1,this.plan=null,this.dx=null,this.dz=null,this.jumpAt=0,this.lunge=0,this.st={pass:0,passOk:0,shots:0,sot:0,goals:0,assists:0,xg:0,tackles:0,inter:0,saves:0,touches:0,dribbles:0,lost:0,key:0,dist:0,heat:new Uint16Array(384),pos:[]}}},es=class{constructor(t){this.r=cg(t.seed??1),this.playTime=(t.minutes||6)*60,this.t=0,this.live=0,this.half=1,this.phase="dead",this.score=[0,0],this.events=[],this.outbox=[],this.shots=[],this.control=null,this.ball={x:0,y:.11,z:0,vx:0,vy:0,vz:0,spin:0,owner:null,last:null,prevTouch:null,inNet:0,path:[]},this.teams=[t.home,t.away].map((e,n)=>this.makeTeam(e,n)),this.all=[...this.teams[0].players,...this.teams[1].players],this.restart({type:"kickoff",team:0,x:0,z:0},!0)}makeTeam(t,e){let n={i:e,name:t.name,side:e?-1:1,style:{press:.5,line:.5,width:.5,direct:.5,tempo:.5,...t.style},edge:t.edge||0,poss:0,lineU:-30,stats:{shots:0,sot:0,xg:0,pass:0,passOk:0,tackles:0,inter:0,corners:0,fouls:0,saves:0,yellow:0,off:0,dist:0}};return n.players=t.players.map((i,r)=>{let a=i.slot,o=(Eh[i.cat||a.cat]||Eh.MID)[a.cat],l={};for(let[u,f]of Object.entries(i.a))l[u]=gt(f*(ug.has(u)?1:He(.72,1,o))/100,.05,1.05);l.fit=o;let c=(a.px-50)*.8,h=(a.py-50)/50*34;return new bl(i,r,e,l,o,a)}),n}get minute(){let t=this.playTime/2,e=(this.live-(this.half-1)*t)/t*45;return Math.min(Math.floor((this.half-1)*45+e)+1,this.half*45)}emit(t,e={}){let n={type:t,t:this.t,min:this.minute,...e};return this.events.push(n),this.outbox.push(n),n}U(t,e){return e*t.side}opp(t){return this.teams[1-t.i]}step(){let t=this.ball;this.t+=Jt;for(let e of this.all)e.px_=e.x,e.pz_=e.z,e.pyaw=e.yaw;if(t.px=t.x,t.py=t.y,t.pz=t.z,this.phase==="over"){for(let e of this.all)this.steer(e,e.x,e.z,0);return}this.phase==="dead"?this.stepDead():(this.live+=Jt,t.owner&&(this.teams[t.owner.team].poss+=Jt)),this.predict(),this.shape();for(let e of this.teams)this.teamBrain(e);t.owner&&this.phase==="live"&&this.ownerBrain(t.owner);for(let e of this.all)this.integrate(e);this.collide();for(let e=0;e<4;e++)this.ballStep(Jt/4);if(this.phase==="live"&&(this.contests(),this.bounds()),this.phase==="live"&&this.live>=this.playTime/2*this.half&&!this.danger()&&this.endHalf(),(this.tick=(this.tick||0)+1)%6===0&&this.phase==="live")for(let e of this.all){let n=this.teams[e.team],i=this.U(n,e.x),r=e.z*n.side;e.st.heat[gt((i+52.5)/(2*52.5)*24|0,0,23)*16+gt((r+34)/68*16|0,0,15)]++}}danger(){let t=this.ball;return this.live<this.playTime/2*this.half+6&&(t.shot||Math.abs(t.x)>34)}endHalf(){if(this.half===1){this.half=2,this.emit("half");for(let t of this.teams)t.side*=-1;for(let t of this.all)t.sta=Math.min(1,t.sta+.12);this.live=this.playTime/2,this.restart({type:"kickoff",team:1,x:0,z:0},!0)}else this.phase="over",this.ball.owner=null,this.emit("full")}predict(){let t=this.ball,e=t.path,{x:n,y:i,z:r,vx:a,vy:o,vz:l}=t,c=.1;for(let h=0;h<30;h++){e[h]=e[h]||{},e[h].x=n,e[h].y=i,e[h].z=r;let u=rt(a,o,l),f=1-ci*u*c;if(a*=f,l*=f,o*=f,i>.11+.02||o>.5)o-=Ji*c,i+=o*c,i<.11&&(i=.11,o=-o*.55,a*=.88,l*=.88,o<.8&&(o=0));else{let d=rt(a,l),g=Math.max(0,d-$r*c);d>0&&(a*=g/d,l*=g/d)}n+=a*c,r+=l*c}}reach(t,e=1){let n=this.ball.path,i=t.vmax*.92;for(let a=0;a<30;a++){let o=n[a];if(o.y>e||Math.abs(o.x)>52.5+1||Math.abs(o.z)>35)continue;let l=rt(o.x-t.x,o.z-t.z);if(Math.max(0,l-.55)/i+(t.stun>0?t.stun:.12)<=a*.1+.05)return{t:a*.1,x:o.x,z:o.z,y:o.y}}let r=n[29];return{t:3+rt(r.x-t.x,r.z-t.z)/i,x:gt(r.x,-52.5,52.5),z:gt(r.z,-34,34),y:r.y}}shape(){let t=this.ball,e=t.owner?t.owner.team:t.last?t.last.team:0;for(let n of this.teams){let i=gt(this.U(n,t.x),-52.5,52.5),r=t.z*n.side,a=e===n.i,o=n.style,c=this.opp(n).players.filter(x=>!x.gk).map(x=>this.U(n,x.x)).sort((x,m)=>m-x);n.offside=Math.max(c[0],i,0),n.has=a,n.hasK=(n.hasK??.5)+((a?1:0)-(n.hasK??.5))*.035;let h=n.hasK,u=(o.line-.5)*12,f=He(gt(i*.62-15+u,-39,-4+u),gt(i*.62-11+u,-30,10+u),h),d=He(27,43,h),g=He(.6+o.width*.08,.84+o.width*.2,h);n.lineU+=gt(f-n.lineU,-.25,.25);for(let x of n.players){if(x.gk)continue;let m=n.lineU+x.tier*d,p=x.w0*g+r*He(.36,.1,h);x.cat==="DEF"&&Math.abs(x.w0)>18&&a&&(m+=11*o.width*gt((i+20)/40,0,1)*x.a.sta),a&&(m=Math.min(m,Math.max(n.offside-.8,i))),x.au=gt(m,-52.5+4,52.5-5),x.aw=gt(p,-34+1.5,34-1.5)}}}teamBrain(t){let e=this.ball,n=this.opp(t),i=e.owner,r=i&&i.team===t.i,a=this.phase==="live",o=this.control&&this.control.team===t.i?this.control.player:null,l=t.style,c=[];if(a&&!i){if(c=t.players.filter(f=>!f.gk||Math.abs(e.x+t.side*52.5)<20).map(f=>({p:f,r:this.reach(f,f.gk?2.4:2)})).sort((f,d)=>f.r.t-d.r.t),e.target&&e.target.team===t.i&&e.kickAge<2.5){let f=c.find(d=>d.p===e.target);f&&(c=[f,...c.filter(d=>d!==f)])}}else a&&!r&&(c=t.players.filter(f=>!f.gk).map(f=>({p:f,d:rt(f.x-e.x,f.z-e.z)+(this.U(t,f.x)>this.U(t,e.x)+1?5:0)})).sort((f,d)=>f.d-d.d));let h=new Map;if(a&&!r&&!t.has){let f=n.players.filter(g=>!g.gk&&g!==i).sort((g,x)=>ts(this.U(n,x.x),x.z)-ts(this.U(n,g.x),g.z)),d=new Set(t.players.filter(g=>!g.gk&&g!==c[0]?.p));for(let g of f.slice(0,7)){let x=null,m=13;for(let p of d){let y=rt(p.au*t.side-g.x,p.aw*t.side-g.z)*.7+rt(p.x-g.x,p.z-g.z)*.3;y<m&&(m=y,x=p)}x&&(h.set(x,g),d.delete(x))}}let u=this.U(t,e.x);for(let f of t.players){if(f===i)continue;if(f.setTarget){this.steer(f,f.setTarget.x,f.setTarget.z,f.setTarget.v??.6,f.setTarget.look);continue}if(f===o&&a){this.userMove(f);continue}if(f.gk){this.keeper(t,f,c);continue}let d=f.au*t.side,g=f.aw*t.side,x=.42;if(a&&!i&&c[0]){let p=c.findIndex(y=>y.p===f);if(p===0||p===1&&c[1].r.t<c[0].r.t+.5&&e.target!==c[0].p){let y=c[p].r;if(e.y>1.2&&this.t>(f.jumpAt||0))for(let _ of[2,3]){let v=e.path[_];if(v.y>1.5&&v.y<2.5&&rt(v.x-f.x-f.vx*_*.1,v.z-f.z-f.vz*_*.1)<1){f.jumpAt=this.t+1.6,this.outbox.push({type:"act",p:f,kind:"jump",c:_*.1});break}}this.steer(f,y.x,y.z,1,e);continue}}if(a&&i&&!r){let p=c.findIndex(A=>A.p===f),y=c[p]?.d??99,_=11+l.press*16+(u<-10?8:0);if(p===0&&y<_+14){let A=-52.5*t.side-e.x,E=-e.z,b=rt(A,E)||1,C=y>3?1:.25,w=Math.min(.45,y/9);this.steer(f,e.x+i.vx*w+A/b*C,e.z+i.vz*w+E/b*C,y>3.2||rt(i.vx,i.vz)>4?1:.55,e);continue}if(p===1&&y<_&&u<22){let A=-52.5*t.side-e.x,E=-e.z,b=rt(A,E)||1;this.steer(f,e.x+A/b*4.5,e.z+E/b*4.5,.85,e);continue}let v=h.get(f);if(v){let A=-52.5*t.side-v.x,E=-v.z,b=rt(A,E)||1,C=gt(.16-this.U(t,v.x)/50,.05,.9),w=1.3+Math.min(3.2,rt(e.x-v.x,e.z-v.z)*.085),M=v.x+A/b*w+(e.x-v.x)*.04,I=v.z+E/b*w+(e.z-v.z)*.04;d=He(d,M,C),g=He(g,I,C),x=.55+.4*C}u<-5&&(x=Math.max(x,.75))}if(a&&r){let p=this.support(t,f,i,d,g);d=p.x,g=p.z,x=p.v}let m=rt(d-f.x,g-f.z);m>9&&(x=Math.max(x,.72)),m>18&&(x=Math.max(x,.9)),this.steer(f,d,g,x,e)}}support(t,e,n,i,r){let a=this.ball,o=this.U(t,e.x),l=this.U(t,a.x),c=t.side,h=rt(e.x-a.x,e.z-a.z);if(e.run=Math.max(0,e.run-Jt),e.run<=0&&e.tier>.5&&l>-25&&h<38&&this.r()<Jt*(.34+.5*e.a.pos*e.a.pac+.2*t.style.direct)&&(e.run=1.4+this.r()*1.6,e.runW=gt(e.z*c+(this.r()-.5)*10,-26,26)*.72),e.run>0){let u=t.offside-.4;return{x:(a.passTo===e?52.5-6:o>u-.5?u:Math.min(u+6,52.5-7))*c,z:e.runW*c,v:1}}if(l>26&&Math.abs(a.z)>13&&e.tier>.55){let u=[[46.5,-Math.sign(a.z*c)*-2.5],[45.5,Math.sign(a.z*c)*-4.5],[40.5,0],[35.5,Math.sign(a.z*c)*-6]],f=u[e.k%4];return{x:Math.min(f[0],Math.max(t.offside,l)-.3)*c,z:f[1]*c,v:.9}}if(h<26){let u=-9,f=i,d=r,g=this.opp(t);for(let x=0;x<5;x++){let m=x/5*6.283+e.k,p=x?4.5:0,y=gt(i+Math.cos(m)*p,-52.5+2,52.5-2),_=gt(r+Math.sin(m)*p,-33,33),v=9;for(let E of g.players){let b=Wr(E.x,E.z,a.x,a.z,y,_);b<v&&(v=b)}let A=Math.min(v,5)*.5-rt(y-i,_-r)*.1-Math.abs(rt(y-a.x,_-a.z)-13)*.05;A>u&&(u=A,f=y,d=_)}i=f,r=d}return{x:i,z:r,v:l>15?.7:.55}}keeper(t,e,n){let i=this.ball,r=-52.5*t.side,a=this.phase==="live";if(e.dive)return;if(a&&i.shot&&i.shot.team!==t.i&&!i.shot.done){let d=i.shot;if(d.react=d.react??.36-.19*e.a.gkRef+(d.set==="Penalty"?.17+this.r()*.2:0),this.t-d.t0<d.react){this.steer(e,e.x,e.z,0,i);return}let g=Math.sign(r),x=i.vx*g>1?(e.x+.25*-g-i.x)/i.vx:9;if(x>0&&x<1.3){let m=1-ci*rt(i.vx,i.vz)*x*.5,p=i.z+i.vz*m*x+.5*i.spin*i.vx*x*x,y=Math.max(.11,i.y+i.vy*x-.5*Ji*x*x),_=p-e.z,v=Math.abs(_)-.35,A=(this.r()-.5)*.5*(1.1-e.a.gkPos);if(d.err=d.err??A,Math.abs(p)<3.66+.3&&y<2.44+.25){let E=v/(3.4+1.6*e.a.gkDiv)+.08;if(v<.15){this.steer(e,e.x,p,1,i),x<.35&&(e.dive={side:Math.sign(_)||1,t:0,dz:_+d.err,h:y,flat:!0,T:.2});return}if(x<=E+.06){e.dive={side:Math.sign(_)*1,t:0,dz:gt(_+d.err,-3.1,3.1),h:gt(y,.1,2.5),T:gt(x,.18,.62)},this.emit("dive",{p:e});return}this.steer(e,e.x,e.z+Math.sign(_)*1.2,.8,i);return}}}if(a&&!i.owner&&!i.shot&&n[0]&&Math.abs(r-i.x)<24){let d=n.find(x=>x.p===e),g=this.reachTeam(1-t.i);if(d&&Math.abs(d.r.x-r)<15.5&&Math.abs(d.r.z)<19&&d.r.t<g-.12+.25*(e.a.gkPos-.7)&&(d.r.t<(n.find(x=>x.p!==e)?.r.t??9)+.1||d.r.y>1.2)){this.steer(e,d.r.x,d.r.z,1,i);return}}let o=rt(i.x-r,i.z),l=gt(1+(o<28?(28-o)*.16:(o-28)*.13),.9,o<28?4.6:11),c=a&&i.owner&&i.owner.team!==t.i&&o<17&&this.pressure(i.owner,3.5)<.12?1:0,h=Math.min(l+c*3.2,o-2.2),u=r+(i.x-r)/o*Math.max(h,.6),f=gt(i.z/o*Math.max(h,.6)*1.08,-4.6,4.6);this.steer(e,u,f,c?1:o<30?.7:.35,i)}reachTeam(t){let e=9;for(let n of this.teams[t].players)n.gk||(e=Math.min(e,this.reach(n,1.2).t));return e}laneCount(t,e){let n=0;for(let i of this.opp(e).players)!i.gk&&(i.x-t.x)*e.side>0&&Wr(i.x,i.z,t.x,t.z,52.5*e.side,gt(t.z,-2.5,2.5))<1.4&&n++;return Math.min(n,3)}pressure(t,e=4){let n=0;for(let i of this.teams[1-t.team].players){let r=rt(i.x-t.x,i.z-t.z);r<e&&(n+=(1-r/e)**1.3*(i.stun>0?.3:1))}return Math.min(1,n)}footFor(t,e){let n=ji(e,t.yaw),i=n>0?1:0,r=t.foot==="L"?"L":"R",a=Math.abs(n)<.35?r:i?"R":"L",o=a!==r,l=(t.wf||3)/5;return o&&l<.75&&Math.abs(n)<1.1?{foot:r,pen:.12}:{foot:a,pen:o?(1-l)*.75:0}}ownerBrain(t){let e=this.teams[t.team],n=this.ball,i=e.style,r=this.U(e,t.x),a=t.z*e.side;if(t.hold=(t.hold||0)+Jt,t.act){this.steer(t,t.x+t.vx*.3,t.z+t.vz*.3,.5,t.act.look);return}if(this.control&&this.control.player===t){this.userMove(t);return}if(t.gk){this.steer(t,gt(t.x+e.side*2,-52.5+1.5,52.5-1.5),t.z,t.hold<.8?.3:0,{x:0,z:t.z}),t.hold>1.1&&this.choosePass(t,e,!0);return}t.think-=Jt;let o=this.pressure(t);if(t.think<=0){t.think=.16+.16*(1-t.a.rea)+(1-i.tempo)*.08;let h=this.options(t,e,o);t.plan=h;let u=.22+.25*(1-t.a.ctl);if(t.hold>u){if(h.shot>h.pass.v&&h.shot>h.drib.v){this.shoot(t,e,o);return}if(h.pass.v>h.drib.v&&h.pass.to&&(h.pass.ok>.4||r>0)){this.pass(t,e,h.pass);return}if(o>.45&&r<-18&&h.drib.v<0&&h.pass.v<0){this.clear(t,e);return}}t.dx=h.drib.x,t.dz=h.drib.z}let l=t.dx??52.5*e.side,c=t.dz??t.z;this.steer(t,l,c,o>.25||r>5?.95:.6,null)}options(t,e,n){let i=this.opp(e),r=this.U(e,t.x),a=t.z*e.side,o=t.a,l=.008*(1.25-o.vis),c=e.style,{d:h,ang:u}=ws(r,a),f=-9;if(h<30&&r<52.5-.5){let p=0;for(let v of i.players)v.gk||Wr(v.x,v.z,t.x,t.z,52.5*e.side,gt(t.z,-2,2))<.9&&(v.x-t.x)*e.side>0&&(p+=.35);let y=this.footFor(t,Math.atan2(52.5*e.side-t.x,-t.z)),_=h>18?o.lng*.75+o.fin*.25:o.fin;f=_l(r,a,0,n,this.laneCount(t,e))*(.45+.85*_)*(1-Math.min(p,.75))*(1-y.pen*.5)*He(1.6,.22,gt((h-9)/13,0,1))+(h<11&&u>.5?.1:0)+this.r.n()*l}let d=this.bestPass(t,e,n,l),g={v:-1},x=Math.atan2(t.vz,t.vx),m=rt(t.vx,t.vz);for(let p=0;p<9;p++){let y=Math.atan2(-t.z*.35,52.5*e.side-t.x),_=y+(p-4)*.62,v=6.5,A=t.x+Math.cos(_)*v,E=t.z+Math.sin(_)*v;if(Math.abs(A)>52.5-.8||Math.abs(E)>34-.8)continue;let b=1;for(let M of i.players){if(M.gk&&r<25)continue;let I=Wr(M.x+M.vx*.3,M.z+M.vz*.3,t.x,t.z,A,E);rt(M.x-t.x,M.z-t.z)<11&&(b*=1-.62*Math.exp(-(I*I)/3.2)*(1.12-.62*o.dri-.18*o.pac+.16*M.a.tck))}let C=m>3?Math.abs(ji(_,x))*.0022:0,w=b*ts(this.U(e,A),E)*1.1-(1-b)*(.012+ts(-this.U(e,t.x),t.z)*.7)-C+this.r.n()*l*.4+(c.direct-.5)*.002;w>g.v&&(g={v:w,x:t.x+Math.cos(_)*9,z:t.z+Math.sin(_)*9,keep:b})}return t.hold>3.5&&(g.v-=.004*(t.hold-3.5)),{shot:f,pass:d,drib:g}}passRisk(t,e,n,i,r,a,o){let l=1;for(let c of i.players){let h=9;for(let u=1;u<=5;u++){let f=u/5;if(o&&f<.75)continue;let d=He(t.x,e,f),g=He(t.z,n,f),x=o?o*f:yl(r,a*f),m=Math.max(0,rt(c.x+c.vx*.25-d,c.z+c.vz*.25-g)-.75)/(c.vmax*.8)+.2;h=Math.min(h,m-x)}l*=Ml((h+.05)*5.5+1.5)}return l}bestPass(t,e,n,i,r){let a=this.opp(e),o=t.a,l=e.style,c={v:-1,to:null},h=this.U(e,t.x);for(let u of e.players){if(u===t||u.gk&&(h>-12||n<.35))continue;let f=this.U(e,u.x);if(f>e.offside+.1&&f>h)continue;let d=[.35,u.run>0||u.tier>.45&&f>0?1.25:0];for(let g=0;g<3;g++){let x,m,p=0,y="pass",_=rt(u.x-t.x,u.z-t.z);if(_<4||_>62)continue;if(g===0){let V=_/15;x=u.x+u.vx*V*.8,m=u.z+u.vz*V*.8}else if(g===1){if(!d[1])continue;let V=7+u.a.pac*6;x=u.x+e.side*V,m=u.z*.9+u.vz*.7,y="through"}else{if(_<20)continue;let V=Math.abs(t.z)>15&&h>24&&Math.abs(u.z)<11&&f>34;y=V?"cross":"long",x=u.x+u.vx*.9,m=u.z+u.vz*.9,u.run>0&&!V&&(x+=e.side*7)}if(Math.abs(x)>52.5-1.5||Math.abs(m)>33)continue;let v=rt(x-t.x,m-t.z),A,E;if(g===2)E=.95+v*.026,p=E,A=0;else{if(A=Gr(v,g===1?4.2:6.2),A>24)continue;E=yl(A,v)}let b=Math.max(0,rt(u.x-x,u.z-m)-.8)/(u.vmax*.9),C=Ml((E-b+.35)*5),w=g===2?y==="cross"?o.crs:o.lpa:o.pas,M=this.passRisk(t,x,m,a,A,v,p)*C*(1-(1.02-w)*(.1+v*.011)*(1+n*.8));y==="cross"?M=(.12+.26*o.crs)*(.7+.5*u.a.hea)*(1-.3*n):g===2&&(M*=.66);let I=this.U(e,x),z=ts(I,m)*(y==="cross"?1.75:1)+(g===2?0:.0035),O=1-.35*this.pressure(u,3.2),G=(l.direct-.5)*(I-h)*22e-5,Y=M*z*O-(1-M)*(.01+ts(-I,m)*.8)+G+this.r.n()*i+n*.004-(r&&I<-30,0);Y>c.v&&Object.assign(c,{v:Y,to:u,tx:x,tz:m,type:y,d:v,v0:A,ok:M,air:p})}}return c}choosePass(t,e,n){let i=this.bestPass(t,e,this.pressure(t),.004,!0);i.to?this.pass(t,e,i):n&&this.clear(t,e)}clear(t,e){this.pass(t,e,{to:null,tx:t.x+e.side*38,tz:gt(t.z*1.4+(this.r()-.5)*16,-30,30),type:"clear",d:40,air:1.8})}startAct(t,e,n,i,r,a){t.act={kind:e,t:0,c:n,look:i,fn:r,foot:a,done:!1},this.outbox.push({type:"act",p:t,kind:e,c:n,foot:a})}pass(t,e,n){let i=this.ball,r=Math.atan2(n.tz-t.z,n.tx-t.x),a=this.footFor(t,r);i.passTo=n.to;let o=t.gk&&t.hands&&n.d>6;this.startAct(t,o?n.air?"punt":"throw":n.air?"long":"pass",n.air?.22:.15,{x:n.tx,z:n.tz},()=>{let l=t.a,c=this.pressure(t),h=n.type==="cross"?l.crs:n.air?l.lpa:l.pas,u=(.012+.075*(1.02-h))*(1+c*.9+a.pen*1.6)*(1-.2*e.edge),f=n.tx,d=n.tz;if(n.to){let _=n.air||yl(n.v0,n.d);n.type==="pass"&&(f=n.to.x+n.to.vx*_*.8,d=n.to.z+n.to.vz*_*.8)}let g=f-i.x,x=d-i.z,m=Math.max(rt(g,x),1),p=Math.atan2(x,g)+this.r.n()*u,y=1+this.r.n()*u*.9;if(n.air){let _=m/n.air*(1+.0065*m)*y;i.vx=Math.cos(p)*_,i.vz=Math.sin(p)*_,i.vy=.5*Ji*n.air*(n.type==="cross"?1.12:1.02),i.spin=n.type==="cross"?Math.sign(x*g||1)*.012*l.crv:0}else{let _=Math.min(Gr(m,n.type==="through"?4.2:6.4),25)*y;i.vx=Math.cos(p)*_,i.vz=Math.sin(p)*_,i.vy=.15+_*.012,i.spin=0}this.release(t,n.type==="clear"?null:n.to),n.type!=="clear"&&(t.st.pass++,e.stats.pass++,i.passFrom=t,i.passInfo={x:t.x,z:t.z,type:n.type,ok:n.ok,d:n.d,press:c},this.log&&this.log.push(i.passInfo)),this.markOffside(e,t),this.outbox.push({type:"kick",p:t,kind:n.type,v:rt(i.vx,i.vz)})},a.foot)}release(t,e){let n=this.ball;n.owner&&(n.owner.hold=0,n.owner.hands=!1),n.owner=null,n.last=t,n.target=e,n.kickAge=0,n.shot=null,t.cool=.35,t.hold=0,t.think=.1}markOffside(t,e){let n=Math.max(t.offside,0)+.25;this.off=this.phase==="live"&&!this.noOffside?new Set(t.players.filter(i=>i!==e&&this.U(t,i.x)>n)):null,this.noOffside=!1}shoot(t,e,n,i){let r=this.ball,a=t.a,o=this.U(e,t.x),l=t.z*e.side,{d:c}=ws(o,l),h=_l(o,l,0,n,this.laneCount(t,e)),u=52.5*e.side,f=this.opp(e).players.find(_=>_.gk),d=this.footFor(t,Math.atan2(-t.z,u-t.x)),g=Math.sign(-(f?f.z:0)||this.r()-.5),m=(this.r()<.72?g:-g)*3.66*(.62+.24*this.r()),p=this.r()<.62,y=p?.25+this.r()*.35:1.35+this.r()*.75;this.startAct(t,"shot",.23,{x:u,z:m},()=>this.strike(t,e,{tz:m,ty:y,xg:h,press:this.pressure(t),pen:d.pen,d:c,power:i??.62+.38*this.r()}),d.foot)}strike(t,e,n){let i=this.ball,r=t.a,a=52.5*e.side,o=n.head?r.hea:n.d>18?r.lng*.65+r.fin*.35:r.fin,l=gt(o*.9+r.com*.1,.2,1.1),c=a-i.x,h=n.tz-i.z,u=rt(c,h),f=n.head?11+6*r.hea+3*r.str:(18.5+13*r.shp*n.power)*(n.d<9?.86:1),d=(.056+.158*(1.12-l))*(1+.65*n.press+.9*n.pen)*(n.head?1.3:He(.74,1.42,gt((n.d-8)/16,0,1)))*(n.fk?.8:1)*Math.exp(-.3*e.edge),g=Math.atan2(h,c)+this.r.n()*d,x=u/f,m=(n.ty-i.y)/x+.5*Ji*x*(1+.004*u)+this.r.n()*d*f*.72,p=n.head?0:(this.r()<r.crv*.6?1:0)*Math.sign(n.tz||1)*e.side*.016*r.crv;i.vx=Math.cos(g)*f,i.vz=Math.sin(g)*f,i.vy=m,p?(i.spin=p,i.vz-=.5*p*i.vx*x):i.spin=0,this.release(t,null);let y={t0:this.t,team:e.i,p:t,xg:n.xg,u:this.U(e,t.x),w:t.z*e.side,min:this.minute,res:"off",head:!!n.head,press:n.press,lane:this.laneCount(t,e),set:n.set||null,half:this.half};i.shot=y,this.shots.push(y),t.st.shots++,t.st.xg+=n.xg,e.stats.shots++,e.stats.xg+=n.xg,i.passFrom&&i.passFrom.team===e.i&&i.passFrom!==t&&i.recvAge<6&&(y.assist=i.passFrom,i.passFrom.st.key++),this.emit("shot",{p:t,team:e.i,xg:n.xg,d:n.d,shot:y}),this.outbox.push({type:"kick",p:t,kind:"shot",v:f})}userMove(t){let e=this.control,n=this.teams[t.team],i=rt(e.x,e.z),r=this.ball.owner===t,a=e.sprint?1:.66;if(!t.act){if(r){t.hold+=0;let o=this.pressure(t);if(e.shoot!=null){let c=e.shoot;e.shoot=null,this.shoot(t,n,o,gt(.35+c*.65,.35,1));return}if(e.pass||e.through||e.lob){let c=e.pass?"pass":e.through?"through":"long";e.pass=e.through=e.lob=!1;let h=i>.2?Math.atan2(e.z,e.x):t.yaw,u=null,f=-9;for(let d of n.players){if(d===t)continue;let g=rt(d.x-t.x,d.z-t.z),x=Math.abs(ji(Math.atan2(d.z-t.z,d.x-t.x),h));if(g<3||g>(c==="long"?60:38))continue;let m=1.6-x*1.7-Math.abs(g-(c==="long"?28:13))*.022;m>f&&(f=m,u=d)}if(u){let d=c==="through"?8:c==="long"?3:0,g=gt(u.x+u.vx*.5+d*n.side,-52.5+1,52.5-1),x=gt(u.z+u.vz*.5,-33,33),m=rt(g-t.x,x-t.z);this.pass(t,n,{to:u,tx:g,tz:x,d:m,v0:Gr(m,5.5),type:c==="long"?this.U(n,t.x)>24&&Math.abs(t.z)>14?"cross":"long":c,air:c==="long"?.95+m*.026:0}),u.gk||(e.player=u);return}}}else e.tackle&&(e.tackle=!1,t.lunge=.35,this.startSlide(t));if(e.pass=e.through=e.lob=!1,r||(e.shoot=null),i>.15)this.steer(t,t.x+e.x/i*6,t.z+e.z/i*6,a*Math.min(1,i),r?null:rt(t.vx,t.vz)<3?this.ball:null);else if(!r&&!this.ball.owner&&this.ball.target===t){let o=this.reach(t,1.2);this.steer(t,o.x,o.z,1,this.ball)}else this.steer(t,t.x,t.z,0,r?null:this.ball)}}switchPlayer(){let t=this.control,e=this.ball;if(!t)return;let n=this.teams[t.team],i=e.path[4]||e;t.player=n.players.filter(r=>!r.gk&&r!==t.player).sort((r,a)=>rt(r.x-i.x,r.z-i.z)-rt(a.x-i.x,a.z-i.z))[0]}startSlide(t){t.stun>0||t.act||(t.slide={t:0,vx:Math.cos(t.yaw)*Math.max(5,rt(t.vx,t.vz)),vz:Math.sin(t.yaw)*Math.max(5,rt(t.vx,t.vz))},t.stun=1.15,this.outbox.push({type:"act",p:t,kind:"slide",c:0}))}steer(t,e,n,i,r){t.tx=e,t.tz=n,t.want=i,t.look=r===void 0?null:r}integrate(t){t.cool-=Jt,t.stun>0&&(t.stun-=Jt);let e=this.ball,n=e.owner===t,i=t.a;if(t.act){let g=t.act;g.t+=Jt,!g.done&&g.t>=g.c&&(g.done=!0,(n||g.free)&&g.fn()),(g.t>g.c+.28||g.done&&g.t>g.c+.16)&&(t.act=null),!g.done&&!n&&!g.free&&(t.act=null)}let r,a,o=rt(t.vx,t.vz);if(t.dive)this.moveDive(t);else if(t.slide){let g=t.slide;g.t+=Jt;let x=Math.max(0,1-g.t/.75);t.vx=g.vx*x,t.vz=g.vz*x,g.t>1.1&&(t.slide=null)}else{let g=t.tx-t.x,x=t.tz-t.z,m=rt(g,x),p=.9+.1*t.sta,y=t.vmax*p*(n?.86+.1*i.dri:1)*(t.stun>0?.35:1),_=t.want>=.99?y:t.want<=0?0:He(1.3,y,t.want**1.25),v=t.amax*(1-.45*Math.min(1,o/t.vmax));m<.12&&(_=0),(t.want<.99||!n)&&(_=Math.min(_,Math.sqrt(2*4.2*m)+.15));let A=m>.001?g/m*_:0,E=m>.001?x/m*_:0;r=A-t.vx,a=E-t.vz;let b=rt(r,a),C=v*(_<o?1.35:1)*Jt;b>C&&(r*=C/b,a*=C/b),t.vx+=r,t.vz+=a}t.x+=t.vx*Jt,t.z+=t.vz*Jt;let l=rt(t.vx,t.vz);t.acc=(l-o)/Jt,t.st.dist+=l*Jt,t.sta=gt(t.sta-(l>5.5?1:l>3?.35:-.05)*Jt*(.0052-.0034*i.sta)*(360/this.playTime),.25,1);let c=null;t.act&&t.act.look?c=t.act.look:t.look&&(l<4.4||t.gk)&&(c=t.look);let h=Math.atan2(t.vz,t.vx),u=t.yaw;c?u=Math.atan2(c.z-t.z,c.x-t.x):l>.5&&(u=h),t.slide&&(u=t.yaw),t.dive&&(u=t.dive.yaw??(t.dive.yaw=Math.atan2(e.z-t.z,e.x-t.x)*.3+(t.x>0?Math.PI:0)*.7||t.yaw)),t.dive&&(u=t.x>0?Math.PI:0);let f=(6+5*i.agi)*(n?.9:1)*Jt,d=ji(u,t.yaw);t.turn=gt(d,-f,f),t.yaw+=t.turn,t.x=gt(t.x,-52.5-4.2,52.5+4.2),t.z=gt(t.z,-34-3.4,34+3.4),n&&!t.act?.done&&this.carry(t,l)}moveDive(t){let e=t.dive;e.t+=Jt;let n=e.flat?Math.abs(e.dz):Math.max(0,Math.abs(e.dz)-1.35),i=e.t<e.T?1:Math.max(0,1-(e.t-e.T)/.35),r=Math.min(n/e.T,4.2+t.a.gkDiv);t.vz=Math.sign(e.dz)*r*i,t.vx*=.85,e.t>(e.flat?.5:e.T+1.25)&&(t.dive=null,t.stun=.1)}carry(t,e){let n=this.ball,i=this.teams[t.team];if(t.gk&&t.hands){n.x=t.x+Math.cos(t.yaw)*.32,n.z=t.z+Math.sin(t.yaw)*.32,n.y+=(1.12-n.y)*.3,n.vx=t.vx,n.vz=t.vz,n.vy=0;return}t.drb=(t.drb||0)+e/2.5*Jt;let r=.5+Math.min(e,9)*(.05+.055*(1.1-t.a.dri))*(.5-.5*Math.cos(t.drb*6.283)),a=e>1?Math.atan2(t.vz,t.vx):t.yaw,o=t.yaw+gt(ji(a,t.yaw),-.7,.7),l=(t.foot==="L"?-1:1)*.12,c=t.x+Math.cos(o)*r-Math.sin(o)*l,h=t.z+Math.sin(o)*r+Math.cos(o)*l,u=1-Math.exp(-Jt*14),f=n.x,d=n.z;n.x+=(c-n.x)*u+t.vx*Jt*(1-u),n.z+=(h-n.z)*u+t.vz*Jt*(1-u),n.y=Math.max(.11,n.y+(.11-n.y)*.35),n.vx=(n.x-f)/Jt,n.vz=(n.z-d)/Jt,n.vy=0,n.last=t}collide(){let t=this.all;for(let e=0;e<2;e++){for(let n=0;n<22;n++)for(let i=n+1;i<22;i++){let r=t[n],a=t[i],o=a.x-r.x,l=a.z-r.z,c=o*o+l*l,h=an*2;if(c<h*h){let u=Math.sqrt(c)||.01,f=o/u||1,d=l/u,g=(h-u)/2,x=gt(.5+(a.a.str-r.a.str)*.7,.25,.75);r.x-=f*g*2*x,r.z-=d*g*2*x,a.x+=f*g*2*(1-x),a.z+=d*g*2*(1-x);let m=(a.vx-r.vx)*f+(a.vz-r.vz)*d;m<0&&(r.vx+=f*m*x,r.vz+=d*m*x,a.vx-=f*m*(1-x),a.vz-=d*m*(1-x))}}for(let n of t)this.goalFrame(n)}}goalFrame(t){let e=Math.sign(t.x)||1,n=t.x*e,i=an+.06;if(n<52.5-1.2){t.inGoal=0;return}for(let a of[-3.66,3.66]){let o=n-52.5,l=t.z-a,c=rt(o,l);if(c<i){let h=c>1e-4?o/c:-1,u=c>1e-4?l/c:0;t.x=(52.5+h*i)*e,t.z=a+u*i;let f=t.vx*e*h+t.vz*u;f<0&&(t.vx-=f*h*e,t.vz-=f*u)}}let r=t.x*e;if(r<=52.5){t.inGoal=0;return}if(!t.inGoal&&Math.abs(t.z)<3.66-.2&&(t.px_*e<=52.5+.02||t.inGoal)&&(t.inGoal=1),t.inGoal)t.z=gt(t.z,-3.66+an,3.66-an),t.x=Math.min(r,52.5+2-an-.15)*e;else if(r<52.5+2+an&&Math.abs(t.z)<3.66+an){let a=3.66+an-Math.abs(t.z),o=52.5+2+an-r;a<o?(t.z=Math.sign(t.z||1)*(3.66+an),t.vz=0):(t.x=(52.5+2+an)*e,t.vx=0)}}ballStep(t){let e=this.ball;if(e.kickAge=(e.kickAge??9)+t,e.recvAge=(e.recvAge??9)+t,e.owner||e.held)return;let n=e.x,i=e.y,r=e.z,a=rt(e.vx,e.vy,e.vz),o=1-ci*a*t;if(e.vx*=o,e.vy*=o,e.vz*=o,e.spin&&e.y>.11+.05&&(e.vz+=e.spin*e.vx*t*1),e.spin&&(e.spin*=1-.25*t),(e.y>.11+.001||e.vy>0)&&(e.vy-=Ji*t),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<=.11)if(e.y=.11,e.vy<-.7)this.outbox.push({type:"bounce",v:-e.vy}),e.vy*=-.56,e.vx*=.87,e.vz*=.87,e.spin*=.4;else{e.vy=0;let x=rt(e.vx,e.vz),m=Math.max(0,x-$r*t);x>0&&(e.vx*=m/x,e.vz*=m/x)}let l=Math.sign(e.x)||1,c=e.x*l,h=.06+.11;if(c>52.5-.6&&c<52.5+.6){if(e.y<2.44+h)for(let x of[-3.66,3.66]){let m=c-52.5,p=e.z-x,y=rt(m,p);y<h&&this.bouncePost(l,m/(y||1),0,p/(y||1),h-y)}if(Math.abs(e.z)<3.66+.06){let x=e.x*l-52.5,m=e.y-2.44,p=rt(x,m);p<h&&this.bouncePost(l,x/(p||1),m/(p||1),0,h-p)}}let u=e.x*l;if(n*l<=52.5+.11&&u>52.5+.11&&Math.abs(e.z)<3.66&&e.y<2.44&&(e.inNet=l),e.inNet===l){let x=54.38-e.y*.32;u>x&&(e.x=x*l,e.vx*l>2&&this.outbox.push({type:"net",x:e.x,y:e.y,z:e.z,v:e.vx*l}),e.vx*=-.08,e.vz*=.35,e.vy*=.4),Math.abs(e.z)>3.66-.12&&(e.z=Math.sign(e.z)*(3.66-.12),e.vz*=-.1,e.vx*=.5),e.y>2.44-.12&&(e.y=2.44-.12,e.vy*=-.1),u<52.5-.3&&(e.inNet=0)}else u>52.5+.02&&u<52.5+2&&Math.abs(e.z)<3.66+.11&&e.y<2.44&&(Math.abs(r)>=3.66+.11-.02||Math.abs(e.z)>3.66-.1?(e.z=Math.sign(e.z)*(3.66+.11),e.vz*=-.2,e.vx*=.6):n*l>=52.5+2?(e.x=(52.5+2)*l,e.vx*=-.2):i>=2.44&&(e.y=2.44+.11,e.vy*=-.2));let d=52.5+4.4,g=34+3.6;Math.abs(e.x)>d&&(e.x=Math.sign(e.x)*d,e.vx*=-.3),Math.abs(e.z)>g&&(e.z=Math.sign(e.z)*g,e.vz*=-.3),this.phase==="live"&&(e.shot&&!e.shot.done&&this.trySave(),this.touchBodies(n,r))}bouncePost(t,e,n,i,r){let a=this.ball;a.x+=e*r*t,a.y+=n*r,a.z+=i*r;let o=a.vx*t*e+a.vy*n+a.vz*i;o<0&&(a.vx-=1.62*o*e*t,a.vy-=1.62*o*n,a.vz-=1.62*o*i,-o>3&&(this.emit("post",{v:-o}),a.shot&&!a.shot.done&&(a.shot.res="post",a.shot.wood=!0)))}trySave(){let t=this.ball,e=t.shot,n=this.teams[1-e.team],i=n.players.find(f=>f.gk);if(!i||Math.abs(t.x-i.x)>.75)return;let a=i.a,o=i.dive,l;if(o&&!o.flat){let f=gt(o.t/Math.max(o.T,.1),0,1),d=.35+1.5*f,g=He(1,o.h,f),x=i.z+Math.sign(o.dz)*d;l=Th(t.x-i.x,t.y,t.z,0,.75,i.z,0,g,x)}else l=Th(t.x-i.x,t.y,t.z,0,.1,i.z,0,1.95,i.z)-.18-(Math.abs(t.z-i.z)<.9?.12:0);let c=.015+.18*a.gkDiv+.09*a.gkRef-this.teams[e.team].edge*.07;if(l>c)return;let h=rt(t.vx,t.vy,t.vz);e.done=!0,e.res="saved",this.creditSot(e),i.st.saves++,n.stats.saves++;let u=this.r()<gt(1.35-h/27+(a.gkHan-.75)*1.2-(o&&!o.flat?.42:0),.04,.96);if(this.emit("save",{p:i,shot:e,hold:u}),u)this.take(i,!0),i.hands=!0;else{let f=Math.sign(t.z-i.z)||(this.r()<.5?1:-1),d=-Math.sign(i.x),g=this.r()<.6;t.vx=g?-d*(2+this.r()*3):d*(3+this.r()*5),t.vz=f*(3.5+this.r()*5),t.vy=1+this.r()*3,t.last=i,t.target=null,t.kickAge=0,i.cool=.4}}creditSot(t){t.sot||(t.sot=!0,t.p.st.sot++,this.teams[t.team].stats.sot++)}touchBodies(){let t=this.ball,e=rt(t.vx,t.vy,t.vz),n=null,i=9;for(let h of this.all){if(h.cool>0||h.stun>.25||h.dive||t.last===h&&t.kickAge<.3)continue;let u=rt(t.x-h.x,t.z-h.z),f=t.last&&t.last.team!==h.team,d=t.shot?f&&!h.gk?.56:h.gk&&f?.5:.3:f?.3+.2*h.a.int:.62+.28*h.a.ctl+(h===t.target?.2:0);u<d&&u<i&&t.y<(h.gk?2.5:1.95+(h.h?(h.h-180)/100:0))&&(i=u,n=h)}if(!n)return;let r=n,a=t.last&&t.last.team!==r.team,o=this.teams[r.team];if(this.off&&this.off.has(r)&&t.last&&t.last.team===r.team){o.stats.off++,this.emit("offside",{p:r,team:r.team}),this.restart({type:"free",team:1-r.team,x:gt(r.x,-52.5+1,52.5-1),z:r.z,off:!0});return}if(t.shot&&!t.shot.done){if(r.gk&&a)return;t.shot.done=!0,a&&(t.shot.res="blocked",this.emit("block",{p:r,shot:t.shot}),r.st.inter++);let h=.32;t.vx=-t.vx*h+(this.r()-.5)*5,t.vz=t.vz*.5+(this.r()-.5)*6,t.vy=1+this.r()*2.5,t.last=r,r.cool=.3,t.target=null;return}if(t.y>1.25){this.header(r,o,a);return}let l=gt((e-7)/24,0,1)+(t.y>.6?.12:0)+this.pressure(r,1.8)*.16,c=r.gk||this.r()<gt(1.06-l*(1.35-.95*r.a.ctl)-(a?.1-.12*r.a.int:0),.15,.995);a&&(r.st.inter++,o.stats.inter++),c?this.take(r):(t.vx=t.vx*.25+r.vx*.5+(this.r()-.5)*3,t.vz=t.vz*.25+r.vz*.5+(this.r()-.5)*3,t.vy=this.r()*1.5,t.last=r,t.target=null,r.cool=.28,t.kickAge=.3,t.passFrom=null)}take(t,e){let n=this.ball,i=this.teams[t.team];if(n.passFrom&&n.passFrom.team===t.team&&n.passFrom!==t){n.passFrom.st.passOk++,i.stats.passOk++;let r=n.passInfo;r&&(r.done=1),r&&(i.links=i.links||[]).push([n.passFrom.k,t.k,r.x*i.side,r.z*i.side,t.x*i.side,t.z*i.side]),n.recvAge=0}else n.last&&n.last.team!==t.team&&(n.last.st.lost++,n.passFrom=null);n.owner=t,n.last=t,n.target=null,n.passTo=null,n.spin=0,n.inNet=0,n.shot&&(n.shot.done=!0),n.shot=null,this.off=null,t.hold=0,t.think=.05,t.st.touches++,t.st.pos.push([t.x*i.side,t.z*i.side]),t.run=0,t.drb=0,t.gk&&Math.abs(t.x)>52.5-16.5&&Math.abs(t.z)<20&&(e||n.y>.5||!n.passFrom)&&(t.hands=!0),this.control&&this.control.team===t.team&&!t.gk&&(this.control.player=t)}header(t,e,n){let i=this.ball,r=this.opp(e),a=t,o=-9;for(let g of this.all){let x=rt(i.x-g.x,i.z-g.z);if(x>1.7||g.stun>0||g.cool>0)continue;let m=g.gk?Math.abs(g.x)>52.5-16?1.25+.5*g.a.gkPos:0:g.a.hea*.5+g.a.jmp*.35+((g.h||182)-175)*.018+g.a.str*.15-x*.25+this.r()*.5+(g===i.target?.3:0);m>o&&(o=m,a=g)}if(t=a,e=this.teams[t.team],n=i.last&&i.last.team!==t.team,this.off&&this.off.has(t)&&i.last.team===t.team){e.stats.off++,this.emit("offside",{p:t,team:t.team}),this.restart({type:"free",team:1-t.team,x:t.x,z:t.z,off:!0});return}if(t.gk){this.take(t,!0),t.hands=!0,this.outbox.push({type:"act",p:t,kind:"catch",c:0}),this.emit("claim",{p:t});return}if(i.y<1.7&&this.pressure(t,2.2)<.2&&this.r()<t.a.ctl){i.vx*=.1,i.vz*=.1,i.vy=-1,i.y=.9,this.take(t);return}this.outbox.push({type:"act",p:t,kind:"header",c:.05});let l=this.U(e,t.x),{d:c}=ws(l,t.z);if(!n&&i.passFrom&&i.passFrom.team===t.team&&i.passFrom!==t&&(i.passFrom.st.passOk++,e.stats.passOk++,i.recvAge=0),c<13.5&&l<52.5-.8){let g=this.pressure(t,2.2);i.passFrom=n?null:i.passFrom,this.strike(t,e,{head:!0,tz:(this.r()<.5?-1:1)*3.66*.68,ty:this.r()<.6?.5:1.7,xg:_l(l,t.z*e.side,1,g,this.laneCount(t,e)),press:g,pen:0,d:c,power:.6,set:i.set});return}n&&(t.st.inter++,e.stats.inter++);let h=null,u=9;for(let g of e.players){if(g===t||g.gk)continue;let x=rt(g.x-t.x,g.z-t.z),m=Math.abs(x-9)+(this.U(e,g.x)<l?3:0);x>4&&x<20&&m<u&&(u=m,h=g)}let f=h&&this.r()<.45+.4*t.a.hea?Math.atan2(h.z-t.z,h.x-t.x):Math.atan2(this.r.n()*.6,e.side),d=l<-25?13:8.5;i.vx=Math.cos(f)*d,i.vz=Math.sin(f)*d,i.vy=l<-25?5:1.5,i.last=t,i.target=h,i.kickAge=0,i.passFrom=null,t.cool=.4,this.off=null}contests(){let t=this.ball,e=t.owner;if(!e)return;let n=this.teams[e.team],i=this.opp(n);if(!(e.gk&&e.hands))for(let r of i.players){if(r.gk&&Math.abs(r.x-t.x)>1.4||r.cool>0||r.stun>0&&!r.slide)continue;let a=rt(t.x-r.x,t.z-r.z),o=r.slide?1.25:.92;if(a>o||this.control&&this.control.player===r&&!r.slide&&a>.75)continue;r.cool=.5+this.r()*.25;let l=Math.cos(ji(Math.atan2(r.z-e.z,r.x-e.x),e.yaw))<-.35,c=rt(e.vx,e.vz),h=gt(.25+(r.a.tck*.65+r.a.str*.2+r.a.int*.15-(e.a.dri*.55+e.a.agi*.2+e.a.str*.25))*.95+(l?-.16:.03)+(r.slide?.12:0)+(e.act?.1:0)-c*.006-n.edge*.06,.06,.8),u=this.r();if(r.gk?u<.45+.35*r.a.gkRef:u<h){if(r.st.tackles++,i.stats.tackles++,e.st.lost++,this.emit("tackle",{p:r,on:e}),e.stun=.35,e.act=null,t.passFrom=null,t.owner=null,t.last=r,t.target=null,t.kickAge=.4,r.gk||this.r()<.62)t.owner=null,e.cool=.6,this.take(r),r.gk&&(r.hands=!0);else{let d=Math.atan2(t.z-e.z,t.x-e.x)+this.r.n();t.vx=Math.cos(d)*5,t.vz=Math.sin(d)*5,t.vy=.8,e.cool=.4,r.cool=.25}return}if(this.r()<(.055+(l?.13:0)+(r.slide?.16:0))*(.6+.8*r.a.agg)){this.foul(r,e);return}r.stun=.35+.35*e.a.dri,e.st.dribbles++,this.outbox.push({type:"beaten",p:r,by:e});return}}foul(t,e){let n=this.teams[t.team],i=this.teams[e.team];n.stats.fouls++;let r=this.U(i,e.x),a=r>52.5-16.5&&Math.abs(e.z)<20.15,o=this.r()<.13+(a?.1:0)&&!t.yellow;o&&(t.yellow=1,n.stats.yellow++),this.emit("foul",{p:t,on:e,card:o,pen:a}),this.outbox.push({type:"act",p:e,kind:"fall",c:0}),e.stun=1.4,this.restart(a?{type:"penalty",team:i.i,x:(52.5-11)*i.side,z:0}:{type:"free",team:i.i,x:gt(e.x,-52.5+2,52.5-2),z:gt(e.z,-34+.5,34-.5)})}bounds(){let t=this.ball,e=Math.sign(t.x);if(!(t.owner&&!t.owner.act&&Math.abs(t.x)<=52.5+.11&&Math.abs(t.z)<=34+.11)){if(t.inNet&&Math.abs(t.x)>52.5+.11){this.goal(e);return}if(Math.abs(t.x)>52.5+.11){let n=this.teams.find(r=>-r.side===e),i=t.last?t.last.team:n.i;if(t.shot&&!t.shot.done&&(t.shot.done=!0),i===n.i){let r=this.opp(n);r.stats.corners++,this.emit("corner",{team:r.i}),this.restart({type:"corner",team:r.i,x:(52.5-.3)*e,z:(34-.3)*(Math.sign(t.z)||1)})}else this.emit("goalkick",{team:n.i,shot:t.shot}),this.restart({type:"goalkick",team:n.i,x:(52.5-5.5)*e,z:5*(Math.sign(t.z)||1)});return}if(Math.abs(t.z)>34+.11){let n=t.last?t.last.team:0;this.restart({type:"throw",team:1-n,x:gt(t.x,-52.5+1,52.5-1),z:Math.sign(t.z)*(34+.15)})}}}goal(t){let e=this.teams.find(o=>o.side===t),n=this.ball,i=n.shot&&n.shot.team===e.i?n.shot:this.shots.length&&this.t-this.shots.at(-1).t0<2.5&&this.shots.at(-1).team===e.i?this.shots.at(-1):null;this.score[e.i]++;let r=!1,a=i?i.p:n.last;i?(i.res="goal",i.done=!0,this.creditSot(i),i.p.st.goals++,i.assist&&i.assist.st.assists++):a&&a.team!==e.i?r=!0:a&&a.st.goals++,this.emit("goal",{p:a,team:e.i,own:r,assist:i&&i.assist,shot:i,score:[...this.score]}),this.restart({type:"kickoff",team:1-e.i,x:0,z:0,after:4.2,scorer:a})}restart(t,e){let n=this.ball;n.owner&&(n.owner.hands=!1,n.owner.act=null),n.owner=null,n.shot=null,n.target=null,n.passFrom=null,n.set=null,this.off=null,this.phase="dead";let i=this.teams[t.team];t.t=0,t.placed=!1,t.wait=e?0:t.after||{throw:.7,goalkick:1.5,corner:1.5,free:1.6,penalty:2.2,kickoff:1}[t.type],t.cut=t.type!=="throw",t.go=t.wait+{throw:1.3,goalkick:1.3,corner:1.7,free:1.5,penalty:2.2,kickoff:e?1.6:1.3}[t.type],this.dead=t}stepDead(){let t=this.dead,e=this.ball,n=this.teams[t.team],i=this.opp(n);if(t.t+=Jt,t.scorer&&!t.placed){let l=t.scorer,c=this.teams[l.team];if(t.t<t.wait){let h=gt(l.x+0,-52.5,52.5);l.setTarget={x:t.cx??(t.cx=Math.sign(h)*(52.5-4)),z:t.cz??(t.cz=(Math.sign(l.z)||1)*29),v:.8};for(let u of c.players)u!==l&&!u.gk&&rt(u.x-l.x,u.z-l.z)<35&&(u.setTarget={x:l.x+Math.cos(u.k*2)*1.5,z:l.z+Math.sin(u.k*2)*1.5,v:.8})}}if(t.t>=t.wait&&!t.placed&&(t.placed=!0,this.place(t,n,i),t.cut&&this.outbox.push({type:"cut",kind:t.type}),this.emit("restart",{kind:t.type,team:n.i})),!t.placed)return;e.x=t.x,e.z=t.z,e.y=t.type==="throw"?1.9:.11,e.vx=e.vy=e.vz=0,e.held=!0;let r=t.taker,a=Math.atan2(-r.z,n.side*52.5-r.x);t.type==="throw"?(r.setTarget={x:t.x,z:t.z+Math.sign(t.z)*.25,v:.95,look:{x:t.x,z:0}},rt(r.x-t.x,r.z-t.z)<.7?(e.x=r.x,e.z=r.z,e.y=2.05):(e.x=t.x,e.y=.11)):t.t>t.go-.55&&t.type!=="kickoff"&&(r.setTarget={x:e.x-Math.cos(t.aim??a)*.45,z:e.z-Math.sin(t.aim??a)*.45,v:.9,look:e});let o=this.control&&this.control.team===t.team;t.t>=t.go&&(t.type!=="throw"||rt(r.x-t.x,r.z-t.z)<.9||t.t>t.go+3)&&this.takeRestart(t,n,i)}place(t,e,n){let i=(c,h,u,f)=>{c.x=gt(h,-54.5,54.5),c.z=gt(u,-35,35),c.vx=c.vz=0,c.dive=c.slide=c.act=null,c.stun=0,c.run=0,c.yaw=c.pyaw=Math.atan2((f?.z??t.z)-c.z,(f?.x??t.x)-c.x),c.px_=c.x,c.pz_=c.z},r=e.side,a=this.ball;a.inNet=0;for(let c of this.all)c.setTarget=null,t.cut&&(c.dive=null,c.hands=!1);let o=c=>c.players.filter(h=>!h.gk),l=[e,n].map(c=>c.players.find(h=>h.gk));if(t.type==="kickoff"){for(let h of this.teams){h.lineU=-22,h.hasK=.5;for(let u of h.players){let f=u.gk?-49.5:Math.min(-1.2,-40+u.tier*38+5),d=u.w0*.85,g=f*h.side,x=d*h.side;if(h!==e&&rt(g,x)<9.6){let m=9.6/(rt(g,x)||1);g=g*m||-9.6*h.side,x*=m}i(u,g,x,{x:0,z:0})}}let c=o(e).sort((h,u)=>u.tier-h.tier);t.taker=c[0],i(c[0],-.45*r,.1,{x:0,z:0}),i(c[1],-1.5*r,7.5,{x:0,z:0})}else if(t.type==="corner"){let c=o(e),h=o(n),u=Math.sign(t.z),f=c.reduce((m,p)=>p.a.crs>m.a.crs&&p.cat!=="FWD"?p:m,c.find(m=>m.cat!=="FWD")||c[0]);t.taker=f,i(f,t.x+1.1*r*.6,t.z+u*.9);let d=c.filter(m=>m!==f).sort((m,p)=>p.a.hea+(p.h||180)/200-m.a.hea-(m.h||180)/200),g=[[6.2,2.2],[7.5,-2.5],[9.5,.5],[11.5,-5],[12,4.5],[17.5,-1],[20,9]];d.forEach((m,p)=>p<7?i(m,(52.5-g[p][0])*r,g[p][1]*u+this.r()-.5):i(m,(3-p)*2.6*r,(p-8)*14)),h.sort((m,p)=>p.a.hea-m.a.hea).forEach((m,p)=>{p<6?i(m,(52.5-g[p][0]+1)*r,g[p][1]*u+.4):p===6?i(m,(52.5-.9)*r,3*u):p===7?i(m,(52.5-5)*r,5.5*u):p===8?i(m,(52.5-18)*r,6*u):i(m,(p-9)*6*r+4*r,(p-9)*10)}),i(l[1],(52.5-.9)*r,.4*u),i(l[0],(-52.5+14)*r,0),t.aim=Math.atan2(-u,-.25*r)}else if(t.type==="goalkick"){for(let c of this.teams){c.lineU=c===e?-30:-6,c.hasK=c===e?1:0;for(let h of o(c)){let u=c===e?-33+h.tier*44:-14+h.tier*34;i(h,u*c.side,h.w0*.92*c.side)}}t.taker=l[0],i(l[0],t.x-1.6*r,t.z+.6,{x:0,z:0}),i(l[1],(52.5-7)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="penalty"){let c=o(e);t.taker=c.reduce((u,f)=>(f.a.pen||f.a.fin)>(u.a.pen||u.a.fin)?f:u,c[0]);let h=0;for(let u of[...c,...o(n)])u!==t.taker&&(i(u,(52.5-18.5-h%3*1.6)*r,-13+h*1.4),h++);i(t.taker,t.x-2.6*r,-.9*r),i(l[1],(52.5-.25)*r,0),i(l[0],(-52.5+6)*r,0),t.aim=r>0?0:Math.PI}else if(t.type==="free"){let c=this.U(e,t.x),h=rt(52.5-c,t.z),u=o(e);t.direct=h<29&&Math.abs(t.z)<17&&!t.off,t.taker=t.direct?u.reduce((d,g)=>g.a.fk+g.a.crv*.4>d.a.fk+d.a.crv*.4?g:d,u[0]):u.reduce((d,g)=>rt(g.x-t.x,g.z-t.z)<rt(d.x-t.x,d.z-t.z)?g:d,u[0]);let f=Math.atan2(-t.z,r*52.5-t.x);t.aim=f;for(let d of this.teams){let g=d===e,x=this.U(d,t.x),m=gt(x*.62-(g?9:14),-38,12);d.lineU=m;for(let p of o(d)){let y=m+p.tier*(g?40:27),_=p.w0*(g?.9:.65)+t.z*d.side*.2;g&&(y=Math.min(y,52.5-9)),i(p,y*d.side,_*d.side)}}i(t.taker,t.x-Math.cos(f)*1.9-Math.sin(f)*.5,t.z-Math.sin(f)*1.9+Math.cos(f)*.5),t.direct&&(o(n).sort((g,x)=>g.tier-x.tier).slice(2,6).forEach((g,x)=>i(g,t.x+Math.cos(f)*9.2-Math.sin(f)*(x-1.5)*.66,t.z+Math.sin(f)*9.2+Math.cos(f)*(x-1.5)*.66)),i(l[1],(52.5-1.2)*r,-Math.sign(t.z||1)*-.9));for(let d of this.all)if(d.team!==e.i){let g=rt(d.x-t.x,d.z-t.z);if(g<9.1){let x=9.15/(g||1);d.x=t.x+(d.x-t.x||1)*x,d.z=t.z+(d.z-t.z)*x,d.px_=d.x,d.pz_=d.z}}}else if(t.type==="throw"){let c=o(e);t.taker=c.reduce((h,u)=>{let f=d=>rt(d.x-t.x,d.z-t.z)-(d.cat==="DEF"&&Math.abs(d.w0)>15?8:0)+(d.cat==="FWD"?6:0);return f(u)<f(h)?u:h},c[0])}t.cut&&this.collide();for(let c of this.all)c.px_=c.x,c.pz_=c.z,t.cut&&c!==t.taker&&(c.setTarget={x:c.x,z:c.z,v:.2,look:{x:t.x,z:t.z}})}takeRestart(t,e,n){let i=this.ball,r=t.taker;i.held=!1,this.phase="live";for(let l of this.all)l.setTarget=null,l.think=.2;i.owner=r,i.last=r,r.hold=1,r.act=null,r.hands=!1,i.kickAge=0;let a=e.side;if(this.noOffside=t.type!=="free",t.type==="penalty"){let l=(this.r()<.5?-1:1)*3.66*(.6+.22*this.r());this.startAct(r,"shot",.18,{x:52.5*a,z:l},()=>this.strike(r,e,{tz:l,ty:this.r()<.6?.4:1.6,xg:.78,press:0,pen:0,d:11,power:.75,fk:!0,set:"Penalty"}),r.foot);return}if(t.type==="corner"){let l=Math.sign(t.z),c=e.players.filter(u=>u!==r&&!u.gk&&Math.hypot(u.x-52.5*a,u.z)<16),h=c[this.r()*c.length|0]||e.players[9];i.set="Corner",this.pass(r,e,{to:h,tx:h.x-.8*a,tz:h.z+l*.5,d:rt(h.x-i.x,h.z-i.z),type:"cross",air:1.25});return}if(t.type==="free"&&t.direct&&this.r()<.72){let l=-Math.sign(t.z||1)*3.66*-.72*(this.r()<.6?1:-1),c=this.U(e,r.x),{d:h}=ws(c,r.z);this.startAct(r,"shot",.18,{x:52.5*a,z:l},()=>{let u=r.a.fin;this.strike(r,e,{tz:l,ty:1.9,xg:gt(.11-(h-18)*.005,.03,.12),press:0,pen:0,d:h,power:.35,fk:!0,set:"Free kick"}),i.vy+=1.1},r.foot);return}if(t.type==="throw"){let l=e.players.filter(f=>f!==r&&!f.gk).map(f=>({q:f,s:Math.abs(rt(f.x-r.x,f.z-r.z)-11)+this.pressure(f,4)*9})).sort((f,d)=>f.s-d.s)[0].q,c=gt(l.x+l.vx*.5,-52.5+1,52.5-1),h=gt(l.z,-34+1.5,34-1.5),u=gt(rt(c-r.x,h-r.z),4,24);i.owner=r,this.startAct(r,"throwin",.25,{x:c,z:h},()=>{let f=Math.atan2(h-i.z,c-i.x),d=.55+u*.025;i.y=2.1,i.vx=Math.cos(f)*u/d,i.vz=Math.sin(f)*u/d,i.vy=(.3-2.1)/d+.5*Ji*d,this.release(r,l),i.passFrom=null,r.cool=.8,this.off=null},"R");return}if(t.type==="goalkick"&&this.r()<.45+.3*e.style.direct){let l=e.players.filter(h=>h.tier>.5),c=l[this.r()*l.length|0];this.pass(r,e,{to:c,tx:c.x,tz:c.z,d:rt(c.x-i.x,c.z-i.z),type:"long",air:2.2});return}let o=this.bestPass(r,e,0,.002,!0);if(o.to)this.pass(r,e,o);else{let l=e.players.filter(h=>h!==r&&!h.gk).sort((h,u)=>rt(h.x-r.x,h.z-r.z)-rt(u.x-r.x,u.z-r.z))[0],c=rt(l.x-i.x,l.z-i.z);this.pass(r,e,{to:l,tx:l.x,tz:l.z,d:c,v0:Gr(c,5),type:"pass"})}}finish(t=3600*30){let e=0;for(;this.phase!=="over"&&e++<t;)this.step(),this.outbox.length=0;return this}};function Wr(s,t,e,n,i,r){let a=i-e,o=r-n,l=gt(((s-e)*a+(t-n)*o)/(a*a+o*o||1),0,1);return rt(s-e-a*l,t-n-o*l)}function Th(s,t,e,n,i,r,a,o,l){let c=a-n,h=o-i,u=l-r,f=gt(((s-n)*c+(t-i)*h+(e-r)*u)/(c*c+h*h+u*u||1),0,1);return rt(s-n-c*f,t-i-h*f,e-r-u*f)}var fg={pos:Int16Array,delta:Int16Array,uv:Uint16Array,si:Uint8Array,sw:Uint8Array,mask:Uint8Array,pid:Uint16Array,q:Int16Array,hip:Int16Array},$g=Math.PI*2,ns=(s,t,e)=>s<t?t:s>e?e:s,mn=(s,t,e)=>{let n=ns((e-s)/(t-s),0,1);return n*n*(3-2*n)};function Sl(s,t,e,n,i,r){let a=e[n],o=e[n+1],l=e[n+2],c=e[n+3],h=i[r],u=i[r+1],f=i[r+2],d=i[r+3];s[t]=c*h+a*d+o*f-l*u,s[t+1]=c*u-a*f+o*d+l*h,s[t+2]=c*f+a*u-o*h+l*d,s[t+3]=c*d-a*h-o*u-l*f}var hi=new Float32Array(4);function dg(s,t,e,n){let i=Math.sin(n/2);return hi[0]=s*i,hi[1]=t*i,hi[2]=e*i,hi[3]=Math.cos(n/2),hi}var Xr=class{constructor(t){let e=Uint8Array.from(atob(t.bin),r=>r.charCodeAt(0)).buffer,n=t.meta,i=(r,[a,o])=>new fg[r](e,a,o);this.bones=n.bones,this.parents=n.parents,this.shapes=n.shapes,this.NB=n.bones.length,this.b=Object.fromEntries(n.bones.map((r,a)=>[r,a])),this.heads=Float32Array.from(n.heads.flat()),this.parts={};for(let[r,a]of Object.entries(n.parts)){let o={};for(let l of["pos","delta","uv","si","sw","mask","pid"])o[l]=i(l,a[l]);o.n=a.n,o.lod=a.idx.map(([l,c])=>new ge(new Uint16Array(e,l,c),1)),o.attr={uv:new ge(o.uv,2,!0),skinIndex:new ge(o.si,4),skinWeight:new ge(o.sw,4,!0),aMask:new ge(o.mask,4,!0)},this.parts[r]=o}this.clips={};for(let[r,a]of Object.entries(n.clips))this.clips[r]={...a,q:Float32Array.from(i("q",a.q),o=>o/32767),hip:Float32Array.from(i("hip",a.hip),o=>o/1e4)};this.tex=t.tex;for(let r of["walk","jog","sprint"])this.analyseGait(this.clips[r]);for(let r of Object.keys(this.clips))r.startsWith("kick")&&(this.clips[r+"L"]=this.mirror(this.clips[r]))}async loadTextures(t){let e=new Nr,n=Math.min(4,t.capabilities.getMaxAnisotropy()),i=async(r,a)=>{let o=await e.loadAsync(r);return o.flipY=!1,o.anisotropy=n,a&&(o.colorSpace=ve),o};this.skinTex=await Promise.all(this.tex.skin.map(r=>i(r,!0))),this.hairTex=await i(this.tex.hair,!0),this.clothN=await i(this.tex.clothN,!1),this.clothAO=(await e.loadAsync(this.tex.clothAO)).image}mirror(t){let e=this.NB,n=new Float32Array(t.q.length),i=t.hip.slice(),r=this.bones.map((a,o)=>/[LR]$/.test(a)?this.b[a.slice(0,-1)+(a.endsWith("L")?"R":"L")]:o);for(let a=0;a<t.n;a++){i[a*3]*=-1;for(let o=0;o<e;o++){let l=(a*e+o)*4,c=(a*e+r[o])*4;n[l]=t.q[c],n[l+1]=-t.q[c+1],n[l+2]=-t.q[c+2],n[l+3]=t.q[c+3]}}return{...t,q:n,hip:i,foot:"L"}}analyseGait(t){let e=new Ts(this),n=this.b.toeL,i=this.b.toeR,r=[],a=[];for(let c=0;c<t.n;c++)this.sample(t,c/t.fps,e),e.solve(),r.push([e.p[n*3+2],e.p[i*3+2]]),a.push([e.p[n*3+1],e.p[i*3+1]]);let o=0,l=0;for(let c of[0,1]){let h=Math.min(...a.map(u=>u[c]));for(let u=0;u<t.n;u++){let f=(u+1)%t.n;a[u][c]<h+.025&&a[f][c]<h+.025&&(o+=(r[u][c]-r[f][c])*t.fps,l++)}}t.speed=Math.max(.8,o/Math.max(l,1)),t.lead=r.reduce((c,h,u)=>h[0]-h[1]>r[c][0]-r[c][1]?u:c,0)/t.n,t.dur=t.n/t.fps}sample(t,e,n){let i=this.NB*4,r=e*t.fps;r=t.loop?(r%t.n+t.n)%t.n:ns(r,0,t.n-1);let a=Math.floor(r),o=t.loop?(a+1)%t.n:Math.min(a+1,t.n-1),l=r-a,c=t.q,h=n.q,u=a*i,f=o*i;for(let d=0;d<i;d+=4){let g=c[u+d]*c[f+d]+c[u+d+1]*c[f+d+1]+c[u+d+2]*c[f+d+2]+c[u+d+3]*c[f+d+3],x=g<0?-l:l;for(let m=0;m<4;m++)h[d+m]=c[u+d+m]*(1-l)+c[f+d+m]*x;Ah(h,d)}for(let d=0;d<3;d++)n.hip[d]=t.hip[a*3+d]*(1-l)+t.hip[o*3+d]*l}geometry(t,e){let n=this.parts[t],i=n.n,r=this.shapes.length,a=new Float32Array(i*3),o=new Float32Array(i*3),l=new Float32Array((Math.max(...n.pid)+1)*3),c=this.shapes.map(d=>(e[d]||0)/1e5);for(let d=0;d<i;d++)for(let g=0;g<3;g++){let x=n.pos[d*3+g]/16e3;for(let m=0;m<r;m++)c[m]&&(x+=c[m]*n.delta[(d*r+m)*3+g]);a[d*3+g]=x}let h=n.lod[0].array;for(let d=0;d<h.length;d+=3){let g=h[d]*3,x=h[d+1]*3,m=h[d+2]*3,p=a[x]-a[g],y=a[x+1]-a[g+1],_=a[x+2]-a[g+2],v=a[m]-a[g],A=a[m+1]-a[g+1],E=a[m+2]-a[g+2],b=y*E-_*A,C=_*v-p*E,w=p*A-y*v;for(let M of[h[d],h[d+1],h[d+2]]){let I=n.pid[M]*3;l[I]+=b,l[I+1]+=C,l[I+2]+=w}}for(let d=0;d<i;d++){let g=n.pid[d]*3,x=Math.hypot(l[g],l[g+1],l[g+2])||1;for(let m=0;m<3;m++)o[d*3+m]=l[g+m]/x}let u=new ge(a,3),f=new ge(o,3);return n.lod.map(d=>{let g=new be;g.setIndex(d),g.setAttribute("position",u),g.setAttribute("normal",f);for(let x in n.attr)g.setAttribute(x,n.attr[x]);return g.boundingSphere=new Xe(new D(0,.9,0),1.6),g})}createPlayer(t,e){return new wl(this,t,e)}};function Ah(s,t){let e=1/(Math.hypot(s[t],s[t+1],s[t+2],s[t+3])||1);s[t]*=e,s[t+1]*=e,s[t+2]*=e,s[t+3]*=e}var Ts=class{constructor(t){this.kit=t,this.q=new Float32Array(t.NB*4),this.hip=new Float32Array(3),this.w=new Float32Array(t.NB*4),this.p=new Float32Array(t.NB*3)}blend(t,e,n){let i=this.q,r=t.q;for(let o=0,l=0;o<i.length;o+=4,l++){let c=n?e*n[l]:e;if(c<=0)continue;let h=i[o]*r[o]+i[o+1]*r[o+1]+i[o+2]*r[o+2]+i[o+3]*r[o+3],u=h<0?-c:c;for(let f=0;f<4;f++)i[o+f]=i[o+f]*(1-c)+r[o+f]*u;Ah(i,o)}let a=n?e*n[0]:e;for(let o=0;o<3;o++)this.hip[o]+=(t.hip[o]-this.hip[o])*a}turn(t,e,n,i,r,a){if(Math.abs(r)<1e-4)return;let o=t*4;dg(e,n,i,r);let l=pg;a?Sl(l,0,hi,0,this.q,o):Sl(l,0,this.q,o,hi,0);for(let c=0;c<4;c++)this.q[o+c]=l[c]}solve(){let{parents:t,heads:e,NB:n}=this.kit,{q:i,w:r,p:a}=this;for(let o=0;o<n;o++){let l=t[o],c=o*4,h=o*3;if(l<0){for(let E=0;E<4;E++)r[c+E]=i[c+E];for(let E=0;E<3;E++)a[h+E]=this.hip[E];continue}let u=l*4,f=r[u],d=r[u+1],g=r[u+2],x=r[u+3],m=e[h]-e[l*3],p=e[h+1]-e[l*3+1],y=e[h+2]-e[l*3+2],_=2*(d*y-g*p),v=2*(g*m-f*y),A=2*(f*p-d*m);a[h]=a[l*3]+m+x*_+d*A-g*v,a[h+1]=a[l*3+1]+p+x*v+g*_-f*A,a[h+2]=a[l*3+2]+y+x*A+f*v-d*_,Sl(r,c,r,u,i,c)}}write(t){let{heads:e,NB:n}=this.kit,{w:i,p:r}=this;for(let a=0;a<n;a++){let o=a*4,l=a*3,c=a*16,h=i[o],u=i[o+1],f=i[o+2],d=i[o+3],g=1-2*(u*u+f*f),x=2*(h*u+f*d),m=2*(h*f-u*d),p=2*(h*u-f*d),y=1-2*(h*h+f*f),_=2*(u*f+h*d),v=2*(h*f+u*d),A=2*(u*f-h*d),E=1-2*(h*h+u*u),b=e[l],C=e[l+1],w=e[l+2];t[c]=g,t[c+1]=x,t[c+2]=m,t[c+3]=0,t[c+4]=p,t[c+5]=y,t[c+6]=_,t[c+7]=0,t[c+8]=v,t[c+9]=A,t[c+10]=E,t[c+11]=0,t[c+12]=r[l]-(g*b+p*C+v*w),t[c+13]=r[l+1]-(x*b+y*C+A*w),t[c+14]=r[l+2]-(m*b+_*C+E*w),t[c+15]=1}}},pg=new Float32Array(4),mg=s=>t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      diffuseColor.rgb=mix(diffuseColor.rgb,uGlove.rgb,smoothstep(.3,.5,vMask.z)*uGlove.a);`)},Es=(s,t)=>{let e=new Et(s);return{value:new ie(e.r,e.g,e.b,t)}},wl=class{constructor(t,e,n){this.kit=t,this.root=new fn,this.pose=new Ts(t),this.tmp=new Ts(t);let i=t.bones.map(()=>new _s);this.skel=new Cr(i,i.map(()=>new kt)),this.skel.update=()=>{this.skel.boneTexture&&(this.skel.boneTexture.needsUpdate=!0)};let r=e.scale||1;this.scale=r,this.root.scale.setScalar(r);let a={uTint:{value:new Et(...e.tint||[1,1,1])},uBeard:Es(e.hairColor,e.beard||0),uScalp:e.hair==="bald"?Es(e.scalpSkin||"#a9765a",.9):Es(e.hairColor,e.hair==="none"?.92:.8),uGlove:Es(e.gloves||"#ffffff",e.gloves?1:0),uSleeve:Es(e.sleeves||"#ffffff",e.sleeves?1:0)},o=new pe({map:t.skinTex[e.skin||0],roughness:.62,envMapIntensity:.55});o.onBeforeCompile=mg(a),o.customProgramCacheKey=()=>"txi-skin";let l=new pe({map:n,normalMap:t.clothN,normalScale:new Ot(1.5,-1.5),roughness:.82,side:de,envMapIntensity:.6}),c={value:new Et(e.trim||"#ffffff")};l.onBeforeCompile=d=>{d.uniforms.uTrim=c,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMask; varying vec4 vMask;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMask=aMask;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMask; uniform vec3 uTrim;`).replace("#include <map_fragment>",`#include <map_fragment>
        float e=max(vMask.x,vMask.y), w=fwidth(e)+1e-4; diffuseColor.rgb=mix(diffuseColor.rgb,uTrim*(gl_FrontFacing?1.:.45),smoothstep(.5-w,.5+w,e));
        if(!gl_FrontFacing) diffuseColor.rgb*=.55;`)},l.customProgramCacheKey=()=>"txi-cloth";let h=new Et(e.hairColor).multiplyScalar(4.2),u=new pe({map:t.hairTex,color:h,alphaTest:.38,side:de,roughness:.68,envMapIntensity:.5}),f=e.hair==="bald"||!t.parts["hair_"+e.hair]?"hair_none":"hair_"+e.hair;this.meshes=[["skin",o],["kit",l],[f,u]].map(([d,g])=>{let x=t.geometry(d,e.shape||{}),m=new Ar(x[0],g);return m.bindMode=ol,m.bind(this.skel,new kt),m.userData.lods=x,m.castShadow=d!==f||f!=="hair_none",m.receiveShadow=d==="kit",m.boundingSphere=new Xe(new D(0,.9,0),1.7),m.computeBoundingSphere=()=>{},this.root.add(m),m}),this.lod=0,this.phase=Math.random(),this.act=null,this.actW=0,this.idleT=Math.random()*5,this.lookYaw=0,this.hipYaw=0,this.lean=0,this.bank=0,this.v=0}setLod(t){if(t!==this.lod){this.lod=t;for(let e of this.meshes)e.geometry=e.userData.lods[t]}}play(t,e={}){let n=this.kit.clips[t];this.prev=this.act&&this.actW>.05?this.act:null,this.act={c:n,name:t,t:e.from||0,to:e.to??(n.n-1)/n.fps,rate:e.rate||1,fi:e.fadeIn??.1,fo:e.fadeOut??.18,hold:e.hold||0,mask:e.mask||null,age:0,loop:!!e.loop,y:e.y}}stop(t=.2){this.act&&(this.act.loop=!1,this.act.hold=0,this.act.fo=t,this.act.to=Math.min(this.act.to,this.act.t))}update(t){let e=this.kit,{walk:n,jog:i,sprint:r,idle:a,ready:o}=e.clips,l=this.pose,c=this.tmp,h=t.dt,u=e.b;this.v+=(t.speed-this.v)*Math.min(1,h*12);let f=this.v/this.scale,d=t.moveYaw||0,g=Math.abs(d)>1.9;g&&(d-=Math.sign(d)*Math.PI),d=ns(d,-1.15,1.15),this.hipYaw+=(d*mn(.3,1.5,f)-this.hipYaw)*Math.min(1,h*9);let x=i,m=r,p=mn(i.speed,r.speed*1.02,f);f<i.speed&&(x=n,m=i,p=mn(n.speed*1.1,i.speed*.92,f));let y=x.speed*x.dur*(1-p)+m.speed*m.dur*p;this.phase=(this.phase+(g?-1:1)*f*h/Math.max(y,.6)+1)%1,e.sample(x,(this.phase+x.lead)*x.dur,l),e.sample(m,(this.phase+m.lead)*m.dur,c),l.blend(c,p),this.idleT+=h;let _=1-mn(.12,1,f);_>0&&(e.sample(a,this.idleT,c),l.blend(c,_)),t.ready&&(e.sample(o,this.idleT,c),l.blend(c,.55*t.ready*(1-.6*mn(1,4,f)))),l.turn(0,0,1,0,this.hipYaw,!0),l.turn(u.spine,0,1,0,-this.hipYaw*.5),l.turn(u.chest,0,1,0,-this.hipYaw*.5);let v=this.act;if(v){v.age+=h,v.t+=h*v.rate,v.loop&&v.t>v.to&&(v.t-=v.to);let E=1;if(!v.loop&&v.t>v.to){let b=v.t-v.to;E=1-mn(v.hold,v.hold+v.fo,b),b>v.hold+v.fo&&(this.act=null)}this.actW=Math.min(mn(0,v.fi,v.age),E),e.sample(v.c,Math.min(v.t,v.to),c),v.y!==void 0&&(c.hip[1]=v.y),c.hip[0]=c.hip[2]=0,l.blend(c,this.actW,v.mask)}else this.actW=0;let A=ns(t.look||0,-1.25,1.25)*(1-this.actW*.8);if(this.lookYaw+=(A-this.lookYaw)*Math.min(1,h*7),l.turn(u.chest,0,1,0,this.lookYaw*.22),l.turn(u.neck,0,1,0,this.lookYaw*.33),l.turn(u.head,0,1,0,this.lookYaw*.45),l.turn(u.head,1,0,0,(t.lookDown||0)*(1-this.actW)),t.dive&&this.dive(l,t.dive),t.arms){let E=t.arms;l.turn(u.uarmL,0,0,1,E,!0),l.turn(u.uarmR,0,0,1,-E,!0)}l.solve(),l.write(this.skel.boneMatrices),this.lean+=(ns((t.accel||0)*.022,-.16,.2)-this.lean)*Math.min(1,h*6),this.bank+=(ns((t.turn||0)*.02,-.24,.24)-this.bank)*Math.min(1,h*6)}dive(t,e){let n=this.kit.b,i=1-mn(0,1,e.out||0),r=mn(0,.75,e.k)*i,a=mn(1,1.6,e.k)*i,o=e.side,l=o*r*(1.15+.35*a)*(1-.35*e.h);t.turn(0,0,0,1,-l,!0),t.hip[1]=t.hip[1]*(1-r)+(.55+e.h*.5)*r,t.hip[1]=t.hip[1]*(1-a)+.17*a;let c=2.3*r;t.turn(n.uarmL,0,0,1,c+o*.18,!0),t.turn(n.uarmR,0,0,1,-c+o*.18,!0),t.turn(n[o>0?"thighR":"thighL"],1,0,0,-.75*r,!0),t.turn(n[o>0?"shinR":"shinL"],1,0,0,1*r,!0),t.turn(n[o>0?"thighL":"thighR"],0,0,1,.2*o*r,!0)}dispose(){for(let t of this.meshes)t.userData.lods.forEach(e=>e.dispose()),t.material.dispose();this.meshes[1].material.map?.dispose(),this.skel.dispose()}};var As=1024,Rh=676,gg=[8,14,344,404],xg=[416,40,262,380],vg=[[700,118,228,142],[700,278,236,142]],_g=[0,434,790,242],qr=[712,2,312,106],Yr=[800,455,214,210],Rs=s=>{let t=parseInt(s.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255},ui=(s,t,[e,n,i,r])=>{s.fillStyle=t,s.fillRect(e,n,i,r)};function El(s,t,e,n){let i=document.createElement("canvas");i.width=As,i.height=Rh;let r=i.getContext("2d");ui(r,s.shirt,[0,0,As,434]);for(let[u,f]of[gg,xg].entries()){r.save(),r.beginPath(),r.rect(...f),r.clip();let[d,g,x,m]=f,p=u?548:180;if(r.fillStyle=s.trim,s.pattern==="stripes")for(let y=-4;y<=4;y++)r.fillRect(p+y*46-11.5,g,23,m);if(s.pattern==="pinstripes")for(let y=-8;y<=8;y++)r.fillRect(p+y*22-1.5,g,3,m);if(s.pattern==="hoops")for(let y=0;y<6;y++)r.fillRect(d,g+40+y*64,x,32);s.pattern==="halves"&&r.fillRect(p,g,x,m),s.pattern==="sash"&&(r.translate(p,g+m/2),r.rotate(-.7),r.fillRect(-400,-30,800,60)),s.pattern==="chest"&&r.fillRect(d,g+130,x,46),r.restore()}for(let u of vg)ui(r,s.sleeve||s.shirt,u);let a=r.createLinearGradient(0,0,0,434);a.addColorStop(0,"rgba(255,255,255,.07)"),a.addColorStop(1,"rgba(0,0,0,.09)"),r.fillStyle=a,r.fillRect(0,0,As,434),ui(r,s.shorts,_g),ui(r,s.shorts,[0,434,As,242]),ui(r,s.socks,qr),ui(r,s.trim,[qr[0],qr[1]+10,qr[2],9]),ui(r,s.boots||"#f4f6f8",[Yr[0]-14,Yr[1]-14,Yr[2]+24,Yr[3]+24]);let o=s.ink||(Rs(s.shirt)>.55?"#111827":"#ffffff"),l=Rs(o)>.5?"rgba(0,0,0,.45)":"rgba(255,255,255,.55)",c=(u,f,d,g,x,m="800")=>{r.font=`${m} ${g}px "Arial Narrow", "Roboto Condensed", Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle";let p=r.measureText(u).width,y=Math.min(1,x/p);r.save(),r.translate(f,d),r.scale(y,1),s.pattern&&(r.lineWidth=g*.12,r.strokeStyle=l,r.lineJoin="round",r.strokeText(u,0,0)),r.fillStyle=o,r.fillText(u,0,0),r.restore()};t&&c(t.toUpperCase(),548,122,34,158),e&&(c(String(e),548,206,122,150),c(String(e),180,172,58,90)),n&&(r.globalCompositeOperation="multiply",r.drawImage(n,0,0,As,Rh),r.globalCompositeOperation="source-over");let h=new $n(i);return h.flipY=!1,h.colorSpace=ve,h.anisotropy=4,h}var Cs=(s,t,e)=>{let n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d"),s,t),n},Is=(s,t={})=>{let e=new $n(s);return e.colorSpace=t.data?hn:ve,t.repeat&&(e.wrapS=e.wrapT=ms),e.anisotropy=t.aniso??8,e},Zr=7,Ne=()=>(Zr=Zr*16807%2147483647,Zr/2147483647),Ch={day:{sky:["#3f7fc4","#a9cdea","#e6eef2"],sun:["#fff3df",3.1],sunPos:[38,62,34],hemi:["#cfe4ff","#5d7a4a",1.25],fog:"#c4d8e6",exp:.92,lamps:0,env:.75},night:{sky:["#040814","#0d1a33","#24344f"],sun:["#eef4ff",3],sunPos:[26,58,40],hemi:["#a9c1ea","#31482c",1.05],fog:"#0b1526",exp:1.02,lamps:1,env:.5}},Kr=class{constructor(t,e,n){this.scene=t,this.t=0,this.excite=.15,this.u={uTime:{value:0},uExcite:{value:.15}},Zr=7;let i=Ch[n.time]||Ch.night;e.toneMappingExposure=i.exp,t.fog=new Tr(i.fog,110,330);let r=new Ht(new Xi(320,24,16),new Ye({side:Te,depthWrite:!1,fog:!1,uniforms:{a:{value:new Et(i.sky[0])},b:{value:new Et(i.sky[1])},c:{value:new Et(i.sky[2])}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b,c;void main(){float h=clamp(p.y,0.,1.);vec3 k=mix(c,b,smoothstep(0.,.22,h));k=mix(k,a,smoothstep(.18,.8,h));gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));t.add(r);let a=new Gi(e),o=new Wi;o.add(r.clone());let l=new Ht(new ys(300,20),new qe({color:"#2c4a26"}));if(l.rotation.x=-Math.PI/2,l.position.y=-2,o.add(l),i.lamps)for(let[h,u]of[[-70,-55],[70,-55],[-70,55],[70,55]]){let f=new Ht(new Xi(9),new qe({color:new Et(9,9.5,10)}));f.position.set(h,42,u),o.add(f)}this.env=a.fromScene(o,.02).texture,t.environment=this.env,t.environmentIntensity=i.env,a.dispose(),t.add(new zr(...i.hemi));let c=this.sun=new Or(...i.sun);this.sunPos=new D(...i.sunPos),c.castShadow=!0,c.shadow.mapSize.set(n.shadow||2048,n.shadow||2048),Object.assign(c.shadow.camera,{left:-34,right:34,top:26,bottom:-26,near:20,far:150}),c.shadow.bias=-4e-4,c.shadow.normalBias=.035,c.shadow.radius=i.lamps?5:2.5,t.add(c,c.target),this.pitch(t),this.goals(t),this.stands(t,n,i),this.boards(t,n),this.ballMesh(t)}pitch(t){let n=Cs(512,512,g=>{g.fillStyle="#5b8f3e",g.fillRect(0,0,512,512);for(let x=0;x<26e3;x++){let m=Ne()*512,p=Ne()*512,y=3+Ne()*7,_=84+Ne()*30,v=34+Ne()*20,A=24+Ne()*26;g.strokeStyle=`hsla(${_},${v}%,${A}%,.5)`,g.lineWidth=.8+Ne();for(let[E,b]of[[0,0],[512,0],[0,512],[-512,0],[0,-512]])m+E<-9||m+E>521||p+b<-9||p+b>521||(g.beginPath(),g.moveTo(m+E,p+b),g.lineTo(m+E+(Ne()-.5)*3,p+b-y),g.stroke())}}),i=Is(n,{repeat:!0,aniso:16});i.repeat.set(46,32);let r=new pe({map:i,roughness:.93,envMapIntensity:.25});r.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position.xy;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vP; float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`
      vec4 t1=texture2D(map,vMapUv), t2=texture2D(map,vMapUv*.237+vec2(.3,.7)); vec3 gc=mix(t1.rgb,t2.rgb,.42);
      float inside=step(abs(vP.x),${(52.5+0).toFixed(1)}), st=sin((vP.x+${52.5.toFixed(1)})*3.14159/5.25), band=smoothstep(-.12,.12,st);
      float cross_=smoothstep(-.12,.12,sin((vP.y+34.)*3.14159/8.5));
      gc*=mix(.80,1.13,band)*mix(.965,1.035,cross_); gc*=.86+.28*vn(vP*.13)*.6+.10*vn(vP*.9);
      float wear=smoothstep(7.,1.,length(vec2(abs(vP.x)-47.5,vP.y)*vec2(1.,.55)))*.35*vn(vP*1.7); gc=mix(gc,vec3(.33,.30,.15),wear);
      gc=mix(vec3(dot(gc,vec3(.3,.6,.1))),gc,.80); diffuseColor.rgb*=gc*vec3(.80,.80,.70);`)};let a=new Ht(new Be(2*52.5+24,88),r);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,t.add(a);let o=[],l=(g,x,m,p)=>{let y=g-m/2,_=g+m/2,v=x-p/2,A=x+p/2;o.push(y,0,v,y,0,A,_,0,A,y,0,v,_,0,A,_,0,v)},c=.12,h=(g,x,m,p)=>{l((g+m)/2,x,Math.abs(m-g)+c,c),l((g+m)/2,p,Math.abs(m-g)+c,c),l(g,(x+p)/2,c,Math.abs(p-x)),l(m,(x+p)/2,c,Math.abs(p-x))},u=(g,x,m,p,y)=>{let _=Math.ceil(Math.abs(y-p)*m*1.6);for(let v=0;v<_;v++){let A=p+(y-p)*v/_,E=p+(y-p)*(v+1)/_,b=m-c/2,C=m+c/2,w=Math.cos,M=Math.sin,I=[g+w(A)*b,x+M(A)*b],z=[g+w(A)*C,x+M(A)*C],O=[g+w(E)*C,x+M(E)*C],G=[g+w(E)*b,x+M(E)*b];o.push(I[0],0,I[1],O[0],0,O[1],z[0],0,z[1],I[0],0,I[1],G[0],0,G[1],O[0],0,O[1])}};h(-52.5,-34,52.5,34),l(0,0,c,68),u(0,0,9.15,0,6.2832),u(0,0,.11,0,6.2832);for(let g of[-1,1]){h(g*52.5,-20.16,g*(52.5-16.5),20.16),h(g*52.5,-9.16,g*(52.5-5.5),9.16),u(g*(52.5-11),0,.11,0,6.2832);let x=Math.acos(5.5/9.15);g>0?u(52.5-11,0,9.15,Math.PI-x,Math.PI+x):u(-52.5+11,0,9.15,-x,x);for(let m of[-34,34]){let p=g>0?m<0?Math.PI/2:Math.PI:m<0?0:-Math.PI/2;u(g*52.5,m,1,p,p+Math.PI/2)}}let f=new be;f.setAttribute("position",new jt(o,3)),f.setAttribute("normal",new jt(o.map((g,x)=>x%3===1?1:0),3));let d=new Ht(f,new pe({color:"#eef3ea",roughness:.95,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,transparent:!0,opacity:.9}));d.position.y=.006,d.receiveShadow=!0,t.add(d);for(let g of[-52.5,52.5])for(let x of[-34,34]){let m=new Ht(new Ms(.02,.02,1.5,6),new pe({color:"#f3f4f6"}));m.position.set(g,.75,x);let p=new Ht(new Be(.42,.3,4,1),new pe({color:"#10b981",side:de}));p.position.set(-Math.sign(g)*.21,.58,0),m.add(p),t.add(m)}}goals(t){let e=new pe({color:"#ffffff",roughness:.35}),n=new pe({color:"#cfd6dd",roughness:.5});this.nets=[];let i=Is(Cs(64,64,o=>{o.clearRect(0,0,64,64),o.strokeStyle="rgba(255,255,255,1)",o.lineWidth=5,o.strokeRect(0,0,64,64)}),{repeat:!0,aniso:8});i.generateMipmaps=!0;let r=(o,l,c,h)=>{let u=new D().subVectors(l,o),f=new Ht(new Ms(c,c,u.length(),14),h);f.position.copy(o).addScaledVector(u,.5),f.quaternion.setFromUnitVectors(new D(0,1,0),u.normalize()),f.castShadow=!0,t.add(f)},a=(o,l,c)=>new D(o,l,c);for(let o of[-1,1]){let l=o*52.5,c=1.1,h=o*(52.5+2),u=o*(52.5+c);for(let _ of[-3.66-.06,3.66+.06])r(a(l,0,_),a(l,2.44+.12,_),.06,e),r(a(l,2.44+.04,_),a(u,2.44+.02,_),.022,n),r(a(u,2.44+.02,_),a(h,.02,_),.022,n),r(a(l,.02,_),a(h,.02,_),.022,n);r(a(l,2.44+.06,-3.66-.12),a(l,2.44+.06,3.66+.12),.06,e),r(a(h,.02,-3.66),a(h,.02,3.66),.022,n),r(a(u,2.44+.02,-3.66),a(u,2.44+.02,3.66),.022,n);let f=36,d=18,g=new Be(1,1,f,d),x=g.attributes.position,m=g.attributes.uv;for(let _=0;_<=d;_++)for(let v=0;v<=f;v++){let A=_*(f+1)+v,E=-3.66+2*3.66*v/f,b=_/d,C,w;if(b<.3)C=52.5+c*b/.3,w=2.44+.03;else{let M=(b-.3)/.7;C=52.5+c+(2-c)*M,w=2.44*(1-M)+.02}x.setXYZ(A,C*o,w,E),m.setXY(A,E/.12,b*3.55/.12)}let p=new pe({map:i,transparent:!0,alphaTest:.05,opacity:.62,side:de,depthWrite:!1,roughness:.9}),y=new Ht(g,p);y.renderOrder=2,t.add(y),this.nets.push({s:o,G:g,base:x.array.slice(),hit:null});for(let _ of[-3.66,3.66]){let v=new be;v.setAttribute("position",new jt([l,0,_,l,2.44,_,u,2.44,_,l,0,_,u,2.44,_,h,0,_],3));let A=(b,C)=>[b/.12,C/.12];v.setAttribute("uv",new jt([...A(0,0),...A(0,2.44),...A(c,2.44),...A(0,0),...A(c,2.44),...A(2,0)],2)),v.computeVertexNormals();let E=new Ht(v,p);E.renderOrder=2,t.add(E)}}}netHit(t){let e=this.nets.find(n=>n.s===Math.sign(t.x));e&&(e.hit={t:0,y:t.y,z:t.z,a:Math.min(.55,t.v*.022)})}stands(t,e,n){let r=(b,C,w,M,I)=>({len:b,x:C,z:w,ry:M,big:I}),a=[r(118,0,-34-9.5,0,1),r(118,0,34+9.5,Math.PI,0),r(80,-52.5-11,0,Math.PI/2,0),r(80,52.5+11,0,-Math.PI/2,0)],o=Is(Cs(1024,256,b=>{let C=["#f1c9a5","#d9a47a","#a86f45","#6b4327","#e8b98f"],w=["#1a1410","#3a2618","#6b4a2a","#c9a35c","#8a8a8a"];for(let M=0;M<16;M++){let I=M%8*128+64,z=(M/8|0)*128,O=M%4===3;b.fillStyle="#fff",b.beginPath(),b.ellipse(I,z+112,38,52,0,Math.PI,0),b.fill(),b.fillRect(I-38,z+110,76,18),b.fillStyle="rgba(0,0,0,.16)",b.fillRect(I-3,z+70,6,58),b.fillStyle=C[M%5],O&&(b.save(),b.lineWidth=13,b.lineCap="round",b.strokeStyle=C[M%5],b.beginPath(),b.moveTo(I-30,z+80),b.lineTo(I-44,z+20),b.moveTo(I+30,z+80),b.lineTo(I+44,z+20),b.stroke(),b.restore()),b.beginPath(),b.ellipse(I,z+42,17,21,0,0,7),b.fill(),b.fillStyle=w[M*3%5],b.beginPath(),b.ellipse(I,z+33,18,16,0,Math.PI,0),b.fill()}}),{aniso:4}),l=a.reduce((b,C)=>b+26*Math.floor(C.len/.62),0),c=new Be(.72,.95),h=new Dr({map:o,alphaTest:.5,side:de}),u=this.u;h.onBeforeCompile=b=>{Object.assign(b.uniforms,u),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute float seat; uniform float uTime,uExcite; varying float vTint;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float id=floor(seat*16.); vMapUv=(uv+vec2(mod(id,8.),floor(id/8.)))*vec2(.125,.5);`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=fract(seat*917.3)*6.283; transformed.y+=max(0.,sin(uTime*(5.+3.*fract(seat*71.))+ph))*uExcite*.34; transformed.x+=sin(uTime*1.3+ph)*.03; vTint=smoothstep(.02,.32,uv.y)*(1.-smoothstep(.40,.46,uv.y));`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying float vTint;`).replace("#include <color_fragment>","diffuseColor.rgb*=mix(vec3(1.),vColor,smoothstep(.45,.75,min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b)))*.82;")};let f=new Ir(c,h,l),d=new Float32Array(l),g=new kt,x=new Et,m=0,p=[e.home,e.home,e.home,"#9aa3b0","#334155","#1f2937",e.home],y=[e.away,e.away,"#8a93a0","#1f2937"],_=new pe({color:n.lamps?"#4a5568":"#8d99a8",roughness:.95}),v=new pe({color:n.lamps?"#1e293b":"#9fb0c2",roughness:.85,side:de}),A=new pe({color:"#d5dde6",roughness:.6,side:de});for(let b of a){let C=new fn;C.position.set(b.x,0,b.z),C.rotation.y=b.ry;let w=[],M=[],I=1.1,z=0,O=(P,q,nt,ut)=>{let Ct=-b.len/2,Vt=b.len/2,$=[0,ut===q?0:1,ut===q?1:0];w.push(Ct,P,q,Vt,P,q,Vt,nt,ut,Ct,P,q,Vt,nt,ut,Ct,nt,ut);for(let Q=0;Q<6;Q++)M.push(...$)};O(0,0,1.1,0);for(let P=0;P<26;P++){let q=.34+P*.012+(P===12?2.4:0),nt=P===12?1.6:.86;O(I,z,I,z-nt),z-=nt;for(let ut=0,Ct=Math.floor(b.len/.62);ut<Ct;ut++){let Vt=-b.len/2+.31+ut*.62;if(Math.abs((Vt+200)%15-7.5)<.6||Ne()<.05)continue;g.makeRotationY(b.ry);let Q=Vt+(Ne()-.5)*.12,mt=z+.42;g.setPosition(b.x+Q*Math.cos(b.ry)+mt*Math.sin(b.ry),I+.5,b.z-Q*Math.sin(b.ry)+mt*Math.cos(b.ry)),f.setMatrixAt(m,g),d[m]=Ne();let st=b.x>0&&b.len<100&&Vt>8;x.set((st?y:p)[Ne()*(st?4:7)|0]),Ne()<.18&&x.setHSL(Ne(),.35,.45),f.setColorAt(m,x),m++}O(I,z,I+q,z),I+=q}let G=new be;G.setAttribute("position",new jt(w,3)),G.setAttribute("normal",new jt(M,3)),_.side=de,C.add(new Ht(G,_));let Y=new Ht(new Be(b.len,9),v);Y.position.set(0,I+3.5,z-.2),C.add(Y);let V=new Ht(new pn(b.len+4,.5,23),A);V.position.set(0,I+8,z+10.5),V.rotation.x=.07,C.add(V);let j=new Ht(new pn(b.len+4,1.5,.3),new pe({color:e.home,roughness:.5}));if(j.position.set(0,I+7.4,z+22),C.add(j),n.lamps){let P=new qe({color:new Et(2.6,2.75,3),fog:!1});for(let q=-4;q<=4;q++){let nt=new Ht(new pn(5.2,.7,.3),P);nt.position.set(q*b.len/9.4,I+6.3,z+22.1),C.add(nt)}}b.ry===Math.PI&&(V.visible=j.visible=Y.visible=!1,C.children.filter(P=>P.material?.fog===!1).forEach(P=>P.visible=!1)),t.add(C)}f.count=m,c.setAttribute("seat",new $i(d,1)),f.frustumCulled=!1,t.add(f),this.crowd=f;let E=new Ht(new Be(400,400),new pe({color:"#27303b",roughness:1}));E.rotation.x=-Math.PI/2,E.position.y=-.05,t.add(E)}boards(t,e){let n=["TOUCHLINE XI","PLAY THE DATA",e.homeName.toUpperCase(),"xG TELLS THE STORY","EVERY PASS COUNTS",e.awayName.toUpperCase()],i=Cs(4096,64,o=>{o.fillStyle="#07101f",o.fillRect(0,0,4096,64),o.font='800 40px "Arial Narrow", Arial, sans-serif',o.textBaseline="middle",n.forEach((l,c)=>{let h=c*683;o.fillStyle=c%2?"#0b1b33":"#0c3b2e",o.fillRect(h,0,683,64),o.fillStyle=c%2?"#e2e8f0":"#34d399",o.textAlign="center",o.fillText(l,h+341,34)})}),r=Is(i,{repeat:!0,aniso:8});this.boardTex=[];let a=(o,l,c,h)=>{let u=r.clone();u.repeat.set(o/62,1),u.needsUpdate=!0,this.boardTex.push(u);let f=new Ht(new pn(o,.92,.12),[0,1,2,3,4,5].map(d=>d===4?new pe({map:u,emissive:"#ffffff",emissiveMap:u,emissiveIntensity:.75,roughness:.6}):new pe({color:"#0b1220"})));f.position.set(l,.46,c),f.rotation.y=h,f.castShadow=!1,t.add(f)};a(2*52.5+8,0,-34-4.6,0),a(2*52.5+8,0,34+4.6,Math.PI),a(76,-52.5-5.4,0,Math.PI/2),a(76,52.5+5.4,0,-Math.PI/2)}ballMesh(t){let e=new Pr(1,0).attributes.position,n=[];for(let l=0;l<e.count;l++){let c=new D().fromBufferAttribute(e,l);n.some(h=>h.distanceTo(c)<.1)||n.push(c.normalize())}let i=[];for(let l=0;l<e.count;l+=3)i.push(new D().fromBufferAttribute(e,l).add(new D().fromBufferAttribute(e,l+1)).add(new D().fromBufferAttribute(e,l+2)).normalize());let r=512,a=256,o=Cs(r,a,l=>{let c=l.createImageData(r,a),h=new D;for(let u=0;u<a;u++)for(let f=0;f<r;f++){let d=u/a*Math.PI,g=f/r*2*Math.PI;h.set(-Math.cos(g)*Math.sin(d),Math.cos(d),Math.sin(g)*Math.sin(d));let x=-1,m=-1,p=!1;for(let A of n){let E=h.dot(A)*1;E>x?(m=x,x=E,p=!0):E>m&&(m=E)}for(let A of i){let E=h.dot(A)*.9855;E>x?(m=x,x=E,p=!1):E>m&&(m=E)}let y=Math.min(1,(x-m)/.012),_=p?[22,26,34]:[244,246,248],v=(u*r+f)*4;for(let A=0;A<3;A++)c.data[v+A]=_[A]*(p?1:.55+.45*y);c.data[v+3]=255}l.putImageData(c,0,0)});this.ball=new Ht(new Xi(.11,28,20),new pe({map:Is(o),roughness:.42})),this.ball.castShadow=!0,t.add(this.ball),this.spot=new Ht(new ys(.16,16),new qe({color:"#000",transparent:!0,opacity:.32,depthWrite:!1})),this.spot.rotation.x=-Math.PI/2,this.spot.position.y=.012,t.add(this.spot)}update(t,e,n){this.t+=t,this.u.uTime.value=this.t,this.u.uExcite.value+=(this.excite-this.u.uExcite.value)*Math.min(1,t*2.5);for(let i of this.boardTex)i.offset.x=this.t*.012%1;this.ball.position.copy(e),this.spot.position.set(e.x,.012,e.z),this.spot.material.opacity=.34/(1+e.y*.8),this.spot.scale.setScalar(1+e.y*.25),this.sun.target.position.set(n.x,0,n.z),this.sun.position.copy(this.sunPos).add(this.sun.target.position);for(let i of this.nets)if(i.hit){let r=i.hit,a=i.G.attributes.position;r.t+=t;let o=r.a*Math.exp(-r.t*3.2)*Math.cos(r.t*9);for(let l=0;l<a.count;l++){let c=i.base[l*3+1],h=i.base[l*3+2],u=(c-r.y)**2+(h-r.z)**2,f=o*Math.exp(-u/.8);a.array[l*3]=i.base[l*3]+i.s*f}a.needsUpdate=!0,r.t>1.6&&(a.array.set(i.base),i.hit=null)}}};var Mg={Arsenal:"#d8121d #ffffff #ffffff #d8121d - #ffffff","Aston Villa":"#6d1035 #95bfe5 #ffffff #95bfe5 - #95bfe5",Bournemouth:"#c8102e #101010 #101010 #101010 stripes",Brentford:"#d20f1f #ffffff #101010 #101010 stripes",Brighton:"#0057b8 #ffffff #0057b8 #ffffff stripes",Chelsea:"#0a3d91 #ffffff #0a3d91 #ffffff",Coventry:"#59bfe6 #ffffff #59bfe6 #59bfe6","Crystal Palace":"#1b458f #c4122e #1b458f #1b458f stripes",Everton:"#0a3c9e #ffffff #ffffff #ffffff",Fulham:"#f7f7f7 #111111 #111111 #f7f7f7",Hull:"#f5a12d #111111 #111111 #f5a12d stripes",Ipswich:"#1d4fb0 #ffffff #ffffff #1d4fb0",Leeds:"#f7f7f7 #ffcd00 #f7f7f7 #f7f7f7",Liverpool:"#c8102e #ffffff #c8102e #c8102e","Man City":"#6cabdd #ffffff #ffffff #6cabdd","Man United":"#da1a22 #111111 #ffffff #111111",Newcastle:"#f7f7f7 #111111 #111111 #111111 stripes","Nott'm Forest":"#d40e1b #ffffff #ffffff #d40e1b",Sunderland:"#e01a2b #ffffff #111111 #111111 stripes",Tottenham:"#f7f7f7 #132257 #132257 #f7f7f7","Real Madrid":"#f7f7f7 #c9a44b #f7f7f7 #f7f7f7","FC Barcelona":"#a50044 #154284 #154284 #a50044 stripes","Atl\xE9tico de Madrid":"#d3202f #ffffff #1c3a78 #d3202f stripes","Athletic Bilbao":"#d3202f #ffffff #111111 #111111 stripes","RC Deportivo":"#ffffff #1f5fbf #1f5fbf #1f5fbf stripes","Getafe CF":"#1456a8 #ffffff #1456a8 #1456a8","Valencia CF":"#f7f7f7 #111111 #111111 #f7f7f7","M\xE1laga CF":"#6fb4e8 #ffffff #1d4b8f #6fb4e8 stripes","Real Betis":"#ffffff #0b9447 #ffffff #0b9447 stripes","Rayo Vallecano":"#f7f7f7 #d3202f #f7f7f7 #f7f7f7 sash","Levante UD":"#1a4a9c #a3122a #1a4a9c #1a4a9c stripes",Alav\u00E9s:"#1360b5 #ffffff #1360b5 #ffffff stripes","Elche CF":"#f7f7f7 #0a7a3b #f7f7f7 #f7f7f7 chest","Sevilla FC":"#f7f7f7 #d3202f #f7f7f7 #111111","Celta Vigo":"#8ac3ee #ffffff #ffffff #8ac3ee","RCD Espanyol":"#1c74c4 #ffffff #1c74c4 #1c74c4 stripes","Real Sociedad":"#1a59b5 #ffffff #ffffff #1a59b5 stripes","Villarreal CF":"#f6e02d #1a4a9c #f6e02d #f6e02d","CA Osasuna":"#c8102e #14284f #14284f #14284f","Racing Santander":"#f7f7f7 #0a7a3b #111111 #0a7a3b","AC Milan":"#c8102e #111111 #ffffff #111111 stripes",Inter:"#0b4ea2 #111111 #111111 #111111 stripes",Juventus:"#f7f7f7 #111111 #ffffff #f7f7f7 stripes",Napoli:"#12a0d7 #ffffff #ffffff #12a0d7",Roma:"#8e1f2f #f0bc42 #8e1f2f #8e1f2f",Lazio:"#87d8f7 #ffffff #ffffff #87d8f7",Atalanta:"#1e71b8 #111111 #111111 #111111 stripes",Fiorentina:"#5b2c86 #ffffff #5b2c86 #5b2c86",Bologna:"#a21c26 #1a2f48 #ffffff #1a2f48 stripes",Torino:"#7d1b22 #ffffff #ffffff #111111",Genoa:"#a81c2b #12284c #12284c #a81c2b halves",Cagliari:"#a81c2b #12284c #12284c #12284c halves",Udinese:"#f7f7f7 #111111 #111111 #f7f7f7 stripes",Sassuolo:"#00a752 #111111 #111111 #111111 stripes",Como:"#1d56a5 #ffffff #1d56a5 #1d56a5",Venezia:"#111111 #f27a1a #111111 #111111",Frosinone:"#f6d32d #1d4b9f #1d4b9f #f6d32d",Lecce:"#f6d32d #c8102e #1d4b9f #f6d32d stripes",Monza:"#d3202f #ffffff #d3202f #d3202f",Parma:"#f7f7f7 #111111 #111111 #f7f7f7 chest","Bayern M\xFCnchen":"#dc052d #ffffff #dc052d #dc052d","Borussia Dortmund":"#fde100 #111111 #111111 #fde100","RB Leipzig":"#f7f7f7 #dd0741 #dd0741 #f7f7f7","Bayer Leverkusen":"#e32221 #111111 #111111 #e32221","Eintracht Frankfurt":"#111111 #e1000f #111111 #111111","VfB Stuttgart":"#f7f7f7 #e32219 #f7f7f7 #f7f7f7 chest","SC Freiburg":"#c8102e #111111 #111111 #c8102e","TSG Hoffenheim":"#1961b5 #ffffff #1961b5 #1961b5","1. FSV Mainz 05":"#c3141e #ffffff #ffffff #c3141e","1. FC K\xF6ln":"#f7f7f7 #ed1c24 #f7f7f7 #ed1c24","Union Berlin":"#d4011d #f5d400 #ffffff #d4011d",M\u00F6nchengladbach:"#f7f7f7 #1f9b48 #111111 #f7f7f7","SV Werder Bremen":"#1d9053 #ffffff #ffffff #1d9053","FC Augsburg":"#f7f7f7 #ba3733 #f7f7f7 #46714d","Hamburger SV":"#f7f7f7 #1d5cad #c8102e #1d5cad","FC Schalke 04":"#004d9d #ffffff #ffffff #004d9d","SC Paderborn 07":"#0a56a5 #111111 #111111 #0a56a5","SV Elversberg":"#111111 #f7f7f7 #111111 #111111 stripes"},Nh=s=>{let[t,e,n,i,r,a]=s.split(" ");return{shirt:t,trim:e,shorts:n,socks:i,pattern:r&&r!=="-"?r:"",sleeve:a}},fi=s=>Nh(Mg[s]||"#0f766e #facc15 #0b3b36 #0f766e chest"),Ih=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),Xn=(s,t)=>{let e=Ih(s),n=Ih(t);return Math.sqrt(2*(e[0]-n[0])**2+4*(e[1]-n[1])**2+3*(e[2]-n[2])**2)},Ph=["#f7f7f7 #1f2937 #f7f7f7 #f7f7f7","#111827 #e5e7eb #111827 #111827","#facc15 #111827 #111827 #facc15","#5eead4 #134e4a #134e4a #5eead4"].map(Nh);function Fh(s,t,e){let n=e||fi(s),i=fi(t),r=a=>{let o=l=>l.pattern==="stripes"||l.pattern==="halves"?[l.shirt,l.trim]:[l.shirt];return Math.min(...o(n).flatMap(l=>o(a).map(c=>Xn(l,c))))<190&&Xn(n.shirt,a.shirt)<330};return r(i)&&(i=Ph.filter(a=>!r(a)).sort((a,o)=>Xn(o.shirt,n.shirt)-Xn(a.shirt,n.shirt))[0]||Ph[1]),[n,i]}var Lh=["#22c55e","#f59e0b","#a855f7","#0ea5e9","#f472b6"];function Al(s,t,e){let n=Lh.slice(e?1:0).concat(Lh).sort((i,r)=>Math.min(Xn(r,s.shirt),Xn(r,t.shirt))-Math.min(Xn(i,s.shirt),Xn(i,t.shirt)))[e?1:0];return{shirt:n,trim:"#0f172a",shorts:n,socks:n,pattern:"",sleeve:n}}var zh=s=>(Rs(s.shirt)>.9||Rs(s.shirt)<.08)&&s.pattern?s.trim:s.shirt,Oh={z:"none",b:"bald",s:"short04",w:"short02",c:"short01",a:"afro01",p:"ponytail01",l:"bob02"},Jr={k:"#15100d",d:"#2b1b12",m:"#4b3120",y:"#a67c45",r:"#7a3417",g:"#77716b"},Dh={1:[0,[1.06,1.05,1.05]],2:[0,[.98,.92,.87]],3:[0,[.82,.7,.6]],4:[1,[1.95,1.82,1.7]],5:[1,[1.32,1.26,1.22]]},kh={skin:["1","2","3","4","5"],hair:Object.keys(Oh),colour:Object.keys(Jr),beard:["0","1","2"]},Rl={...Jr,1:"#efc6a4",2:"#d9a983",3:"#b98058",4:"#8a5a3b",5:"#4f3020"},Bh={z:"Buzz cut",b:"Shaved",s:"Short",w:"Wavy",c:"Textured",a:"Curly",p:"Tied back",l:"Long"},Hh=()=>{try{return JSON.parse(localStorage.getItem("txi-looks")||"{}")}catch{return{}}},jr=s=>Hh()[s.id]||s.look||"3sd0";function Vh(s,t){try{let e=Hh();e[s]=t,localStorage.setItem("txi-looks",JSON.stringify(e))}catch{}}var Uh=["#f4f6f8","#111827","#f43f5e","#a3e635","#38bdf8","#fb923c"];function Gh(s,t,e){let n=jr(s),[i,r]=Dh[n[0]]||Dh[3],a=2166136261;for(let u of String(s.id))a=Math.imul(a^u.charCodeAt(0),16777619);let o=u=>(a>>>u*5&31)/31,l=(s.a?.str??70)/100,c=Oh[n[1]]||"short04",h=Jr[n[2]]||Jr.d;return{skin:i,tint:r,hair:c,hairColor:h,beard:[0,.38,.85][+n[3]||0],trim:e.trim,boots:Uh[(a>>>9)%Uh.length],scalpSkin:Rl[n[0]],gloves:t?"#e8f7ee":null,sleeves:t?e.shirt:null,scale:(s.h||181)/100/1.775,shape:{afr:{3:.12,4:.5,5:.85}[n[0]]||0,asi:n[4]==="e"?.95:0,strong:Math.max(0,Math.min(1,(l-.62)*2.6)),slim:Math.max(0,Math.min(1,(.72-l)*2.4)),jaw:o(0)*.9,oval:o(1)*.8,nose:(o(2)-.4)*.8,nose2:(o(3)-.45)*.9}}}var Qr=class{constructor(){this.muted=!1;try{let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0),r=0;for(let l=0;l<e;l++)r=r*.97+(Math.random()*2-1)*.12,i[l]=r;this.noise=n,this.out=t.createGain(),this.out.gain.value=.55,this.out.connect(t.destination);let a=t.createBufferSource();a.buffer=n,a.loop=!0;let o=this.f=t.createBiquadFilter();o.type="bandpass",o.frequency.value=520,o.Q.value=.5,this.g=t.createGain(),this.g.gain.value=0,a.connect(o).connect(this.g).connect(this.out),a.start()}catch{this.c=null}}crowd(t){this.c&&(this.g.gain.setTargetAtTime(.1+t*.75,this.c.currentTime,.35),this.f.frequency.setTargetAtTime(430+t*520,this.c.currentTime,.4))}burst(t,e,n,i,r="bandpass"){if(!this.c)return;let a=this.c,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain(),h=a.currentTime;o.buffer=this.noise,l.type=r,l.frequency.value=t,l.Q.value=e,c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(.001,h+i),o.connect(l).connect(c).connect(this.out),o.start(h,Math.random()*2,i)}tone(t,e,n,i,r="sine"){if(!this.c)return;let a=this.c,o=a.createOscillator(),l=a.createGain(),c=a.currentTime+n;return o.type=r,o.frequency.value=t,l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(e,c+.02),l.gain.setValueAtTime(e,c+i-.04),l.gain.linearRampToValueAtTime(0,c+i),o.connect(l).connect(this.out),o.start(c),o.stop(c+i+.02),o}kick(t){this.burst(160+t*6,.8,.35+t*.03,.11,"lowpass")}net(){this.burst(2600,.7,.5,.28)}post(){this.tone(610,.25,0,.35,"triangle"),this.tone(1240,.1,0,.25,"triangle")}whistle(t){let e=Math.max(1,Math.round(t));for(let n=0;n<e;n++){let i=t<1?.22:n===e-1?.7:.25;this.tone(2350,.05,n*.4,i,"square"),this.tone(2420,.05,n*.4,i,"square")}}goal(){this.burst(700,.4,2.6,2.9)}ooh(){this.burst(480,.8,1.2,.9)}toggle(){return this.muted=!this.muted,this.c&&(this.out.gain.value=this.muted?0:.55),this.muted}stop(){this.c?.close?.()}};var ae=(s,t,e)=>Math.max(t,Math.min(e,s)),In=(s,t,e)=>s+(t-s)*e,ta=(s,t,e)=>{let n=(t-s)%6.28318;return n>3.14159&&(n-=6.28318),n<-3.14159&&(n+=6.28318),s+n*e},Cl=s=>(s%=6.28318,s>3.14159?s-6.28318:s<-3.14159?s+6.28318:s),Rt=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ea=null,na=class{constructor(t,e){this.root=t,this.cfg=e,this.speed=1,this.paused=!1,this.cam=e.side==null?"tv":"play",this.keys={},this.acc=0,this.rec=[],this.replay=null,this.feed=[],this.shootHold=null,this.dead=!1}async start(){let{root:t,cfg:e}=this;t.innerHTML=Sg(e),t.classList.add("txg"),this.$=l=>t.querySelector(l);let n=l=>this.$(".txg-load p").textContent=l;await new Promise(l=>setTimeout(l,30));try{this.renderer=new Er({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.test})}catch{throw new Error("This browser could not start 3D graphics (WebGL). Turn on hardware acceleration in the browser settings, or try Chrome or Edge.")}let i=this.renderer;i.toneMapping=al,i.shadowMap.enabled=!0,i.shadowMap.type=sl,this.ratio=Math.min(window.devicePixelRatio||1,1.5),i.setPixelRatio(this.ratio),this.$(".txg-view").prepend(i.domElement),this.scene=new Wi,this.camera=new Ie(26,16/9,.3,700),this.camP=new D(0,24,64),this.camT=new D(0,0,0),this.fov=26,this.kits=Fh(e.clubs[0],e.clubs[1],e.homeKit),this.gk=[Al(...this.kits,0),Al(...this.kits,1)],this.colours=this.kits.map(zh),n("Building the stadium"),await Il(),this.stadium=new Kr(this.scene,i,{time:e.time,home:this.kits[0].shirt,home2:this.kits[0].trim,away:this.kits[1].shirt,homeName:e.clubs[0],awayName:e.clubs[1]}),n("Loading player bodies and motion capture"),await Il(),ea||(ea=new Xr(window.TXI_BODY));let r=ea;if(await r.loadTextures(i),this.dead)return;this.match=new es({home:e.home,away:e.away,seed:e.seed,minutes:e.minutes});let a=this.match;this.models=[];for(let l of a.all){if(l.k%4===0&&(n(`Dressing the players: ${a.teams[l.team].name}`),await Il(),this.dead))return;let c=l.gk?this.gk[l.team]:this.kits[l.team],h=Gh(l.src||l,l.gk,c),u=r.createPlayer(h,El({...c,boots:h.boots},l.name,l.num,r.clothAO));this.scene.add(u.root),this.models.push(u),l.model=u,this.scene.add(u.tag=bg(c,l.num))}let o={shirt:"#111827",trim:"#facc15",shorts:"#111827",socks:"#111827",pattern:""};this.ref=r.createPlayer({skin:0,tint:[.95,.88,.82],hair:"short04",hairColor:"#2b1b12",beard:0,trim:o.trim,scale:1.02,shape:{}},El(o,"","",r.clothAO)),this.scene.add(this.ref.root),this.refS={x:-6,z:-8,yaw:0,v:0},this.ring=new Ht(new Lr(.42,.54,40),new qe({color:"#facc15",transparent:!0,opacity:.95,depthWrite:!1,side:de})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.02,this.ring.visible=!1,this.scene.add(this.ring),e.side!=null&&(a.control={team:e.side,player:a.teams[e.side].players[9],x:0,z:0,sprint:!1,pass:!1,through:!1,lob:!1,shoot:null,tackle:!1}),this.ballQ=new nn,this.ballV=new D,this.sound=new Qr,this.bind(),this.resize(),n("Kick-off"),this.camera.position.copy(this.camP),this.tick(.001,!0),await i.compileAsync?.(this.scene,this.camera).catch(()=>{}),this.$(".txg-load").remove(),this.$(".txg-ctl").inert=!1,this.sound.whistle(1),this.say("Kick-off. "+(e.side==null?"Sit back and watch, or press 4x to speed up.":"You control the player with the yellow ring.")),this.last=performance.now(),e.test||this.loop()}loop=()=>{if(this.dead)return;this.raf=requestAnimationFrame(this.loop);let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,!document.hidden&&(this.tick(e),this.adapt(e))};adapt(t){if(this.ft=(this.ft??.0166)*.95+t*.05,this.adaptT=(this.adaptT||0)+t,this.adaptT<1.5)return;this.adaptT=0;let e=Math.min(window.devicePixelRatio||1,1.5),n=this.ratio;if(this.ft>.024?n=Math.max(.55,n*.86):this.ft<.0175&&n<e&&(n=Math.min(e,n*1.08)),Math.abs(n-this.ratio)>.01&&(this.ratio=n,this.renderer.setPixelRatio(n)),this.ft>.034&&this.ratio<=.6&&!this.lowShadow){this.lowShadow=!0;let i=this.stadium.sun.shadow;i.mapSize.set(1024,1024),i.map?.dispose(),i.map=null}}tick(t,e){let n=this.match,i=!this.paused&&!this.replay,r=0;if(i){this.input(),this.acc+=t*this.speed;let g=this.speed>1?14:4;for(;this.acc>=Jt&&r<g&&n.phase!=="stopped";)n.step(),this.acc-=Jt,r++,this.consume();r===g&&(this.acc=0)}if(this.replay){this.drawReplay(t);return}let a=ae(this.acc/Jt,0,1),o=n.ball,l=In(o.px??o.x,o.x,a),c=In(o.py??o.y,o.y,a),h=In(o.pz??o.z,o.z,a),u=i?t*this.speed:0;for(let g of n.all)this.pose(g,a,u,l,h);this.poseRef(u,l,h);let f=this.ballV.set(l-(this.bx??l),c-(this.by??c),h-(this.bz??h));if(f.length()<3){let g=Math.hypot(f.x,f.z);if(g>1e-4){let x=new nn().setFromAxisAngle(new D(f.z/g,0,-f.x/g),g/.11);this.stadium.ball.quaternion.premultiply(x)}}this.bx=l,this.by=c,this.bz=h,this.cameraMove(e?9:t,l,c,h),this.stadium.excite=n.phase==="over"?.6:this.goalT>0?1:ae(.1+(Math.abs(l)-25)/50,.1,.55)+(o.shot?.35:0),this.goalT=Math.max(0,(this.goalT||0)-u),this.stadium.update(t,this.tmpB?this.tmpB.set(l,c,h):this.tmpB=new D(l,c,h),{x:ae(this.camT.x,-36,36),z:ae(this.camT.z*.6,-14,14)}),this.lods();for(let g of n.all){let x=g.model.tag;x.visible=this.cam==="top",x.position.set(g.model.root.position.x,2.2,g.model.root.position.z)}let d=n.control;if(this.ring.visible=!!d&&n.phase==="live",d&&d.player){let g=d.player.model.root.position;this.ring.position.set(g.x,.02,g.z)}i&&this.record(),this.sound.crowd(this.stadium.u.uExcite.value),this.renderer.render(this.scene,this.camera),this.hudT=(this.hudT||0)+t,(this.hudT>.1||e)&&(this.hudT=0,this.hud())}pose(t,e,n,i,r){let a=t.model,o=In(t.px_,t.x,e),l=In(t.pz_,t.z,e),c=ta(t.pyaw??t.yaw,t.yaw,e),h=Math.hypot(t.vx,t.vz);a.root.position.set(o,0,l),a.root.rotation.y=Math.PI/2-c;let u=t.dive,f=this.match,d=null;if(u){let m=u.t/Math.max(u.T,.15);d={k:u.flat?0:m<1?m:1+ae((u.t-u.T)/.4,0,1),side:-Math.sign(u.dz)*Math.sign(Math.cos(c)||1),h:ae(u.h/2.4,0,1)},u.t>u.T+.75&&(d.out=ae((u.t-u.T-.75)/.5,0,1)),u.flat&&(d=null)}let g=f.phase==="dead"&&f.dead.scorer&&!f.dead.placed&&t.team===f.dead.scorer.team,x=f.phase==="dead"&&f.dead.type==="throw"&&f.dead.taker===t&&Math.hypot(t.x-f.dead.x,t.z-f.dead.z)<.9;a.update({speed:u||t.slide?0:h,moveYaw:h>.6?-Cl(Math.atan2(t.vz,t.vx)-c):0,look:-Cl(Math.atan2(r-l,i-o)-c),lookDown:f.ball.owner===t&&!t.hands?.28:.04,dt:n,accel:t.acc||0,turn:-(t.turn||0)/Jt,ready:t.gk&&Math.abs(i-o)<34&&!u?.75:t.team!==(f.ball.owner?.team??-1)&&f.ball.owner&&Math.hypot(i-o,r-l)<5?.5:0,dive:d,arms:g?1.15:x?2.7:t.hands?0:t.catchT>0?2.5:0,hold:t.hands||x}),t.catchT>0&&(t.catchT-=n),a.root.rotation.x=0,a.root.rotation.order="YXZ",a.root.rotation.x=a.lean,a.root.rotation.z=a.bank}poseRef(t,e,n){let i=this.refS,r=ae(e*.86-7,-44,44),a=ae(n*.55-9,-26,26),o=r-i.x,l=a-i.z,c=Math.hypot(o,l),h=c>2.5?Math.min(6.4,c*.7):0;i.v+=ae(h-i.v,-6*t,5*t),c>.1&&(i.x+=o/c*i.v*t,i.z+=l/c*i.v*t);for(let f of this.match.all){let d=i.x-f.x,g=i.z-f.z,x=Math.hypot(d,g);x<.75&&x>0&&(i.x=f.x+d/x*.75,i.z=f.z+g/x*.75)}let u=i.v>1.2?Math.atan2(l,o):Math.atan2(n-i.z,e-i.x);i.yaw=ta(i.yaw,u,Math.min(1,t*6)),this.ref.root.position.set(i.x,0,i.z),this.ref.root.rotation.y=Math.PI/2-i.yaw,this.ref.update({speed:i.v,moveYaw:0,look:-Cl(Math.atan2(n-i.z,e-i.x)-i.yaw),dt:t})}lods(){let t=this.camera.position,e=26/this.camera.fov;this.models.map(i=>[i,i.root.position.distanceTo(t)/e]).sort((i,r)=>i[1]-r[1]).forEach(([i,r],a)=>i.setLod(r<24&&a<9?0:1)),this.ref.setLod(1)}cameraMove(t,e,n,i){let r=this.match,a=this.cam,o=1-Math.exp(-t*(a==="close"?3.2:2.6)),l=this.tP||(this.tP=new D),c=this.tT||(this.tT=new D),h=24,u=ae(r.ball.vx*.25,-5,5),f=ae((Math.abs(e)-26)/18,0,1);if(a==="tv"||a==="play"){let x=a==="play"?1:0;c.set(ae(e+u,-40,40),.6,i*.55-1),l.set(ae(e*.86+u*.5,-38,38),17.5-x,61),h=(x?17.5:18.5)-f*2.5}else if(a==="close")c.set(ae(e+u,-46,46),1,i*.8),l.set(ae(e*.95,-46,46),6.4,ae(i+21,12,41)),h=27;else if(a==="player"){let x=this.follow(),m=x.model.root.position,p=this.camYaw=ta(this.camYaw??x.yaw,Math.atan2(i-m.z,e-m.x),Math.min(1,t*1.6));l.set(m.x-Math.cos(p)*6.2,2.7,m.z-Math.sin(p)*6.2),c.set(m.x+Math.cos(p)*7,1.1,m.z+Math.sin(p)*7),h=48}else if(a==="top")c.set(e*.25,0,i*.1),l.set(e*.25,92,i*.1+9),h=43;else if(a==="free"){let x=this.freeCam||(this.freeCam={a:.6,e:.35,d:26});c.set(e,.8,i),l.set(e+Math.sin(x.a)*Math.cos(x.e)*x.d,.8+Math.sin(x.e)*x.d,i+Math.cos(x.a)*Math.cos(x.e)*x.d),h=34}this.camP.lerp(l,o),this.camT.lerp(c,Math.min(1,o*1.25)),this.fov+=(h-this.fov)*o;let d=this.camera;d.position.copy(this.camP),d.lookAt(this.camT);let g=d.aspect<1.2?1.2/d.aspect:1;Math.abs(d.fov-this.fov*g)>.01&&(d.fov=Math.min(75,this.fov*g),d.updateProjectionMatrix())}follow(){let t=this.match;return t.control?.player?t.control.player:(t.ball.owner&&(this.fol=t.ball.owner),this.fol||t.teams[0].players[9])}snap(){this.cameraMove(9,this.match.ball.x,.1,this.match.ball.z)}consume(){let t=this.match,e=ea.clips;for(let n of t.outbox){let i=n.p?.model;if(n.type==="act"){let r=n.foot==="L"?"L":"",a=(o,l)=>{let c=e[o+r],h=c.contact/c.fps,u=1.25;i.play(o+r,{from:Math.max(0,h-n.c*u),to:h+l,rate:u,fadeIn:Math.min(.09,n.c*.6),fadeOut:.22})};n.kind==="pass"?a("kickD",.16):n.kind==="long"||n.kind==="punt"?a("kickE",.3):n.kind==="shot"?a("kickF",.36):n.kind==="throwin"||n.kind==="throw"?i.play("throw",{from:.35,to:1,rate:1.3,fadeIn:.1}):n.kind==="jump"?i.play("jump",{from:.52,to:1.05,rate:1.25,fadeIn:.1,fadeOut:.3}):n.kind==="slide"?i.play("slide",{from:.3,to:.83,rate:1.7,fadeIn:.12,hold:.45,fadeOut:.35}):n.kind==="fall"?i.play("knock",{from:.1,rate:1.1,fadeIn:.08,hold:1,fadeOut:.6}):n.kind==="catch"&&(n.p.catchT=.5)}else n.type==="beaten"?i.play("hit",{rate:.9,fadeIn:.1,fadeOut:.25}):n.type==="kick"?this.sound.kick(n.v):n.type==="net"?(this.stadium.netHit(n),this.sound.net()):n.type==="cut"?(this.wipe(),this.cutNow=!0):this.story(n)}if(t.outbox.length=0,this.cutNow){this.cutNow=!1;for(let n of t.all)n.model.stop(.01);this.snap()}}wipe(){let t=this.$(".txg-wipe");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}say(t,e=""){let n=this.$(".txg-feed"),i=document.createElement("div");for(i.className=e,i.innerHTML=t,n.prepend(i);n.children.length>4;)n.lastChild.remove()}story(t){let e=this.match,n=o=>Rt(e.teams[o].name),i=o=>`<b>${Rt(o.name)}</b>`,r=`<i>${t.min}'</i> `,a=o=>Math.round(o*100)+"%";t.type==="goal"?(this.goalT=6,this.sound.goal(),this.banner(t),this.say(`${r}<b>GOAL!</b> ${t.own?`Own goal by ${i(t.p)}`:i(t.p)}, ${n(t.team)}. ${t.score[0]}-${t.score[1]}.${t.shot?` A chance like that goes in ${a(t.shot.xg)} of the time.`:""}`,"goal"),this.speed<=2&&!this.cfg.test&&setTimeout(()=>this.startReplay(),2300)):t.type==="save"?(this.sound.ooh(),this.say(`${r}${i(t.p)} ${t.hold?"holds":"saves"} from ${i(t.shot.p)} (${a(t.shot.xg)} chance).`)):t.type==="post"?(this.sound.post(),this.say(`${r}Off the woodwork!`)):t.type==="shot"?setTimeout(()=>{t.shot.res==="off"&&!this.dead&&(this.sound.ooh(),this.say(`${r}${i(t.p)} misses from ${Math.round(t.d)} m (${a(t.xg)} chance).`))},1300/this.speed):t.type==="tackle"?Math.random()<.5&&this.say(`${r}${i(t.p)} wins the ball from ${i(t.on)}.`):t.type==="foul"?(this.sound.whistle(.4),this.say(`${r}${t.pen?"<b>Penalty!</b> ":""}Foul by ${i(t.p)} on ${i(t.on)}.${t.card?' <span class="card"></span> Yellow card.':""}`)):t.type==="offside"?(this.sound.whistle(.4),this.say(`${r}Offside, ${i(t.p)}.`)):t.type==="corner"?this.say(`${r}Corner to ${n(t.team)}.`):t.type==="half"?(this.sound.whistle(2),this.say(`Half-time: ${n(0)} ${e.score[0]}-${e.score[1]} ${n(1)}. The teams change ends.`),this.flash("HALF-TIME",`${e.score[0]} - ${e.score[1]}`)):t.type==="full"&&(this.sound.whistle(3),this.flash("FULL-TIME",`${e.score[0]} - ${e.score[1]}`),setTimeout(()=>!this.dead&&this.cfg.onEnd?.(e,this),this.cfg.test?0:2600))}banner(t){this.flash(t.own?"OWN GOAL":"GOAL",`${Rt(t.p.name)} ${t.min}'`,this.colours[t.team])}flash(t,e,n){let i=this.$(".txg-flash");i.innerHTML=`<strong>${t}</strong><span>${e}</span>`,i.style.setProperty("--c",n||"#10b981"),i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}record(){let t=this.models.length,e={b:[this.bx,this.by,this.bz],q:this.stadium.ball.quaternion.toArray(),p:new Float32Array(t*6),m:[]};this.models.forEach((n,i)=>{let r=n.root;e.p.set([r.position.x,r.position.z,r.rotation.x,r.rotation.y,r.rotation.z,0],i*6),e.m.push(n.skel.boneMatrices.slice())}),this.recT=(this.recT||0)+1,this.rec.push(e),this.rec.length>330&&this.rec.shift()}startReplay(){if(this.dead||this.replay||this.paused||this.rec.length<60)return;let t=this.match.shots.at(-1),e=Math.sign(this.match.dead?.scorer?this.rec.at(-60).b[0]:1),n=this.rec.length-1;for(let i=this.rec.length-1;i>0;i--)if(Math.abs(this.rec[i].b[0])<52.5){n=Math.min(this.rec.length-1,i+35);break}this.replay={f:Math.max(0,n-190),end:n,sd:Math.sign(this.rec[n].b[0])||e,view:(t?.min||0)%2},this.wipe(),this.$(".txg-replay").hidden=!1}endReplay(){this.replay&&(this.replay=null,this.$(".txg-replay").hidden=!0,this.wipe(),this.rec.length=0,this.snap())}drawReplay(t){let e=this.replay;if(e.f+=t*60*.5,e.f>=e.end){this.endReplay();return}let n=Math.floor(e.f),i=this.rec[n],r=this.rec[Math.min(n+1,this.rec.length-1)],a=e.f-n,o=i.b.map((h,u)=>In(h,r.b[u],a));this.models.forEach((h,u)=>{let f=u*6,d=h.root;d.position.set(In(i.p[f],r.p[f],a),0,In(i.p[f+1],r.p[f+1],a)),d.rotation.set(i.p[f+2],ta(i.p[f+3],r.p[f+3],a),i.p[f+4]);let g=h.skel.boneMatrices,x=i.m[u],m=r.m[u];for(let p=0;p<g.length;p++)g[p]=x[p]+(m[p]-x[p])*a}),this.stadium.ball.quaternion.fromArray(i.q);let l=this.camera,c=o[0];e.view===0?(l.position.set(e.sd*(52.5+6.5),3.4,ae(o[2]*.4,-5,5)+5.5),l.lookAt(c,.8,o[2]),l.fov=36):(l.position.set(In(c,e.sd*38,.5),3.2,ae(o[2]+13,6,32)),l.lookAt(c,.9,o[2]),l.fov=34),l.updateProjectionMatrix(),this.stadium.update(t*.5,this.tmpB.set(...o),{x:ae(c,-36,36),z:ae(o[2]*.6,-14,14)}),this.lods(),this.ring.visible=!1;for(let h of this.models)h.tag.visible=!1;this.renderer.render(this.scene,l)}hud(){let t=this.match,e=this.$;e(".txg-s0").textContent=t.score[0],e(".txg-s1").textContent=t.score[1],e(".txg-min").textContent=t.phase==="over"?"FT":`${Math.max(1,t.minute)}'`;let n=t.control?.player||t.ball.owner;if(n&&n!==this.card){this.card=n;let u=n.src||n,f=u.face||[],d=n.gk,g=d?["DIV","HAN","KIC","REF","SPD","POS"]:["PAC","SHO","PAS","DRI","DEF","PHY"],x=Array.isArray(u.styles)?u.styles:oa(u.styles);e(".txg-card").innerHTML=`<div class="ov" style="--c:${this.colours[n.team]}">${n.ovr}<small>${n.label}</small></div><div><b>${Rt(n.name)}</b><em>${n.foot==="L"?"Left":"Right"} foot \xB7 weak foot ${"\u2605".repeat(u.wf||3)}${"\u2606".repeat(5-(u.wf||3))}</em><div class="six">${g.map((m,p)=>`<span>${m}<b>${f[p]??"-"}</b></span>`).join("")}</div>${x.length?`<p>${x.slice(0,3).map(m=>Rt(m.name)+(m.plus?"+":"")).join(" \xB7 ")}</p>`:""}</div>`}n&&(e(".txg-sta").style.width=`${Math.round(n.sta*100)}%`);let i=ia(this.cfg.lam,t.score,ae(t.live/t.playTime,0,1),this.cfg.probs);["h","d","a"].forEach((u,f)=>{let d=e(`.txg-odds .${u}`);d.style.flexGrow=Math.max(i[f],.02),d.textContent=i[f]>.09?Math.round(i[f]*100)+"%":""});let r=e(".txg-radar"),a=r.getContext("2d"),o=r.width,l=r.height,c=u=>(u+52.5+2)/(2*52.5+4)*o,h=u=>(u+34+2)/72*l;a.clearRect(0,0,o,l),a.fillStyle="rgba(6,40,28,.72)",a.fillRect(0,0,o,l),a.strokeStyle="rgba(255,255,255,.45)",a.lineWidth=1.5,a.strokeRect(c(-52.5),h(-34),c(52.5)-c(-52.5),h(34)-h(-34)),a.beginPath(),a.moveTo(c(0),h(-34)),a.lineTo(c(0),h(34)),a.stroke(),a.beginPath(),a.arc(c(0),h(0),9.15/(2*52.5+4)*o,0,7),a.stroke();for(let u of[-1,1])a.strokeRect(c(u>0?52.5-16.5:-52.5),h(-20.16),c(16.5)-c(0),h(20.16)-h(-20.16));for(let u of t.all)a.beginPath(),a.arc(c(u.x),h(u.z),u===t.control?.player?7:5,0,7),a.fillStyle=u.gk?this.gk[u.team].shirt:this.colours[u.team],a.fill(),a.strokeStyle=u===t.control?.player?"#facc15":"rgba(255,255,255,.85)",a.lineWidth=u===t.control?.player?3:1.2,a.stroke();a.beginPath(),a.arc(c(t.ball.x),h(t.ball.z),3.6,0,7),a.fillStyle="#fff",a.fill(),a.strokeStyle="#000",a.lineWidth=1,a.stroke()}bind(){let t=this.root,e=(o,l,c,h)=>{o.addEventListener(l,c,h),(this.offs=this.offs||[]).push(()=>o.removeEventListener(l,c,h))};e(window,"resize",()=>this.resize()),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.$(".txg-view")),e(document,"fullscreenchange",()=>setTimeout(()=>this.resize(),60));let n=o=>/INPUT|SELECT|TEXTAREA/.test(o.target.tagName)&&o.target.type!=="range",i=/^(Arrow|Space|Key[WASDJKLIQP]|Shift|Escape)/;e(window,"keydown",o=>{if(n(o)||!t.isConnected||t.offsetParent===null)return;if(i.test(o.code)&&o.code!=="Escape"&&o.preventDefault(),this.replay){this.endReplay();return}if(o.repeat)return;this.keys[o.code]=!0;let l=this.match.control;if(o.code==="KeyP"&&this.toggle(),!l)return;let c=this.match.ball.owner===l.player;o.code==="KeyJ"&&(c?l.pass=!0:this.match.switchPlayer()),o.code==="KeyI"&&(l.through=c),o.code==="KeyL"&&(l.lob=c),o.code==="KeyQ"&&this.match.switchPlayer(),(o.code==="KeyK"||o.code==="Space")&&(c?this.shootHold=performance.now():l.tackle=!0)}),e(window,"keyup",o=>{this.keys[o.code]=!1,(o.code==="KeyK"||o.code==="Space")&&this.shootHold&&(this.match.control&&(this.match.control.shoot=ae((performance.now()-this.shootHold)/900,.1,1)),this.shootHold=null)}),e(window,"blur",()=>this.keys={}),t.querySelectorAll("[data-cam]").forEach(o=>e(o,"click",()=>this.setCam(o.dataset.cam))),t.querySelectorAll("[data-spd]").forEach(o=>e(o,"click",()=>{this.speed=+o.dataset.spd,t.querySelectorAll("[data-spd]").forEach(l=>l.classList.toggle("on",l===o))})),e(this.$(".txg-pause"),"click",()=>this.toggle()),e(this.$(".txg-skip"),"click",()=>this.skip()),e(this.$(".txg-mute"),"click",o=>{let l=this.sound.toggle();o.currentTarget.textContent=l?"Sound off":"Sound on"}),e(this.$(".txg-full"),"click",()=>document.fullscreenElement?document.exitFullscreen():t.requestFullscreen?.()),e(this.$(".txg-exit"),"click",()=>{document.fullscreenElement&&document.exitFullscreen(),this.cfg.onExit?.()});let r=this.$(".txg-view"),a=null;e(r,"pointerdown",o=>{if(this.replay){this.endReplay();return}this.cam==="free"&&(a=[o.clientX,o.clientY])}),e(window,"pointermove",o=>{if(!a)return;let l=this.freeCam;l.a-=(o.clientX-a[0])*.006,l.e=ae(l.e+(o.clientY-a[1])*.005,.06,1.45),a=[o.clientX,o.clientY]}),e(window,"pointerup",()=>a=null),e(r,"wheel",o=>{this.cam==="free"&&(o.preventDefault(),this.freeCam.d=ae(this.freeCam.d*(1+Math.sign(o.deltaY)*.1),5,70))},{passive:!1}),this.setCam(this.cam)}setCam(t){this.cam=t,this.root.querySelectorAll("[data-cam]").forEach(e=>e.classList.toggle("on",e.dataset.cam===t||t==="play"&&e.dataset.cam==="tv")),this.match&&this.snap()}toggle(){this.paused=!this.paused,this.$(".txg-pause").textContent=this.paused?"Resume":"Pause"}input(){let t=this.match.control;if(!t)return;let e=this.keys,n=(e.ArrowRight||e.KeyD?1:0)-(e.ArrowLeft||e.KeyA?1:0),i=(e.ArrowDown||e.KeyS?1:0)-(e.ArrowUp||e.KeyW?1:0),r=e.ShiftLeft||e.ShiftRight,a=navigator.getGamepads?.()[0];if(a){Math.hypot(a.axes[0],a.axes[1])>.22&&(n=a.axes[0],i=a.axes[1]),r=r||a.buttons[7]?.pressed;let o=this.pad=this.pad||{},l=this.match.ball.owner===t.player,c=u=>{let f=a.buttons[u]?.pressed,d=f&&!o[u];return o[u]=f,d};c(0)&&(l?t.pass=!0:this.match.switchPlayer()),c(3)&&(t.through=l),c(2)&&(t.lob=l),c(4)&&this.match.switchPlayer();let h=a.buttons[1]?.pressed;h&&!this.padS&&(this.padS=performance.now(),l||(t.tackle=!0)),!h&&this.padS&&(l&&(t.shoot=ae((performance.now()-this.padS)/900,.1,1)),this.padS=0)}if(this.cam==="player"){let o=t.player,l=this.camYaw??o.yaw,c=-i,h=n;n=Math.cos(l)*c-Math.sin(l)*h,i=Math.sin(l)*c+Math.cos(l)*h}t.x=n,t.z=i,t.sprint=!!r}skip(){this.match.phase!=="over"&&(this.endReplay(),this.match.control=null,this.match.finish(),this.match.emit("skipped"),this.match.outbox.length=0,this.hud(),this.cfg.onEnd?.(this.match,this))}resize(){let t=this.$(".txg-view");if(!t||!this.renderer)return;let e=Math.max(320,t.clientWidth),n=Math.max(200,t.clientHeight);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.fov+=.001}dispose(){this.dead=!0,cancelAnimationFrame(this.raf),this.offs?.forEach(t=>t()),this.ro?.disconnect(),this.sound?.stop(),this.models?.forEach(t=>t.dispose()),this.ref?.dispose(),this.scene?.traverse(t=>{t.geometry?.dispose?.(),[].concat(t.material||[]).forEach(e=>{e.map?.dispose?.(),e.dispose?.()})}),this.renderer?.dispose(),this.renderer?.forceContextLoss?.(),this.root.innerHTML=""}};function bg(s,t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=parseInt(s.shirt.slice(1,3),16)*.3+parseInt(s.shirt.slice(3,5),16)*.59+parseInt(s.shirt.slice(5,7),16)*.11>150;n.beginPath(),n.arc(48,48,43,0,7),n.fillStyle=s.shirt,n.fill(),n.lineWidth=6,n.strokeStyle=i?"#0f172a":"#ffffff",n.stroke(),n.fillStyle=i?"#0f172a":"#ffffff",n.font="800 48px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(t,48,51);let r=new $n(e);r.colorSpace=ve;let a=new Ht(new Be(2.9,2.9),new qe({map:r,transparent:!0,depthTest:!1,toneMapped:!1,fog:!1}));return a.rotation.x=-Math.PI/2,a.renderOrder=5,a.visible=!1,a}var Il=()=>new Promise(s=>setTimeout(s,0)),Wh=s=>{let t=[],e=Math.exp(-s);for(let n=0;n<9;n++)t.push(e),e*=s/(n+1);return t};function ia(s,t,e,n){let i=(o,l)=>{let c=Wh(Math.max(1e-4,s[0]*(1-l))),h=Wh(Math.max(1e-4,s[1]*(1-l))),u=[0,0,0];for(let f=0;f<9;f++)for(let d=0;d<9;d++){let g=o[0]+f-o[1]-d;u[g>0?0:g<0?2:1]+=c[f]*h[d]}return u},r=i(t,e);if(n){let o=i([0,0],0);r=r.map((l,c)=>l*(n[c]/o[c])**(1-e))}let a=r[0]+r[1]+r[2];return r.map(o=>o/a)}function Sg(s){let t={"Your XI":"YOU","Man City":"MCI","Man United":"MUN","Aston Villa":"AVL","Crystal Palace":"CRY","Nott'm Forest":"NFO","Real Madrid":"RMA","Real Betis":"BET","Real Sociedad":"RSO","AC Milan":"MIL","Bayer Leverkusen":"B04","Borussia Dortmund":"BVB","Bayern M\xFCnchen":"FCB","Union Berlin":"FCU"},e=n=>Rt(t[n]||n.replace(/^(FC|RC|SC|SV|CA|VfB|TSG|RB|1\. FC|1\. FSV)\s/,"").slice(0,3).toUpperCase());return`<div class="txg-view"><div class="txg-load"><b>${Rt(s.clubs[0])} v ${Rt(s.clubs[1])}</b><p>Starting</p></div><div class="txg-wipe"></div>
  <div class="txg-top"><div class="txg-score"><span>${e(s.clubs[0])}</span><b class="txg-s0">0</b><i>-</i><b class="txg-s1">0</b><span>${e(s.clubs[1])}</span><em class="txg-min">1'</em></div><div class="txg-odds" title="Live chance of a home win, draw and away win"><u class="h"></u><u class="d"></u><u class="a"></u></div></div>
  <div class="txg-feed" aria-live="polite"></div><div class="txg-flash"></div><div class="txg-replay" hidden>REPLAY <small>press any key to skip</small></div>
  <div class="txg-bl"><div class="txg-card"></div><div class="txg-bar"><div class="txg-sta"></div></div></div><canvas class="txg-radar" width="300" height="204"></canvas>
  ${s.side!=null?'<div class="txg-help"><b>WASD</b> move <b>Shift</b> sprint <b>J</b> pass / switch <b>I</b> through ball <b>L</b> cross <b>K</b> hold to shoot / slide</div>':""}</div>
  <div class="txg-ctl" inert><div>${[["tv","TV"],["close","Pitchside"],["player","Player"],["top","Tactical"],["free","Free"]].map(([n,i])=>`<button data-cam="${n}">${i}</button>`).join("")}</div><div>${[1,2,4].map(n=>`<button data-spd="${n}" class="${n===1?"on":""}">${n}x</button>`).join("")}</div><div><button class="txg-pause">Pause</button><button class="txg-skip">Skip to result</button><button class="txg-mute">Sound on</button><button class="txg-full">Full screen</button><button class="txg-exit">Leave match</button></div></div>`}var di="#0ea371",pi="#4f8ef7",on=s=>Math.round(s*100)+"%",gn=s=>s.toFixed(2);function wg(s,t){let e=s.st,n=6+e.goals*1.05+e.assists*.7+e.key*.12+(e.xg-e.goals<-.4?.2:0)+Math.min(e.tackles,6)*.13+Math.min(e.inter,10)*.06+Math.min(e.dribbles,6)*.06-e.lost*.045+(e.pass>3?(e.passOk/e.pass-.78)*1.6:0)-s.yellow*.3;return s.gk?n=6.3+e.saves*.35-t*.45:s.cat==="DEF"&&(n+=t===0?.6:-t*.14),Math.max(3.5,Math.min(10,n))}function Eg(s,t,e,n){let[i,r]=s.teams,a=e.map(Rt),[o,l]=[i.stats,r.stats],c=s.score,h=i.poss/Math.max(1,i.poss+r.poss),u=[],f=o.xg-l.xg,d=c[0]===c[1]?-1:c[0]>c[1]?0:1,g=t[0]>t[1]?0:1,x=Math.abs(f)<.35?-1:f>0?0:1;d<0?u.push(x<0?`A fair draw: both sides created about the same (${gn(o.xg)} v ${gn(l.xg)} expected goals).`:`${a[x]} made the better chances but could not turn them into a win.`):x===d?u.push(`${a[d]} deserved it. Their chances were worth ${gn(s.teams[d].stats.xg)} goals, against ${gn(s.teams[1-d].stats.xg)} for ${a[1-d]}.`):x<0?u.push(`A close game decided by finishing: the chances were almost equal (${gn(o.xg)} v ${gn(l.xg)}).`):u.push(`${a[d]} won against the run of play. ${a[1-d]} created more (${gn(s.teams[1-d].stats.xg)} v ${gn(s.teams[d].stats.xg)}) and would win this one more often than not.`);let m=ia(t,[0,0],0,n);d>=0&&d!==g&&m[d?2:0]<.34?u.push(`An upset: before kick-off the model gave ${a[d]} only ${on(m[d?2:0])}.`):d===g&&u.push(`The model expected this: ${a[d]} were favourites at ${on(m[d?2:0])}.`);for(let y of[0,1]){let _=s.teams[y],v=_.stats,A=s.shots.filter(C=>C.team===y),E=A.filter(C=>Math.hypot(52.5-C.u,C.w)>18).length;A.length>=5&&E/A.length>.55&&u.push(`${a[y]} shot from too far out: ${E} of ${A.length} shots came from more than 18 m. Work the ball into the box.`),_.stats.pass>25&&v.passOk/v.pass<.74&&u.push(`${a[y]} gave the ball away too easily (${on(v.passOk/v.pass)} of passes found a team-mate). Offer shorter options.`);let b=s.teams[1-y].players.find(C=>C.gk);b.st.saves>=5&&u.push(`${Rt(b.name)} kept ${a[1-y]} in it with ${b.st.saves} saves.`)}if(Math.abs(h-.5)>.08){let y=h>.5?0:1;u.push(`${a[y]} had ${on(y?1-h:h)} of the ball${d===y?"":d<0?" but no winner to show for it":", but having the ball is not the same as creating chances"}.`)}let p=s.shots.filter(y=>y.res==="goal"&&y.set);return p.length&&u.push(`Set pieces mattered: ${p.length} goal${p.length>1?"s":""} came from ${[...new Set(p.map(y=>y.set.toLowerCase()))].join(" and ")}.`),u.slice(0,6)}var $h={goal:"Goal",saved:"Saved",off:"Off target",blocked:"Blocked",post:"Hit the post"};function Tg(s,t){let n=(2*52.5+4)*7,i=504,r=h=>(h+52.5+2)*7,a=h=>(h+34+2)*7,o='fill="none" stroke="#475569" stroke-width="1.5"',l=h=>`<rect x="${r(h>0?52.5-16.5:-52.5)}" y="${a(-20.16)}" width="${16.5*7}" height="${40.32*7}" ${o}/><rect x="${r(h>0?52.5-5.5:-52.5)}" y="${a(-9.16)}" width="${5.5*7}" height="${18.32*7}" ${o}/><rect x="${h>0?r(52.5):r(-52.5)-8}" y="${a(-3.66)}" width="8" height="${7.32*7}" fill="#cbd5e1"/>`,c=[...s.shots].sort((h,u)=>u.xg-h.xg).map(h=>{let u=h.team?-1:1,f=5+Math.sqrt(h.xg)*19,d=h.team?pi:di,g=h.res==="goal";return`<circle cx="${r(h.u*u)}" cy="${a(h.w*u)}" r="${f.toFixed(1)}" fill="${d}" fill-opacity="${g?1:.22}" stroke="${g?"#fff":d}" stroke-width="2" tabindex="0" data-tip="${Rt(`${h.min}' ${h.p.name} (${t[h.team]}): ${$h[h.res]}. ${on(h.xg)} chance${h.head?", header":""}${h.set?", "+h.set.toLowerCase():""}`)}"/>`}).join("");return`<svg viewBox="0 0 ${n} ${i}" role="img" aria-label="Shot map"><rect width="${n}" height="${i}" rx="10" fill="#0b1629"/><rect x="${r(-52.5)}" y="${a(-34)}" width="${2*52.5*7}" height="${476}" ${o}/><line x1="${r(0)}" x2="${r(0)}" y1="${a(-34)}" y2="${a(34)}" stroke="#475569" stroke-width="1.5"/><circle cx="${r(0)}" cy="${a(0)}" r="${9.15*7}" ${o}/>${l(1)}${l(-1)}${c}<text x="${r(-52.5)+10}" y="${a(34)-12}" fill="#94a3b8" font-size="16">${Rt(t[1])} attack this way</text><text x="${r(52.5)-10}" y="${a(34)-12}" fill="#94a3b8" font-size="16" text-anchor="end">${Rt(t[0])} attack this way</text></svg>`}function Ag(s,t){let l=Math.max(1,Math.ceil(Math.max(s.teams[0].stats.xg,s.teams[1].stats.xg)*1.1*2)/2),c=d=>38+d/90*602,h=d=>270-d/l*254,u="";for(let d=0;d<=l+1e-6;d+=l>3?1:.5)u+=`<line x1="38" x2="640" y1="${h(d)}" y2="${h(d)}" stroke="#1e293b"/><text x="30" y="${h(d)+4}" fill="#94a3b8" font-size="12" text-anchor="end">${d}</text>`;for(let d of[0,15,30,45,60,75,90])u+=`<text x="${c(d)}" y="291" fill="#94a3b8" font-size="12" text-anchor="middle">${d}'</text>`;let f=[];for(let d of[0,1]){let g=0,x=`M${c(0)} ${h(0)}`,m="";for(let p of s.shots.filter(y=>y.team===d))x+=`H${c(p.min).toFixed(1)}`,g+=p.xg,x+=`V${h(g).toFixed(1)}`,m+=`<circle cx="${c(p.min)}" cy="${h(g)}" r="${p.res==="goal"?7:4}" fill="${p.res==="goal"?d?pi:di:"#0f1729"}" stroke="${p.res==="goal"?"#fff":d?pi:di}" stroke-width="2" tabindex="0" data-tip="${Rt(`${p.min}' ${p.p.name}: ${$h[p.res]}, ${on(p.xg)} chance. Total ${gn(g)}`)}"/>`;u+=`<path d="${x}H${c(90)}" fill="none" stroke="${d?pi:di}" stroke-width="2.5"/>${m}`,f.push([h(g),d,g])}if(Math.abs(f[0][0]-f[1][0])<18){let d=f[0][0]<=f[1][0]?0:1,g=(f[0][0]+f[1][0])/2;f[d][0]=g-9,f[1-d][0]=g+9}for(let[d,g,x]of f)u+=`<circle cx="${c(90)+10}" cy="${d}" r="5" fill="${g?pi:di}"/><text x="${c(90)+20}" y="${d+5}" fill="#e2e8f0" font-size="14" font-weight="600">${Rt(t[g])} ${gn(x)}</text>`;return`<svg viewBox="0 0 760 300" role="img" aria-label="Expected goals over time">${u}</svg>`}function Rg(s){let t=Math.max(...s.st.heat,1),e=[];for(let n=0;n<24;n++)for(let i=0;i<16;i++){let r=s.st.heat[n*16+i]/t;r>.02&&e.push(`<rect x="${n*20}" y="${i*20}" width="20" height="20" fill="#0ea371" fill-opacity="${(.12+r*.88).toFixed(2)}"/>`)}return`<svg viewBox="-4 -4 488 328" role="img" aria-label="Where ${Rt(s.name)} played"><rect width="480" height="320" fill="#0b1629"/>${e.join("")}<g fill="none" stroke="#64748b" stroke-width="1.5"><rect width="480" height="320"/><path d="M240 0V320"/><circle cx="240" cy="160" r="42"/><rect y="65" width="75" height="190"/><rect x="405" y="65" width="75" height="190"/></g></svg><p class="cap">Attacking left to right. Brighter green means more time there.</p>`}function Xh(s,t,e){let[n,i]=t.teams,r=e.clubs,a=[n.stats,i.stats],o=n.poss/Math.max(1,n.poss+i.poss),l=t.teams.map(m=>m.players.reduce((p,y)=>p+y.st.dist,0)/1e3),c=[["Possession",o*100,(1-o)*100,"%",0],["Shots",a[0].shots,a[1].shots,"",0],["On target",a[0].sot,a[1].sot,"",0],["Expected goals",a[0].xg,a[1].xg,"",2],["Passes completed",100*a[0].passOk/Math.max(1,a[0].pass),100*a[1].passOk/Math.max(1,a[1].pass),"%",0],["Tackles won",a[0].tackles,a[1].tackles,"",0],["Interceptions",a[0].inter,a[1].inter,"",0],["Corners",a[0].corners,a[1].corners,"",0],["Fouls",a[0].fouls,a[1].fouls,"",0],["Distance run",l[0],l[1]," km",1]],h=t.all.map(m=>({p:m,r:wg(m,t.score[1-m.team])})),u=[...h].sort((m,p)=>p.r-m.r)[0],f=t.events.filter(m=>m.type==="goal"),d=ia(e.lam,[0,0],0,e.probs),g=m=>`<div class="tw"><table><caption>${Rt(r[m])}</caption><thead><tr><th>Player</th><th>Rating</th><th>Goals</th><th>Shots</th><th>Passes</th><th>Tackles</th><th>km</th></tr></thead><tbody>${h.filter(p=>p.p.team===m).sort((p,y)=>y.r-p.r).map(({p,r:y})=>`<tr tabindex="0" role="button" data-p="${p.team*11+p.k}"><td>${Rt(p.name)} <small>${p.label}</small></td><td><b>${y.toFixed(1)}</b></td><td>${p.st.goals||""}${p.st.assists?` <small>${p.st.assists} assist${p.st.assists>1?"s":""}</small>`:""}</td><td>${p.st.shots||""}</td><td>${p.st.passOk}/${p.st.pass}</td><td>${p.st.tackles||""}</td><td>${(p.st.dist/1e3).toFixed(1)}</td></tr>`).join("")}</tbody></table></div>`;s.innerHTML=`<div class="rep"><header><h2>${Rt(r[0])} ${t.score[0]}-${t.score[1]} ${Rt(r[1])}</h2><p>${f.map(m=>`${Rt(m.p?.name||"")} ${m.min}'${m.own?" (own goal)":""}`).join(", ")||"No goals"}. Player of the match: ${Rt(u.p.name)} (${u.r.toFixed(1)}).</p></header>
  <section class="card"><h3>What this match tells you</h3><ul>${Eg(t,e.lam,r,e.probs).map(m=>`<li>${m}</li>`).join("")}</ul></section>
  <div class="two"><section class="card"><h3>Shot map</h3><p class="sub">Bigger circle: better chance. Solid with white edge: goal.</p>${Tg(t,r)}</section>
  <section class="card"><h3>Match numbers</h3><div class="key"><span style="--c:${di}">${Rt(r[0])}</span><span style="--c:${pi}">${Rt(r[1])}</span></div>${c.map(([m,p,y,_,v])=>`<div class="st"><b>${p.toFixed(v)}${_}</b><span>${m}</span><b>${y.toFixed(v)}${_}</b><div><i style="flex:${p+1e-4};background:${di}"></i><i style="flex:${y+1e-4};background:${pi}"></i></div></div>`).join("")}</section></div>
  <div class="two"><section class="card"><h3>How the chances built up</h3><p class="sub">Expected goals: how many goals an average team would score from the same chances. Large dots are goals.</p>${Ag(t,r)}</section>
  <section class="card"><h3>Was it a typical result?</h3><p class="sub">One match is one roll of the dice. Before kick-off the statistical model gave ${Rt(r[0])} ${on(d[0])}, draw ${on(d[1])}, ${Rt(r[1])} ${on(d[2])}.</p><button class="go" data-many>Play it 30 more times</button><div class="many" aria-live="polite"></div></section></div>
  <section class="card"><h3>Players</h3><p class="sub">Select a player to see where he spent the match. Distances are for the shortened match, not a full 90 minutes.</p><div class="two">${g(0)}${g(1)}</div><div class="heat"></div></section></div>`,Pl(s),s.querySelectorAll("[data-p]").forEach(m=>{let p=()=>{let y=t.all[+m.dataset.p];s.querySelectorAll("tr.on").forEach(_=>_.classList.remove("on")),m.classList.add("on"),s.querySelector(".heat").innerHTML=`<h4>${Rt(y.name)}, ${Rt(r[y.team])}</h4>${Rg(y)}`};m.onclick=p,m.onkeydown=y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),p())}}),s.querySelector(`[data-p="${u.p.team*11+u.p.k}"]`).click();let x=s.querySelector("[data-many]");x.onclick=async()=>{x.disabled=!0;let m=s.querySelector(".many"),p=30,y=[];for(let _=0;_<p&&m.isConnected;_++){let v=new es({home:e.home,away:e.away,seed:e.seed*977+_*7919+13>>>0,minutes:6});for(;v.phase!=="over";){for(let A=0;A<900&&v.phase!=="over";A++)v.step(),v.outbox.length=0;await new Promise(A=>setTimeout(A,0))}y.push(v.score),Cg(m,y,p,r,t.score,d)}x.remove()}}function Cg(s,t,e,n,i,r){let a=t.length,o=[t.filter(d=>d[0]>d[1]).length,t.filter(d=>d[0]===d[1]).length,t.filter(d=>d[0]<d[1]).length],l=[0,1].map(d=>t.reduce((g,x)=>g+x[d],0)/a),c=Math.sign(i[0]-i[1]),h=c>0?0:c<0?2:1,u={};t.forEach(d=>u[d.join("-")]=(u[d.join("-")]||0)+1);let f=Object.entries(u).sort((d,g)=>g[1]-d[1]).slice(0,3);s.innerHTML=`<table><thead><tr><th></th><th>${Rt(n[0])} win</th><th>Draw</th><th>${Rt(n[1])} win</th></tr></thead><tbody><tr><td>3D matches (${a}${a<e?` of ${e}`:""})</td>${o.map(d=>`<td><b>${on(d/a)}</b></td>`).join("")}</tr><tr><td>Statistical model</td>${r.map(d=>`<td>${on(d)}</td>`).join("")}</tr></tbody></table><p>Average score ${l[0].toFixed(1)}-${l[1].toFixed(1)}. Most common: ${f.map(([d,g])=>`${d} (${g}x)`).join(", ")}.${a===e?` The same outcome as your match came up ${o[h]} times in ${e}.`:""}</p>`}function Pl(s){let t=document.querySelector(".txtip");t||(t=document.createElement("div"),t.className="txtip",document.body.append(t));let e=()=>t.style.opacity=0,n=i=>{let r=i.getBoundingClientRect();t.textContent=i.dataset.tip,t.style.opacity=1;let a=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-a-8,r.left+r.width/2-a/2))+"px",t.style.top=Math.max(8,r.top-t.offsetHeight-8)+"px"};s.addEventListener("pointerover",i=>i.target.dataset?.tip?n(i.target):e()),s.addEventListener("focusin",i=>i.target.dataset?.tip?n(i.target):e()),s.addEventListener("pointerleave",e),s.addEventListener("focusout",e)}var Ps={c:.253,home:.198,slope:.055},Ll=(s,t)=>{let e=s.filter(t);return e.reduce((n,i)=>n+i.r,0)/e.length};function qh(s,t){let e=Dn[t],n=s.map((i,r)=>({r:i.ovr+Math.min(0,zs(i,e.labels[r])),c:e.cats[r]}));return{att:Ll(n,i=>i.c==="MID"||i.c==="FWD"),def:Ll(n,i=>i.c==="DEF"||i.c==="GK"),ovr:Ll(n,()=>!0)}}var Ul=(s,t)=>[Math.exp(Ps.c+Ps.home+Ps.slope*(s.att-t.def)),Math.exp(Ps.c+Ps.slope*(t.att-s.def))];function Yh(s,t=Math.random){let e=Math.exp(-s),n=0,i=t();for(;i>e;)n++,i*=t();return n}function Zh(s,t=Math.random){let e=s.map(a=>({...a,w:0,d:0,l:0,gf:0,ga:0,pts:0})),n=[],i=(a,o,l)=>{a.gf+=o,a.ga+=l,o>l?(a.w++,a.pts+=3):o===l?(a.d++,a.pts++):a.l++};for(let a=0;a<e.length;a++)for(let o=0;o<e.length;o++)if(a!==o){let l=Ul(e[a],e[o]),c=[Yh(l[0],t),Yh(l[1],t)];i(e[a],c[0],c[1]),i(e[o],c[1],c[0]),(!a||!o)&&n.push({home:!a,opp:e[a||o].name,gf:c[a?1:0],ga:c[a?0:1]})}for(let a=n.length-1;a>0;a--){let o=Math.floor(t()*(a+1));[n[a],n[o]]=[n[o],n[a]]}let r=[...e].sort((a,o)=>o.pts-a.pts||o.gf-o.ga-(a.gf-a.ga)||o.gf-a.gf);return{me:e[0],pos:r.indexOf(e[0])+1,table:r,games:n}}var Dl={Easy:[3,!0],Normal:[1,!0],Hard:[0,!1]};function Kh(s,t,e){let n={league:"England",formation:"4-3-3",level:"Normal"},i=null,r=!1,a=()=>Dn[n.formation],o=(_,v,A)=>`<button data-set="${_}" data-v="${v}" class="${v===A?"on":""}">${v}</button>`,l=()=>{s.innerHTML=`<div class="dr"><section class="card"><h2>Draft XI</h2><p class="lead">Spin the wheel, take one player from the club it lands on, and repeat until your team is full. Then see if it can go unbeaten.</p><h3>League</h3><div class="opts">${["England","Spain","Italy","Germany","All four"].map(_=>o("league",_,n.league)).join("")}</div><h3>Formation</h3><div class="opts">${Object.keys(Dn).map(_=>o("formation",_,n.formation)).join("")}</div><h3>Difficulty</h3><div class="opts">${Object.keys(Dl).map(_=>o("level",_,n.level)).join("")}</div><p class="sub">${{Easy:"Three re-spins.",Normal:"One re-spin.",Hard:"No re-spins, ratings hidden until the end."}[n.level]}</p><button class="go" data-start>Start draft</button></section></div>`,s.querySelectorAll("[data-set]").forEach(_=>_.onclick=()=>{n[_.dataset.set]=_.dataset.v,l()}),s.querySelector("[data-start]").onclick=()=>{i={xi:Array(11).fill(null),respin:Dl[n.level][0],show:Dl[n.level][1],club:null,used:new Set},g()}},c=()=>n.league==="All four"?Object.keys(t.clubs):t.leagueClubs(n.league),h=()=>a().labels.map((_,v)=>i.xi[v]?-1:v).filter(_=>_>=0),u=_=>h().map(v=>[v,zs(_,a().labels[v])]).filter(v=>v[1]>-9).sort((v,A)=>A[1]-v[1]),f=_=>t.clubs[_].players.filter(v=>!i.used.has(v.id)&&u(v).length),d=()=>`<div class="dp">${a().coords.map(([_,v],A)=>{let E=i.xi[A];return`<div class="${E?"full":""}" style="left:${v}%;top:${96-_*1.12}%"><b>${E?i.show||i.done?E.ovr:"?":a().labels[A]}</b><span>${E?Rt(E.name):""}</span></div>`}).join("")}</div>`;async function g(){if(r)return;r=!0;let _=c().filter(b=>f(b).length),v=_[Math.floor(Math.random()*_.length)];x('<div class="reel" aria-live="polite"><span></span></div>');let A=s.querySelector(".reel span");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)for(let b=0;b<16;b++){let C=_[Math.floor(Math.random()*_.length)];if(A.textContent=C,A.style.setProperty("--c",fi(C).shirt),await new Promise(w=>setTimeout(w,40+b*b*.9)),!A.isConnected){r=!1;return}}i.club=v,r=!1,m()}function x(_){s.innerHTML=`<div class="dr two"><section class="card"><h3>Your XI <small>${11-h().length} of 11</small></h3>${d()}</section><section class="card side">${_}</section></div>`}function m(){let _=i.club,v=fi(_),A=f(_);x(`<div class="clb" style="--c:${v.shirt};--t:${v.trim}"><h2>${Rt(_)}</h2><button data-re ${i.respin?"":"disabled"}>Spin again (${i.respin} left)</button></div><p class="sub">Pick one player. The buttons show where he fits.</p><div class="plist">${A.map(E=>`<div class="pl"><b class="o">${i.show?E.ovr:"?"}</b><div><strong>${Rt(E.name)}</strong><small>${E.pos}${E.alt.length?", "+E.alt.join(", "):""} \xB7 ${E.foot==="L"?"left":"right"} foot${i.show?` \xB7 weak foot ${E.wf}/5 \xB7 pace ${E.pos==="GK"?"-":E.face[0]}`:""}${E.styles.length?` \xB7 ${E.styles.slice(0,2).map(b=>Rt(b.name)).join(", ")}`:""}</small></div><span>${u(E).slice(0,3).map(([b])=>`<button data-p="${E.id}" data-i="${b}">${a().labels[b]}</button>`).join("")}</span></div>`).join("")}</div>`),s.querySelector("[data-re]").onclick=()=>{i.respin--,g()},s.querySelectorAll("[data-p]").forEach(E=>E.onclick=()=>{let b=t.byId.get(E.dataset.p);i.xi[+E.dataset.i]=b,i.used.add(b.id),h().length?g():p()})}function p(){i.done=!0;let _=qh(i.xi,n.formation);x(`<h2>Your team is ready</h2><div class="kpi"><div><b>${_.att.toFixed(0)}</b>Attack and midfield</div><div><b>${_.def.toFixed(0)}</b>Defence and keeper</div></div><p class="sub">Next: every club in the league plays every other club home and away. Your team replaces the weakest club.</p><button class="go" data-sim>Play the season</button> <button data-new>Start again</button>`),s.querySelector("[data-sim]").onclick=()=>y(_),s.querySelector("[data-new]").onclick=l}function y(_){let v=n.league==="All four"?"England":n.league,A=t.leagueClubs(v).map(P=>({name:P,...qh(t.lineup(P,"4-3-3"),"4-3-3")})).sort((P,q)=>q.ovr-P.ovr).slice(0,-1),E=[{name:"Your XI",..._},...A],b=Zh(E),C=500,w=Array.from({length:C},()=>Zh(E)),M=b.me,I=b.games.length,z=P=>{let q=w.filter(P).length;return q===0?`less than ${(100/C).toFixed(1)}%`:(100*q/C).toFixed(q<C/20?1:0)+"%"},O=w.map(P=>P.me.pts).sort((P,q)=>P-q),G=i.xi.map((P,q)=>({p:P,w:{GK:0,DEF:.12,MID:.55,FWD:1.5}[a().cats[q]]*(P.a.fin/75)**3})),Y=G.reduce((P,q)=>P+q.w,0),V=new Map;for(let P=0;P<M.gf;P++){let q=Math.random()*Y,nt=G.find(ut=>(q-=ut.w)<=0)||G[10];V.set(nt.p,(V.get(nt.p)||0)+1)}let j=M.l===0&&M.d===0?"A perfect season. Every game won.":M.l===0?"Unbeaten. The record books will remember this team.":b.pos===1?"Champions.":b.pos<=4?"A Champions League place.":b.pos>E.length-3?"Relegated.":"A mid-table season.";s.innerHTML=`<div class="dr"><section class="card hero"><div class="rec">${M.w}-${M.d}-${M.l}</div><h2>${j}</h2><p>${M.pts} points, ${b.pos}${["th","st","nd","rd"][b.pos%10<4&&~~(b.pos%100/10)!==1?b.pos%10:0]} place, ${M.gf} scored, ${M.ga} conceded in ${I} games.</p><button class="go" data-again>Play the season again</button> <button data-new>New draft</button></section>
    <div class="two"><section class="card"><h3>Is that what this team is worth?</h3><p class="sub">The same season played ${C} times.</p><div class="kpi"><div><b>${O[C/2]}</b>typical points</div><div><b>${O[C*.1]}-${O[C*.9]}</b>usual range</div><div><b>${z(P=>P.pos===1)}</b>win the league</div><div><b>${z(P=>P.me.l===0)}</b>go unbeaten</div><div><b>${z(P=>P.me.w===I)}</b>win all ${I}</div></div><p class="sub">Goals come from squad ratings and chance. A one-point gap between attack and defence changes expected goals by about 5%.</p><h3>Top scorers</h3><ol class="sco">${[...V].sort((P,q)=>q[1]-P[1]).slice(0,5).map(([P,q])=>`<li>${Rt(P.name)} <b>${q}</b></li>`).join("")}</ol></section>
    <section class="card"><h3>Final table</h3><div class="tw"><table><thead><tr><th>#</th><th>Club</th><th>W-D-L</th><th>GD</th><th>Pts</th></tr></thead><tbody>${b.table.map((P,q)=>`<tr class="${P===M?"on":""}"><td>${q+1}</td><td>${Rt(P.name)}</td><td>${P.w}-${P.d}-${P.l}</td><td>${P.gf-P.ga>0?"+":""}${P.gf-P.ga}</td><td><b>${P.pts}</b></td></tr>`).join("")}</tbody></table></div></section></div>
    <section class="card"><h3>Every game</h3><p class="sub">Choose any fixture to play it as a 3D match. It is a new match, so the score can be different.</p><div class="games">${b.games.map((P,q)=>`<button data-g="${q}" class="${P.gf>P.ga?"W":P.gf===P.ga?"D":"L"}"><b>${P.gf>P.ga?"W":P.gf===P.ga?"D":"L"} ${P.gf}-${P.ga}</b><span>${Rt(P.opp)} (${P.home?"H":"A"})</span></button>`).join("")}</div></section></div>`,s.querySelector("[data-again]").onclick=()=>y(_),s.querySelector("[data-new]").onclick=l,s.querySelectorAll("[data-g]").forEach(P=>P.onclick=()=>{let q=b.games[+P.dataset.g],nt=E.find(Ct=>Ct.name===q.opp),ut=q.home?Ul(_,nt):Ul(nt,_);e({xi:i.xi,formation:n.formation,opp:q.opp,home:q.home,lam:ut})}),s.scrollIntoView({block:"start"})}l()}var Ls={c:.197,home:.188,att:.0349,def:.0106,gk:-.032},Ig=.34,Nl=(s,t)=>{let e=s.filter(n=>t(n.slot.cat));return e.reduce((n,i)=>n+i.ovr,0)/e.length};function Jh(s,t,e,n){let i=(r,a,o,l)=>{let c=Ls.c+Ls.home*l+Ls.att*(Nl(a.players,h=>h==="MID"||h==="FWD")-78)+Ls.def*(Nl(o.players,h=>h==="DEF")-78)+Ls.gk*(Nl(o.players,h=>h==="GK")-80);return Math.max(-2.6,Math.min(2.6,(Math.log(r)-c)/Ig))};return[i(s,e,n,1),i(t,n,e,0)]}var jh=`.txg{position:relative;background:#050a14;border-radius:16px;overflow:hidden;border:1px solid #1e293b;color:#f1f5f9;display:flex;flex-direction:column}
.txg:fullscreen{border:0;border-radius:0;height:100vh}
.txg-view{position:relative;width:100%;aspect-ratio:16/9;min-height:320px;max-height:78vh;overflow:hidden;touch-action:none}
.txg:fullscreen .txg-view{flex:1;aspect-ratio:auto;max-height:none}
.txg-view>canvas:first-child{width:100%!important;height:100%!important;display:block}
.txg-load{position:absolute;inset:0;display:grid;place-content:center;text-align:center;background:linear-gradient(#071226,#0a2a20);z-index:9;gap:6px}
.txg-load b{font-size:clamp(20px,3vw,34px);font-weight:800}.txg-load p{color:#a7f3d0;font-size:14px}
.txg-top{position:absolute;top:14px;left:14px;display:grid;gap:5px;width:max-content}
.txg-score{display:flex;align-items:center;gap:9px;background:rgba(5,10,20,.86);border-radius:9px;padding:6px 12px;font-size:16px;font-weight:700;font-variant-numeric:tabular-nums}
.txg-score b{font-size:20px;font-weight:800}.txg-score i{color:#64748b;font-style:normal}.txg-score em{font-style:normal;color:#34d399;min-width:32px;text-align:right}
.txg-odds{display:flex;height:17px;border-radius:6px;overflow:hidden;font-size:11px;font-weight:700;line-height:17px;text-align:center}
.txg-odds u{text-decoration:none;flex:1 1 0;min-width:0;transition:flex-grow .6s}.txg-odds .h{background:#10b981;color:#04130d}.txg-odds .d{background:#64748b}.txg-odds .a{background:#38bdf8;color:#04121d}
.txg-feed{position:absolute;top:14px;right:14px;width:min(320px,38%);display:grid;gap:5px;font-size:13px;line-height:1.35;pointer-events:none}
.txg-feed div{background:rgba(5,10,20,.78);border-radius:8px;padding:6px 10px;animation:txin .25s}.txg-feed div:nth-child(n+3){opacity:.62}.txg-feed i{font-style:normal;color:#34d399;font-weight:700}
.txg-feed .goal{background:#065f46}.txg-feed .card{display:inline-block;width:8px;height:11px;background:#facc15;border-radius:1px;vertical-align:-1px}
@keyframes txin{from{transform:translateY(-6px);opacity:0}}
.txg-flash{position:absolute;left:0;right:0;top:36%;text-align:center;opacity:0;pointer-events:none}
.txg-flash strong{display:block;font-size:clamp(44px,9vw,110px);font-weight:800;line-height:1;letter-spacing:-.02em;text-shadow:0 4px 30px rgba(0,0,0,.6)}
.txg-flash span{display:inline-block;margin-top:8px;padding:5px 16px;border-radius:8px;background:rgba(5,10,20,.88);border-bottom:4px solid var(--c);font-size:clamp(16px,2.2vw,26px);font-weight:700}
.txg-flash.on{animation:txfl 2.4s ease-out}@keyframes txfl{0%{opacity:0;transform:scale(1.25)}10%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0}}
.txg-wipe{position:absolute;inset:0;background:#050a14;opacity:0;pointer-events:none}.txg-wipe.on{animation:txw .45s}@keyframes txw{0%,25%{opacity:1}100%{opacity:0}}
.txg-replay{position:absolute;top:14px;left:50%;transform:translateX(-50%);background:#dc2626;padding:5px 14px;border-radius:7px;font-weight:800;font-size:14px}.txg-replay small{font-weight:500;opacity:.85;margin-left:6px}.txg-replay[hidden]{display:none}
.txg-bl{position:absolute;left:14px;bottom:14px;width:290px;max-width:46%}
.txg-card{display:flex;gap:10px;background:rgba(5,10,20,.84);border-radius:10px 10px 0 0;padding:8px 10px;min-height:62px}
.txg-card .ov{font-size:26px;font-weight:800;line-height:1;text-align:center;border-left:4px solid var(--c);padding-left:8px;min-width:44px}.txg-card .ov small{display:block;font-size:11px;font-weight:600;color:#94a3b8;margin-top:3px}
.txg-card b{font-size:15px}.txg-card em{display:block;font-style:normal;font-size:11px;color:#94a3b8}.txg-card p{font-size:11px;color:#a7f3d0;margin-top:2px}
.six{display:flex;gap:7px;margin-top:3px}.six span{font-size:10px;color:#94a3b8;display:grid;text-align:center}.six b{font-size:13px;color:#f1f5f9}
.txg-bar{height:5px;background:#1e293b;border-radius:0 0 10px 10px;overflow:hidden}.txg-sta{height:100%;background:#34d399;transition:width .3s}
.txg-radar{position:absolute;right:14px;bottom:14px;width:210px;max-width:34%;border-radius:8px}
.txg-help{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(5,10,20,.78);border-radius:8px;padding:6px 12px;font-size:12px;color:#cbd5e1;max-width:36%;text-align:center}.txg-help b{color:#facc15}
.txg-ctl{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;padding:10px 12px;background:#0b1222}
.txg-ctl div{display:flex;flex-wrap:wrap;gap:5px}.txg-ctl button{font-size:12.5px;font-weight:600;padding:6px 11px;border-radius:8px;background:#1e293b;color:#e2e8f0}
.txg-ctl button:hover{background:#334155}.txg-ctl button.on{background:#10b981;color:#04130d}.txg button:focus-visible{outline:2px solid #facc15;outline-offset:2px}
@media(max-width:900px){.txg-feed{font-size:11px;width:42%}.txg-feed div:nth-child(n+3){display:none}.txg-bl .six,.txg-card p,.txg-help{display:none}.txg-radar{width:130px}}
@media(prefers-reduced-motion:reduce){.txg-wipe.on,.txg-flash.on{animation-duration:.01s}.txg-flash.on{animation:txfl 2.4s steps(2)}}
.txg-card:empty,.txg-card:empty+.txg-bar{display:none}
`;var Qh=`.rep,.dr{display:grid;gap:18px;color:#e2e8f0}.two{display:grid;gap:18px;grid-template-columns:1fr;align-items:start}@media(min-width:1180px){.two{grid-template-columns:1fr 1fr}}.two>*{min-width:0}
.card{background:#0f1729;border:1px solid #24324b;border-radius:14px;padding:18px 20px}.rep h2,.dr h2{font-size:24px;font-weight:800;color:#fff;line-height:1.2}.rep h3,.dr h3{font-size:16px;font-weight:700;color:#fff;margin-bottom:6px}.rep h4{font-weight:700;margin:14px 0 6px}
.rep header p,.dr .lead{color:#cbd5e1;margin-top:4px;font-size:15px}.sub,.cap{color:#94a3b8;font-size:13px;margin-bottom:10px}.rep ul{list-style:disc;padding-left:20px;display:grid;gap:7px;font-size:15px;line-height:1.5}
.rep svg{width:100%;height:auto;display:block}.rep svg [data-tip]{cursor:pointer}.rep svg [data-tip]:focus{outline:none;stroke:#facc15}
.key{display:flex;gap:18px;font-size:13px;margin-bottom:8px}.key span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--c);margin-right:6px}
.st{display:grid;grid-template-columns:70px 1fr 70px;text-align:center;font-size:14px;margin-bottom:9px;font-variant-numeric:tabular-nums}.st span{color:#cbd5e1}.st b:first-child{text-align:left}.st b:nth-child(3){text-align:right}.st div{grid-column:1/-1;display:flex;gap:2px;height:6px;margin-top:3px}.st i{border-radius:3px}
.tw{overflow-x:auto}.rep table,.dr table{width:100%;border-collapse:collapse;font-size:13.5px;font-variant-numeric:tabular-nums}.rep caption{text-align:left;font-weight:700;padding-bottom:6px;color:#fff}.rep th,.dr th{text-align:right;color:#94a3b8;font-weight:600;font-size:12px;padding:5px 6px}.rep td,.dr td{text-align:right;padding:5px 6px;border-top:1px solid #1e293b;white-space:nowrap}.rep th:first-child,.rep td:first-child,.dr td:nth-child(2),.dr th:nth-child(2){text-align:left}.rep td small{color:#94a3b8}.rep tbody tr[role]{cursor:pointer}.rep tr[role]:hover td{background:#16213a}.rep tr.on td,.dr tr.on td{background:#0c3b2e}
.heat{max-width:560px}.go{background:#10b981;color:#04130d;font-weight:700;padding:10px 18px;border-radius:10px;font-size:14px}.go:hover{background:#34d399}.go:disabled{opacity:.5}.many{margin-top:12px}.many p{font-size:14px;margin-top:8px;color:#cbd5e1}
.dr button:not(.go){background:#1e293b;color:#e2e8f0;border-radius:9px;padding:8px 13px;font-weight:600;font-size:13.5px}.dr button:not(.go):hover{background:#334155}.dr button.on{background:#10b981!important;color:#04130d}.dr button:disabled{opacity:.45}
.opts{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:18px}.dp{position:relative;aspect-ratio:4/5;max-height:640px;margin:auto;border-radius:12px;background:repeating-linear-gradient(#17683f 0 10%,#1a7346 10% 20%);overflow:hidden;border:2px solid rgba(255,255,255,.35)}.dp::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:2px solid rgba(255,255,255,.35)}
.dp div{position:absolute;transform:translate(-50%,-50%);display:grid;justify-items:center;width:84px}.dp b{width:44px;height:44px;border-radius:50%;display:grid;place-content:center;background:rgba(5,10,20,.55);border:2px dashed rgba(255,255,255,.55);font-size:12px}.dp .full b{background:#0b1222;border:2px solid #34d399;font-size:16px}.dp span{font-size:12px;font-weight:600;text-align:center;line-height:1.2;margin-top:3px;text-shadow:0 1px 3px #000}
.reel{display:grid;place-content:center;min-height:300px}.reel span{font-size:clamp(26px,4vw,44px);font-weight:800;border-bottom:7px solid var(--c);padding:0 8px 6px}.clb{display:flex;justify-content:space-between;align-items:center;gap:10px;border-left:8px solid var(--c);padding-left:12px;margin-bottom:8px}
.plist{display:grid;gap:6px;max-height:560px;overflow:auto;padding-right:4px}.pl{display:grid;grid-template-columns:38px 1fr auto;gap:10px;align-items:center;background:#0b1222;border-radius:10px;padding:8px 10px}.pl .o{font-size:18px;color:#6ee7b7}.pl small{display:block;color:#94a3b8;font-size:12px}.pl span{display:flex;gap:5px}
.kpi{display:flex;flex-wrap:wrap;gap:14px 26px;margin:10px 0 14px}.kpi div{font-size:13px;color:#94a3b8}.kpi b{display:block;font-size:24px;color:#fff;font-weight:800;font-variant-numeric:tabular-nums}.hero .rec{font-size:clamp(54px,9vw,104px);font-weight:800;line-height:1;letter-spacing:-.03em;color:#6ee7b7;font-variant-numeric:tabular-nums}.hero p{color:#cbd5e1;margin:4px 0 14px}.sco{list-style:decimal;padding-left:20px;font-size:14px;line-height:1.8}
.games{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:7px}.games button{text-align:left;border-left:5px solid #64748b!important}.games .W{border-color:#10b981!important}.games .L{border-color:#f43f5e!important}.games span{display:block;font-size:12px;color:#94a3b8;font-weight:500}
.txtip{position:fixed;z-index:99;background:#f8fafc;color:#0f172a;font-size:13px;padding:6px 10px;border-radius:8px;pointer-events:none;opacity:0;max-width:280px;transition:opacity .12s}.txg-wait{padding:80px 20px;text-align:center;color:#cbd5e1;background:#0b1222}
.pc{background:#0f1729;border:1px solid #24324b;border-top:6px solid var(--c);border-radius:14px;padding:16px;font-size:14px}.pc .hd{display:flex;gap:14px;align-items:center}.pc .ov{font-size:38px;font-weight:800;line-height:1;text-align:center;color:#fff}.pc .ov small{display:block;font-size:13px;color:#94a3b8;margin-top:4px}.pc h3{font-size:19px;font-weight:800;color:#fff}.pc .hd p{color:#94a3b8;font-size:13px}.pc dl{display:flex;flex-wrap:wrap;gap:8px 20px;margin:12px 0}.pc dt{color:#94a3b8;font-size:12px}.pc dd{font-weight:700}.pc dd span{color:#facc15}.pc dd i{color:#334155;font-style:normal}
.abs{display:grid;gap:6px 18px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}.ab{display:grid;grid-template-columns:82px 1fr 24px;gap:8px;align-items:center;font-size:13px}.ab div{height:6px;border-radius:3px;background:#1e293b;overflow:hidden}.ab i{display:block;height:100%;background:#0ea371}.pc h4{font-weight:700;margin:12px 0 4px}.pc li{line-height:1.6;color:#cbd5e1}.pc li b{color:#fff}.pc summary{cursor:pointer;font-weight:600;margin:12px 0 8px;color:#6ee7b7}
.lk{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-bottom:7px}.lk span{width:52px;color:#94a3b8;font-size:12px}.lk button{min-width:26px;height:26px;border-radius:7px;background:#1e293b;font-size:12px;padding:0 8px}.lk button[aria-pressed=true]{outline:2px solid #facc15}
`;var tu=document.createElement("style");tu.textContent=jh+Qh;document.head.append(tu);var Dg=new Ns(window.TXI_PLAYERS),mi=null;function Ug(){return window.TXI_BODY?Promise.resolve():new Promise((s,t)=>{let e=document.createElement("script");e.src="assets/body3d.js",e.onload=s,e.onerror=()=>t(new Error("The file assets/body3d.js is missing. Keep the assets folder next to index.html.")),document.head.append(e)})}async function Ng(s,t,e,n){Fl(),t.innerHTML="";let i=e.seed??Math.random()*2**31|0,r=[0,1].map(c=>Xl(e.clubs[c],e.lineups[c],e.formations[c],{style:e.styles?.[c]})),a=Jh(...e.lam,r[0],r[1]);r[0].edge=a[0],r[1].edge=a[1];let o={...e,home:r[0],away:r[1],seed:i,onExit:()=>{Fl(),n?.()},onEnd:c=>{Xh(t,c,o),t.scrollIntoView({behavior:"smooth",block:"start"})}},l=mi=new na(s,o);try{s.innerHTML='<p class="txg-wait">Loading the 3D match</p>',await Ug(),mi===l&&await l.start()}catch(c){console.error(c),l.dispose(),mi===l&&(mi=null),s.innerHTML=`<p class="txg-wait">${Rt(c.message)}</p>`}return l}function Fl(){mi&&(mi.dispose(),mi=null)}var Fg=["Pace","Shooting","Passing","Dribbling","Defending","Physical"],zg=["Diving","Handling","Kicking","Reflexes","Speed","Positioning"],Og=[["Finishing","fin"],["Long shots","lng"],["Shot power","shp"],["Heading","hea"],["Crossing","crs"],["Vision","vis"],["Ball control","ctl"],["Agility","agi"],["Tackling","tck"],["Interceptions","int"],["Strength","str"],["Stamina","sta"]];function kg(s,t){let e=t.dob?Math.floor((Date.now()-new Date(t.dob))/315576e5):null,n=fi(t.club),i=o=>`<span role="img" aria-label="${o} out of 5">${"\u2605".repeat(o)}<i>${"\u2605".repeat(5-o)}</i></span>`,r=(o,l)=>`<div class="ab"><span>${o}</span><div><i style="width:${l}%"></i></div><b>${l}</b></div>`,a=()=>{let o=jr(t),l=(c,h,u,f)=>`<div class="lk"><span>${u}</span>${kh[c].map(d=>`<button data-i="${h}" data-v="${d}" aria-pressed="${o[h]===d}" title="${f(d)}" ${c==="skin"||c==="colour"?`style="background:${Rl[d]}" aria-label="${f(d)}"`:""}>${c==="skin"||c==="colour"?"":f(d)}</button>`).join("")}</div>`;s.innerHTML=`<div class="pc" style="--c:${n.shirt};--t:${n.trim}"><div class="hd"><div class="ov">${t.ovr}<small>${t.pos}</small></div><div><h3>${Rt(t.full)}</h3><p>${Rt(t.club)}${t.nat?` \xB7 ${Rt(t.nat)}`:""}${e?` \xB7 ${e}`:""}${t.h?` \xB7 ${t.h} cm`:""}</p></div></div>
    <dl><div><dt>Strong foot</dt><dd>${t.foot==="L"?"Left":"Right"}</dd></div><div><dt>Weak foot</dt><dd>${i(t.wf)}</dd></div><div><dt>Skill moves</dt><dd>${i(t.sm)}</dd></div>${t.alt.length?`<div><dt>Also plays</dt><dd>${t.alt.join(", ")}</dd></div>`:""}</dl>
    <div class="abs">${(t.pos==="GK"?zg:Fg).map((c,h)=>r(c,t.face[h])).join("")}</div>${t.styles.length?`<h4>Play styles</h4><ul>${t.styles.map(c=>`<li><b>${Rt(c.name)}${c.plus?"+":""}</b> ${Rt(c.text)}</li>`).join("")}</ul>`:""}
    ${t.pos==="GK"?"":`<details><summary>Detailed attributes</summary><div class="abs">${Og.map(([c,h])=>r(c,t.a[h])).join("")}</div></details>`}
    <details><summary>Change how he looks in 3D</summary>${l("skin",0,"Skin",c=>"Shade "+c)}${l("hair",1,"Hair",c=>Bh[c])}${l("colour",2,"Colour",c=>({k:"Black",d:"Dark brown",m:"Brown",y:"Blond",r:"Red",g:"Grey"})[c])}${l("beard",3,"Beard",c=>["None","Stubble","Full"][+c])}</details>${t.est?'<p class="sub">Not in the ratings file yet. These numbers are the average for his position at this club.</p>':""}</div>`,s.querySelectorAll("[data-i]").forEach(c=>c.onclick=()=>{let h=jr(t).split("");h[+c.dataset.i]=c.dataset.v,Vh(t.id,h.join("")),a(),s.querySelectorAll("details")[t.pos==="GK"?0:1].open=!0})};a()}return cu(Bg);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
