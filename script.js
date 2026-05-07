const questions = [

"هل أعجبتكِ الهدية؟",

"هل اشتقتِ لي ولو قليلًا؟",

"هل مازلتِ غاضبة مني؟",

"هل تعلمين أنني ندمت؟",

"هل أنا مازلتُ مهمًا بالنسبة لكِ؟",

"هل تعلمين أنني أفتقد حديثك؟",

"هل يمكن أن يُصلح الاعتذار بعض الأشياء؟",

"هل تقبلين اعتذاري؟",

"هل يمكن أن نبدأ من جديد؟",

"هل يمكن أن نرجع كما كنا… وأفضل؟"

];

// Elements

const questionText =
document.getElementById("question");

const counter =
document.getElementById("counter");

const progress =
document.getElementById("progress");

const yesBtn =
document.getElementById("yesBtn");

const noBtn =
document.getElementById("noBtn");

const resultContainer =
document.getElementById("result-container");

const questionContainer =
document.getElementById("question-container");

const resultPercent =
document.getElementById("result-percent");

const resultMessage =
document.getElementById("result-message");

const instagramLink =
document.getElementById("instagramLink");

const circle =
document.querySelector(".circle");

const loader =
document.getElementById("loader");

const title =
document.getElementById("typing-title");

const music =
document.getElementById("bgMusic");

const musicBtn =
document.getElementById("musicBtn");

// Variables

let currentQuestion = 0;

let yesAnswers = 0;

// Loader

window.addEventListener("load",()=>{

  setTimeout(()=>{

    loader.classList.add("hide");

  },2000);

});

// Typing Effect

const titleText =
"هناك شيء أردت قوله منذ فترة";

let titleIndex = 0;

function typeEffect(){

  if(titleIndex < titleText.length){

    title.innerHTML +=
    titleText.charAt(titleIndex);

    titleIndex++;

    setTimeout(typeEffect,80);

  }

}

typeEffect();

// Show Question

function showQuestion(){

  questionText.innerText =
  questions[currentQuestion];

  counter.innerText =
  `السؤال ${currentQuestion + 1} / ${questions.length}`;

  progress.style.width =
  `${(currentQuestion / questions.length) * 100}%`;

}

showQuestion();

// Buttons

yesBtn.addEventListener("click",()=>{

  yesAnswers++;

  nextQuestion();

});

noBtn.addEventListener("click",()=>{

  nextQuestion();

});

function nextQuestion(){

  currentQuestion++;

  if(currentQuestion < questions.length){

    showQuestion();

  }else{

    showResult();

  }

}

// Result

function showResult(){

  questionContainer.style.display = "none";

  resultContainer.style.display = "block";

  const percentage =
  Math.round((yesAnswers / questions.length) * 100);

  resultPercent.innerText =
  `${percentage}%`;

  circle.style.background =
  `conic-gradient(
    #ff4fd8 ${percentage * 3.6}deg,
    rgba(255,255,255,0.1) 0deg
  )`;

  if(percentage >= 50){

    resultMessage.innerHTML =
    "ربما مازال هناك شيء جميل يستحق المحاولة من جديد";

    instagramLink.style.display =
    "inline-block";

  }else{

    resultMessage.innerHTML =
    "أعتذر... ربما أنتِ تستحقين شخصًا أفضل";

  }

}

// Music Toggle

let playing = true;

musicBtn.addEventListener("click",()=>{

  if(playing){

    music.pause();

    musicBtn.innerHTML =
    '<i class="fa-solid fa-volume-xmark"></i>';

    playing = false;

  }else{

    music.play();

    musicBtn.innerHTML =
    '<i class="fa-solid fa-volume-high"></i>';

    playing = true;

  }

});

// Particles

function createParticles(){

  const particles =
  document.getElementById("particles");

  for(let i=0;i<40;i++){

    const particle =
    document.createElement("span");

    particle.classList.add("particle");

    let size =
    Math.random() * 6 + 2;

    particle.style.width =
    `${size}px`;

    particle.style.height =
    `${size}px`;

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.animationDuration =
    Math.random() * 10 + 8 + "s";

    particles.appendChild(particle);

  }

}

createParticles();