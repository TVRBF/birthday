gsap.registerPlugin(ScrollTrigger);

const starsC=document.getElementById('stars');
const heartsC=document.getElementById('hearts');
const smokeC=document.getElementById('smoke');
const sctx=starsC.getContext('2d');
const hctx=heartsC.getContext('2d');
const smctx=smokeC.getContext('2d');

let stars=Array.from({length:80},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+0.5}));
let heartsArr=Array.from({length:20},()=>({x:Math.random()*innerWidth,y:innerHeight+Math.random()*300,s:Math.random()*0.6+0.4}));
let smokeParticles=[];

function resize(){[starsC,heartsC,smokeC].forEach(c=>{c.width=innerWidth;c.height=innerHeight;});}
window.onresize=resize;

function drawStars(){sctx.clearRect(0,0,innerWidth,innerHeight);sctx.fillStyle="white";stars.forEach(s=>{sctx.beginPath();sctx.arc(s.x,s.y,s.r,0,Math.PI*2);sctx.fill();});requestAnimationFrame(drawStars);}
function drawHearts(){hctx.clearRect(0,0,innerWidth,innerHeight);hctx.fillStyle="rgba(255,150,200,0.5)";hctx.font="20px Arial";heartsArr.forEach(h=>{h.y-=h.s;if(h.y<-20)h.y=innerHeight+50;hctx.fillText("❤",h.x,h.y);});requestAnimationFrame(drawHearts);}
function createSmoke(x,y){for(let i=0;i<50;i++){smokeParticles.push({x:x,y:y,r:Math.random()*40+20,alpha:0.3+Math.random()*0.3,vx:Math.random()*2-1,vy:Math.random()*-2-1});}}
function drawSmoke(){smctx.clearRect(0,0,innerWidth,innerHeight);for(let i=smokeParticles.length-1;i>=0;i--){let p=smokeParticles[i];smctx.beginPath();smctx.fillStyle=`rgba(255,120,180,${p.alpha})`;smctx.arc(p.x,p.y,p.r,0,Math.PI*2);smctx.fill();p.x+=p.vx;p.y+=p.vy;p.alpha-=0.004;if(p.alpha<=0)smokeParticles.splice(i,1);}requestAnimationFrame(drawSmoke);}

resize();drawStars();drawHearts();drawSmoke();

const music=document.getElementById('music');document.getElementById('mute').onclick=()=>{if(music.paused){music.play().catch(()=>{});}else{music.pause();}};

function showPanel(id){document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');}

document.getElementById('enterTorch').onclick=e=>{const rect=e.target.getBoundingClientRect();createSmoke(rect.left+rect.width/2,rect.top+rect.height/2);music.play().catch(()=>{});gsap.to(".dark",{opacity:0,duration:2});setTimeout(()=>{showPanel('birthday');typeBirthday();},1800);}

const text="Happy Birthday ❤️"; const target=document.getElementById('birthdayText');let char=0;
function typeBirthday(){target.textContent="";char=0;const timer=setInterval(()=>{target.textContent+=text[char++];if(char===text.length){clearInterval(timer);gsap.to(".subtext",{opacity:1,delay:0.5});}},120);}

document.querySelector('#birthday .continue').onclick=()=>{showPanel('story');animateStoryLines();}
document.querySelector('#story .continue').onclick=()=>{showPanel('memories');rotateCarousel();}
document.querySelector('#memories .continue').onclick=()=>{showPanel('journey');}

function animateStoryLines(){const lines=document.querySelectorAll('#story .line');lines.forEach((line,i)=>{gsap.fromTo(line,{opacity:0,y:20},{opacity:1,y:0,duration:1,delay:i*0.8});});}

function rotateCarousel(){const carousel=document.getElementById('carousel');const cards=carousel.querySelectorAll('.card');const radius=innerWidth<768?200:350;let angle=0;function updateCards(){const total=cards.length;cards.forEach((card,i)=>{const theta=(i/total)*(2*Math.PI)+angle;const x=Math.sin(theta)*radius;const z=Math.cos(theta)*radius-radius;card.style.transform=`translateX(${x}px) translateZ(${z}px)`;card.style.zIndex=Math.floor(-z);});}gsap.to({}, {duration:10,repeat:-1,onUpdate:()=>{angle+=0.002;updateCards();}});cards.forEach(card=>{card.onclick=()=>card.classList.toggle('flipped');});updateCards();}

// Journey heart interaction
const journeyHeart=document.getElementById('journeyHeart');
const journeyMsg=document.getElementById('journeyMessage');
const journeyContinue=document.getElementById('journeyContinue');
journeyHeart.onclick=()=>{journeyMsg.style.opacity=1;journeyContinue.disabled=false;if(navigator.vibrate){navigator.vibrate(50);}}
journeyContinue.onclick=()=>{showPanel('surprise');}

// Surprise gift animation
const giftBox=document.getElementById('giftBox');
const letter=document.getElementById('letter');
const surpriseContinue=document.getElementById('surpriseContinue');
giftBox.onclick=()=>{
  gsap.to(giftBox,{scale:1.5,rotation:360,duration:1.2,ease:"power2.out"});
  gsap.to(letter,{opacity:1,duration:1.5,delay:1});
  surpriseContinue.disabled=false;
  if(navigator.vibrate){navigator.vibrate(100);}
}
surpriseContinue.onclick=()=>{showPanel('finale');startFireworks();gsap.to("#finalText",{opacity:1,scale:1,duration:2,delay:0.5});}

// Finale fireworks
function startFireworks(){
  const canvas=document.querySelector('.fireworks');
  const ctx=canvas.getContext('2d');
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
  const particles=[];
  for(let i=0;i<150;i++){particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*3+1,dx:(Math.random()-0.5)*5,dy:(Math.random()-0.5)*5,color:`hsl(${Math.random()*360},100%,50%)`});}
  function animate(){ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fillRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.x+=p.dx;p.y+=p.dy;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();});requestAnimationFrame(animate);}
  animate();
}

// Replay
document.getElementById('replayFinale').onclick=()=>{showPanel('entry');music.currentTime=0;music.play().catch(()=>{});}
