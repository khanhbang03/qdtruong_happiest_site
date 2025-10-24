// Simple interactive logic + confetti
const checkboxes = Array.from(document.querySelectorAll('.habits input[type="checkbox"]'));
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const message = document.getElementById('message');
const celebrateBtn = document.getElementById('celebrateBtn');
const resetBtn = document.getElementById('resetBtn');

function updateProgress(){
  let total = 0, earned = 0;
  checkboxes.forEach(cb=>{
    total += Number(cb.dataset.point || 0);
    if(cb.checked) earned += Number(cb.dataset.point || 0);
  });
  const pct = total ? Math.round((earned/total)*100) : 0;
  progressBar.style.setProperty('--pct', pct + '%');
  progressBar.querySelector('::after');
  progressBar.style.background = `linear-gradient(90deg,#e6f7ff,#dff3ff)`;
  // update pseudo width via style element
  progressBar.style.setProperty('background-position', '0 0');
  progressBar.style.setProperty('--w', pct + '%');
  // set after via transform using CSS variable by setting inline style on ::after is not possible, so instead we animate by setting a child
  progressBar.querySelector('#progressText')?.remove();
  const span = document.createElement('span');
  span.id = 'progressText';
  span.style.position = 'relative';
  span.style.zIndex = 1;
  span.style.display = 'block';
  span.style.textAlign = 'center';
  span.style.fontWeight = 700;
  span.style.paddingTop = '6px';
  span.textContent = pct + '%';
  progressBar.innerHTML = '';
  progressBar.appendChild(span);
  // create fill element
  let fill = document.createElement('div');
  fill.style.position = 'absolute';
  fill.style.left = 0;
  fill.style.top = 0;
  fill.style.height = '100%';
  fill.style.width = pct + '%';
  fill.style.background = 'linear-gradient(90deg,#ffd37a,#ffd37a33)';
  fill.style.transition = 'width 600ms cubic-bezier(.22,.9,.16,1)';
  progressBar.appendChild(fill);
}

checkboxes.forEach(cb=>{
  cb.addEventListener('change', updateProgress);
});

celebrateBtn.addEventListener('click', ()=>{
  updateProgress();
  const pct = Number(document.getElementById('progressText').textContent.replace('%','')) || 0;
  if(pct >= 100){
    showMessage("Hoàn thành tuyệt vời! Trường sướng phát khóc 😭🎉");
    launchConfetti();
    playCheer();
  } else {
    showMessage("Đã tiến bộ — tiếp tục nữa là Trường sẽ sướng phát khóc! ✨");
  }
});

resetBtn.addEventListener('click', ()=>{
  checkboxes.forEach(cb=>cb.checked=false);
  updateProgress();
  message.textContent = '';
});

// small helpers
function showMessage(txt){
  message.textContent = txt;
}

// very small confetti implementation
function launchConfetti(){
  const canvas = document.getElementById('confetti-canvas');
  if(!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const particles = [];
  for(let i=0;i<160;i++){
    particles.push({
      x: Math.random()*canvas.width,
      y: Math.random()*-canvas.height,
      w: 6 + Math.random()*10,
      h: 8 + Math.random()*12,
      vx: -2 + Math.random()*4,
      vy: 2 + Math.random()*6,
      r: Math.random()*360,
      rgba: `hsla(${Math.floor(Math.random()*360)},70%,55%,1)`
    });
  }
  let t=0;
  function draw(){
    t++;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.r * Math.PI/180);
      ctx.fillStyle = p.rgba;
      ctx.fillRect(0,0,p.w,p.h);
      ctx.restore();
    });
    if(t<240) requestAnimationFrame(draw);
    else ctx.clearRect(0,0,canvas.width,canvas.height);
  }
  draw();
}

function playCheer(){
  const audio = new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=");
  // tiny silent sound placeholder to avoid autoplay block; actual sound can be added by user.
  audio.play().catch(()=>{});
}

// initialize
updateProgress();
