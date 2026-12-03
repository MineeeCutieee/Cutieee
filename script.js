const screens = [...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
const audio=document.getElementById('bgMusic'), musicToggle=document.getElementById('musicToggle');
let playing=false;
async function startMusic(){try{await audio.play();playing=true;musicToggle.querySelector('span').textContent='Music on';}catch(e){musicToggle.querySelector('span').textContent='Tap for music';}}
function updateMusic(){if(playing){audio.pause();playing=false;musicToggle.querySelector('span').textContent='Music off';}else{startMusic();}}
document.getElementById('openBtn').addEventListener('click',()=>{startMusic();show('apology');});
musicToggle.addEventListener('click',updateMusic);
document.getElementById('continueBtn').addEventListener('click',()=>show('question'));
document.getElementById('yesBtn').addEventListener('click',()=>{show('finale');makeConfetti();});
document.getElementById('laterBtn').addEventListener('click',()=>{document.getElementById('response').textContent='Of course. Take all the time you need. ❤️';});
document.getElementById('replayBtn').addEventListener('click',()=>show('welcome'));
function makeConfetti(){for(let i=0;i<34;i++){const p=document.createElement('span');p.className='petal';p.textContent=['♥','✦','♡'][Math.floor(Math.random()*3)];p.style.left=Math.random()*100+'vw';p.style.animationDuration=(4+Math.random()*5)+'s';p.style.fontSize=(10+Math.random()*16)+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),9500);}}
setInterval(()=>{const p=document.createElement('span');p.className='petal';p.textContent=Math.random()>.5?'♡':'✦';p.style.left=Math.random()*100+'vw';p.style.animationDuration=(9+Math.random()*8)+'s';p.style.fontSize=(10+Math.random()*12)+'px';document.body.appendChild(p);setTimeout(()=>p.remove(),18000);},1100);
