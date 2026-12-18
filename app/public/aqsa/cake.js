const cakeNames = {
  strawberry: 'Strawberry Bliss',
  chocolate: 'Chocolate Dream',
  royal: 'Royal Velvet',
  floral: 'Floral Garden'
};
const cakeEmoji = { strawberry: '🍓', chocolate: '🍫', royal: '👑', floral: '🌸' };
const quotes = [
  'Yo Riddhima! The world got a little brighter when you showed up. 💗',
  'Ready to get older but 0% wiser? Please stay this wonderfully pagal. 😂',
  'You deserve soft days, loud laughs and the happiest surprises. ✨',
  'Happy Birthday, Bestie! More pyaar, more cake, more madness! 🎂',
  'Keep shining, keep growing and never stop being YOU. 🫶'
];

let selectedCake = 'strawberry';
let phase = 'select';
let quoteIndex = 0;
let sequenceTimers = [];

const $ = (id) => document.getElementById(id);
const selectorPage = $('selectorPage');
const experience = $('experience');
const bakingScreen = $('bakingScreen');
const finalScreen = $('finalScreen');
const cakeModel = $('cakeModel');
const phaseTitle = $('phaseTitle');
const phaseDescription = $('phaseDescription');
const instruction = $('instruction');
const phaseAction = $('phaseAction');
const countdown = $('countdown');
const quotePanel = $('quotePanel');
const quoteText = $('quoteText');
const quoteProgress = $('quoteProgress');
const cakeKnife = $('cakeKnife');
const cutSparks = $('cutSparks');

function clearSequence() {
  sequenceTimers.forEach(clearTimeout);
  sequenceTimers = [];
}
function later(fn, delay) {
  const timer = setTimeout(fn, delay);
  sequenceTimers.push(timer);
  return timer;
}
function selectCake(cakeId) {
  selectedCake = cakeId;
  document.querySelectorAll('.cake-option').forEach((button) => {
    const selected = button.dataset.cake === cakeId;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.querySelector('.choose-indicator').textContent = selected ? '✓ Selected' : 'Select this cake';
  });
  $('selectionText').innerHTML = `You picked: <strong>${cakeNames[cakeId]}</strong> ${cakeEmoji[cakeId]}`;
}
document.querySelectorAll('.cake-option').forEach((button) => {
  button.addEventListener('click', () => selectCake(button.dataset.cake));
});

function startBaking() {
  if (phase !== 'select') return;
  phase = 'baking';
  $('bakingName').textContent = `${cakeNames[selectedCake]} is getting ready!`;
  bakingScreen.classList.add('active');
  bakingScreen.setAttribute('aria-hidden', 'false');
  later(() => {
    bakingScreen.classList.remove('active');
    bakingScreen.setAttribute('aria-hidden', 'true');
    openCakeExperience();
  }, 1350);
}
function openCakeExperience() {
  phase = 'blow-intro';
  cakeModel.dataset.cake = selectedCake;
  cakeModel.classList.remove('extinguished', 'cut');
  cakeModel.style.animation = 'cakeAppear .8s cubic-bezier(.2,.8,.2,1) both';
  $('selectedPill').textContent = `${cakeEmoji[selectedCake]} ${cakeNames[selectedCake].toUpperCase()}`;
  experience.classList.add('active');
  experience.setAttribute('aria-hidden', 'false');
  phaseTitle.textContent = 'Your cake is ready!';
  phaseDescription.textContent = 'One special cake, for one very special bandariya.';
  instruction.textContent = 'Take a deep breath, close your eyes and make a wish. 🌟';
  phaseAction.hidden = false;
  phaseAction.textContent = '💨 Blow out the candles';
  phaseAction.onclick = handleBlow;
  $('phaseControls').hidden = false;
  countdown.hidden = true;
  quotePanel.hidden = true;
  cakeKnife.className = 'knife';
  cutSparks.classList.remove('active');
  $('candles').style.opacity = '1';
}
function handleBlow() {
  if (phase !== 'blow-intro') return;
  phase = 'blowing';
  phaseAction.disabled = true;
  phaseAction.textContent = '💨 Blowing...';
  cakeModel.classList.add('extinguished');
  phaseTitle.textContent = 'Wish sent to the stars!';
  phaseDescription.textContent = 'May every little wish find its way to you. 💗';
  instruction.textContent = 'The candles heard your wish. Hold on to it! ✨';
  if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  later(() => {
    phase = 'countdown';
    phaseTitle.textContent = 'And now...';
    phaseDescription.textContent = 'Time for the sweetest part!';
    instruction.textContent = 'Get ready to cut your birthday cake!';
    phaseAction.hidden = true;
    runCountdown();
  }, 1700);
}
function runCountdown() {
  const values = ['3', '2', '1'];
  let i = 0;
  const showNext = () => {
    if (i >= values.length) {
      countdown.hidden = true;
      revealKnife();
      return;
    }
    countdown.textContent = values[i++];
    countdown.hidden = false;
    countdown.style.animation = 'none';
    void countdown.offsetWidth;
    countdown.style.animation = '';
    later(showNext, 850);
  };
  showNext();
}
function revealKnife() {
  phase = 'knife-enter';
  phaseTitle.textContent = 'Ready, birthday girl?';
  phaseDescription.textContent = 'Your very own cake-cutting moment. 🎂';
  instruction.textContent = 'Tap the button and cut the cake! ✨';
  cakeKnife.classList.add('enter');
  phaseAction.hidden = false;
  phaseAction.disabled = false;
  phaseAction.textContent = '🔪 Cut the cake!';
  phaseAction.onclick = handleCut;
}
function handleCut() {
  if (phase !== 'knife-enter') return;
  phase = 'cutting';
  phaseAction.disabled = true;
  phaseAction.hidden = true;
  instruction.textContent = 'A little slice of happiness coming right up... 🍰';
  cakeKnife.classList.remove('enter');
  cakeKnife.classList.add('slice');
  cakeModel.classList.add('cut');
  cutSparks.classList.add('active');
  if (navigator.vibrate) navigator.vibrate([80, 50, 160]);
  later(() => {
    phase = 'quotes';
    cakeKnife.classList.remove('slice');
    phaseTitle.textContent = 'YAYYY! Cake time, Bandariya! 🎉';
    phaseDescription.textContent = 'A few little wishes, served with extra frosting.';
    $('phaseControls').hidden = true;
    quotePanel.hidden = false;
    quoteIndex = 0;
    showQuote();
  }, 1250);
}
function showQuote() {
  quoteText.textContent = quotes[quoteIndex];
  quoteProgress.textContent = `${quoteIndex + 1} OF ${quotes.length}`;
  $('nextQuote').textContent = quoteIndex === quotes.length - 1 ? 'Finish the celebration 💗' : 'Next little wish ♡';
}
$('nextQuote').addEventListener('click', () => {
  if (phase !== 'quotes') return;
  if (quoteIndex < quotes.length - 1) {
    quoteIndex += 1;
    showQuote();
  } else {
    finishCakeExperience();
  }
});
function finishCakeExperience() {
  phase = 'complete';
  experience.classList.remove('active');
  experience.setAttribute('aria-hidden', 'true');
  finalScreen.classList.add('active');
  finalScreen.setAttribute('aria-hidden', 'false');
}
function closeExperience() {
  if (phase === 'select' || phase === 'complete') return;
  clearSequence();
  experience.classList.remove('active');
  experience.setAttribute('aria-hidden', 'true');
  bakingScreen.classList.remove('active');
  bakingScreen.setAttribute('aria-hidden', 'true');
  phase = 'select';
}
function replayCake() {
  clearSequence();
  finalScreen.classList.remove('active');
  finalScreen.setAttribute('aria-hidden', 'true');
  phase = 'select';
  cakeModel.classList.remove('extinguished', 'cut');
  cakeModel.style.animation = '';
  phaseAction.disabled = false;
  phaseAction.hidden = false;
  $('phaseControls').hidden = false;
  quotePanel.hidden = true;
  countdown.hidden = true;
  selectCake('strawberry');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$('startBaking').addEventListener('click', startBaking);
$('closeExperience').addEventListener('click', closeExperience);
$('replayCake').addEventListener('click', replayCake);
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeExperience();
});


/* Riddhima's grand finale: fireworks + synthesized Happy Birthday melody */
const partyScreen = document.getElementById('partyScreen');
const fireworksLayer = document.getElementById('fireworksLayer');
const letsCelebrateButton = document.getElementById('letsCelebrate');
const musicToggle = document.getElementById('musicToggle');
let fireworkTimer = null;
let musicContext = null;
let musicPlaying = false;
let musicTimeouts = [];

function launchFirework(x, y) {
  if (!fireworksLayer) return;
  const burst = document.createElement('div');
  burst.className = 'firework-burst';
  burst.style.left = `${x}px`;
  burst.style.top = `${y}px`;
  const colors = ['#ff8fc7','#ffd166','#a997ff','#8ce8ff','#ffffff','#ffad76','#b9f7d0'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const count = 30 + Math.floor(Math.random() * 20);
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('i');
    const angle = (360 / count) * i + Math.random() * 8;
    particle.style.setProperty('--angle', `${angle}deg`);
    particle.style.setProperty('--distance', `${65 + Math.random() * 125}px`);
    particle.style.setProperty('--duration', `${.8 + Math.random() * .65}s`);
    particle.style.setProperty('--dot', `${3 + Math.random() * 3}px`);
    particle.style.setProperty('--fire', color);
    burst.appendChild(particle);
  }
  fireworksLayer.appendChild(burst);
  setTimeout(() => burst.remove(), 1700);
}
function randomFirework() {
  const w = window.innerWidth, h = window.innerHeight;
  launchFirework(80 + Math.random() * (w - 160), 65 + Math.random() * (h * .62));
}
function startParty() {
  if (!partyScreen) return;
  partyScreen.classList.add('active');
  partyScreen.setAttribute('aria-hidden', 'false');
  for (let i = 0; i < 7; i++) {
    setTimeout(() => randomFirework(), i * 230);
  }
  clearInterval(fireworkTimer);
  fireworkTimer = setInterval(randomFirework, 650);
  // A short opening volley of party-popper bursts
  setTimeout(() => launchFirework(window.innerWidth * .18, window.innerHeight * .72), 250);
  setTimeout(() => launchFirework(window.innerWidth * .82, window.innerHeight * .72), 500);
}
function stopParty() {
  if (!partyScreen) return;
  partyScreen.classList.remove('active');
  partyScreen.setAttribute('aria-hidden', 'true');
  clearInterval(fireworkTimer);
  stopBirthdayMusic();
}
if (letsCelebrateButton) letsCelebrateButton.addEventListener('click', startParty);
document.getElementById('partyClose')?.addEventListener('click', stopParty);
partyScreen?.addEventListener('click', (event) => {
  if (event.target.closest('button')) return;
  launchFirework(event.clientX, event.clientY);
});

function stopBirthdayMusic() {
  musicPlaying = false;
  musicTimeouts.forEach(clearTimeout);
  musicTimeouts = [];
  if (musicContext) {
    musicContext.close().catch(() => {});
    musicContext = null;
  }
  if (musicToggle) musicToggle.textContent = '♫ Play birthday song';
}
function playHappyBirthday() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (musicContext) musicContext.close().catch(() => {});
  musicContext = new AudioCtx();
  const ctx = musicContext;
  const tempo = 0.38;
  const melody = [
    [392, .75], [392, .25], [440, 1], [392, 1], [523.25, 1], [493.88, 2],
    [392, .75], [392, .25], [440, 1], [392, 1], [587.33, 1], [523.25, 2],
    [392, .75], [392, .25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440, 2],
    [698.46, .75], [698.46, .25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2]
  ];
  let t = ctx.currentTime + .12;
  melody.forEach(([frequency, beats]) => {
    const duration = beats * tempo;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.exponentialRampToValueAtTime(.12, t + .025);
    gain.gain.setTargetAtTime(.0001, t + duration * .78, .06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration);
    t += duration;
  });
  // Warm chord underneath, softly supporting the familiar birthday melody
  const chordNotes = [196, 246.94, 293.66];
  chordNotes.forEach((frequency) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'triangle'; osc.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(.018, ctx.currentTime + .3);
    gain.gain.linearRampToValueAtTime(.0001, t);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(t);
  });
  musicTimeouts.push(setTimeout(() => {
    if (musicPlaying && musicToggle) musicToggle.textContent = '♫ Play birthday song again';
  }, (t - ctx.currentTime) * 1000 + 300));
}
musicToggle?.addEventListener('click', () => {
  if (musicPlaying) {
    stopBirthdayMusic();
    return;
  }
  musicPlaying = true;
  musicToggle.textContent = '♫ Birthday song playing… (tap to stop)';
  playHappyBirthday();
});
