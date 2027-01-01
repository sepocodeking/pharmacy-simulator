var CASES=[];
var app=document.getElementById("app"),st=null;
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ld(){try{return JSON.parse(localStorage.getItem("ps_best_"+Welcome.uid())||"{}")}catch(e){return{}}}
function sv(k,v){try{var b=ld();if(!(b[k]>=v)){b[k]=v;localStorage.setItem("ps_best_"+Welcome.uid(),JSON.stringify(b))}}catch(e){}}
var streak=0;
function rank(x){return x>=2500?"Expert Pharmacist 🏆":x>=1500?"Senior Pharmacist":x>=800?"Dispensing Pro":x>=300?"Intern Pharmacist":"Trainee"}
function unlocked(i,b){var c=CASES[i],p=CASES[i-1];if(!c||c.lv=="Warm-up"||!p||p.lv=="Warm-up"||b[i]!=null)return true;return b[i-1]!=null&&b[i-1]>=50}
function menu(){st=null;var b=ld(),xp=0,n=0,last="";for(var k in b){xp+=b[k];n++}
var h=Welcome.bar()+'<h1>Pharmacy Simulator</h1><div class="card hud"><b>'+rank(xp)+'</b> · '+xp+' XP · '+n+'/'+CASES.length+' cases'+(streak>1?' · 🔥 '+streak+' in a row':'')+'</div><div class="note">Training draft. Cases are drafted from the Zambia STG and pharmacy references and must be reviewed by a qualified pharmacist before real use. Brand names vary by stock: confirm what is available locally. Score 50+ to unlock the next case.</div>';
CASES.forEach(function(c,i){if(c.lv&&c.lv!=last){last=c.lv;h+='<h2 class="tier">'+c.lv+'</h2>'}var ok=unlocked(i,b);
h+='<button class="case" '+(ok?'onclick="start('+i+')"':'disabled')+'><span><b>'+(ok?'':'🔒 ')+(i+1)+'. '+(ok?c.t:'Locked case')+'</b><br><span class="tag">'+(ok?c.c+' · '+c.src:'Score 50+ on the previous case to unlock')+'</span></span><span class="best">'+(b[i]!=null?b[i]:'')+'</span></button>'});
app.innerHTML=h;window.scrollTo(0,0)}
function extra(c,bb){var h="";
if(c.b){h+='<div class="card"><h2>🏷️ Brand match: '+bb+'/'+c.b.length+' (+'+bb*5+' XP)</h2><ul>';c.b.forEach(function(q){h+='<li><b>'+q[0]+'</b> = '+q[1]+'</li>'});h+='</ul><p class="mut">Brand availability varies: confirm locally.</p></div>'}
if(c.w)h+='<div class="card"><h2>🎓 Expert debrief</h2><p>'+c.w+'</p></div>';
if(c.tip)h+='<div class="card"><h2>💰 Sales and combination insight</h2><p>'+c.tip+'</p></div>';
if(c.f)h+='<div class="card"><h2>💡 Did you know?</h2><p>'+c.f+'</p></div>';
if(streak>1)h+='<div class="note">🔥 '+streak+' cases in a row at 70 or above!</div>';
return h}
function bquiz(c){st.bq=st.bq||{};var gs=c.b.map(function(q){return q[1]}).sort();
var h='<h1>🏷️ Brand match</h1><p class="mut">Which generic is inside each brand? +5 XP for each correct answer. Brand availability varies: confirm locally.</p>';
c.b.forEach(function(q,i){var a=st.bq[i]!==undefined;h+='<div class="card"><h2>'+q[0]+'</h2>';
gs.forEach(function(g,j){var cls="opt",m="";if(a){if(g===q[1]){cls+=" sel";m="✓ "}else if(st.bq[i]===g){cls+=" wrong";m="✗ "}}
h+='<button class="'+cls+'" '+(a?'disabled':'')+' onclick="bpick('+i+','+j+')">'+m+g+'</button>'});h+='</div>'});
return h+'<button class="main" onclick="go(5)">See my score</button>'}
function bpick(i,j){var c=CASES[st.k],gs=c.b.map(function(q){return q[1]}).sort();st.bq=st.bq||{};st.bq[i]=gs[j];render()}
function start(i){if(!unlocked(i,ld())){menu();return}var c=CASES[i];st={k:i,p:0,asked:[],dec:null,co:[],dO:shuf(c.d.map(function(_,n){return n})),cO:shuf(c.o.map(function(_,n){return n}))};render()}
function go(p){st.p=p;render()}
function ask(i){if(st.asked.indexOf(i)<0){st.asked.push(i);render()}}
function pick(i){st.dec=i;render()}
function tog(i){var k=st.co.indexOf(i);if(k>-1)st.co.splice(k,1);else st.co.push(i);render()}
function render(){var c=CASES[st.k],h="";
if(st.p==0){h='<h1>Case '+(st.k+1)+': '+c.t+'</h1><p class="mut">'+c.c+'</p><div class="card"><h2>A customer walks in</h2><p>'+c.i+'</p><p class="mut">Ask the questions that matter, decide, then counsel. Irrelevant questions cost points: other customers are waiting.</p></div><button class="main" onclick="go(1)">Start</button><button class="main sec" onclick="menu()">All cases</button>'}
else if(st.p==1){h='<h1>Ask questions</h1><p class="mut">Tap a question to ask it. Every question costs time.</p><p class="mut">Customer patience</p><div class="pat"><i style="width:'+Math.max(8,100-9*st.asked.length)+'%"></i></div><div class="card">';
if(!st.asked.length)h+='<p class="mut">No questions yet.</p>';
st.asked.forEach(function(i){h+='<div class="bubble you">'+c.q[i][0]+'</div><div class="bubble pt">'+c.q[i][1]+'</div>'});
h+='</div>';c.q.forEach(function(q,i){h+='<button class="q" '+(st.asked.indexOf(i)>-1?'disabled':'')+' onclick="ask('+i+')">'+q[0]+'</button>'});
h+='<button class="main" onclick="go(2)">Make my decision</button>'}
else if(st.p==2){h='<h1>What do you do?</h1><p class="mut">Choose one action.</p>';
st.dO.forEach(function(n){h+='<button class="opt '+(st.dec===n?'sel':'')+'" onclick="pick('+n+')">'+c.d[n][0]+'</button>'});
h+='<button class="main" '+(st.dec===null?'disabled':'')+' onclick="go(3)">Next: counselling</button>'}
else if(st.p==3){h='<h1>Counsel the customer</h1><p class="mut">Select all the advice you would give.</p>';
st.cO.forEach(function(n){h+='<button class="opt '+(st.co.indexOf(n)>-1?'sel':'')+'" onclick="tog('+n+')">'+c.o[n][0]+'</button>'});
h+='<button class="main" onclick="go(4)">Finish and see my score</button>'}
else if(st.p==4&&c.b)h=bquiz(c);else h=result(c);
app.innerHTML=h;window.scrollTo(0,0)}
function result(c){var ne=0,ae=0,w=0,miss=[],okn=0,sel=0;
c.q.forEach(function(q,i){var a=st.asked.indexOf(i)>-1;if(q[2]){ne++;if(a)ae++;else miss.push(q[0])}else if(a)w+=3});
var s1=Math.round(40*ae/ne),s2=c.d[st.dec][1];
c.o.forEach(function(o,i){var a=st.co.indexOf(i)>-1;if(o[1]){okn++;if(a)sel++}else if(a)sel--});
var s3=Math.round(20*Math.max(0,sel)/okn),tot=Math.max(0,Math.min(100,s1+s2+s3-w));
var bb=0;if(c.b)c.b.forEach(function(q,i){if(st.bq&&st.bq[i]===q[1])bb++});if(!st.cnt){st.cnt=1;streak=tot>=70?streak+1:0}sv(st.k,tot+bb*5);var g=tot>=80?"Excellent":tot>=60?"Good, with gaps":"Needs more practice";
var h='<h1>Your result</h1><div class="card"><div class="score">'+tot+'/100</div><p><b>'+g+'</b></p><ul><li>Questions: '+s1+'/40'+(w?' (−'+w+' for irrelevant questions)':'')+'</li><li>Decision: '+s2+'/40</li><li>Counselling: '+s3+'/20</li></ul></div>';
h+='<div class="card"><h2>Your decision</h2><p class="'+(s2?'ok':'bad')+'">'+c.d[st.dec][2]+'</p></div>';
if(miss.length){h+='<div class="card"><h2>Important questions you skipped</h2><ul>';miss.forEach(function(m){h+='<li>'+m+'</li>'});h+='</ul></div>'}
h+='<div class="card"><h2>Counselling review</h2><ul>';
c.o.forEach(function(o,i){var a=st.co.indexOf(i)>-1;h+='<li>'+o[0]+' — '+(o[1]?(a?'<span class="ok">Correct</span>':'<span class="bad">You missed this</span>'):(a?'<span class="bad">Unsafe advice</span>':'<span class="ok">Rightly left out</span>'))+'</li>'});
h+='</ul></div>'+extra(c,bb)+'<p class="mut">Source: '+c.src+'</p><button class="main" onclick="start('+st.k+')">Try again</button>';
if(st.k<CASES.length-1)h+='<button class="main" onclick="start('+(st.k+1)+')">Next case</button>';
h+='<button class="main sec" onclick="menu()">All cases</button>';return h}

Promise.all([fetch("cases.json").then(function(r){return r.json()}),fetch("cases-expert.json").then(function(r){return r.json()}).catch(function(){return[]})]).then(function(a){a[0].forEach(function(c){c.lv="Warm-up"});CASES=a[0].concat(a[1]);Welcome.start(menu)}).catch(function(){document.getElementById("app").innerHTML="<p>Could not load cases. Serve this folder over http (GitHub Pages, Netlify or a local server) rather than opening the file directly.</p>"});
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}
