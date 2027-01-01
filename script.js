let voiceOn=true,lastSpoken="";
const SERVER='https://momoguard-fraud-detection.onrender.com/predict';
const OFFICIAL=['mtn.com.gh','mymtn.com.gh','telecel.com.gh','telecel.me','telecelcash.com.gh','at.com.gh','airteltigo.com.gh'];
fetch(SERVER,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:'hello'})}).catch(()=>{});
setInterval(()=>{fetch(SERVER,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:'hello'})}).catch(()=>{});},5*60*1000);

function detectNetwork(m){
  if(m.includes('telecel')||m.includes('vodafone'))return "Telecel";
  if(m.includes('airteltigo')||m.includes('at money')||m.includes('atmoney'))return "AT";
  if(m.includes('mtn')||m.includes('momo'))return "MTN";
  if(m.includes('telecel.me'))return "Telecel";
  return "Unknown";
}
function toggleVoice(btn){voiceOn=!voiceOn;btn.innerText="Voice: "+(voiceOn?"ON":"OFF");}
function speak(t){if(!voiceOn)return;lastSpoken=t;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='en-GH';u.rate=0.9;speechSynthesis.speak(u);}
function speakLast(){if(lastSpoken)speak(lastSpoken);}
function setMsg(t){document.getElementById('msg').value=t;scan();}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function showResult(score,network,sender,original,high,medium,reasons,note){
  let status=score>=70?'fraud':score>=40?'caution':'safe';
  let r=document.getElementById('result');r.style.display='block';
  r.style.background=status==='fraud'?'linear-gradient(160deg,#7f1d1d,#450a0a)':status==='caution'?'linear-gradient(160deg,#713f12,#422006)':'linear-gradient(160deg,#14532d,#052e16)';
  r.style.border=status==='fraud'?'2px solid #ff2b2b':status==='caution'?'2px solid #ffcc00':'2px solid #22c55e';
  document.getElementById('resultText').innerText=status==='fraud'?'🚨 FRAUD - SMS PHISHING\nSO BE CAREFUL':status==='caution'?'⚠️ CAUTION\nVERIFY BEFORE YOU ACT':'✅ SAFE - LEGIT\nSMS LOOKS OK';
  document.getElementById('scoreText').innerText=score+"%";
  document.getElementById('networkText').innerText=network;
  document.getElementById('senderText').innerText=sender||"Not provided";
  let highlighted=esc(original);
  high.forEach(w=>highlighted=highlighted.replace(new RegExp('('+w+')','gi'),'<span class="red">$1</span>'));
  medium.forEach(w=>highlighted=highlighted.replace(new RegExp('('+w+')','gi'),'<span class="yellow">$1</span>'));
  let hb=document.getElementById('highlightBox');hb.style.display='block';hb.innerHTML="<b>Highlighted SMS:</b><br>"+highlighted;
  let db=document.getElementById('deepBox');db.style.display='block';
  db.innerHTML="<b>📋 DEEP SCAN REPORT</b><br>Detected Network: "+network+"<br>Score: "+score+"%<br>"+note+"<br><br>"+(reasons.length?reasons.join('<br>'):"🟢 No PIN request, no fake link, no urgent words. SMS looks clean.");
}

async function scan(){
  let original=document.getElementById('msg').value.trim();
  let sender=document.getElementById('sender').value.trim();
  if(!original){alert("Paste an SMS first");return;}
  let m=original.toLowerCase(),network=detectNetwork(m);
  let high=['pin','otp','blocked','claim','prize','won','verify','suspended'];
  let medium=['urgent','click','send back','confirm','update'];
  let localScore=0,reasons=[];
  high.forEach(w=>{if(m.includes(w)){localScore+=20;reasons.push("🔴 HIGH RISK: "+w+" found (+20)");}});
  medium.forEach(w=>{if(m.includes(w)){localScore+=10;reasons.push("🟠 MEDIUM RISK: "+w+" found (+10)");}});
  let hasLink=/(https?:\/\/|www\.|[a-z0-9-]+\.(com|me|gh|net|org|xyz|top))/.test(m);
  let officialLink=OFFICIAL.some(d=>m.includes(d));
  if(hasLink&&officialLink){reasons.push("🟢 OFFICIAL LINK: Verified domain (+0)");}
  if(hasLink&&!officialLink){localScore+=35;reasons.push("🔴 FAKE LINK: Not official domain (+35)");}
  if(sender&&!/^(mtn|telecel|at|vodafone)$/i.test(sender))reasons.push("🟠 MEDIUM RISK: Sender is not official network ID");
  localScore=Math.min(localScore,95);
  showResult(localScore,network,sender,original,high,medium,reasons,"⏳ Deep Scan shown, AI is confirming...");
  document.getElementById('result').scrollIntoView({behavior:'smooth'});
  try{
    let res=await fetch(SERVER,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:original})});
    let data=await res.json();let p=Number(data.fraud_probability);let aiScore=Math.round(p<=1?p*100:p);
    let finalScore=officialLink?Math.min(aiScore,localScore+10):Math.max(aiScore,localScore);
    showResult(finalScore,network,sender,original,high,medium,reasons,"AI prediction: "+data.prediction);
    speak(finalScore>=40?"Be careful. This SMS may be phishing. Do not send your PIN.":"The SMS is correct, no phishing.");
  }catch(e){
    showResult(localScore,network,sender,original,high,medium,reasons,"AI did not respond, Deep Scan result used");
    speak(localScore>=40?"Be careful. This SMS may be phishing. Do not send your PIN.":"The SMS is correct, no phishing.");
  }
}
if('serviceWorker' in navigator){navigator.serviceWorker.register('service-worker.js');}
