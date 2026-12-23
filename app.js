/* Настраиваемые тексты, вопросы и фотографии — в начале этого файла. */
const CONFIG = {
  quiz: [
    {q:"Кто первым проявил инициативу в нашем общении?",a:["Артем","Полина","Всё произошло само собой"],r:["У Артема явно был хороший план 😉","Полина умеет удивлять!","Похоже, так решила сама судьба ✨"]},
    {q:"Кто чаще говорит, что скучает?",a:["Артем","Полина","Оба одинаково"],r:["Артем не умеет долго скрывать это ❤️","Когда скучаешь — это заметно!","И это самая приятная привычка."]},
    {q:"Кто из нас больше любит обниматься?",a:["Артем","Полина","Ничья — обниматься любят оба"],r:["Объятия — важная часть плана!","Тут всё понятно без слов 🫶","Идеальный баланс."]},
    {q:"Кто чаще смешит другого?",a:["Артем","Полина","Мы смешим друг друга"],r:["Юмор — серьёзное оружие Артема.","Полина, твой талант недооценён!","Вот это команда 😂"]},
    {q:"Кто первым идёт мириться после ссоры?",a:["Артем","Полина","Кто быстрее соскучится"],r:["Главное — снова быть на одной стороне.","Мириться — тоже искусство.","Кажется, у нас есть секретный ответ ❤️"]}
  ],
  wishes: [
    ["✈","Больше совместных путешествий","Пусть у нас будет больше дорог, новых мест и историй, которые принадлежат только нам."],
    ["☾","Больше вечеров вдвоём","Самые обычные вечера рядом друг с другом пусть становятся любимыми."],
    ["✧","Больше смешных воспоминаний","Чтобы было над чем смеяться даже спустя много-много лет."],
    ["☆","Исполнить общую мечту","Пусть одна из наших больших мечт обязательно станет планом, а потом — воспоминанием."],
    ["♡","Как можно больше счастливых дней","Пусть поводов улыбаться будет больше, чем поводов переживать."],
    ["❄","Не переставать удивлять друг друга","Сохранять маленькую магию, спонтанность и интерес друг к другу."]
  ],
  photos: [
    {src:"photo1.jpg",caption:"Твое фотка с медвеженком ❤️"},
    {src:"photo2.jpg",caption:"Посиделка на крыше"},
    {src:"photo3.jpg",caption:"Наша маленькая история"}
  ],
  mainLetter: "Полин, я хочу поздравить тебя с Новым годом!\\n\\nЭтот год подарил мне много разных моментов, но особенно я ценю те, которые связаны с тобой.\\n\\nЯ не знаю, что именно приготовил нам следующий год, но очень хочу, чтобы в нём было ещё больше наших улыбок, приключений, совместных вечеров и маленьких счастливых моментов.\\n\\nСпасибо тебе за то, что ты есть в моей жизни. Я хочу, чтобы ты чаще улыбалась, меньше переживала и всегда помнила, насколько ты для меня важна.\\n\\nПусть 2027 год станет для нас особенным.\\n\\nТвой Артем ❤️"
};
const $ = s => document.querySelector(s);
const screens = [...document.querySelectorAll(".screen")];
const steps = ["quiz","heart-game","wishes","gallery","room","future-letter","main-letter","final"];
let completed = JSON.parse(localStorage.getItem("polinaCompleted")||"[]");
let foundHearts = JSON.parse(localStorage.getItem("polinaHearts")||"[]");
let giftOpened = JSON.parse(localStorage.getItem("polinaRoomGifts")||"[]");
let quizIndex=0, quizAnswered=false, correctGift=Math.floor(Math.random()*6), roomGiftCount=0, typedTimer=null;
function save(){localStorage.setItem("polinaCompleted",JSON.stringify(completed));localStorage.setItem("polinaHearts",JSON.stringify(foundHearts));localStorage.setItem("polinaRoomGifts",JSON.stringify(giftOpened));}
function go(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));const idx=steps.indexOf(id);$("#progressLabel").textContent=idx<0?"Путешествие начинается":`Этап ${idx+1} из ${steps.length}`;window.scrollTo({top:0,behavior:"smooth"});if(id==="quiz")renderQuiz();if(id==="heart-game")renderGiftGame();if(id==="wishes")renderWishes();if(id==="gallery")renderPhotos();if(id==="room")renderRoomGifts();if(id==="main-letter")typeLetter();}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go);});
function mark(id){if(!completed.includes(id))completed.push(id);save();}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
function showModal(title,msg){$("#modalContent").innerHTML=`<div class="ornament">✧</div><h3>${title}</h3><p>${msg}</p>`;$("#modal").classList.remove("hidden")}
$("#modalClose").onclick=()=>$("#modal").classList.add("hidden");$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.add("hidden")};

function renderQuiz(){quizIndex=0;renderQuestion()}
function renderQuestion(){const q=CONFIG.quiz[quizIndex];$("#quizCount").textContent=`ВОПРОС ${quizIndex+1} / ${CONFIG.quiz.length}`;$("#quizBar").style.width=((quizIndex+1)/CONFIG.quiz.length*100)+"%";$("#quizQuestion").textContent=q.q;$("#quizReaction").textContent="";$("#quizNext").classList.add("hidden");$("#quizOptions").innerHTML="";quizAnswered=false;q.a.forEach((a,i)=>{const b=document.createElement("button");b.className="answer-option";b.textContent=a;b.onclick=()=>{if(quizAnswered)return;quizAnswered=true;[...$("#quizOptions").children].forEach(x=>x.disabled=true);b.classList.add("selected");$("#quizReaction").textContent=q.r[i];$("#quizNext").classList.remove("hidden");$("#quizNext").textContent=quizIndex===CONFIG.quiz.length-1?"Завершить испытание ✓":"Следующий вопрос →"};$("#quizOptions").append(b)})}
$("#quizNext").onclick=()=>{if(quizIndex<CONFIG.quiz.length-1){quizIndex++;renderQuestion()}else{mark("quiz");showModal("Ты отлично справилась!","Кажется, ты действительно хорошо знаешь нас! ❤️");$("#modalClose").onclick=()=>{$("#modal").classList.add("hidden");go("heart-game")};}};
function renderGiftGame(){const grid=$("#giftGrid");grid.innerHTML="";for(let i=0;i<6;i++){const b=document.createElement("button");b.className="gift-box";b.innerHTML="✧";b.setAttribute("aria-label",`Подарок ${i+1}`);b.onclick=()=>{if(b.classList.contains("opened")||$("#giftNext").classList.contains("hidden")===false)return;b.classList.add("opened");if(i===correctGift){b.innerHTML="♥";$("#giftHint").textContent="Ты нашла его. Хотя, если честно, оно и так давно у тебя ❤️";mark("heart-game");$("#giftNext").classList.remove("hidden");}else{b.innerHTML="✦";const msgs=["Не-а, здесь только новогоднее настроение!","Кажется, Дед Мороз что-то перепутал.","Попробуй ещё раз, моё сердце где-то рядом."];$("#giftHint").textContent=msgs[Math.floor(Math.random()*msgs.length)]}};grid.append(b)}}
$("#giftNext").onclick=()=>go("wishes");

function renderWishes(){const g=$("#wishGrid");g.innerHTML="";CONFIG.wishes.forEach(([icon,title,back])=>{const c=document.createElement("div");c.className="wish-card";c.innerHTML=`<div class="wish-inner"><div class="wish-face"><div><div style="font-size:25px;color:#d8b875">${icon}</div>${title}</div></div><div class="wish-face back">${back}</div></div>`;c.onclick=()=>c.classList.toggle("flipped");g.append(c)})}
$("#wishSend").onclick=()=>{const v=$("#ownWish").value.trim();if(!v){toast("Сначала напиши своё желание ✨");return}localStorage.setItem("polinaOwnWish",v);$("#wishSaved").textContent="Твоё желание сохранено. Пусть сбудется! ♡";$("#ownWish").value=""};
$("#starWish").onclick=()=>{const s=document.createElement("div");s.className="star-burst";s.textContent="✧";document.body.append(s);setTimeout(()=>s.remove(),1400);mark("wishes");toast("Желание отправлено во Вселенную ✨");setTimeout(()=>go("gallery"),1000)};

function renderPhotos(){const wall=$("#photoWall");wall.innerHTML="";CONFIG.photos.forEach((p,i)=>{const card=document.createElement("div");card.className="polaroid";card.style.setProperty("--tilt",`${[-3,2,-1][i]}deg`);const img=document.createElement("img");img.src=p.src;img.alt=p.caption;img.onerror=()=>{const ph=document.createElement("div");ph.className="photo-placeholder";ph.textContent="✧";img.replaceWith(ph)};img.style.cssText="width:100%;height:145px;object-fit:cover;display:block";card.append(img);const cap=document.createElement("p");cap.textContent=p.caption;card.append(cap);card.onclick=()=>showModal(p.caption,"Добавь сюда ваш настоящий снимок — он станет частью этой маленькой истории.");wall.append(card)})}
const secrets=["Ты даже не представляешь, насколько ты мне дорога.","Если бы пришлось выбирать снова, я бы снова выбрал тебя.","Моё любимое место — там, где ты.","Ты делаешь обычные дни особенными.","Это маленький секрет, но я очень тебя люблю."];
function addSecretHearts(){if(document.querySelector(".secret-heart"))return;const spots=[["8%","18%"],["90%","33%"],["5%","75%"],["92%","78%"],["50%","9%"]];spots.forEach(([x,y],i)=>{const h=document.createElement("button");h.className="secret-heart";h.textContent="♡";h.title="Секрет";h.style.cssText=`position:fixed;z-index:4;left:${x};top:${y};border:0;background:transparent;color:#e7aebe;font-size:18px;opacity:.35;cursor:pointer;animation:float 4s infinite`;h.onclick=()=>{if(foundHearts.includes(i)){toast("Этот секрет ты уже нашла ♡");return}foundHearts.push(i);save();showModal("Маленький секрет",secrets[i]);h.style.opacity=".08";if(foundHearts.length===5){setTimeout(()=>showModal("Ты нашла все секреты!","А вот и самое главное: ты — моё самое любимое новогоднее чудо. ❤️"),500)}};document.body.append(h)})}
function renderRoomGifts() {
  const g = $("#roomGifts");
  g.innerHTML = "";

  const msgs = [
    "Ты — одно из самых приятных событий в моей жизни.",
    "Я хочу, чтобы в 2027 году у нас было ещё больше историй, которые мы будем вспоминать с улыбкой.",
    "А самое главное, я хочу продолжать создавать нашу историю вместе с тобой."
  ];

  msgs.forEach((m, i) => {
    const b = document.createElement("button");
    b.className = "room-gift";

    function updateGift() {
      if (giftOpened.includes(i)) {
        b.innerHTML = `<span>♡</span>${m}`;
        b.style.background = "rgba(216,184,117,.16)";
      } else {
        b.innerHTML = `<span>♧ Подарок ${i + 1}</span>Нажми, чтобы открыть`;
      }
    }

    b.onclick = () => {
      if (giftOpened.includes(i)) return;

      giftOpened.push(i);
      save();
      updateGift();

      if (giftOpened.length >= 3) {
        mark("room");
        $("#roomNext").classList.remove("hidden");
      }
    };

    updateGift();
    g.append(b);
  });

  if (giftOpened.length >= 3) {
    $("#roomNext").classList.remove("hidden");
  } else {
    $("#roomNext").classList.add("hidden");
  }
}
$("#envelope").onclick=()=>{$("#envelope").classList.add("open");$("#futurePaper").classList.remove("hidden");$("#futureNext").classList.remove("hidden");mark("future-letter")};
function typeLetter(){if($("#typedLetter").dataset.done)return;clearInterval(typedTimer);const full=CONFIG.mainLetter.replace(/\\n/g,"\n");let i=0;$("#typedLetter").textContent="";typedTimer=setInterval(()=>{$("#typedLetter").textContent=full.slice(0,++i);if(i>=full.length){clearInterval(typedTimer);$("#typedLetter").dataset.done="1";$("#finalReveal").classList.remove("hidden");mark("main-letter")}},24)}
$("#finalReveal").onclick=()=>{go("final");startCountdown()};
function startCountdown(){const layer=document.createElement("div");layer.style.cssText="position:fixed;inset:0;background:#090e20;z-index:50;display:grid;place-items:center;font:100px 'Cormorant Garamond';color:#f1d59c";document.body.append(layer);let n=3;layer.textContent=n;const t=setInterval(()=>{n--;if(n>0)layer.textContent=n;else{clearInterval(t);layer.remove();confetti();mark("final")}},850)}
function confetti(){const c=$("#confetti"),ctx=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;const bits=Array.from({length:140},()=>({x:Math.random()*c.width,y:-Math.random()*c.height,v:2+Math.random()*4,r:2+Math.random()*4,a:Math.random()*6}));let frame=0;function draw(){ctx.clearRect(0,0,c.width,c.height);bits.forEach(p=>{p.y+=p.v;p.x+=Math.sin(p.y/25+p.a);ctx.fillStyle=["#e7c98e","#e8aabd","#fff","#a8b7d8"][Math.floor(p.a*10)%4];ctx.fillRect(p.x,p.y,p.r,p.r*1.7)});if(++frame<250)requestAnimationFrame(draw)}draw()}
$("#replay").onclick=()=>{localStorage.removeItem("polinaCompleted");localStorage.removeItem("polinaHearts");localStorage.removeItem("polinaRoomGifts");location.reload()};
let audioCtx=null,musicOn=false,musicTimer=null;
$("#musicToggle").onclick=()=>{musicOn=!musicOn;$("#musicToggle").textContent=musicOn?"♫̸":"♫";$("#musicToggle").setAttribute("aria-label",musicOn?"Выключить музыку":"Включить музыку");if(musicOn){try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();let notes=[261.6,329.6,392,329.6];let k=0;musicTimer=setInterval(()=>{if(!musicOn)return;const o=audioCtx.createOscillator(),gain=audioCtx.createGain();o.type="sine";o.frequency.value=notes[k++%notes.length];gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.025,audioCtx.currentTime+.08);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.7);o.connect(gain);gain.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.72)},650)}catch(e){toast("Звук недоступен в этом браузере")}}else clearInterval(musicTimer)};
addSecretHearts();
// Restore last stage only through visible progress; reload begins at welcome.
go("welcome");
