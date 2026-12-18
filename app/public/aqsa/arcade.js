const monkey = document.getElementById('clawAssembly');
const windowEl = document.getElementById('machineWindow');
const prizes = [...document.querySelectorAll('.prize')];
const grabBtn = document.getElementById('grabBtn');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');
const modal = document.getElementById('giftModal');
const winScreen = document.getElementById('winScreen');
const collectedCount = document.getElementById('collectedCount');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const machineMessage = document.getElementById('machineMessage');
const outputStatus = document.getElementById('outputStatus');
const flyingStage = document.getElementById('flyingCardStage');
const flyingCard = document.getElementById('flyingMessageCard');

const surprises = [
  {emoji:'🎁',title:'A tiny reminder',message:'Tu jitni pagal hai na, utni hi special bhi hai. Never change, Bandariya 💛'},
  {emoji:'🎁',title:'Certified cutie',message:'Official certificate: sabse cute headache ka award goes to YOU.'},
  {emoji:'🎁',title:'A little appreciation',message:'Tu un logon mein se hai jinke saath memories banane ke liye kisi special reason ki zarurat nahi padti.'},
  {emoji:'🎁',title:'Birthday calories',message:'May your life be full of unexpected happiness, crazy adventures and people who love your madness'},
  {emoji:'🌟',title:'Your little wish',message:'I hope this year brings you the kind of happiness you truly deserve. Keep shining! ✨'},
  {emoji:'🎁',title:'The bestie jackpot',message:'6+ years and counting.  my bakwaas is already activated. Lots of pyaar, bestie! 💛'}
];
const SAVED_CARDS_KEY = 'riddhima-arcade-saved-cards-v1';
let savedCards = [];
try {
  savedCards = JSON.parse(localStorage.getItem(SAVED_CARDS_KEY) || '[]');
  if (!Array.isArray(savedCards)) savedCards = [];
} catch (_) { savedCards = []; }

function persistSavedCards() {
  try { localStorage.setItem(SAVED_CARDS_KEY, JSON.stringify(savedCards)); } catch (_) {}
}
function renderSavedCards() {
  const list = document.getElementById('savedCardList');
  const count = document.getElementById('savedCount');
  if (!list || !count) return;
  count.textContent = savedCards.length;
  list.innerHTML = '';
  if (!savedCards.length) {
    const empty = document.createElement('div');
    empty.className = 'saved-empty';
    empty.textContent = 'Your collected cards will appear here ✨';
    list.appendChild(empty);
    return;
  }
  savedCards.forEach((card, position) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'saved-card-row';
    button.dataset.savedIndex = String(position);
    const emoji = document.createElement('span');
    emoji.className = 'saved-emoji';
    emoji.textContent = card.emoji || '💌';
    const copy = document.createElement('span');
    copy.className = 'saved-copy';
    const title = document.createElement('strong');
    title.textContent = card.title || 'Birthday surprise';
    const hint = document.createElement('small');
    hint.textContent = 'Tap to read again ↗';
    copy.append(title, hint);
    button.append(emoji, copy);
    list.appendChild(button);
  });
}
function reopenSavedCard(position) {
  const card = savedCards[position];
  if (!card) return;
  document.getElementById('giftEmoji').textContent = card.emoji || '💌';
  document.getElementById('giftTitle').textContent = card.title || 'A little surprise';
  document.getElementById('giftMessage').textContent = card.message || '';
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
}
document.getElementById('savedCardList').addEventListener('click', event => {
  const button = event.target.closest('[data-saved-index]');
  if (button) reopenSavedCard(Number(button.dataset.savedIndex));
});

let monkeyX = 50;
let busy = false;
let collected = new Set();
let currentPrize = null;
let moveInterval = null;
let cardTimer = null;

function setMonkeyPosition() {
  monkey.style.left = `${monkeyX}%`;
}
function moveMonkey(direction) {
  if (busy || modal.classList.contains('show') || winScreen.classList.contains('show') || flyingStage.classList.contains('show')) return;
const maxMonkeyX = window.innerWidth <= 650 ? 70 : 92;
monkeyX = Math.max(8, Math.min(maxMonkeyX, monkeyX + direction * 5));
  setMonkeyPosition();
}
function prizeCenter(prize) {
  const r = prize.getBoundingClientRect();
  const wr = windowEl.getBoundingClientRect();
  return ((r.left + r.width / 2 - wr.left) / wr.width) * 100;
}
function updateProgress() {
  const count = collected.size;
  collectedCount.textContent = count;
  progressBar.style.width = `${count / 6 * 100}%`;
  progressText.textContent = count === 6 ? 'All gifts collected. You did it!' : `${count} gifts collected. ${6-count} more surprise${6-count===1?'':'s'} waiting!`;
}
function showFlyingCard(index) {
  const gift = surprises[index];
  if (!savedCards.some(card => card.index === index)) {
    savedCards.push({ index, emoji: gift.emoji, title: gift.title, message: gift.message });
    persistSavedCards();
    renderSavedCards();
  }
  document.getElementById('flyingCardEmoji').textContent = gift.emoji;
  document.getElementById('flyingCardTitle').textContent = gift.title;
  document.getElementById('flyingCardMessage').textContent = gift.message;
  flyingStage.classList.remove('hold');
  flyingStage.classList.add('show');
  flyingStage.setAttribute('aria-hidden','false');
  outputStatus.textContent = 'CARD READY!';
  clearTimeout(cardTimer);
  cardTimer = setTimeout(() => {
    flyingStage.classList.add('hold');
    setTimeout(() => {
      flyingStage.classList.remove('show','hold');
      flyingStage.setAttribute('aria-hidden','true');
      finishDelivery();
    }, 2600);
  }, 850);
}
function finishDelivery() {
  monkey.classList.remove('picking','to-output','returning','reaching','grabbing','lifting');
  monkey.style.top = '18px';
  monkey.style.left = '50%';
  document.getElementById('monkeyCarry').textContent = '🎁';
  busy = false;
  if (collected.size === 6) {
    machineMessage.textContent = 'ALL GIFTS DELIVERED! 💗';
    setTimeout(() => {
      winScreen.classList.add('show');
      winScreen.setAttribute('aria-hidden','false');
    }, 450);
  } else {
    machineMessage.textContent = 'Nice work! Pick another gift, birthday girl!';
    outputStatus.textContent = 'READY FOR NEXT GIFT';
    grabBtn.disabled = false;
    leftBtn.disabled = false;
    rightBtn.disabled = false;
  }
}
function grabGift() {
  if (busy || collected.size === 6 || flyingStage.classList.contains('show')) return;
  busy = true;
  grabBtn.disabled = true;
  leftBtn.disabled = true;
  rightBtn.disabled = true;
  machineMessage.textContent = 'Bandar is climbing down… 🐒';
  outputStatus.textContent = 'WAITING FOR GIFT…';

  const available = prizes.filter(p => !collected.has(Number(p.dataset.prize)));
  const target = available.sort((a,b) => Math.abs(prizeCenter(a)-monkeyX)-Math.abs(prizeCenter(b)-monkeyX))[0];
  const distance = target ? Math.abs(prizeCenter(target)-monkeyX) : 100;

  // The monkey descends toward the floor, bends forward and reaches for the prize.
  const prizeRect = target ? target.getBoundingClientRect() : null;
  const windowRect = windowEl.getBoundingClientRect();
  const monkeyBodyReach = window.innerWidth >= 1100 ? 112 : 90;
  const descendTop = prizeRect
    ? Math.max(95, Math.min(windowRect.height - 155, prizeRect.top - windowRect.top - monkeyBodyReach))
    : 120;
  monkey.style.top = `${descendTop}px`;
  monkey.classList.add('reaching');
  setTimeout(() => {
    if (!target || distance >= 12) {
      machineMessage.textContent = 'Oops! Move me above a gift first! 🙈';
      monkey.classList.remove('reaching');
      monkey.style.top = '18px';
      setTimeout(() => {
        busy = false;
        grabBtn.disabled = leftBtn.disabled = rightBtn.disabled = false;
      }, 650);
      return;
    }

    const index = Number(target.dataset.prize);
    currentPrize = index;
    machineMessage.textContent = 'Gotcha! Bandar is grabbing it…';
    monkey.classList.add('grabbing');
    target.classList.add('collected');
    document.getElementById('monkeyCarry').textContent = surprises[index].emoji;

    setTimeout(() => {
      collected.add(index);
      updateProgress();
      monkey.classList.remove('grabbing','reaching');
      monkey.classList.add('picking','lifting');
      machineMessage.textContent = 'Gift secured! Taking it to the card printer… 🎁';

      // Lift the gift clear of the floor, then travel to the printer outside the cabinet.
      setTimeout(() => {
        monkey.style.top = '18px';
        monkey.style.left = 'calc(100% - 50px)';
        monkey.classList.remove('lifting');
        monkey.classList.add('to-output');
        outputStatus.textContent = 'GIFT RECEIVED…';
        const outputUnit = document.querySelector('.output-unit');
        outputUnit.classList.add('receiving');

        setTimeout(() => {
          // Place the gift in the exterior chute; then eject the large message card.
          monkey.classList.remove('picking','to-output');
          monkey.classList.add('returning');
          outputStatus.textContent = 'PRINTING YOUR CARD…';
          showFlyingCard(index);
          setTimeout(() => outputUnit.classList.remove('receiving'), 900);
        }, 1050);
      }, 650);
    }, 520);
  }, 780);
}
function closeGift() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
}
leftBtn.addEventListener('click', () => moveMonkey(-1));
rightBtn.addEventListener('click', () => moveMonkey(1));
grabBtn.addEventListener('click', grabGift);
document.getElementById('closeGift').addEventListener('click', closeGift);
document.getElementById('continueBtn').addEventListener('click', closeGift);
document.getElementById('resetBtn').addEventListener('click', () => {
  collected.clear();
  prizes.forEach(p => p.classList.remove('collected'));
  monkeyX = 50;
  setMonkeyPosition();
  monkey.style.top = '18px';
  monkey.classList.remove('picking','to-output','returning','reaching','grabbing','lifting');
  monkey.style.left = '50%';
  document.getElementById('monkeyCarry').textContent = '🎁';
  flyingStage.classList.remove('show','hold');
  flyingStage.setAttribute('aria-hidden','true');
  updateProgress();
  machineMessage.textContent = 'Fresh start! Pick your first gift!';
  outputStatus.textContent = 'WAITING FOR YOUR GIFT…';
  document.querySelector('.output-unit').classList.remove('receiving');
  grabBtn.disabled = leftBtn.disabled = rightBtn.disabled = false;
  winScreen.classList.remove('show');
  winScreen.setAttribute('aria-hidden','true');
});
window.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); moveMonkey(-1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); moveMonkey(1); }
  if (e.code === 'Space' && !e.repeat) { e.preventDefault(); grabGift(); }
  if (e.key === 'Escape' && modal.classList.contains('show')) closeGift();
});
function bindHold(button, direction) {
  button.addEventListener('pointerdown', e => {
    e.preventDefault();
    moveMonkey(direction);
    moveInterval = setInterval(() => moveMonkey(direction), 130);
  });
  ['pointerup','pointerleave','pointercancel'].forEach(type => button.addEventListener(type, () => clearInterval(moveInterval)));
}
bindHold(leftBtn,-1);
bindHold(rightBtn,1);
setMonkeyPosition();
updateProgress();
renderSavedCards();
