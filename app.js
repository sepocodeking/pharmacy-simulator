var CASES=[];
var app=document.getElementById("app"),st=null;
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ld(){try{return JSON.parse(localStorage.getItem("ps_best_"+Welcome.uid())||"{}")}catch(e){return{}}}
function sv(k,v){try{var b=ld();if(!(b[k]>=v)){b[k]=v;localStorage.setItem("ps_best_"+Welcome.uid(),JSON.stringify(b))}}catch(e){}}
function menu(){st=null;var b=ld(),h=Welcome.bar()+'<h1>Pharmacy Simulator</h1><p class="mut">Zambia retail pharmacy practice</p><div class="note">Training draft. Cases are drafted from the Zambia Standard Treatment Guidelines and must be reviewed by a qualified pharmacist before real use. Cases in this release: '+CASES.length+'.</div>';
CASES.forEach(function(c,i){h+='<button class="case" onclick="start('+i+')"><span><b>'+(i+1)+'. '+c.t+'</b><br><span class="tag">'+c.c+' · '+c.src+'</span></span><span class="best">'+(b[i]!=null?b[i]+'/100':'')+'</span></button>'});
app.innerHTML=h;window.scrollTo(0,0)}
function start(i){var c=CASES[i];st={k:i,p:0,asked:[],dec:null,co:[],dO:shuf(c.d.map(function(_,n){return n})),cO:shuf(c.o.map(function(_,n){return n}))};render()}
function go(p){st.p=p;render()}
function ask(i){if(st.asked.indexOf(i)<0){st.asked.push(i);render()}}
function pick(i){st.dec=i;render()}
function tog(i){var k=st.co.indexOf(i);if(k>-1)st.co.splice(k,1);else st.co.push(i);render()}
function render(){var c=CASES[st.k],h="";
if(st.p==0){h='<h1>Case '+(st.k+1)+': '+c.t+'</h1><p class="mut">'+c.c+'</p><div class="card"><h2>A customer walks in</h2><p>'+c.i+'</p><p class="mut">Ask the questions that matter, decide, then counsel. Irrelevant questions cost points: other customers are waiting.</p></div><button class="main" onclick="go(1)">Start</button><button class="main sec" onclick="menu()">All cases</button>'}
else if(st.p==1){h='<h1>Ask questions</h1><p class="mut">Tap a question to ask it.</p><div class="card">';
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
else h=result(c);
app.innerHTML=h;window.scrollTo(0,0)}
function result(c){var ne=0,ae=0,w=0,miss=[],okn=0,sel=0;
c.q.forEach(function(q,i){var a=st.asked.indexOf(i)>-1;if(q[2]){ne++;if(a)ae++;else miss.push(q[0])}else if(a)w+=3});
var s1=Math.round(40*ae/ne),s2=c.d[st.dec][1];
c.o.forEach(function(o,i){var a=st.co.indexOf(i)>-1;if(o[1]){okn++;if(a)sel++}else if(a)sel--});
var s3=Math.round(20*Math.max(0,sel)/okn),tot=Math.max(0,Math.min(100,s1+s2+s3-w));
sv(st.k,tot);var g=tot>=80?"Excellent":tot>=60?"Good, with gaps":"Needs more practice";
var h='<h1>Your result</h1><div class="card"><div class="score">'+tot+'/100</div><p><b>'+g+'</b></p><ul><li>Questions: '+s1+'/40'+(w?' (−'+w+' for irrelevant questions)':'')+'</li><li>Decision: '+s2+'/40</li><li>Counselling: '+s3+'/20</li></ul></div>';
h+='<div class="card"><h2>Your decision</h2><p class="'+(s2?'ok':'bad')+'">'+c.d[st.dec][2]+'</p></div>';
if(miss.length){h+='<div class="card"><h2>Important questions you skipped</h2><ul>';miss.forEach(function(m){h+='<li>'+m+'</li>'});h+='</ul></div>'}
h+='<div class="card"><h2>Counselling review</h2><ul>';
c.o.forEach(function(o,i){var a=st.co.indexOf(i)>-1;h+='<li>'+o[0]+' — '+(o[1]?(a?'<span class="ok">Correct</span>':'<span class="bad">You missed this</span>'):(a?'<span class="bad">Unsafe advice</span>':'<span class="ok">Rightly left out</span>'))+'</li>'});
h+='</ul></div><p class="mut">Source: '+c.src+'</p><button class="main" onclick="start('+st.k+')">Try again</button>';
if(st.k<CASES.length-1)h+='<button class="main" onclick="start('+(st.k+1)+')">Next case</button>';
h+='<button class="main sec" onclick="menu()">All cases</button>';return h}

fetch("cases.json").then(function(r){return r.json()}).then(function(d){CASES=d;Welcome.start(menu)}).catch(function(){document.getElementById("app").innerHTML="<p>Could not load cases. Serve this folder over http (GitHub Pages, Netlify or a local server) rather than opening the file directly.</p>"});
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}
