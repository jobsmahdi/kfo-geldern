/* KFO chat: end-to-end encrypted (ECDH P-256 key exchange + AES-256-GCM, Web Crypto). The relay only ever sees ciphertext.
   Transport: WebSocket relay if window.KFO_CHAT.relay is set, otherwise BroadcastChannel (same-browser demo). */
(function(){
if(!window.crypto||!crypto.subtle)return;
var S=crypto.subtle,E=new TextEncoder,D=new TextDecoder,en=document.documentElement.lang==="en",
T=en?{chat:"Chat with us",name:"Your name",start:"Start chat",ph:"Write a message…",send:"Send",e2e:"End-to-end encrypted. Not for emergencies: call 112.",wait:"Waiting for the practice team…",code:"Safety code",staff:"Practice team",none:"No chats yet. New chats open here as separate tabs.",you:"Guest"}
:{chat:"Chat mit uns",name:"Ihr Name",start:"Chat starten",ph:"Nachricht schreiben …",send:"Senden",e2e:"Ende-zu-Ende-verschlüsselt. Nicht für Notfälle: Notruf 112.",wait:"Warten auf das Praxisteam …",code:"Sicherheitscode",staff:"Praxisteam",none:"Noch keine Chats. Neue Chats öffnen sich hier als eigener Tab.",you:"Gast"};
function b(u){return btoa(String.fromCharCode.apply(0,new Uint8Array(u)))}
function ub(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
async function mk(){var k=await S.generateKey({name:"ECDH",namedCurve:"P-256"},false,["deriveKey"]);return{priv:k.privateKey,pub:b(await S.exportKey("raw",k.publicKey))}}
async function dk(me,th){var p=await S.importKey("raw",ub(th),{name:"ECDH",namedCurve:"P-256"},false,[]),
key=await S.deriveKey({name:"ECDH",public:p},me.priv,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]),
h=new Uint8Array(await S.digest("SHA-256",E.encode([me.pub,th].sort().join())));
return{key:key,fp:Array.from(h.slice(0,6),function(x){return("0"+x.toString(16)).slice(-2)}).join(" ").toUpperCase()}}
async function enc(k,t){var iv=crypto.getRandomValues(new Uint8Array(12));return{iv:b(iv),ct:b(await S.encrypt({name:"AES-GCM",iv:iv},k,E.encode(t)))}}
async function dec(k,m){return D.decode(await S.decrypt({name:"AES-GCM",iv:ub(m.iv)},k,ub(m.ct)))}
function net(f,r){var u=(window.KFO_CHAT||{}).relay;
if(u){var q=[],w=new WebSocket(r?u.replace(/\/?$/,"/staff"):u);w.onopen=function(){q.forEach(function(m){w.send(m)});q=null};w.onmessage=function(e){f(JSON.parse(e.data))};return{send:function(m){m=JSON.stringify(m);q?q.push(m):w.send(m)}}}
var c=new BroadcastChannel("kfo-chat");c.onmessage=function(e){f(e.data)};return{send:function(m){c.postMessage(m)}}}
function convo(par,send){var l=el("div","kc-l"),f=el("form","kc-f"),i=el("input"),s=el("button",0,T.send);
i.placeholder=T.ph;i.autocomplete="off";i.maxLength=2000;s.type="submit";f.append(i,s);par.append(l,f);
f.onsubmit=function(e){e.preventDefault();var v=i.value.trim();if(v&&!i.disabled){i.value="";send(v)}};
return{add:function(t,k){l.append(el("div","kc-m"+(k?" kc-me":k===0?" kc-sys":""),t));l.scrollTop=l.scrollHeight},
lock:function(x){i.disabled=s.disabled=x;if(!x)i.focus()}}}
/* Button fill follows the background behind it: accent on light areas, light fill on dark areas */
function lum(c){var m=c.match(/[\d.]+/g).map(Number),f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])}
function bgAt(x,y){var e=document.elementFromPoint(x,y),c,m;while(e){c=getComputedStyle(e).backgroundColor;m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5))return c;e=e.parentElement}return"rgb(255,255,255)"}
function adapt(fab){var q=0,go=function(){q=0;fab.style.pointerEvents="none";var r=fab.getBoundingClientRect(),c=bgAt(r.left+r.width/2,r.top+r.height/2);fab.style.pointerEvents="";fab.classList.toggle("kc-inv",lum(c)<.3)},
t=function(){q||(q=requestAnimationFrame(go))};addEventListener("scroll",t,{passive:true});addEventListener("resize",t);new MutationObserver(t).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});go()}
function patient(n){
var id=crypto.randomUUID(),me,K,nm="",go=0,cv,p=el("div","kc-p"),h=el("div","kc-h"),x=el("button",0,"×"),nt=el("div","kc-n",T.e2e),
st=el("form","kc-s"),ni=el("input"),sb=el("button",0,T.start);
h.append(el("b",0,T.chat),x);ni.placeholder=T.name;ni.maxLength=60;ni.autocomplete="off";sb.type="submit";st.append(ni,sb);
p.append(h,nt,st);p.style.right=(20+n*350)+"px";p.hidden=n===0;document.body.append(p);
if(n===0){var fab=el("button","kc-fab",T.chat);document.body.append(fab);adapt(fab);fab.onclick=function(){p.hidden=!p.hidden;if(!p.hidden)ni.focus()}}
x.setAttribute("aria-label","Close");x.onclick=function(){p.hidden=true};
function hello(){tx.send({t:"hello",id:id,name:nm,pub:me.pub})}
var tx=net(async function(m){if(!go)return;
if(m.t==="ready"){K=null;cv.lock(true);hello()}
else if(m.t==="key"&&m.to===id&&!K){var r=await dk(me,m.pub);K=r.key;nt.textContent=T.e2e+" · "+T.code+": "+r.fp;cv.add(T.staff+" ✓",0);cv.lock(false)}
else if(m.t==="msg"&&m.to===id&&K){try{cv.add(await dec(K,m))}catch(e){}}});
st.onsubmit=async function(e){e.preventDefault();nm=ni.value.trim()||T.you;me=await mk();go=1;st.remove();
cv=convo(p,async function(v){cv.add(v,1);var c=await enc(K,v);tx.send({t:"msg",from:id,to:"staff",iv:c.iv,ct:c.ct})});
cv.lock(true);cv.add(T.wait,0);hello()};
return p}
function staff(root){
var me,rt=el("div","kc-st"),bar=el("div","kc-tb"),body=el("div","kc-tbd"),tabs={},cur,cnt=0,emp=el("p","kc-e",T.none);
rt.append(bar,body);body.append(emp);root.append(rt);
function show(id){cur=id;for(var k in tabs){tabs[k].pane.hidden=k!==id;tabs[k].btn.classList.toggle("on",k===id)}tabs[id].btn.classList.remove("un")}
var tx=net(async function(m){if(!me)return;var o;
if(m.t==="hello"){var r=await dk(me,m.pub);o=tabs[m.id];
if(!o){emp.remove();o=tabs[m.id]={};o.btn=el("button","kc-t",m.name||"Patient "+(++cnt));o.pane=el("div","kc-pn");o.hd=el("div","kc-n");o.pane.append(o.hd);
o.cv=convo(o.pane,async function(v){o.cv.add(v,1);var c=await enc(o.K,v);tx.send({t:"msg",from:"staff",to:m.id,iv:c.iv,ct:c.ct})});
o.btn.onclick=function(){show(m.id)};bar.append(o.btn);body.append(o.pane);
if(!cur)show(m.id);else{o.pane.hidden=true;o.btn.classList.add("un")}}
o.K=r.key;o.hd.textContent=T.e2e+" · "+T.code+": "+r.fp;tx.send({t:"key",to:m.id,pub:me.pub})}
else if(m.t==="msg"&&m.to==="staff"&&tabs[m.from]){o=tabs[m.from];try{o.cv.add(await dec(o.K,m))}catch(e){}if(cur!==m.from)o.btn.classList.add("un")}},"staff");
mk().then(function(k){me=k;tx.send({t:"ready"})});
return rt}
window.KfoChat={patient:patient,staff:staff};
if(document.body.dataset.page!=="team-chat")patient(0);
})();
