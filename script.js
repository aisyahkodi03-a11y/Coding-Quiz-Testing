/* ---------- QUIZ CONTENT (edit here) ---------- */
const QUESTIONS=[
{t:"1. Introduction to Prayer During Travel",q:"Which statement best describes the status of prayer during a journey?",
 o:["Prayer is waived completely while travelling","Prayer remains obligatory, but Islam grants concessions (rukhsah) such as shortening and combining","Prayer may only be performed after returning home","Only the Friday prayer is required of travellers"],a:1,
 e:"Travel does not remove the obligation of prayer. Allah grants ease to travellers through shortening (qasar) and combining (jamak). Quran 4:101 is the key reference for shortening."},
{t:"2. The Meaning of Qasar Prayer",q:"What does Qasar prayer mean?",
 o:["Praying with a delay until the journey ends","Shortening a four-rak‘ah prayer (Dhuhr, ‘Asr, ‘Isha’) to two rak‘ahs","Praying two different prayers one after the other","Skipping the Sunnah prayers only"],a:1,
 e:"Qasar means shortening the four-rak‘ah obligatory prayers to two rak‘ahs. Fajr (two) and Maghrib (three) are not shortened."},
{t:"3. The Meaning of Jamak Prayer",q:"What does Jamak prayer mean?",
 o:["Reducing the number of rak‘ahs of a prayer","Performing two prayers together within the time of one of them","Praying in congregation behind a resident imam","Praying while seated on a vehicle"],a:1,
 e:"Jamak means combining two prayers in the time of one: Dhuhr with ‘Asr, or Maghrib with ‘Isha’. Jamak changes the timing, while qasar changes the number of rak‘ahs."},
{t:"4. Conditions for Performing Qasar Prayer",q:"According to the Shafi’i school, which is a condition for shortening a prayer?",
 o:["The journey is lawful and reaches the minimum distance (about two marhalah, commonly estimated at around 81 km)","The traveller must be travelling by aeroplane","The journey must last at least one month","The traveller may not pray in congregation at all"],a:0,
 e:"The Shafi’i school requires a lawful journey of the minimum distance, intention to shorten at the opening takbir, and not following an imam who is praying in full. Modern distance conversions are approximate and scholars differ on the figure."},
{t:"5. Types of Jamak Prayer",q:"Which pair correctly names the two types of Jamak?",
 o:["Jamak Taqdim and Jamak Ta’khir","Jamak Qasar and Jamak Jahr","Jamak Awwal and Jamak Sirr","Jamak Fard and Jamak Nafl"],a:0,
 e:"Jamak Taqdim (advanced) prays the second prayer in the time of the first. Jamak Ta’khir (delayed) prays the first prayer in the time of the second."},
{t:"6. Combining Prayers During Travel",q:"Which prayer is NOT combined with another prayer for the traveller?",
 o:["Dhuhr with ‘Asr","Maghrib with ‘Isha’","Fajr","‘Isha’ with Maghrib"],a:2,
 e:"Only Dhuhr/‘Asr and Maghrib/‘Isha’ are paired. Fajr stands alone and is not combined with any other prayer."},
{t:"7. Duration and Conditions of Travel-Related Rulings",q:"In the Shafi’i school, a traveller who intends to stay in one place for how long (not counting the days of arrival and departure) must pray in full?",
 o:["One day","Two days","Four full days or more","Never; qasar always applies"],a:2,
 e:"The Shafi’i position is that an intended stay of four full days ends the qasar concession, based on the Prophet’s ﷺ stay in Makkah during Hajj. Other schools give different durations, so this is not a universally agreed figure."},
{t:"8. Quranic Evidence Regarding Prayer During Travel",q:"Which verse is the main Quranic reference for shortening prayer while travelling?",
 o:["Al-Baqarah 2:183","An-Nisa’ 4:101","Al-Ma’idah 5:6","Al-Isra’ 17:78"],a:1,
 e:"Surah An-Nisa’ 4:101 states that there is no blame on you for shortening the prayer when you travel in the land. Al-Baqarah 2:183 is about fasting and Al-Ma’idah 5:6 is about purification."},
{t:"9. Sunnah Evidence Regarding Prayer During Travel",q:"According to the hadith of ‘A’ishah (reported in Sahih al-Bukhari and Sahih Muslim), how was prayer first prescribed?",
 o:["Four rak‘ahs for all prayers","Two rak‘ahs; the travel prayer was kept, and the resident’s prayer was increased","Three rak‘ahs for travellers only","One rak‘ah for each prayer"],a:1,
 e:"‘A’ishah (may Allah be pleased with her) reported that prayer was first prescribed as two rak‘ahs; the travel prayer stayed the same and the prayer of the resident was completed."},
{t:"10. Practical Situations",q:"A student begins a lawful 120 km journey. At Dhuhr time he stops at a rest area and intends to shorten. What is permissible under the Shafi’i view?",
 o:["He must pray four rak‘ahs and may not combine","He may pray Dhuhr as two rak‘ahs, and may also combine it with ‘Asr if he needs to","He should skip Dhuhr until he arrives","He may pray Fajr as four rak‘ahs"],a:1,
 e:"The journey exceeds the minimum distance and is lawful, so he may shorten Dhuhr to two rak‘ahs and, if he needs, combine it with ‘Asr (Taqdim or Ta’khir). Combining is a concession, not an obligation."}
];
const MESSAGES=[[100,"Excellent! You have a strong grasp of prayer rulings during travel."],[70,"Very good! Review the explanations to perfect your understanding."],[40,"Good effort. Revisit the module and try again."],[0,"Keep learning. Review the module and try again; every step counts."]];

/* ---------- LOGIC ---------- */
const $=id=>document.getElementById(id),L="ABCD";
let i=0,sel=null,score=0,done=false,picks=[];
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));$(id).classList.add('on');window.scrollTo(0,0)}
function reset(){i=0;sel=null;score=0;picks=[];load();show('s-quiz')}
function load(){
 const d=QUESTIONS[i];sel=null;done=false;
 $('qn').textContent='Question '+(i+1)+' of '+QUESTIONS.length;$('sc').textContent='Score: '+score;
 $('pb').style.width=(i/QUESTIONS.length*100)+'%';$('tp').textContent=d.t;$('qt').textContent=d.q;
 $('opts').innerHTML='';
 d.o.forEach((x,k)=>{const b=document.createElement('button');b.className='opt';b.innerHTML='<b>'+L[k]+'</b><span></span>';b.lastChild.textContent=x;b.onclick=()=>pick(k);$('opts').appendChild(b)});
 $('fb').className='fb';$('submit').style.display='';$('submit').disabled=true;$('next').style.display='none';
 $('next').textContent=i===QUESTIONS.length-1?'See Results':'Next Question';
}
function pick(k){if(done)return;sel=k;[...$('opts').children].forEach((b,n)=>b.classList.toggle('sel',n===k));$('submit').disabled=false}
$('submit').onclick=()=>{
 if(sel===null||done)return;done=true;const d=QUESTIONS[i],ok=sel===d.a;picks[i]=sel;if(ok)score++;
 [...$('opts').children].forEach((b,n)=>{b.disabled=true;b.classList.remove('sel');if(n===d.a)b.classList.add('right');else if(n===sel)b.classList.add('wrong')});
 $('sc').textContent='Score: '+score;$('pb').style.width=((i+1)/QUESTIONS.length*100)+'%';
 const f=$('fb');f.innerHTML='<strong class="'+(ok?'ok':'no')+'">'+(ok?'Correct!':'Incorrect.')+'</strong> '+(ok?'':'The correct answer is '+L[d.a]+'. ')+'<small></small>';
 f.querySelector('small').textContent=d.e;f.className='fb show';
 $('submit').style.display='none';$('next').style.display='';
};
$('next').onclick=()=>{if(!done)return;if(i<QUESTIONS.length-1){i++;load()}else results()};
function results(){
 const n=QUESTIONS.length,p=Math.round(score/n*100);
 $('big').textContent=score+'/'+n;$('cnt').textContent=score+' correct answers out of '+n+' ('+p+'%)';
 $('msg').textContent=MESSAGES.find(m=>p>=m[0])[1];show('s-result');
}
function buildReview(){
 const box=$('rv');box.innerHTML='';
 QUESTIONS.forEach((d,n)=>{const c=document.createElement('div'),ok=picks[n]===d.a;c.className='card rv';
  const p=(cls,txt)=>{const e=document.createElement('p');if(cls)e.className=cls;e.textContent=txt;c.appendChild(e)};
  p('',d.t);p('',d.q);p(ok?'y':'n','Your answer: '+L[picks[n]]+'. '+d.o[picks[n]]+(ok?'  ✓':'  ✗'));p('y','Correct answer: '+L[d.a]+'. '+d.o[d.a]);p('',d.e);box.appendChild(c)});
}
$('start').onclick=reset;$('again').onclick=reset;$('again2').onclick=reset;
$('review').onclick=()=>{buildReview();show('s-review')};$('back').onclick=()=>show('s-result');

/* ---------- STARS ---------- */
(function(){const s=$('sky');let h='';
 for(let k=0;k<45;k++)h+='<circle cx="'+Math.random()*100+'%" cy="'+Math.random()*70+'%" r="'+(1+Math.random()*1.5)+'" fill="#fff" style="animation:tw '+(2+Math.random()*4)+'s infinite '+Math.random()*3+'s"/>';
 [[24,14],[61,3],[3,30],[85,25],[32,46],[85,64],[5,52]].forEach(p=>{h+='<path transform="translate('+p[0]*10+',0)" d="" />'});
 s.innerHTML=h;
 [[24,12],[61,4],[3,30],[84,26],[33,53],[86,64]].forEach(p=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d','M0-14Q1.5-1.5 14 0Q1.5 1.5 0 14Q-1.5 1.5-14 0Q-1.5-1.5 0-14Z');e.setAttribute('fill','#fff');e.style.animation='tw 5s infinite';
  const g=document.createElementNS('http://www.w3.org/2000/svg','svg');g.setAttribute('x',p[0]+'%');g.setAttribute('y',p[1]+'%');g.setAttribute('overflow','visible');g.appendChild(e);s.appendChild(g)});
})();
