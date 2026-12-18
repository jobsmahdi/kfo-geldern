/* Cursor trail: very small dots that slowly follow the TAIL END of the normal arrow (not the tip). Desktop mouse only. */
(function(){
if(!matchMedia("(hover:hover) and (pointer:fine)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var de=document.documentElement,TX=8,TY=17,N=10,dots=[],pos=[],mx=0,my=0,seen=false,nat=false,raf=0;
for(var i=0;i<N;i++){var d=document.createElement("div");d.className="cur-dot";d.setAttribute("aria-hidden","true");
d.style.width=d.style.height=(4.5-i*.22).toFixed(1)+"px";d.style.setProperty("--o",(.8-i*.07).toFixed(2));
document.body.appendChild(d);dots.push(d);pos.push({x:0,y:0})}
function show(on){de.classList.toggle("cur-on",on)}
function tick(){var tx=mx+TX,ty=my+TY,moving=false;
for(var i=0;i<N;i++){var p=pos[i],k=i?.3:.12;
p.x+=(tx-p.x)*k;p.y+=(ty-p.y)*k;
if(Math.abs(tx-p.x)>.15||Math.abs(ty-p.y)>.15)moving=true;
dots[i].style.transform="translate3d("+p.x+"px,"+p.y+"px,0) translate(-50%,-50%)";
tx=p.x;ty=p.y}
raf=moving?requestAnimationFrame(tick):0}
addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;
if(!seen){seen=true;for(var i=0;i<N;i++){pos[i].x=mx+TX;pos[i].y=my+TY}}
show(!nat);if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
document.addEventListener("mouseover",function(e){var t=e.target;if(!t||!t.closest)return;
nat=!!t.closest("iframe");if(nat)show(false);
var nb=!!t.closest(".mi>button")&&matchMedia("(min-width:1101px)").matches;de.classList.toggle("cur-hot",getComputedStyle(t).cursor==="pointer"||nb)});
/* Click: hand "pushes" (tap + ripple); native hand stays unchanged until a link/button is pressed. */
var hd=document.createElement("div"),rp=document.createElement("div"),pto;hd.className="cur-hand";rp.className="cur-rip";hd.setAttribute("aria-hidden","true");rp.setAttribute("aria-hidden","true");
hd.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26"><path d="M9.5 2.2c-.9 0-1.6.7-1.6 1.6v8.4l-1.4-1.3c-.7-.6-1.7-.6-2.3.1-.5.6-.5 1.4 0 2l4.6 5.6c.9 1.1 2.2 1.7 3.6 1.7h3.6c2.3 0 4.1-1.8 4.1-4.1v-4.3c0-.8-.6-1.4-1.4-1.4-.3 0-.5.1-.7.2-.1-.6-.7-1.1-1.3-1.1-.4 0-.7.1-.9.4-.2-.5-.7-.9-1.3-.9-.3 0-.5.1-.7.2V3.8c0-.9-.7-1.6-1.6-1.6z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>';
document.body.append(hd,rp);
document.addEventListener("mousedown",function(e){if(e.button||!e.target.nodeType||getComputedStyle(e.target).cursor!=="pointer")return;
hd.style.left=rp.style.left=e.clientX+"px";hd.style.top=rp.style.top=e.clientY+"px";de.classList.remove("cur-press");void hd.offsetWidth;de.classList.add("cur-press");
clearTimeout(pto);pto=setTimeout(function(){de.classList.remove("cur-press")},520)},true);
document.addEventListener("click",function(e){var l=e.target.closest&&e.target.closest("a[href]");
if(!l||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||l.target||l.hasAttribute("download")||!de.classList.contains("cur-press"))return;
var u=new URL(l.href,location.href);if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search&&u.hash))return;
e.preventDefault();setTimeout(function(){location.href=l.href},380)});
de.addEventListener("mouseleave",function(){show(false)});
addEventListener("blur",function(){show(false)});
})();
var PAGE=document.body.dataset.page,L=PAGE.indexOf("en-")===0?"en":"de",nav=document.getElementById("nav");
var ROUTES={"start": "/", "kinder": "/kinder/", "jugendliche": "/jugendliche/", "erwachsene": "/erwachsene/", "leistungen": "/leistungen/", "invisalign": "/invisalign/", "iv-ablauf": "/invisalign/behandlungsablauf/", "iv-pflege": "/invisalign/pflege-tipps/", "iv-kosten": "/invisalign/kosten/", "iv-faq": "/invisalign/faq/", "praxis": "/praxis/", "jobs": "/jobs/", "kosten": "/kosten/", "fragen": "/haeufige-fragen/", "kontakt": "/kontakt/", "termin": "/termin/", "impressum": "/impressum/", "datenschutz": "/datenschutz/", "sitemap": "/sitemap/", "en-start": "/en/", "en-kinder": "/en/children/", "en-jugendliche": "/en/teenagers/", "en-erwachsene": "/en/adults/", "en-leistungen": "/en/services/", "en-invisalign": "/en/invisalign/", "en-iv-ablauf": "/en/invisalign/treatment-process/", "en-iv-pflege": "/en/invisalign/care-tips/", "en-iv-kosten": "/en/invisalign/costs/", "en-iv-faq": "/en/invisalign/faq/", "en-praxis": "/en/practice/", "en-jobs": "/en/careers/", "en-kosten": "/en/costs/", "en-fragen": "/en/faq/", "en-kontakt": "/en/contact/", "en-termin": "/en/appointment/", "en-impressum": "/en/legal-notice/", "en-datenschutz": "/en/privacy/", "en-sitemap": "/en/sitemap/"};
(function(){var old=location.hash.slice(1);if(old&&ROUTES[old]&&(PAGE==="start"||PAGE==="en-start")){location.replace(ROUTES[old]);return}
var m=location.hash.match(/^#p=([0-9.]+)/);
if(m){var f=parseFloat(m[1]);history.replaceState(null,"",location.pathname);var go=function(){scrollTo(0,f*Math.max(0,document.documentElement.scrollHeight-innerHeight))};go();addEventListener("load",go);return}
var nt=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];
if(PAGE!=="start"&&PAGE!=="en-start"&&PAGE!=="notfound"&&!(nt&&nt.type==="back_forward")){var h=document.querySelector("header.hd");if(h)scrollTo(0,h.offsetHeight)}})();
var SUN='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',MOON='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',mq=matchMedia("(prefers-color-scheme:dark)");
function eff(){return document.documentElement.dataset.theme||(mq.matches?"dark":"light")}
function tgUpdate(){var b=document.getElementById("tg");if(!b)return;var d=eff()==="dark",en=L==="en",t=d?(en?"Switch to light mode":"Zum Hellmodus wechseln"):(en?"Switch to dark mode":"Zum Dunkelmodus wechseln");b.innerHTML=d?SUN:MOON;b.title=t;b.setAttribute("aria-label",t)}
tgUpdate();
nav.addEventListener("click",function(e){var a=e.target.closest(".lg a");if(a){var mx=Math.max(1,document.documentElement.scrollHeight-innerHeight);a.href=a.href.split("#")[0]+"#p="+(scrollY/mx).toFixed(4);return}
if(e.target.closest("#tg")){var n=eff()==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{sessionStorage.setItem("kfo-theme",n)}catch(x){}tgUpdate()}});
if(mq.addEventListener)mq.addEventListener("change",tgUpdate);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&"IntersectionObserver" in window){
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".v .pg>h1,.v .pg>div>*,.v .hero>*,.v .facts>*,.v dl div,.v .q,.v .job,.lb>div,.nums>div,.brief>h2,.brief>p").forEach(function(e){e.classList.add("rv");e.style.transitionDelay=Math.min([].indexOf.call(e.parentNode.children,e),6)*80+"ms";io.observe(e)});
var co=new IntersectionObserver(function(en){en.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var n=+x.target.dataset.n,t0=null;(function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);x.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())})});
document.querySelectorAll(".num").forEach(function(e){e.textContent="0";co.observe(e)})}
(function(){var iv={1:[[540,720],[810,1080]],2:[[540,720],[810,1080]],3:[[540,720],[810,1080]],4:[[540,720],[810,1080]],5:[[540,720]]},nm={de:["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]};
function f(m){return Math.floor(m/60)+":"+("0"+m%60).slice(-2)}
window.upd=function(){var o={},en=L==="en";new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Berlin",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date()).forEach(function(q){o[q.type]=q.value});
var d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(o.weekday),m=(+o.hour%24)*60+ +o.minute,txt="",a=iv[d]||[];
for(var i=0;i<a.length;i++)if(m>=a[i][0]&&m<a[i][1]){txt=en?"Open now until "+f(a[i][1]):"Jetzt geöffnet bis "+f(a[i][1])+" Uhr";break}
var isOpen=!!txt;if(!txt)for(var k=0;k<8;k++){var dd=(d+k)%7,ar=iv[dd]||[];for(var j=0;j<ar.length;j++)if(k>0||ar[j][0]>m){var dn=en?(k==0?"today":k==1?"tomorrow":nm.en[dd]):(k==0?"heute":k==1?"morgen":nm.de[dd]);txt=en?"Closed, opens again "+dn+" at "+f(ar[j][0]):"Geschlossen, wieder geöffnet "+dn+" ab "+f(ar[j][0])+" Uhr";k=9;break}}
document.getElementById("status").textContent=txt;var st=document.getElementById("strip");st.classList.toggle("open",isOpen);st.classList.toggle("closed",!isOpen)};upd();setInterval(upd,60000)})();
function mail(f){var d=new FormData(f);location.href="mailto:info@kfo-geldern.de?subject="+encodeURIComponent("Kontaktanfrage")+"&body="+encodeURIComponent(d.get("m")+"\n\n"+d.get("n")+" <"+d.get("e")+">");return false}
document.querySelectorAll(".tf").forEach(function(f){f.addEventListener("submit",function(ev){ev.preventDefault();var d=new FormData(f);
location.href="mailto:info@kfo-geldern.de?subject="+encodeURIComponent("Terminanfrage / Appointment request")+"&body="+encodeURIComponent("Wunschtage / Preferred days: "+(d.getAll("d").join(", ")||"-")+"\nAnliegen / Reason: "+d.get("b")+"\nName: "+d.get("v")+" "+d.get("n")+"\nE-Mail: "+d.get("e")+"\nTel: "+(d.get("t")||"-")+"\n\n"+(d.get("m")||""))})});
document.addEventListener("click",function(e){var b=e.target.closest(".mapbtn");if(!b)return;var mp=b.closest(".mp"),en=L==="en",q=encodeURIComponent("Fachpraxis für Kieferorthopädie Dr. med. dent. Sonja Kiwitz, Gelderstraße 4-6, 47608 Geldern");
mp.innerHTML='<iframe src="https://www.google.com/maps?q='+q+'&hl='+(en?"en":"de")+'&z=17&output=embed" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" title="Google Maps: Fachpraxis für Kieferorthopädie – Dr. med. dent. Sonja Kiwitz, Gelderstraße 4-6, 47608 Geldern"></iframe>'});
document.querySelectorAll("details.q").forEach(function(d){d.addEventListener("toggle",function(){if(d.open)d.parentNode.querySelectorAll("details.q").forEach(function(o){if(o!==d)o.open=false})})});
document.addEventListener("change",function(e){if(e.target.type==="file"){var f=e.target.files[0],n=e.target.closest("div").querySelector(".fn");if(n)n.textContent=f?f.name:""}});
document.addEventListener("click",function(e){var b=e.target.closest(".applybtn");if(!b)return;var v=b.closest(".v"),sel=v.querySelector("select[name=position]");[].forEach.call(sel.options,function(o){if(o.text===b.dataset.pos)sel.value=o.value});v.querySelector(".job-form").scrollIntoView({behavior:"smooth",block:"start"})});
document.querySelectorAll("details.ad").forEach(function(d){d.addEventListener("toggle",function(){if(d.open)d.parentNode.querySelectorAll("details.ad").forEach(function(o){if(o!==d)o.open=false})})});
document.querySelectorAll("textarea[name=anmerkung]").forEach(function(t){var c=t.parentNode.querySelector(".wc");t.addEventListener("input",function(){var v=t.value,re=/\S+/g,m,n=0,end=0;while((m=re.exec(v))){n++;if(n>500){t.value=v.slice(0,end);n=500;break}end=re.lastIndex}c.textContent=n+" / 500 "+c.dataset.w})});
document.querySelectorAll(".job-form").forEach(function(f){f.addEventListener("submit",function(ev){ev.preventDefault();var en=L==="en",m=f.querySelector(".fmsg"),fd=new FormData(f);
var b=(en?"Position: ":"Stelle: ")+fd.get("position")+"\nName: "+fd.get("vorname")+" "+fd.get("nachname")+"\nE-Mail: "+fd.get("email")+"\n"+(en?"Phone: ":"Telefon: ")+(fd.get("telefon")||"-")+"\n"+(en?"Note: ":"Hinweis: ")+(fd.get("anmerkung")||"-")+"\n\n"+(en?"Please attach to this email: ":"Bitte dieser E-Mail als Anhang beifügen: ")+[fd.get("cover"),fd.get("cv")].map(function(x){return x&&x.name?x.name:""}).filter(Boolean).join(", ");
location.href="mailto:info@kfo-geldern.de?subject="+encodeURIComponent((en?"Application: ":"Bewerbung: ")+fd.get("position"))+"&body="+encodeURIComponent(b);m.textContent=en?"Your email program opens. Please attach your cover letter and CV there.":"Ihr E-Mail-Programm öffnet sich. Bitte fügen Sie Anschreiben und Lebenslauf dort als Anhang bei."})});
document.querySelectorAll(".svc").forEach(function(d){d.addEventListener("toggle",function(){var g=d.closest(".sgrid");if(d.open&&g.dataset.all!=="1")g.querySelectorAll(".svc").forEach(function(o){if(o!==d)o.open=false})})});
document.addEventListener("click",function(e){var b=e.target.closest(".expbtn");if(b){var g=b.closest(".v").querySelector(".sgrid");g.dataset.all="1";g.querySelectorAll(".svc").forEach(function(o){o.open=true});return}
var sm=e.target.closest(".svc>summary");if(sm){var g2=sm.closest(".sgrid");if(g2.dataset.all==="1"){e.preventDefault();g2.dataset.all="0";g2.querySelectorAll(".svc").forEach(function(o){o.open=false})}}});
nav.addEventListener("click",function(e){var mb=e.target.closest(".menu-btn");if(mb){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);return}var g=e.target.closest(".mi>button");if(g&&matchMedia("(max-width:1100px)").matches){var mi=g.parentNode,was=mi.classList.contains("open");nav.querySelectorAll(".mi.open").forEach(function(x){x.classList.remove("open")});if(!was)mi.classList.add("open")}});

/*KFO-CHAT*//* Chat is OFF. After the relay is deployed (see chat-setup/README.md), change enabled:false to enabled:true. */
window.KFO_CHAT={enabled:false,relay:"wss://www.kfo-geldern.de/chat"};if(window.KFO_CHAT.enabled)(function(){var l=document.createElement("link");l.rel="stylesheet";l.href="/chat.css";document.head.append(l);var s=document.createElement("script");s.src="/chat.js";document.body.append(s)})();/*END-KFO-CHAT*/
