const towers=document.querySelectorAll('.tower');
let diskCount=4,selected=null,moves=0,seconds=0,timer;

const colors=["#ef4444","#f97316","#eab308","#22c55e",
"#3b82f6","#8b5cf6","#ec4899","#14b8a6","#6366f1","#10b981"];

function startApp(){
  document.getElementById("landing").style.display="none";
  document.getElementById("gameSection").style.display="block";
  startGame();
}

function startTimer(){
  clearInterval(timer);
  seconds=0;
  document.getElementById("time").innerText=0;
  timer=setInterval(()=>{
    seconds++;
    document.getElementById("time").innerText=seconds;
  },1000);
}

function createDisks(){
  const firstTower=document.getElementById("tower1");
  for(let i=diskCount;i>=1;i--){
    const disk=document.createElement("div");
    disk.classList.add("disk");
    disk.style.width=(i*18)+"px";
    disk.style.backgroundColor=colors[(i-1)%10];
    disk.dataset.size=i;
    firstTower.appendChild(disk);
  }
}

function startGame(){
  diskCount=Math.min(Math.max(
    parseInt(document.getElementById("diskInput").value),3),10);

  towers.forEach(t=>t.querySelectorAll(".disk").forEach(d=>d.remove()));
  moves=0;
  document.getElementById("moves").innerText=0;
  document.getElementById("message").innerText="";
  selected=null;
  createDisks();
  startTimer();
  loadBestScore();
}

function updateMoves(){
  moves++;
  document.getElementById("moves").innerText=moves;
}

function checkWin(){
  if(document.getElementById("tower3")
    .querySelectorAll(".disk").length===diskCount){
    clearInterval(timer);
    document.getElementById("message").innerText=
      `🏆 Completed in ${moves} moves & ${seconds}s`;
    saveBestScore();
    launchConfetti();
  }
}

/* SCORE */
function saveBestScore(){
  let best=localStorage.getItem("mindstackBest");
  let currentScore=moves+seconds;
  if(!best||currentScore<best){
    localStorage.setItem("mindstackBest",currentScore);
    document.getElementById("bestScore").innerText=currentScore;
  }
}

function loadBestScore(){
  let best=localStorage.getItem("mindstackBest");
  document.getElementById("bestScore").innerText=best||"--";
}

/* GAME LOGIC */
towers.forEach(tower=>{
  tower.addEventListener("click",()=>{
    const disks=tower.querySelectorAll(".disk");
    const topDisk=disks[disks.length-1];

    if(!selected && topDisk){
      selected=topDisk;
      selected.classList.add("selected");
    }
    else if(selected){
      if(!topDisk||parseInt(selected.dataset.size)
        <parseInt(topDisk.dataset.size)){
        selected.classList.remove("selected");
        tower.appendChild(selected);
        selected=null;
        updateMoves();
        checkWin();
      }else{
        selected.classList.remove("selected");
        selected=null;
      }
    }
  });
});

/* CONFETTI */
const canvas=document.getElementById("confettiCanvas");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let confetti=[];

function launchConfetti(){
  confetti=[];
  for(let i=0;i<150;i++){
    confetti.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height-500,
      r:Math.random()*6+4,
      d:Math.random()*150,
      color:`hsl(${Math.random()*360},100%,50%)`
    });
  }
  animateConfetti();
}

function animateConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confetti.forEach(p=>{
    p.y+=3;
    ctx.fillStyle=p.color;
    ctx.fillRect(p.x,p.y,p.r,p.r);
  });
  requestAnimationFrame(animateConfetti);
}

/* PWA */
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("service-worker.js");
}