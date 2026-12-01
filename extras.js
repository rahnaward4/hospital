(function(){
var $=function(i){return document.getElementById(i)};
var LS={g:function(k){try{return localStorage.getItem(k)}catch(e){return null}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var lg=function(){return document.documentElement.lang||"fa"};
var T={
 bmi:{fa:"محاسبه BMI",ps:"د BMI محاسبه",en:"BMI Calculator"},
 appt:{fa:"نوبت‌گیری آنلاین",ps:"آنلاین نوبت",en:"Book Appointment"},
 fact:{fa:"آیا می‌دانستید؟",ps:"ایا پوهیږئ؟",en:"Did you know?"},
 name:{fa:"نام شما چیست؟",ps:"ستاسو نوم څه دی؟",en:"What is your name?"},
 save:{fa:"ذخیره",ps:"خوندي کړه",en:"Save"},
 kg:{fa:"وزن (کیلوگرام)",ps:"وزن (کيلوګرام)",en:"Weight (kg)"},
 cm:{fa:"قد (سانتی‌متر)",ps:"قد (سانتي‌متر)",en:"Height (cm)"},
 calc:{fa:"محاسبه",ps:"محاسبه",en:"Calculate"},
 next:{fa:"ادامه ◀",ps:"ادامه ◀",en:"Next ▶"},back:{fa:"▶ عقب",ps:"▶ شاته",en:"◀ Back"},
 close:{fa:"بستن",ps:"تړل",en:"Close"},
 call:{fa:"📞 زنگ بزنید",ps:"📞 زنګ ووهئ",en:"📞 Call"},
 pick:{fa:"برای نوبت از یکی از راه‌ها استفاده کنید:",ps:"د نوبت لپاره یوه لاره وټاکئ:",en:"Choose how to book:"},
 cat:[{fa:"کم‌وزن",ps:"کم وزن",en:"Underweight"},{fa:"نارمل ✅",ps:"نورمال ✅",en:"Normal ✅"},{fa:"اضافه‌وزن",ps:"زیات وزن",en:"Overweight"},{fa:"چاقی",ps:"چاقي",en:"Obese"}]
};
var tx=function(o){return o[lg()]||o.fa};
var css=document.createElement("style");
css.textContent=".rwm{position:fixed;inset:0;z-index:9000;background:rgba(7,13,74,.6);display:flex;align-items:center;justify-content:center;padding:18px}.rwb{background:#fff;border-radius:22px;padding:20px;width:100%;max-width:420px;font-size:19px;line-height:1.8;color:#0b1155;box-shadow:0 10px 40px rgba(0,0,0,.35)}.rwb h3{margin:0 0 10px;font-size:23px}.rwb input{width:100%;font-size:20px;padding:12px;border:2px solid #cfd6f5;border-radius:12px;margin:6px 0;box-sizing:border-box;font-family:inherit}.rwb button,.rwb a.rwbtn{display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;border:0;border-radius:14px;padding:13px;margin-top:9px;font-size:20px;font-weight:800;color:#fff;background:#f08a0c;font-family:inherit}.rwb .rwx{background:#e8ebfa;color:#0b1155}.rwres{font-size:26px;font-weight:800;text-align:center;margin-top:8px;color:#17803f}#rwlamp{position:fixed;left:12px;bottom:96px;z-index:8000;font-size:46px;cursor:pointer;filter:drop-shadow(0 0 10px #ffd34d);animation:rwb 1.6s ease-in-out infinite;transition:transform 1.4s ease-in,opacity 1.4s}@keyframes rwb{50%{transform:translateY(-8px) rotate(-8deg)}}#rwlamp.go{animation:none;transform:translate(-90px,-70vh) rotate(-40deg) scale(.6);opacity:0}.rwlight{position:fixed;inset:0;z-index:8500;pointer-events:none;background:radial-gradient(circle at 12% 85%,rgba(255,246,200,.97),rgba(255,236,150,.6) 38%,rgba(255,236,150,0) 75%);animation:rwl 3.4s ease-out forwards}@keyframes rwl{0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:scale(1.6)}}#rwdoc{position:fixed;left:0;top:0;width:44px;z-index:60;pointer-events:none;transition:transform 1.9s ease-in-out}#rwdoc svg{display:block;width:44px;animation:rww .5s ease-in-out infinite}@keyframes rww{50%{transform:translateY(-4px)}}";
document.head.appendChild(css);
function modal(html){var m=document.createElement("div");m.className="rwm";m.innerHTML='<div class="rwb">'+html+'</div>';document.body.appendChild(m);m.addEventListener("click",function(e){if(e.target===m||e.target.hasAttribute("data-x"))m.remove()});return m}
function nm(){return LS.g("rw_name")||""}
function chime(){try{var a=new(window.AudioContext||window.webkitAudioContext)(),t=a.currentTime;[784,1047,1319].forEach(function(f,i){var o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,t+i*.22);g.gain.exponentialRampToValueAtTime(.3,t+i*.22+.03);g.gain.exponentialRampToValueAtTime(.0001,t+i*.22+.7);o.start(t+i*.22);o.stop(t+i*.22+.75)})}catch(e){}}
function dailyText(){var d=Math.floor(Date.now()/864e5);return "سلام "+(nm()||"دوست")+" جان، "+RW_MSGS[d%RW_MSGS.length]}
function notify(txt){try{if(window.Notification&&Notification.permission==="granted"&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(r){r.showNotification("شفاخانه رهنورد",{body:txt,icon:"icon-192.png",badge:"icon-192.png",tag:"rw-daily",renotify:true})}).catch(function(){})}catch(e){}}
function daily(){var last=+LS.g("rw_last")||0;if(Date.now()-last<864e5)return;LS.s("rw_last",Date.now());var txt=dailyText();var m=modal('<h3>💙 شفاخانه رهنورد</h3><div>'+txt+'</div><button data-x>'+tx(T.close)+'</button>');notify(txt);chime();document.addEventListener("pointerdown",function f(){document.removeEventListener("pointerdown",f);chime()},{once:true})}
function ask(){var m=modal('<h3>👋 '+tx(T.name)+'</h3><input id="rwn" maxlength="30" autocomplete="off"><button id="rws">'+tx(T.save)+'</button>');$("rws").onclick=function(){var v=$("rwn").value.trim();if(!v)return;LS.s("rw_name",v);m.remove();try{if(window.Notification&&Notification.permission==="default")Notification.requestPermission().then(function(){daily()},function(){daily()});else daily()}catch(e){daily()}try{caches.open("rw-user").then(function(c){c.put("name",new Response(v))}).catch(function(){});navigator.serviceWorker.ready.then(function(r){if(r.periodicSync)r.periodicSync.register("rw-daily",{minInterval:864e5}).catch(function(){})}).catch(function(){})}catch(e){}}}
function bmi(){var m=modal('<h3>⚖️ '+tx(T.bmi)+'</h3>'+tx(T.kg)+'<input id="rwk" type="number" inputmode="decimal">'+tx(T.cm)+'<input id="rwc" type="number" inputmode="decimal"><button id="rwg">'+tx(T.calc)+'</button><div class="rwres" id="rwr"></div><button class="rwx" data-x>'+tx(T.close)+'</button>');$("rwg").onclick=function(){var k=+$("rwk").value,c=+$("rwc").value/100;if(!k||!c)return;var b=k/(c*c),i=b<18.5?0:b<25?1:b<30?2:3;$("rwr").textContent="BMI "+b.toFixed(1)+" — "+tx(T.cat[i])}}
function appt(){modal('<h3>📅 '+tx(T.appt)+'</h3><div>'+tx(T.pick)+'</div><a class="rwbtn" style="background:#25D366" href="'+($("bWa")||{}).href+'" target="_blank" rel="noopener">WhatsApp</a><a class="rwbtn" style="background:#1877F2" href="'+($("bFb")||{}).href+'" target="_blank" rel="noopener">Facebook</a><a class="rwbtn" href="'+($("bCall")||{}).href+'">'+tx(T.call)+'</a><button class="rwx" data-x>'+tx(T.close)+'</button>')}
var ord=null,pos=0;
function fact(){if(!ord){ord=RW_FACTS.map(function(_,i){return i});for(var i=ord.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=ord[i];ord[i]=ord[j];ord[j]=t}}
var m=modal('<h3>💡 '+tx(T.fact)+'</h3><div id="rwf"></div><div id="rwc2" style="opacity:.6;font-size:16px;margin-top:6px"></div><div style="display:flex;gap:8px"><button id="rwbk" class="rwx" style="flex:1">'+tx(T.back)+'</button><button id="rwnx" style="flex:1">'+tx(T.next)+'</button></div><button class="rwx" data-x>'+tx(T.close)+'</button>');
function show(){$("rwf").textContent=RW_FACTS[ord[pos]];$("rwc2").textContent=(pos+1)+" / "+ord.length;$("rwbk").style.opacity=pos?1:.4}
$("rwnx").onclick=function(){pos=(pos+1)%ord.length;show()};$("rwbk").onclick=function(){if(pos){pos--;show()}};show()}
var acts={bmi:bmi,appt:appt,fact:fact};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-rw]");if(b){e.stopPropagation();acts[b.dataset.rw]()}},true);
var tl=$("tiles");
function addTiles(){if(!tl||tl.querySelector("[data-rw]"))return;[["t4","⚖️","bmi"],["t6","📅","appt"],["t3","💡","fact"]].forEach(function(x){tl.insertAdjacentHTML("beforeend",'<button class="tile '+x[0]+'" data-rw="'+x[2]+'"><span class="em">'+x[1]+'</span><span class="tt">'+tx(T[x[2]])+'</span></button>')})}
if(tl){new MutationObserver(addTiles).observe(tl,{childList:true});addTiles()}
/* flashlight: shows on every app open */
var lamp=document.createElement("div");lamp.id="rwlamp";lamp.textContent="🔦";document.body.appendChild(lamp);
lamp.onclick=function(){lamp.classList.add("go");var l=document.createElement("div");l.className="rwlight";document.body.appendChild(l);setTimeout(function(){l.remove();lamp.remove()},3500)};
/* walking doctor */
var d=document.createElement("div");d.id="rwdoc";d.innerHTML='<svg viewBox="0 0 44 80"><circle cx="22" cy="12" r="10" fill="#f6c9a0"/><path d="M12 9a10 9 0 0 1 20 0z" fill="#3b2a1e"/><path d="M8 28q14-8 28 0l3 34H5z" fill="#fff" stroke="#9aa6e0" stroke-width="1.5"/><path d="M22 26v36" stroke="#9aa6e0"/><path d="M15 28q0 14 7 14t7-14" fill="none" stroke="#17803f" stroke-width="2"/><circle cx="22" cy="44" r="2.5" fill="#17803f"/><rect x="11" y="62" width="9" height="16" rx="3" fill="#2a3aa8"/><rect x="24" y="62" width="9" height="16" rx="3" fill="#2a3aa8"/></svg>';document.body.appendChild(d);
var px=20;
function walk(){var els=[].slice.call(document.querySelectorAll(".tile,.row,.dep,.hero,h2")).filter(function(e){var r=e.getBoundingClientRect();return r.top>60&&r.bottom<innerHeight-60&&r.width>40});var x,y;if(els.length){var r=els[Math.floor(Math.random()*els.length)].getBoundingClientRect();x=r.left+Math.random()*(r.width-44);y=r.top+r.height/2-40}else{x=Math.random()*(innerWidth-44);y=innerHeight/2}x=Math.max(0,Math.min(innerWidth-44,x));d.firstChild.style.transform=x<px?"scaleX(-1)":"";px=x;d.style.transform="translate("+x+"px,"+y+"px)"}
walk();setInterval(walk,2000);
if(!nm())ask();else daily();
})();
