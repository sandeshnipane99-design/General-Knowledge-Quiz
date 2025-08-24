const questions = [
 {q:'भारत की राजधानी क्या है?',opts:['मुंबई','नई दिल्ली','कोलकाता','चेन्नई'],ans:1,prize:1000},
 {q:'ताजमहल कहाँ स्थित है?',opts:['दिल्ली','आगरा','जयपुर','लखनऊ'],ans:1,prize:2000},
 {q:'गांधी जी का जन्म किस राज्य में हुआ?',opts:['गुजरात','उत्तर प्रदेश','महाराष्ट्र','बिहार'],ans:0,prize:3000},
 {q:'भारत के पहले राष्ट्रपति कौन थे?',opts:['डॉ. राजेन्द्र प्रसाद','डॉ. राधाकृष्णन','जवाहरलाल नेहरू','लाल बहादुर शास्त्री'],ans:0,prize:5000},
 {q:'भारत का राष्ट्रीय पक्षी कौन सा है?',opts:['मोर','तोता','कबूतर','बुलबुल'],ans:0,prize:10000},
 {q:'‘जन गण मन’ किसने लिखा?',opts:['बंकिम चंद्र','रवीन्द्रनाथ टैगोर','महात्मा गांधी','सुभाष चंद्र बोस'],ans:1,prize:20000},
 {q:'ओलंपिक खेल कितने साल में होते हैं?',opts:['2 साल','3 साल','4 साल','5 साल'],ans:2,prize:40000},
 {q:'पृथ्वी सूर्य के चारों ओर कितने दिन में घूमती है?',opts:['365','400','360','370'],ans:0,prize:80000},
 {q:'भारतीय क्रिकेट टीम के पहले कप्तान कौन थे?',opts:['कपिल देव','लाला अमरनाथ','सीके नायडू','सुनील गावस्कर'],ans:2,prize:160000},
 {q:'शून्य का आविष्कार किसने किया?',opts:['आर्यभट्ट','भास्कराचार्य','रामानुजन','कणद'],ans:0,prize:320000},
 {q:'किस नदी को दक्षिण गंगा कहा जाता है?',opts:['कावेरी','गोदावरी','कृष्णा','नर्मदा'],ans:1,prize:640000},
 {q:'नोबेल पुरस्कार जीतने वाली पहली भारतीय महिला?',opts:['मदर टेरेसा','सवित्रीबाई फुले','इंदिरा गांधी','कल्पना चावला'],ans:0,prize:1250000},
 {q:'विश्व का सबसे बड़ा ग्रह कौन सा है?',opts:['बृहस्पति','शनि','पृथ्वी','मंगल'],ans:0,prize:2500000},
 {q:'भारतीय संविधान कब लागू हुआ?',opts:['26 जनवरी 1947','26 जनवरी 1950','15 अगस्त 1947','2 अक्टूबर 1950'],ans:1,prize:5000000},
 {q:'भारत रत्न पाने वाली पहली महिला कौन थीं?',opts:['इंदिरा गांधी','सरोजिनी नायडू','मदर टेरेसा','लता मंगेशकर'],ans:0,prize:10000000}
];

let qIndex=0; let earnings=0; let lifelines={fifty:false,poll:false,phone:false};
const qNo=document.getElementById('qNo');
const prizeBox=document.getElementById('prize');
const questionBox=document.getElementById('question');
const optionsBox=document.getElementById('options');
const nextBtn=document.getElementById('nextBtn');
const quitBtn=document.getElementById('quitBtn');
const clickSound=document.getElementById('clickSound');
const correctSound=document.getElementById('correctSound');
const wrongSound=document.getElementById('wrongSound');
const modal=document.getElementById('modal'); const modalBody=document.getElementById('modalBody');
const closeModal=document.getElementById('closeModal'); closeModal.addEventListener('click',()=>modal.classList.add('hidden'));

function buildLadder(){
  const ladder=document.getElementById('ladder'); ladder.innerHTML='';
  [...questions].reverse().forEach((q,i)=>{
    let div=document.createElement('div'); div.innerText=`Q${questions.length-i}: ₹${q.prize}`;
    ladder.appendChild(div);
  });
}
function loadQuestion(){
  let q=questions[qIndex]; qNo.innerText=qIndex+1; prizeBox.innerText=earnings;
  questionBox.innerText=q.q; optionsBox.innerHTML='';
  q.opts.forEach((opt,i)=>{let b=document.createElement('button'); b.className='opt'; b.innerText=opt; b.onclick=()=>selectOption(i); optionsBox.appendChild(b);});
  nextBtn.disabled=true; updateLadder();
}
function selectOption(i){
  if(clickSound) clickSound.play(); let q=questions[qIndex]; let buttons=document.querySelectorAll('.opt');
  buttons.forEach(b=>b.disabled=true);
  if(i===q.ans){buttons[i].classList.add('correct'); if(correctSound) correctSound.play(); earnings=q.prize; modalBody.innerHTML=`✅ सही उत्तर! आपने ₹${earnings} जीत लिए।`; modal.classList.remove('hidden'); nextBtn.disabled=false;}
  else{buttons[i].classList.add('wrong'); buttons[q.ans].classList.add('correct'); if(wrongSound) wrongSound.play(); modalBody.innerHTML=`❌ गलत उत्तर! आपकी कमाई ₹${earnings} है।`; modal.classList.remove('hidden'); nextBtn.disabled=true;}
}
nextBtn.addEventListener('click',()=>{modal.classList.add('hidden'); qIndex++; if(qIndex<questions.length){loadQuestion();} else {modalBody.innerHTML=`🎉 बधाई! आपने खेल जीत लिया और ₹${earnings} कमाए।`; modal.classList.remove('hidden');}});
quitBtn.addEventListener('click',()=>{modalBody.innerHTML=`🚪 आपने खेल Quit किया। आपकी कमाई ₹${earnings} है। <br><br><button onclick='restartGame()'>पुनः प्रारंभ करें</button>`; modal.classList.remove('hidden');});
function restartGame(){qIndex=0; earnings=0; modal.classList.add('hidden'); lifelines={fifty:false,poll:false,phone:false}; loadQuestion();}

// Lifelines
document.getElementById('fiftyBtn').onclick=()=>{
  if(lifelines.fifty) return; lifelines.fifty=true;
  let q=questions[qIndex]; let arr=[0,1,2,3].filter(x=>x!==q.ans); arr.sort(()=>Math.random()-0.5); arr.slice(0,2).forEach(i=>{document.querySelectorAll('.opt')[i].style.visibility='hidden';});
  modalBody.innerHTML="🧮 50:50 इस्तेमाल हुआ"; modal.classList.remove('hidden');
};
document.getElementById('pollBtn').onclick=()=>{
  if(lifelines.poll) return; lifelines.poll=true;
  let q=questions[qIndex]; let poll=[0,0,0,0]; poll[q.ans]=60+Math.floor(Math.random()*20); for(let i=0;i<4;i++){if(i!==q.ans) poll[i]=Math.floor(Math.random()*20);} modalBody.innerHTML="📊 Audience Poll:<br>"+q.opts.map((o,i)=>o+': '+poll[i]+'%').join('<br>'); modal.classList.remove('hidden');
};
document.getElementById('phoneBtn').onclick=()=>{
  if(lifelines.phone) return; lifelines.phone=true;
  let q=questions[qIndex]; modalBody.innerHTML="📞 दोस्त कहता है: मुझे लगता है सही उत्तर '"+q.opts[q.ans]+"' है।"; modal.classList.remove('hidden');
};

function updateLadder(){const ladder=document.getElementById('ladder'); let rows=ladder.querySelectorAll('div'); rows.forEach(r=>r.classList.remove('active')); rows[questions.length-1-qIndex].classList.add('active');}
buildLadder(); loadQuestion();
