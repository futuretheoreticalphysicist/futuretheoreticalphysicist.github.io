const patch = document.querySelector('#mushroom-patch');
const scoreDisplay = document.querySelector('#score');
const timeDisplay = document.querySelector('#time');
const overlay = document.querySelector('#game-overlay');
const startButton = document.querySelector('#start-game');
const overlayTitle = document.querySelector('#overlay-title');
const overlayText = document.querySelector('#overlay-text');
const gameStatus = document.querySelector('#game-status');

if (patch && scoreDisplay && timeDisplay && overlay && startButton && overlayTitle && overlayText && gameStatus) {
  const mushroomCount = 12;
  const mushroomPositions = [
    [13, 48], [38, 48], [62, 48], [87, 48],
    [13, 66], [38, 66], [62, 66], [87, 66],
    [13, 84], [38, 84], [62, 84], [87, 84]
  ];
  let score = 0;
  let secondsLeft = 30;
  let countdown;
  let active = false;

  const mushroomArt = '<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M20 30h9l3 20c.2 1.4-.8 2.5-2.2 2.5h-11c-1.4 0-2.4-1.2-2.2-2.6L20 30Z" fill="#d2d6ae"/><path d="M6 29c0-11.2 8.2-20.2 18.3-20.2S42.5 17.8 42.5 29c0 2-1.6 3.6-3.6 3.6H9.6C7.6 32.6 6 31 6 29Z" fill="#84986e" stroke="#c6d39e" stroke-width="1.5"/><circle cx="17" cy="21" r="2" fill="#d6dfb4"/><circle cx="29" cy="15" r="1.6" fill="#d6dfb4"/><circle cx="34" cy="25" r="2" fill="#d6dfb4"/></svg>';

  function makeMushroom(index) {
    const mushroom = document.createElement('button');
    const [left, top] = mushroomPositions[index];
    mushroom.className = 'mushroom';
    mushroom.type = 'button';
    mushroom.style.left = `${left}%`;
    mushroom.style.top = `${top}%`;
    mushroom.style.animationDelay = `${(index % 4) * 0.3}s`;
    mushroom.setAttribute('aria-label', `Collect glowing mushroom ${index + 1}`);
    mushroom.innerHTML = mushroomArt;
    mushroom.addEventListener('click', () => {
      if (!active || mushroom.classList.contains('collected')) return;
      const audioReady = typeof window.resumeForestAudioContext === 'function'
        ? window.resumeForestAudioContext()
        : null;
      if (typeof window.playMushroomPickup === 'function') window.playMushroomPickup(audioReady);
      score += 1;
      scoreDisplay.textContent = String(score).padStart(2, '0');
      gameStatus.textContent = score === 1 ? 'A spore found. Keep wandering.' : `${score} spores gathered. The forest is glowing.`;
      mushroom.classList.add('collected');
      window.setTimeout(() => {
        if (active) mushroom.remove();
      }, 280);
    });
    patch.append(mushroom);
  }

  function finishGame() {
    active = false;
    window.clearInterval(countdown);
    patch.replaceChildren();
    overlay.classList.remove('is-hidden');
    overlayTitle.textContent = 'The forest says goodnight.';
    overlayText.textContent = `You gathered ${score} ${score === 1 ? 'spore' : 'spores'}. Thanks for wandering.`;
    startButton.innerHTML = 'Wander again <span aria-hidden="true">→</span>';
    gameStatus.textContent = `A lovely little haul: ${score} ${score === 1 ? 'spore' : 'spores'}.`;
  }

  function startGame() {
    score = 0;
    secondsLeft = 30;
    active = true;
    scoreDisplay.textContent = '00';
    timeDisplay.textContent = String(secondsLeft);
    patch.replaceChildren();
    for (let index = 0; index < mushroomCount; index += 1) makeMushroom(index);
    overlay.classList.add('is-hidden');
    gameStatus.textContent = 'The mushrooms are glowing. Go find them!';
    window.clearInterval(countdown);
    countdown = window.setInterval(() => {
      secondsLeft -= 1;
      timeDisplay.textContent = String(secondsLeft);
      if (secondsLeft <= 0) finishGame();
    }, 1000);
  }

  startButton.addEventListener('click', () => {
    if (typeof window.resumeForestAudioContext === 'function') window.resumeForestAudioContext();
    startGame();
  });
}
