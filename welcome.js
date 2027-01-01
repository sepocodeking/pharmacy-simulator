var Welcome=(function(){
var LS=window.localStorage,SS=window.sessionStorage,root=null,done=null,timer=null;
function g(s,k){try{return s.getItem(k)}catch(e){return null}}
function p(s,k,v){try{s.setItem(k,v)}catch(e){}}
function del(s,k){try{s.removeItem(k)}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function users(){try{return JSON.parse(g(LS,"ps_users")||"{}")}catch(e){return{}}}
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
function rnd(){var a=new Uint8Array(16);crypto.getRandomValues(a);return hex(a)}
function hash(pw,salt){var e=new TextEncoder();return crypto.subtle.importKey("raw",e.encode(pw),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:e.encode(salt),iterations:100000,hash:"SHA-256"},k,256)}).then(hex)}
/* Accounts are stored on this device only. To use real online accounts, replace the body of Auth with Supabase calls. */
var Auth={
user:function(){return g(LS,"ps_session")},
signUp:function(email,inst,pw){email=email.trim().toLowerCase();inst=inst.trim();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return Promise.reject("Enter a valid email address.");
if(!inst)return Promise.reject("Enter your institution name.");
if(pw.length<8)return Promise.reject("Password must be at least 8 characters.");
var u=users();if(u[email])return Promise.reject("An account with this email already exists on this device. Try Sign in.");
var salt=rnd();return hash(pw,salt).then(function(h){u[email]={inst:inst,salt:salt,hash:h};p(LS,"ps_users",JSON.stringify(u));p(LS,"ps_session",email)})},
signIn:function(email,pw){email=email.trim().toLowerCase();var u=users()[email];
if(!u)return Promise.reject("No account found for this email on this device.");
return hash(pw,u.salt).then(function(h){if(h!==u.hash)throw"Wrong password.";p(LS,"ps_session",email)})}
};
function open(){if(root)root.remove();root=document.createElement("div");root.className="wl";document.body.appendChild(root)}
function show(h){root.innerHTML='<div class="wl-in">'+h+'</div>';root.scrollTop=0}
function finish(){clearTimeout(timer);if(root){root.remove();root=null}if(done)done()}
function logo(){return '<svg class="wl-logo" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="rgba(255,255,255,.18)"/><g transform="rotate(-35 60 60)"><rect x="30" y="44" width="60" height="32" rx="16" fill="#fff"/><path d="M60 44h14a16 16 0 0 1 0 32H60z" fill="#fa5f6b"/></g><rect x="52" y="86" width="16" height="6" rx="3" fill="#fff" opacity=".0"/></svg>'}
function splash(){open();
show('<button class="wl-skip" onclick="Welcome.skip()">Skip</button>'+logo()+'<h1 class="wl-title">VIRTUAL Rx<br>SIMULATOR</h1><p class="wl-tag">Welcome! Practise real pharmacy decisions, safely.</p><div class="wl-prog"><i></i></div>');
timer=setTimeout(after,5000);
try{fetch("intro.mp4",{method:"HEAD"}).then(function(r){if(r.ok&&root&&root.querySelector(".wl-logo")){var v=document.createElement("video");v.className="wl-vid";v.src="intro.mp4";v.muted=true;v.autoplay=true;v.playsInline=true;var l=root.querySelector(".wl-logo");l.parentNode.replaceChild(v,l);v.play().catch(function(){})}}).catch(function(){})}catch(e){}}
function after(){clearTimeout(timer);p(SS,"ps_seen","1");if(Auth.user()||g(SS,"ps_guest"))finish();else gateway()}
function gateway(){open();
show(logo()+'<h1>VIRTUAL Rx<br>SIMULATOR</h1><p>Practise real pharmacy cases for Zambia.</p>'+
'<button class="wl-btn" onclick="Welcome.guest()">Get started without an account</button>'+
'<button class="wl-btn ghost" onclick="Welcome.formIn()">Sign in</button>'+
'<button class="wl-btn ghost" onclick="Welcome.formUp()">Create account</button>'+
'<p class="wl-sm">You do not need an account to try the cases. Sign in to keep your progress under your name.</p>')}
function err(m){var e=root.querySelector(".wl-err");e.textContent=m;e.style.display="block"}
function formIn(){open();
show('<div class="wl-form"><h2>Sign in</h2><label>Email</label><input id="wl-e" type="email" autocomplete="email" placeholder="Your email address"><label>Password</label><input id="wl-p" type="password" autocomplete="current-password" placeholder="Your password"><div class="wl-err" style="display:none"></div></div><button class="wl-btn" id="wl-go">Continue</button><button class="wl-link" onclick="Welcome.formUp()">No account? Create one</button><button class="wl-link" onclick="Welcome.back()">Back</button>');
root.querySelector("#wl-go").onclick=function(){var b=this;b.disabled=true;Auth.signIn(root.querySelector("#wl-e").value,root.querySelector("#wl-p").value).then(function(){p(SS,"ps_seen","1");finish()}).catch(function(m){b.disabled=false;err(typeof m==="string"?m:"Something went wrong. Please try again.")})}}
function formUp(){open();
show('<div class="wl-form"><h2>Sign up</h2><label>Email</label><input id="wl-e" type="email" autocomplete="email" placeholder="Your email address"><label>Institution</label><input id="wl-i" type="text" placeholder="Your institution name"><label>Password</label><input id="wl-p" type="password" autocomplete="new-password" placeholder="At least 8 characters"><div class="wl-chk"><input id="wl-c" type="checkbox"><span>I understand this is a training tool, not clinical advice, and that my account is stored on this device.</span></div><div class="wl-err" style="display:none"></div></div><button class="wl-btn" id="wl-go">Continue</button><button class="wl-link" onclick="Welcome.formIn()">Have an account? Sign in</button><button class="wl-link" onclick="Welcome.back()">Back</button>');
root.querySelector("#wl-go").onclick=function(){var b=this;if(!root.querySelector("#wl-c").checked)return err("Please tick the box to continue.");b.disabled=true;Auth.signUp(root.querySelector("#wl-e").value,root.querySelector("#wl-i").value,root.querySelector("#wl-p").value).then(function(){p(SS,"ps_seen","1");finish()}).catch(function(m){b.disabled=false;err(typeof m==="string"?m:"Something went wrong. Please try again.")})}}
return{
start:function(cb){done=cb;if(g(SS,"ps_seen")){if(Auth.user()||g(SS,"ps_guest"))finish();else gateway()}else splash()},
skip:after,back:gateway,formIn:formIn,formUp:formUp,
guest:function(){p(SS,"ps_guest","1");finish()},
uid:function(){return Auth.user()||"guest"},
bar:function(){var u=Auth.user();return '<div class="wl-bar2">'+(u?'<span>Signed in: '+esc(u)+'</span><button onclick="Welcome.signOut()">Sign out</button>':'<span>Guest mode: progress saved on this phone only</span><button onclick="Welcome.signInNow()">Sign in</button>')+'</div>'},
signOut:function(){del(LS,"ps_session");del(SS,"ps_guest");location.reload()},
signInNow:function(){del(SS,"ps_guest");gateway()}
}})();
