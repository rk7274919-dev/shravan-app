/* Shravan — app logic. Plain JavaScript, no build step.
   Reads text from i18n.js (T) and sample data from data.js (DATA). */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---------- preferences (stored on this device only) ---------- */
function pref(k,v){try{if(v===undefined)return localStorage.getItem("shravan."+k);localStorage.setItem("shravan."+k,v)}catch(e){return null}}

var VIEWS=["dash","comp","med","vol","emer","pen","sch"];
var LANGS={en:"English",hi:"हिन्दी",ta:"தமிழ்",bn:"বাংলা",mr:"मराठी"};
var VOICE={en:"en-IN",hi:"hi-IN",ta:"ta-IN",bn:"bn-IN",mr:"mr-IN"};
var CATS=["all","health","pension","other"];
var TILE_ICONS={med:"💊",emer:"🆘",comp:"🤝",pen:"🪙"};

var state={
 lang:T[pref("lang")]?pref("lang"):"en",
 fs:+pref("fs")||18,
 simple:pref("simple")==="1",
 hc:pref("hc")==="1",
 view:"dash",
 cat:"all",q:"",age:null,bpl:false,
 metric:"bp",
 med:{},refilled:{},alerts:[],
 joined:{},rated:0,handled:{},
 seq:1
};

/* ---------- helpers ---------- */
function t(k){var v=T[state.lang][k];return v===undefined?T.en[k]:v}
function L(o){if(!o)return"";return o[state.lang]||o.en}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fill(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function loc(){return VOICE[state.lang]}
function money(n){return "₹"+Number(n).toLocaleString("en-IN")}
function day(d,opt){return new Date(d+"T00:00:00").toLocaleDateString(loc(),opt||{day:"numeric",month:"short"})}
function vol(id){return DATA.volunteers.filter(function(v){return v.id===id})[0]}
function initials(n){return n.split(" ").map(function(p){return p[0]}).slice(0,2).join("")}
function stars(r){var f=Math.round(r);return "★★★★★".slice(0,f)+"☆☆☆☆☆".slice(0,5-f)}
function back(){return '<a class="btn back" href="#dash">'+t("back")+"</a>"}
function heading(k,sk){return '<h1 tabindex="-1">'+t(k)+'</h1><p class="sub">'+t(sk)+"</p>"}

var toastTimer;
function toast(msg){var el=$("#toast");el.textContent=msg;el.style.display="block";clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.style.display="none"},3800)}

function say(text){
 if(!("speechSynthesis" in window)){toast(t("noVoice"));return}
 speechSynthesis.cancel();
 var u=new SpeechSynthesisUtterance(text);u.lang=loc();u.rate=.9;
 var vs=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.replace("_","-").indexOf(state.lang)===0});
 if(vs.length)u.voice=vs.filter(function(v){return v.lang.replace("_","-")===loc()})[0]||vs[0];
 speechSynthesis.speak(u);
}

/* ---------- header, preferences ---------- */
function applyPrefs(){
 document.documentElement.style.fontSize=state.fs+"px";
 document.documentElement.lang=state.lang;
 document.body.classList.toggle("simple",state.simple);
 document.body.classList.toggle("hc",state.hc);
 var sm=$("#tsm"),hc=$("#thc");
 sm.textContent=state.simple?t("simpleOff"):t("simpleOn");sm.setAttribute("aria-pressed",state.simple);
 hc.textContent=state.hc?t("hcOff"):t("hcOn");hc.setAttribute("aria-pressed",state.hc);
 $("#lang").value=state.lang;
 $("#nav").innerHTML=t("nav").map(function(n,i){return '<a href="#'+VIEWS[i]+'"'+(VIEWS[i]===state.view?' class="on" aria-current="page"':"")+">"+n+"</a>"}).join("");
}

$("#up").onclick=function(){state.fs=Math.min(26,state.fs+2);pref("fs",state.fs);applyPrefs()};
$("#dn").onclick=function(){state.fs=Math.max(14,state.fs-2);pref("fs",state.fs);applyPrefs()};
$("#tsm").onclick=function(){state.simple=!state.simple;pref("simple",state.simple?"1":"0");applyPrefs()};
$("#thc").onclick=function(){state.hc=!state.hc;pref("hc",state.hc?"1":"0");applyPrefs();if(state.view==="med")renderMed()};
$("#lang").onchange=function(e){state.lang=e.target.value;pref("lang",state.lang);applyPrefs();render()};
$("#logo").onclick=function(){go("dash")};

/* ---------- routing ---------- */
function go(v){if(location.hash==="#"+v)show(v,true);else location.hash=v}
function show(v,focus){
 if(VIEWS.indexOf(v)<0)v="dash";
 state.view=v;
 VIEWS.forEach(function(id){$("#v-"+id).classList.toggle("on",id===v)});
 applyPrefs();render();
 window.scrollTo(0,0);
 if(focus){var h=$("#v-"+v+" h1");if(h)h.focus({preventScroll:true})}
}
window.addEventListener("hashchange",function(){show(location.hash.slice(1),true)});

function render(){
 ({dash:renderDash,comp:renderComp,med:renderMed,vol:renderVol,emer:renderEmer,pen:renderPen,sch:renderSch})[state.view]();
}

/* ---------- Dashboard ---------- */
function medStatusHtml(m){
 var s=state.med[m.id];
 if(s==="taken")return '<span class="done">✓ '+t("takenT")+"</span>";
 if(s==="skip")return '<span class="skp">'+t("skippedT")+"</span>";
 return '<button class="btn p" data-take="'+m.id+'">'+t("taken")+'</button><button class="btn" data-skip="'+m.id+'">'+t("skip")+"</button>";
}
function alertsHtml(){
 var out=[];
 DATA.meds.forEach(function(m){
  if(m.left<=7)out.push('<div class="alert"><span>⚠️ <b>'+esc(m.name)+"</b> — "+m.left+" "+t("left")+". "+t("refill")+".</span>"+
   (state.refilled[m.id]?'<span class="done">✓</span>':'<button class="btn p" data-refill="'+m.id+'">'+t("orderRefill")+"</button>")+"</div>");
 });
 state.alerts.forEach(function(a){out.push('<div class="alert red"><span>🔔 '+esc(fill(t("skipAlert"),{med:a}))+" "+t("skipNote")+"</span></div>")});
 return out.length?'<h2>'+t("alerts")+"</h2>"+out.join(""):"";
}
function tipOfDay(){return DATA.tips[new Date().getDate()%DATA.tips.length]}

function renderDash(){
 var meds=DATA.meds.slice().sort(function(a,b){return a.time<b.time?-1:1});
 var acc=DATA.myRequests.filter(function(r){return r.status==="acc"});
 var joined=DATA.events.filter(function(e){return state.joined[e.id]});
 var tip=tipOfDay();
 var tiles=[["med","tMed"],["emer","tEmer"],["comp","tComp"],["pen","tPen"]];
 $("#v-dash").innerHTML=
  '<div class="hero"><div><div class="hi">'+esc(fill(t("hello"),{name:DATA.user.name}))+'</div><div class="hsub">'+t("feel")+'</div></div>'+
  '<button class="mic" id="mic" aria-live="polite">'+t("speak")+"</button></div>"+
  '<h1 class="vis">'+t("nav")[0]+"</h1>"+
  '<div class="tiles">'+tiles.map(function(x){return '<a class="tile" href="#'+x[0]+'"><span aria-hidden="true">'+TILE_ICONS[x[0]]+"</span>"+t(x[1])+"</a>"}).join("")+"</div>"+
  alertsHtml()+
  '<h2>'+t("today")+'</h2><div class="panel">'+
   meds.map(function(m){return '<div class="rem"><span class="t">'+m.time+'</span><span class="w">'+m.ico+" <b>"+esc(m.name)+"</b><small>"+t(m.slot)+" · "+t(m.food)+" · "+esc(L(m.for))+'</small></span><span class="acts">'+medStatusHtml(m)+"</span></div>"}).join("")+
   acc.map(function(r){var v=vol(r.vol);return '<div class="rem"><span class="t">🤝</span><span class="w"><b>'+t("reqTypes")[r.type]+"</b><small>"+t("whenOpts")[r.when]+(v?" · "+esc(v.name):"")+'</small></span><span class="st acc">'+t("acc")+"</span></div>"}).join("")+
   joined.map(function(e){return '<div class="rem"><span class="t">'+e.ico+'</span><span class="w"><b>'+esc(L(e.title))+"</b><small>"+esc(e.when)+" · "+esc(L(e.place))+'</small></span><span class="done">'+t("joined")+"</span></div>"}).join("")+
  "</div>"+
  '<div class="tipbox"><div class="row2"><b>'+tip.ico+" "+t("tipH")+'</b><span class="acts"><button class="btn" id="tipSay">'+t("listen")+'</button><a class="btn adv" href="#med" data-jump="tips">'+t("moreTips")+"</a></span></div><div>"+esc(L(tip))+"</div></div>";
 $("#tipSay").onclick=function(){say(L(tip))};
 $("#mic").onclick=listen;
 bindMedButtons($("#v-dash"));
}

function bindMedButtons(root){
 $$("[data-take]",root).forEach(function(b){b.onclick=function(){var m=DATA.meds.filter(function(x){return x.id===b.dataset.take})[0];state.med[m.id]="taken";m.left=Math.max(0,m.left-1);toast("✓ "+m.name);render()}});
 $$("[data-skip]",root).forEach(function(b){b.onclick=function(){var m=DATA.meds.filter(function(x){return x.id===b.dataset.skip})[0];state.med[m.id]="skip";state.alerts.push(m.name);toast(fill(t("skipAlert"),{med:m.name})+" "+t("skipNote"));render()}});
 $$("[data-refill]",root).forEach(function(b){b.onclick=function(){var m=DATA.meds.filter(function(x){return x.id===b.dataset.refill})[0];state.refilled[m.id]=true;toast(t("refillSent")+m.name);render()}});
 $$("[data-jump]",root).forEach(function(a){a.addEventListener("click",function(){state.jump=a.dataset.jump})});
}

/* ---------- Voice navigation ---------- */
var KEYWORDS={
 emer:["help","sos","emergency","ambulance","एम्बुलेंस","मदद","आपात","bachao","बचाओ","உதவி","அவசர","সাহায্য","জরুরি","मदत","आपत्"],
 med:["medicine","tablet","pill","sugar","pressure","health","दवा","दवाई","गोली","மருந்து","ওষুধ","औषध","गोळी"],
 pen:["pension","पेंशन","पेन्शन","ஓய்வூதிய","পেনশন"],
 sch:["scheme","yojana","welfare","योजना","திட்ட","প্রকল্প"],
 vol:["volunteer view"],
 comp:["company","companion","volunteer","lonely","visit","call","साथ","स्वयंसेवक","துணை","தன்னார்வ","সঙ্গ","স্বেচ্ছা","सोबत"],
 dash:["home","होम","முகப்பு","হোম"]
};
var rec=null;
function listen(){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition,btn=$("#mic");
 if(!SR){toast(t("noVoice"));return}
 if(rec){rec.stop();return}
 rec=new SR();rec.lang=loc();rec.interimResults=false;rec.maxAlternatives=3;
 btn.classList.add("on");btn.textContent=t("stop");toast(t("listening"));
 rec.onresult=function(e){
  var heard=[];for(var i=0;i<e.results[0].length;i++)heard.push(e.results[0][i].transcript.toLowerCase());
  var text=heard.join(" ");
  for(var v in KEYWORDS){if(KEYWORDS[v].some(function(k){return text.indexOf(k)>=0})){toast("🎤 “"+heard[0]+"”");go(v);return}}
  toast(t("notheard"));
 };
 rec.onerror=function(){toast(t("notheard"))};
 rec.onend=function(){rec=null;var b=$("#mic");if(b){b.classList.remove("on");b.textContent=t("speak")}};
 try{rec.start()}catch(err){rec=null;toast(t("noVoice"))}
}

/* ---------- Medicines & health ---------- */
var METRICS={
 bp:{series:[["sys","#c0392b","sys"],["dia","#2f5fb3","dia"]],unit:"mmHg"},
 sugar:{series:[["sugar","#b26a00","sugar"]],unit:"mg/dL"},
 weight:{series:[["weight","#2e7d4f","weight"]],unit:"kg"}
};
function chart(){
 var M=METRICS[state.metric],rows=DATA.health.slice(-10),W=640,H=250,pl=46,pr=54,pt=16,pb=34;
 var vals=[];rows.forEach(function(r){M.series.forEach(function(s){vals.push(r[s[0]])})});
 var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals),pad=(mx-mn)*.25||2;mn=Math.floor(mn-pad);mx=Math.ceil(mx+pad);
 var x=function(i){return pl+(rows.length<2?0:i*(W-pl-pr)/(rows.length-1))},y=function(v){return pt+(mx-v)*(H-pt-pb)/(mx-mn)};
 var ink=state.hc?"#fff":"#6f6a62",grid=state.hc?"#555":"#f0e4d0",g="";
 for(var k=0;k<=4;k++){var v=mn+(mx-mn)*k/4,yy=y(v);g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+yy+'" y2="'+yy+'" stroke="'+grid+'"/><text x="'+(pl-8)+'" y="'+(yy+4)+'" text-anchor="end">'+(state.metric==="weight"?v.toFixed(1):Math.round(v))+"</text>"}
 rows.forEach(function(r,i){if(rows.length<=7||i%2===0||i===rows.length-1)g+='<text x="'+x(i)+'" y="'+(H-10)+'" text-anchor="middle">'+day(r.d)+"</text>"});
 M.series.forEach(function(s){
  var c=state.hc?(s[0]==="dia"?"#7fd8ff":"#ffd400"):s[1];
  g+='<polyline fill="none" stroke="'+c+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="'+rows.map(function(r,i){return x(i)+","+y(r[s[0]])}).join(" ")+'"/>';
  rows.forEach(function(r,i){g+='<circle cx="'+x(i)+'" cy="'+y(r[s[0]])+'" r="'+(i===rows.length-1?5:3.5)+'" fill="'+(i===rows.length-1?c:(state.hc?"#000":"#fff"))+'" stroke="'+c+'" stroke-width="2"><title>'+day(r.d)+": "+r[s[0]]+" "+M.unit+"</title></circle>"});
  var last=rows[rows.length-1];g+='<text x="'+(x(rows.length-1)+10)+'" y="'+(y(last[s[0]])+4)+'" style="font-weight:700;fill:'+c+'">'+last[s[0]]+"</text>";
 });
 var first=rows[0],last=rows[rows.length-1],s0=M.series[0][0];
 var summary=t(state.metric)+": "+first[s0]+" → "+last[s0]+" "+M.unit;
 return '<svg class="chart" viewBox="0 0 '+W+" "+H+'" role="img" aria-label="'+esc(summary)+'" style="color:'+ink+'">'+g+"</svg>"+
  '<div class="legend">'+M.series.map(function(s){var c=state.hc?(s[0]==="dia"?"#7fd8ff":"#ffd400"):s[1];return "<span><i style=\"background:"+c+"\"></i>"+(state.metric==="bp"?t(s[2]):t(state.metric)+(state.metric==="sugar"?" ("+t("fasting")+")":""))+" · "+M.unit+"</span>"}).join("")+"</div>";
}
function renderMed(){
 var last=DATA.health[DATA.health.length-1];
 $("#v-med").innerHTML=back()+heading("medH","medSub")+
  '<div class="panel">'+DATA.meds.map(function(m){var pct=Math.round(m.left/m.total*100),low=m.left<=7;
   return '<div class="rem"><span class="t" style="font-size:1.6rem">'+m.ico+'</span><span class="w"><b>'+esc(m.name)+"</b> · "+esc(L(m.for))+"<small>"+m.time+" · "+t(m.slot)+" · "+t(m.food)+'</small><span class="bar2" aria-hidden="true"><i class="'+(low?"low":"")+'" style="width:'+pct+'%"></i></span><small>'+m.left+" "+t("left")+(low?' · <b class="skp">'+t("refill")+"</b>":"")+'</small></span><span class="acts">'+medStatusHtml(m)+
   (low&&!state.refilled[m.id]?'<button class="btn" data-refill="'+m.id+'">'+t("orderRefill")+"</button>":"")+"</span></div>"}).join("")+"</div>"+
  alertsHtml()+
  '<h2>'+t("logH")+"</h2>"+
  '<div class="stats" style="margin-bottom:12px"><div class="stat">'+t("bp")+"<b>"+last.sys+"/"+last.dia+'</b>mmHg</div><div class="stat">'+t("sugar")+"<b>"+last.sugar+"</b>mg/dL · "+t("fasting")+'</div><div class="stat">'+t("weight")+"<b>"+last.weight+"</b>kg</div></div>"+
  '<div class="panel"><div class="chips" role="group" aria-label="'+t("logH")+'">'+["bp","sugar","weight"].map(function(k){return '<button class="chip'+(state.metric===k?" on":"")+'" data-metric="'+k+'" aria-pressed="'+(state.metric===k)+'">'+t(k)+"</button>"}).join("")+"</div>"+chart()+"</div>"+
  '<div class="panel adv"><h3 style="margin-top:0">'+t("addR")+'</h3><form class="ctl" id="rForm">'+
   '<label>'+t("bp")+" · "+t("sys")+'<input name="sys" type="number" inputmode="numeric" min="70" max="250" value="'+last.sys+'" required></label>'+
   '<label>'+t("bp")+" · "+t("dia")+'<input name="dia" type="number" inputmode="numeric" min="40" max="150" value="'+last.dia+'" required></label>'+
   '<label>'+t("sugar")+' (mg/dL)<input name="sugar" type="number" inputmode="numeric" min="40" max="500" value="'+last.sugar+'" required></label>'+
   '<label>'+t("weight")+' (kg)<input name="weight" type="number" inputmode="decimal" step="0.1" min="25" max="200" value="'+last.weight+'" required></label>'+
   '<button class="go" type="submit">'+t("save")+"</button></form></div>"+
  '<h2 id="tips">'+t("tipsH")+'</h2><div class="grid">'+DATA.tips.map(function(tp,i){return '<div class="card"><div class="top"><span class="ico" aria-hidden="true">'+tp.ico+"</span></div><p>"+esc(L(tp))+'</p><div class="acts"><button class="btn" data-tip="'+i+'">'+t("listen")+"</button></div></div>"}).join("")+"</div>";
 bindMedButtons($("#v-med"));
 $$("[data-metric]").forEach(function(b){b.onclick=function(){state.metric=b.dataset.metric;renderMed();var c=$('[data-metric="'+state.metric+'"]');if(c)c.focus()}});
 $$("[data-tip]").forEach(function(b){b.onclick=function(){say(L(DATA.tips[+b.dataset.tip]))}});
 $("#rForm").onsubmit=function(e){e.preventDefault();var f=e.target,d=new Date(),iso=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  var r={d:iso,sys:+f.sys.value,dia:+f.dia.value,sugar:+f.sugar.value,weight:+(+f.weight.value).toFixed(1)};
  var lastRow=DATA.health[DATA.health.length-1];if(lastRow.d===iso)DATA.health[DATA.health.length-1]=r;else DATA.health.push(r);
  toast("✓ "+t("saved"));renderMed()};
 if(state.jump==="tips"){state.jump=null;setTimeout(function(){$("#tips").scrollIntoView({behavior:"smooth"})},50)}
}

/* ---------- Companionship ---------- */
function langList(ls){return ls.map(function(l){return LANGS[l]}).join(", ")}
function addRequest(type,when,note,volId){
 var id="q"+(++state.seq);
 DATA.myRequests.unshift({id:id,type:type,when:when,vol:volId||null,status:"wait",note:note});
 DATA.incoming.unshift({id:"r-"+id,mine:id,senior:DATA.user.name,age:DATA.user.age,lang:state.lang,type:type,when:when,km:0.5,note:note?{en:note}:null});
 return id;
}
function renderComp(){
 var vols=DATA.volunteers.slice().sort(function(a,b){var ma=a.langs.indexOf(state.lang)>=0,mb=b.langs.indexOf(state.lang)>=0;return ma!==mb?(ma?-1:1):b.rating-a.rating});
 var lv=vol(DATA.lastVisit.vol);
 $("#v-comp").innerHTML=back()+heading("compH","compSub")+
  '<div class="panel"><h2 style="margin-top:0">'+t("reqH")+'</h2><form class="ctl" id="cForm">'+
   '<label>'+t("type")+'<select name="type">'+t("reqTypes").map(function(x,i){return '<option value="'+i+'">'+x+"</option>"}).join("")+"</select></label>"+
   '<label>'+t("when")+'<select name="when">'+t("whenOpts").map(function(x,i){return '<option value="'+i+'">'+x+"</option>"}).join("")+"</select></label>"+
   '<label class="adv" style="flex-basis:100%">'+t("noteL")+'<textarea name="note" rows="2" maxlength="200"></textarea></label>'+
   '<button class="go" type="submit">'+t("send")+"</button></form></div>"+
  '<h2>'+t("myReq")+'</h2><div class="panel">'+(DATA.myRequests.length?DATA.myRequests.map(function(r){var v=vol(r.vol);
   return '<div class="row2"><span><b>'+t("reqTypes")[r.type]+"</b> · "+t("whenOpts")[r.when]+(v?" · "+esc(v.name):"")+(r.note?'<br><small style="color:var(--mute)">'+esc(r.note)+"</small>":"")+'</span><span class="st '+(r.status==="acc"?"acc":"wait")+'">'+(r.status==="acc"?t("acc"):t("wait"))+"</span></div>"}).join(""):'<div class="empty">'+t("noReq")+"</div>")+"</div>"+
  '<div class="panel"><b>'+t("rateH")+"</b> <span style=\"color:var(--mute)\">"+esc(lv.name)+" · "+DATA.lastVisit.date+'</span><div class="rate" role="group" aria-label="'+t("rateH")+'">'+[1,2,3,4,5].map(function(n){return '<button data-rate="'+n+'" aria-label="'+n+' / 5" aria-pressed="'+(state.rated===n)+'" class="'+(state.rated>=n?"on":"")+'">★</button>'}).join("")+"</div></div>"+
  '<h2>'+t("volH")+'</h2><div class="grid">'+vols.map(function(v){var m=v.langs.indexOf(state.lang)>=0;
   return '<div class="card"><div class="vrow"><span class="av" style="background:'+v.color+';color:#2b2b2b" aria-hidden="true">'+initials(v.name)+'</span><span class="w"><b>'+esc(v.name)+'</b><br><span class="stars" aria-label="'+v.rating+' / 5">'+stars(v.rating)+"</span> "+v.rating+" · "+v.visits+" "+t("visits")+"</span></div><p>"+t("speaks")+": "+langList(v.langs)+" · "+v.km+" "+t("away")+"</p>"+(m?'<span class="ok">'+t("match")+"</span>":"")+'<div class="acts"><button class="btn p" data-askvol="'+v.id+'">🤝 '+t("ask")+"</button></div></div>"}).join("")+"</div>"+
  '<h2>'+t("evH")+'</h2><div class="grid">'+DATA.events.map(function(e){var j=state.joined[e.id];
   return '<div class="card"><div class="top"><span class="ico" aria-hidden="true">'+e.ico+'</span><span class="tag">'+esc(e.when)+"</span></div><h3>"+esc(L(e.title))+"</h3><p>📍 "+esc(L(e.place))+" · 👥 "+(e.going+(j?1:0))+'</p><div class="acts"><button class="btn'+(j?"":" p")+'" data-join="'+e.id+'" aria-pressed="'+!!j+'">'+(j?t("joined"):t("join"))+"</button></div></div>"}).join("")+"</div>";
 $("#cForm").onsubmit=function(e){e.preventDefault();var f=e.target;addRequest(+f.type.value,+f.when.value,f.note.value.trim());toast(t("sent")+t("reqTypes")[+f.type.value]);renderComp()};
 $$("[data-askvol]").forEach(function(b){b.onclick=function(){var v=vol(b.dataset.askvol);addRequest(0,0,"",v.id);toast(t("sent")+v.name);renderComp()}});
 $$("[data-rate]").forEach(function(b){b.onclick=function(){state.rated=+b.dataset.rate;toast(t("thanks"));renderComp()}});
 $$("[data-join]").forEach(function(b){b.onclick=function(){var id=b.dataset.join;state.joined[id]=!state.joined[id];if(state.joined[id])toast(t("joinedT")+L(DATA.events.filter(function(e){return e.id===id})[0].title));renderComp()}});
}

/* ---------- Volunteer view ---------- */
function renderVol(){
 var list=DATA.incoming.filter(function(r){return !state.handled[r.id]}).sort(function(a,b){var ma=a.lang===state.lang,mb=b.lang===state.lang;return ma!==mb?(ma?-1:1):a.km-b.km});
 var me=vol("v1");
 $("#v-vol").innerHTML=back()+heading("vvH","vvSub")+
  '<div class="panel vrow"><span class="av" style="background:'+me.color+'" aria-hidden="true">'+initials(me.name)+'</span><span class="w"><b>'+esc(me.name)+'</b><br><span class="stars">'+stars(me.rating)+"</span> "+me.rating+" · "+me.visits+" "+t("visits")+"</span><span>"+t("speaks")+": "+langList(me.langs)+"</span></div>"+
  (list.length?'<div class="grid">'+list.map(function(r){var m=r.lang===state.lang;
   return '<div class="card"><div class="top"><b>'+esc(r.senior)+", "+r.age+'</b><span class="tag">'+r.km+" "+t("away")+"</span></div><h3>"+t("reqTypes")[r.type]+" · "+t("whenOpts")[r.when]+"</h3><p>"+(r.note?"“"+esc(L(r.note))+"” ":"")+"<br>"+t("langL")+": "+LANGS[r.lang]+"</p>"+(m?'<span class="ok">'+t("match")+"</span>":"")+
   '<div class="acts"><button class="btn p" data-acc="'+r.id+'">✓ '+t("accept")+'</button><button class="btn" data-dec="'+r.id+'">'+t("decline")+"</button></div></div>"}).join("")+"</div>":'<div class="empty">'+t("noNew")+"</div>");
 $$("[data-acc]").forEach(function(b){b.onclick=function(){var r=DATA.incoming.filter(function(x){return x.id===b.dataset.acc})[0];state.handled[r.id]=1;
  if(r.mine)DATA.myRequests.forEach(function(q){if(q.id===r.mine){q.status="acc";q.vol="v1"}});toast(t("acceptedT"));renderVol()}});
 $$("[data-dec]").forEach(function(b){b.onclick=function(){state.handled[b.dataset.dec]=1;renderVol()}});
}

/* ---------- Emergency ---------- */
function helplinesHtml(){return '<div class="hl">'+DATA.helplines.map(function(h){return '<a href="tel:'+h.n+'"><span>'+esc(L(h.t))+"</span><b>📞 "+h.n+"</b></a>"}).join("")+"</div>"}
function renderEmer(){
 $("#v-emer").innerHTML=back()+heading("emH","emSub")+
  '<button class="big" id="bigSos">'+t("sosBig")+"</button>"+
  '<h2>'+t("helpH")+"</h2>"+helplinesHtml()+
  '<h2>'+t("contactsH")+'</h2><div class="panel">'+DATA.contacts.map(function(c){return '<div class="row2"><span>'+c.ico+" <b>"+esc(c.name)+'</b></span><button class="btn p" data-callc="'+esc(c.name)+'">'+t("call")+"</button></div>"}).join("")+"</div>";
 $("#bigSos").onclick=sos;
 $$("[data-callc]").forEach(function(b){b.onclick=function(){toast(t("call")+": "+b.dataset.callc+" (demo)")}});
}
var sosTimer=null;
function sos(){
 var dlg=$("#dlg"),n=5;
 function closeSos(){clearInterval(sosTimer);sosTimer=null;if(dlg.open)dlg.close()}
 dlg.innerHTML='<div class="sosx"><h3>🆘 '+t("sending")+'</h3><div class="num" id="cd" aria-live="assertive">'+n+'</div><button class="btn p big2" id="sosCancel">'+t("cancel")+"</button></div>";
 dlg.showModal();
 if(navigator.vibrate)navigator.vibrate(200);
 $("#sosCancel").onclick=function(){closeSos();toast(t("cancelled"))};
 dlg.onclose=function(){clearInterval(sosTimer);sosTimer=null};
 clearInterval(sosTimer);
 sosTimer=setInterval(function(){
  n--;var cd=$("#cd");if(cd)cd.textContent=n;
  if(n<=0){clearInterval(sosTimer);sosTimer=null;
   if(navigator.vibrate)navigator.vibrate([300,100,300]);
   dlg.innerHTML='<div class="sosx"><h3>✅ '+t("sos")+"</h3><p>"+t("sentT")+"</p>"+helplinesHtml()+'<button class="btn big2" id="sosClose">'+t("close")+"</button></div>";
   $("#sosClose").onclick=closeSos;say(t("sentT"));
  }
 },1000);
}
$("#sos").onclick=sos;

/* ---------- Pension corner ---------- */
function renderPen(){
 var P=DATA.pension,now=new Date(),nx=new Date(now.getFullYear(),now.getMonth()+(now.getDate()>=P.creditDay?1:0),P.creditDay);
 var nextStr=nx.toLocaleDateString(loc(),{day:"numeric",month:"long",year:"numeric"});
 var days=Math.ceil((nx-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
 $("#v-pen").innerHTML=back()+
  '<div class="hero pen"><div><h1 tabindex="-1" style="margin:0">'+t("penH")+'</h1><div class="hsub">'+t("penSub")+'</div></div><span style="font-size:2.6rem" aria-hidden="true">🪙</span></div>'+
  '<div class="stats"><div class="stat">'+t("next")+"<b>"+nextStr+'</b><span class="pn">⏳ '+days+' d</span></div><div class="stat">'+t("amt")+"<b>"+money(P.monthly)+"</b>"+esc(P.bank)+'</div><div class="stat">'+t("lc")+'<b style="color:var(--ok)">✓</b>'+t("lcOk")+'</div><div class="stat">'+t("ppo")+"<b>"+P.ppo+"</b></div></div>"+
  '<h2>'+t("histH")+'</h2><div class="tw"><table class="tbl"><thead><tr><th scope="col">'+t("date")+'</th><th scope="col">'+t("amount")+'</th><th scope="col">'+t("bank")+'</th><th scope="col">'+t("status")+"</th></tr></thead><tbody>"+
   P.history.map(function(h){return "<tr><td>"+day(h.d,{day:"numeric",month:"long",year:"numeric"})+"</td><td><b>"+money(h.amt)+"</b></td><td>"+esc(P.bank)+'</td><td><span class="ok">✓ '+t("cred")+"</span></td></tr>"}).join("")+"</tbody></table></div>"+
  '<h2>'+t("docsH")+'</h2><div class="grid">'+P.docs.map(function(d){return '<div class="card"><div class="top"><span class="ico" aria-hidden="true">'+d.ico+"</span></div><h3>"+esc(L(d.t))+"</h3><p>"+esc(L(d.d))+"</p></div>"}).join("")+"</div>"+
  '<p style="margin-top:18px"><a class="btn p" href="#sch">'+t("goSch")+"</a></p>";
}

/* ---------- Schemes finder ---------- */
function qualifies(id){var r=DATA.rules[id];if(!r||state.age===null)return false;return state.age>=r.age&&(!r.bpl||state.bpl)}
function schemeText(id){var s=T[state.lang].s[id]||T.en.s[id];return s}
function renderSch(){
 var sec=$("#v-sch");
 $(".back-slot",sec).innerHTML=back();
 $("#h").textContent=t("h");$("#h").tabIndex=-1;$("#sub").textContent=t("sub");$("#eh").textContent=t("eh");
 $("#ageL").textContent=t("age");$("#bplL").textContent=t("bpl");$("#yes").textContent=t("yes");$("#no").textContent=t("no");$("#chk").textContent=t("chk");
 $("#q").placeholder=t("search");$("#q").setAttribute("aria-label",t("search"));$("#age").placeholder=String(DATA.user.age);
 $("#chips").innerHTML=CATS.map(function(c,i){return '<button class="chip'+(state.cat===c?" on":"")+'" data-cat="'+c+'" aria-pressed="'+(state.cat===c)+'">'+t("f")[i]+"</button>"}).join("");
 $$("[data-cat]").forEach(function(b){b.onclick=function(){state.cat=b.dataset.cat;renderSch()}});
 var q=state.q.toLowerCase();
 var list=DATA.schemes.filter(function(s){
  if(state.cat!=="all"&&s[1]!==state.cat)return false;
  if(!q)return true;
  return (schemeText(s[0]).join(" ")+" "+T.en.s[s[0]].join(" ")).toLowerCase().indexOf(q)>=0;
 });
 if(state.age!==null)list.sort(function(a,b){return qualifies(b[0])-qualifies(a[0])});
 $("#grid").innerHTML=list.length?list.map(function(s){var tx=schemeText(s[0]);
  return '<div class="card"><div class="top"><span class="ico" aria-hidden="true">'+DATA.icons[s[0]]+'</span><span class="tag">'+t("f")[CATS.indexOf(s[1])]+"</span></div><h3>"+esc(tx[0])+"</h3><p>"+esc(tx[1])+"</p>"+(qualifies(s[0])?'<span class="ok">'+t("may")+"</span>":"")+
  '<div class="acts"><button class="btn p" data-more="'+s[0]+'">'+t("learn")+'</button><button class="btn" data-say="'+s[0]+'">'+t("listen")+'</button></div><div class="acts"><button class="btn" data-help="'+s[0]+'">'+t("help")+'</button><a class="btn adv" href="'+s[2]+'" target="_blank" rel="noopener">'+t("site")+" ↗</a></div></div>"}).join(""):'<div class="empty">'+t("none")+"</div>";
 $$("[data-more]").forEach(function(b){b.onclick=function(){openScheme(b.dataset.more)}});
 $$("[data-say]").forEach(function(b){b.onclick=function(){say(schemeText(b.dataset.say).join(". "))}});
 $$("[data-help]").forEach(function(b){b.onclick=function(){askHelp(b.dataset.help)}});
}
function askHelp(id){var nm=schemeText(id)[0];addRequest(3,2,nm);toast(t("sent")+nm)}
function openScheme(id){
 var tx=schemeText(id),det=DATA.schemeDetails[id],D=det[state.lang]||det.en,site=DATA.schemes.filter(function(s){return s[0]===id})[0][2];
 var sec=[["elig","elig"],["ben","ben"],["how","how"],["docs","docsN"]];
 var dlg=$("#dlg");
 dlg.innerHTML='<h3>'+DATA.icons[id]+" "+esc(tx[0])+"</h3><p>"+esc(tx[1])+"</p>"+(qualifies(id)?'<span class="ok">'+t("may")+"</span>":"")+
  sec.map(function(s){var items=D[s[0]],tag=s[0]==="how"?"ol":"ul";return "<h4>"+t(s[1])+"</h4><"+tag+">"+items.map(function(i){return "<li>"+esc(i)+"</li>"}).join("")+"</"+tag+">"}).join("")+
  '<div class="acts" style="margin-top:16px"><button class="btn" id="dSay">'+t("listen")+'</button><button class="btn p" id="dHelp">'+t("help")+'</button><a class="btn" href="'+site+'" target="_blank" rel="noopener">'+t("site")+' ↗</a><button class="btn" id="dClose">'+t("close")+'</button></div><p class="note">'+t("sample")+"</p>";
 dlg.onclose=null;
 dlg.showModal();
 var dh=$("h3",dlg);dh.tabIndex=-1;dh.focus();dlg.scrollTop=0;
 $("#dSay").onclick=function(){say([tx[0],tx[1]].concat(sec.map(function(s){return t(s[1])+": "+D[s[0]].join(". ")})).join(". "))};
 $("#dHelp").onclick=function(){askHelp(id);dlg.close()};
 $("#dClose").onclick=function(){dlg.close()};
}
$("#q").addEventListener("input",function(e){state.q=e.target.value;renderSch()});
function check(){var a=parseInt($("#age").value,10);state.age=isNaN(a)?null:a;state.bpl=$("#bpl").value==="1";renderSch()}
$("#chk").onclick=check;
$("#age").addEventListener("keydown",function(e){if(e.key==="Enter")check()});
$("#dlg").addEventListener("close",function(){if("speechSynthesis" in window)speechSynthesis.cancel()});
$("#dlg").addEventListener("click",function(e){
 var d=e.currentTarget;if(e.target!==d||sosTimer)return;
 var r=d.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
});

/* ---------- start ---------- */
if("speechSynthesis" in window)speechSynthesis.getVoices();
show(location.hash.slice(1)||"dash",false);
})();
