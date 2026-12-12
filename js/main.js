const navigationToggle = document.querySelector('.nav-toggle');
const navigationLinks = document.querySelector('.nav-links');

function getForestAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!window.forestAudioContext) window.forestAudioContext = new AudioContextClass();
  return window.forestAudioContext;
}

function resumeForestAudioContext() {
  const audioContext = getForestAudioContext();
  if (!audioContext) return Promise.resolve(null);
  try {
    return audioContext.resume().then(() => audioContext).catch((error) => {
      console.error('Unable to resume the forest audio context.', error);
      return null;
    });
  } catch (error) {
    console.error('Unable to resume the forest audio context.', error);
    return Promise.resolve(null);
  }
}

function scheduleForestSound(schedule, audioReady) {
  (audioReady || resumeForestAudioContext()).then((audioContext) => {
    if (!audioContext) return;
    if (audioContext.state !== 'running') {
      console.error('The forest audio context did not enter the running state.');
      return;
    }
    schedule(audioContext);
  }).catch((error) => {
    console.error('Unable to schedule a forest sound.', error);
  });
}

function playWoodenKnock(audioReady) {
  scheduleForestSound((audioContext) => {
    [0, 0.15, 0.32].forEach((delay, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + delay;
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(index === 2 ? 130 : 150, start);
      oscillator.frequency.exponentialRampToValueAtTime(72, start + 0.09);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.1);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.11);
    });
  }, audioReady);
}

function playMushroomPickup(audioReady) {
  scheduleForestSound((audioContext) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime;
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(640, start);
    oscillator.frequency.exponentialRampToValueAtTime(980, start + 0.09);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.12, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.17);
  }, audioReady);
}

function playCuteButtonClick(audioReady) {
  scheduleForestSound((audioContext) => {
    [740, 988].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + index * 0.045;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(index === 0 ? 0.1 : 0.075, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.13);
    });
  }, audioReady);
}

function playPrincessSparkle(audioReady) {
  scheduleForestSound((audioContext) => {
    [784, 988, 1175, 1568].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + index * 0.075;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.33);
    });
  }, audioReady);
}

function playWrongAnswerAlarm(audioReady) {
  scheduleForestSound((audioContext) => {
    [105, 112].forEach((frequency) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime;
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.72, start + 0.5);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.1, start + 0.025);
      gain.gain.setValueAtTime(0.1, start + 0.32);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.58);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.6);
    });
  }, audioReady);
}

function speakForestFeedback(text, pitch, rate) {
  if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') return;
  window.speechSynthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(text);
  utterance.pitch = pitch;
  utterance.rate = rate;
  utterance.volume = 0.55;
  window.speechSynthesis.speak(utterance);
}

window.playForestKnock = playWoodenKnock;
window.playMushroomPickup = playMushroomPickup;
window.resumeForestAudioContext = resumeForestAudioContext;

function playControlClick(event) {
  if (!(event.target instanceof Element)) return;
  const control = event.target.closest('button, a[href], summary, [role="button"], .quiz-option');
  if (!control || control.matches(':disabled, .forest-door, .mushroom')) return;
  const audioReady = resumeForestAudioContext();
  playCuteButtonClick(audioReady);
}

document.addEventListener('pointerdown', playControlClick, true);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') playControlClick(event);
}, true);

const forestCanvas = document.createElement('canvas');
forestCanvas.id = 'forest-background';
forestCanvas.setAttribute('aria-hidden', 'true');
forestCanvas.setAttribute('role', 'presentation');
document.body.prepend(forestCanvas);

const forestContext = forestCanvas.getContext('2d');

if (forestContext) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const entryPage = document.body.classList.contains('forest-entry-page');
  const doorButton = document.querySelector('#forest-door');
  const gateStatus = document.querySelector('#forest-gate-status');
  const scoreWidget = document.querySelector('#forest-score-widget');
  const basketScoreDisplay = document.querySelector('#forest-basket-score');
  const pickedCountDisplay = document.querySelector('#forest-picked-count');
  const gameStatus = document.querySelector('#forest-game-status');
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let trees = [];
  let fireflies = [];
  let mushrooms = [];
  let gameMushrooms = [];
  let gamePopups = [];
  let gameParticles = [];
  let activeHarvest = null;
  let offsetX = 0;
  let offsetY = 0;
  let targetX = 0;
  let targetY = 0;
  let animationFrame = 0;
  let gateState = 'closed';
  let gateStarted = 0;
  let houseX = 0;
  let houseWidth = 0;
  let groundY = 0;
  let doorWidth = 0;
  let doorHeight = 0;
  let walkerX = 0;
  let walkerDirection = 1;
  let walkPhase = 0;
  let basketMushrooms = 0;
  let basketScore = 0;
  let pickedMushroomCount = 0;
  let nextSproutAt = 0;
  let lastCharacterTime = 0;
  let approachStartX = 0;
  let approachTargetX = 0;

  function randomGenerator(seed) {
    let value = seed;
    return () => {
      value = (value * 16807) % 2147483647;
      return (value - 1) / 2147483646;
    };
  }

  function easeInOutCubic(progress) {
    return progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  }

  function createForest() {
    const random = randomGenerator(481516);
    const treeCount = Math.max(14, Math.ceil(width / 48));
    trees = Array.from({ length: treeCount }, (_, index) => {
      const layer = index % 2;
      return {
        x: random() * width,
        height: height * (0.48 + random() * 0.4) * (layer ? 1 : 0.82),
        width: height * (0.065 + random() * 0.075) * (layer ? 1 : 0.82),
        layer,
        phase: random() * Math.PI * 2,
        speed: 0.45 + random() * 0.35,
        shade: random()
      };
    });
    fireflies = Array.from({ length: Math.max(22, Math.ceil(width / 24)) }, () => ({
      x: random() * width,
      y: height * (0.12 + random() * 0.65),
      phase: random() * Math.PI * 2,
      size: 1.1 + random() * 1.5
    }));
    mushrooms = Array.from({ length: Math.max(25, Math.ceil(width / 23)) }, () => ({
      x: random() * width,
      depth: random(),
      scale: 0.6 + random() * 0.9,
      orange: random() > 0.62,
      phase: random() * Math.PI * 2,
      picked: false
    }));
    gameMushrooms = [];
    gamePopups = [];
    gameParticles = [];
    activeHarvest = null;
    nextSproutAt = 0;
  }

  function resizeForest() {
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    forestCanvas.width = Math.round(width * pixelRatio);
    forestCanvas.height = Math.round(height * pixelRatio);
    forestCanvas.style.width = `${width}px`;
    forestCanvas.style.height = `${height}px`;
    forestContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (entryPage && doorButton) {
      houseWidth = Math.min(700, width * 0.88, Math.max(320, width * 0.66));
      houseX = Math.min(width * 0.76, width - houseWidth * 0.55);
      groundY = height * 0.975;
      doorWidth = houseWidth * 0.22;
      doorHeight = houseWidth * 0.39;
      doorButton.style.setProperty('--forest-door-x', `${houseX}px`);
      doorButton.style.setProperty('--forest-door-bottom', `${height - groundY + houseWidth * 0.015}px`);
      doorButton.style.setProperty('--forest-door-width', `${doorWidth}px`);
      doorButton.style.setProperty('--forest-door-height', `${doorHeight}px`);
      walkerX = Math.min(width * 0.49, Math.max(width * 0.1, walkerX || width * 0.12));
      approachTargetX = Math.max(width * 0.1, houseX - doorWidth * 0.72);
    }
    createForest();
    if (reducedMotion.matches) drawForest(0);
  }

  function drawTree(tree, time, parallax) {
    const groundY = height * (tree.layer ? 1.03 : 0.99);
    const sway = reducedMotion.matches ? 0 : Math.sin(time * tree.speed + tree.phase) * 0.018;
    const baseColor = tree.layer
      ? `rgb(${10 + tree.shade * 7}, ${27 + tree.shade * 10}, ${29 + tree.shade * 10})`
      : `rgb(${17 + tree.shade * 10}, ${43 + tree.shade * 13}, ${42 + tree.shade * 12})`;
    const tiers = 9;

    forestContext.save();
    forestContext.translate(tree.x + parallax, groundY);
    forestContext.rotate(sway);
    forestContext.fillStyle = baseColor;
    forestContext.lineJoin = 'round';
    forestContext.lineWidth = Math.max(2, tree.width * 0.055);
    forestContext.strokeStyle = '#091416';
    forestContext.beginPath();
    forestContext.moveTo(0, -tree.height);
    for (let tier = 1; tier <= tiers; tier += 1) {
      const y = -tree.height + (tree.height * tier) / tiers;
      const extent = (tree.width * tier) / tiers;
      const branchBend = 0.9 + Math.sin(tree.phase + tier * 1.7) * 0.08;
      forestContext.lineTo(extent * 0.34, y - tree.height * 0.055);
      forestContext.lineTo(extent * branchBend, y - tree.height * 0.025);
      forestContext.lineTo(extent, y);
      forestContext.lineTo(0, y + tree.height * 0.014);
    }
    for (let tier = tiers; tier >= 1; tier -= 1) {
      const y = -tree.height + (tree.height * tier) / tiers;
      const extent = (tree.width * tier) / tiers;
      const branchBend = 0.9 + Math.sin(tree.phase + tier * 1.7) * 0.08;
      forestContext.lineTo(-extent, y);
      forestContext.lineTo(-extent * branchBend, y - tree.height * 0.025);
      forestContext.lineTo(-extent * 0.34, y - tree.height * 0.055);
      forestContext.lineTo(0, y + tree.height * 0.014);
    }
    forestContext.closePath();
    forestContext.fill();
    forestContext.stroke();

    forestContext.strokeStyle = tree.layer ? 'rgba(107, 148, 112, .35)' : 'rgba(127, 165, 121, .43)';
    forestContext.lineWidth = Math.max(1, tree.width * 0.024);
    for (let tier = 2; tier < tiers; tier += 1) {
      const y = -tree.height + (tree.height * tier) / tiers;
      const extent = (tree.width * tier) / tiers;
      forestContext.beginPath();
      forestContext.moveTo(0, y + tree.height * 0.015);
      forestContext.quadraticCurveTo(extent * 0.5, y + tree.height * 0.015, extent * 0.9, y - tree.height * 0.07);
      forestContext.moveTo(0, y + tree.height * 0.015);
      forestContext.quadraticCurveTo(-extent * 0.5, y + tree.height * 0.015, -extent * 0.9, y - tree.height * 0.07);
      forestContext.stroke();
    }

    forestContext.fillStyle = tree.layer ? '#10211f' : '#1a302c';
    forestContext.beginPath();
    forestContext.moveTo(-tree.width * 0.045, 0);
    forestContext.lineTo(-tree.width * 0.018, -tree.height * 0.16);
    forestContext.lineTo(tree.width * 0.018, -tree.height * 0.16);
    forestContext.lineTo(tree.width * 0.045, 0);
    forestContext.closePath();
    forestContext.fill();
    forestContext.strokeStyle = 'rgba(143, 162, 119, .34)';
    forestContext.lineWidth = 1;
    for (let mark = 0; mark < 3; mark += 1) {
      const y = -tree.height * (0.035 + mark * 0.043);
      forestContext.beginPath();
      forestContext.moveTo(-tree.width * 0.025, y);
      forestContext.quadraticCurveTo(0, y - tree.height * 0.008, tree.width * 0.025, y + tree.height * 0.008);
      forestContext.stroke();
    }
    forestContext.restore();
  }

  const mushroomPalettes = {
    red: { cap: ['#f05f59', '#b83243', '#7b2738'], spot: '#fff2df', edge: 'rgba(86, 35, 44, .54)' },
    orange: { cap: ['#f3a252', '#d87535', '#9c4c2b'], spot: '#fff0d3', edge: 'rgba(103, 55, 33, .5)' },
    gold: { cap: ['#ffe58a', '#d6a52e', '#9a691d'], spot: '#fff9dc', edge: 'rgba(99, 67, 25, .48)' },
    purple: { cap: ['#c18be3', '#8858b5', '#563774'], spot: '#fbf1ff', edge: 'rgba(54, 35, 71, .55)' }
  };
  const floorSpots = [
    [-0.32, -0.78, 0.085, 0.055, -0.16],
    [-0.08, -0.99, 0.061, 0.044, 0.2],
    [0.19, -0.9, 0.079, 0.052, -0.22],
    [0.36, -0.7, 0.07, 0.05, 0.25],
    [-0.02, -0.65, 0.052, 0.036, 0.1],
    [-0.41, -0.57, 0.045, 0.03, -0.24]
  ];

  function drawOrganicSpots(originX, originY, unit, spots, palette) {
    spots.forEach(([relativeX, relativeY, relativeWidth, relativeHeight, rotation]) => {
      const spotX = originX + unit * relativeX;
      const spotY = originY + unit * relativeY;
      const spotWidth = unit * relativeWidth;
      const spotHeight = unit * relativeHeight;
      forestContext.save();
      forestContext.translate(spotX, spotY);
      forestContext.rotate(rotation + relativeX * 0.22);
      const spotGradient = forestContext.createLinearGradient(0, -spotHeight, 0, spotHeight);
      spotGradient.addColorStop(0, '#fffdf5');
      spotGradient.addColorStop(0.58, palette.spot);
      spotGradient.addColorStop(1, '#e6d3c4');
      forestContext.fillStyle = spotGradient;
      forestContext.beginPath();
      forestContext.ellipse(0, 0, spotWidth, spotHeight, 0, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.strokeStyle = palette.edge;
      forestContext.lineWidth = Math.max(0.35, unit * 0.0025);
      forestContext.stroke();
      forestContext.fillStyle = 'rgba(255,255,255,.55)';
      forestContext.beginPath();
      forestContext.ellipse(-spotWidth * 0.2, -spotHeight * 0.25, spotWidth * 0.32, spotHeight * 0.17, -0.12, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.restore();
    });
  }

  function drawMushroomGraphic(x, y, size, type, time, phase, interactive = false) {
    const palette = mushroomPalettes[type] || mushroomPalettes.red;
    const bob = reducedMotion.matches ? 0 : Math.sin(time * 0.0013 + phase) * Math.min(1.2, size * 0.045);
    const wobble = type === 'purple' && !reducedMotion.matches ? Math.sin(time * 0.014 + phase) * 0.2 : 0;

    forestContext.save();
    forestContext.translate(x, y + bob);
    forestContext.rotate(wobble);

    if (type === 'gold') {
      const glow = forestContext.createRadialGradient(0, -size * 0.72, 0, 0, -size * 0.72, size * 1.3);
      glow.addColorStop(0, 'rgba(255, 226, 120, .5)');
      glow.addColorStop(1, 'rgba(255, 207, 77, 0)');
      forestContext.fillStyle = glow;
      forestContext.beginPath();
      forestContext.arc(0, -size * 0.7, size * 1.3, 0, Math.PI * 2);
      forestContext.fill();
    }

    forestContext.globalAlpha = interactive ? 1 : 0.62 + Math.min(1, size / 28) * 0.38;
    const stemGradient = forestContext.createLinearGradient(-size * 0.18, 0, size * 0.18, 0);
    stemGradient.addColorStop(0, '#b9ae91');
    stemGradient.addColorStop(0.45, '#eee4cd');
    stemGradient.addColorStop(1, '#c8b99a');
    forestContext.fillStyle = stemGradient;
    forestContext.strokeStyle = 'rgba(37, 34, 31, .75)';
    forestContext.lineWidth = Math.max(0.7, size * 0.055);
    forestContext.beginPath();
    forestContext.moveTo(-size * 0.17, 0);
    forestContext.bezierCurveTo(-size * 0.13, -size * 0.18, -size * 0.15, -size * 0.48, -size * 0.1, -size * 0.57);
    forestContext.quadraticCurveTo(0, -size * 0.64, size * 0.1, -size * 0.57);
    forestContext.bezierCurveTo(size * 0.15, -size * 0.46, size * 0.14, -size * 0.16, size * 0.2, 0);
    forestContext.quadraticCurveTo(0, size * 0.07, -size * 0.17, 0);
    forestContext.closePath();
    forestContext.fill();
    forestContext.stroke();

    const capGradient = forestContext.createLinearGradient(-size * 0.4, -size, size * 0.4, -size * 0.3);
    capGradient.addColorStop(0, palette.cap[0]);
    capGradient.addColorStop(0.48, palette.cap[1]);
    capGradient.addColorStop(1, palette.cap[2]);
    forestContext.fillStyle = capGradient;
    forestContext.strokeStyle = 'rgba(47, 28, 31, .78)';
    forestContext.lineWidth = Math.max(0.8, size * 0.055);
    forestContext.beginPath();
    forestContext.moveTo(-size * 0.56, -size * 0.48);
    forestContext.bezierCurveTo(-size * 0.52, -size * 0.94, -size * 0.22, -size * 1.15, -size * 0.02, -size * 1.15);
    forestContext.bezierCurveTo(size * 0.25, -size * 1.17, size * 0.52, -size * 0.93, size * 0.56, -size * 0.48);
    forestContext.quadraticCurveTo(size * 0.45, -size * 0.31, 0, -size * 0.3);
    forestContext.quadraticCurveTo(-size * 0.42, -size * 0.32, -size * 0.56, -size * 0.48);
    forestContext.closePath();
    forestContext.fill();
    forestContext.stroke();

    const variedSpots = floorSpots.map(([relativeX, relativeY, relativeWidth, relativeHeight, rotation], index) => {
      const variation = 0.88 + (Math.sin(phase * 2.7 + index * 2.1) + 1) * 0.07;
      return [
        relativeX + Math.sin(phase + index) * 0.012,
        relativeY + Math.cos(phase * 1.4 + index) * 0.012,
        relativeWidth * variation,
        relativeHeight * variation,
        rotation + Math.sin(phase * 1.8 + index) * 0.16
      ];
    });
    drawOrganicSpots(0, 0, size, size < 14 ? variedSpots.slice(0, 3) : variedSpots, palette);
    forestContext.strokeStyle = 'rgba(255, 218, 164, .6)';
    forestContext.lineWidth = Math.max(0.45, size * 0.018);
    forestContext.beginPath();
    forestContext.moveTo(-size * 0.36, -size * 0.66);
    forestContext.quadraticCurveTo(-size * 0.2, -size * 1.02, size * 0.04, -size * 1.05);
    forestContext.stroke();

    if (type === 'purple' && size > 10) {
      const dizzyAngle = time * 0.004 + phase;
      for (let star = 0; star < 2; star += 1) {
        const angle = dizzyAngle + star * Math.PI;
        const starX = Math.cos(angle) * size * 0.64;
        const starY = -size * 1.2 + Math.sin(angle) * size * 0.11;
        forestContext.fillStyle = '#fff2b0';
        forestContext.font = `${Math.max(7, size * 0.23)}px sans-serif`;
        forestContext.textAlign = 'center';
        forestContext.fillText('✦', starX, starY);
      }
    }
    forestContext.restore();
  }

  function getBackgroundMushroomPosition(mushroom, time) {
    const floorTop = height * 0.83;
    const size = (7 + mushroom.depth * 19) * mushroom.scale;
    const x = mushroom.x + offsetX * (0.18 + mushroom.depth * 0.2);
    const y = floorTop + mushroom.depth * (height * 0.19);
    const bob = reducedMotion.matches ? 0 : Math.sin(time * 0.0013 + mushroom.phase) * Math.min(1.2, size * 0.045);
    return { x, y: y + bob, size };
  }

  function drawMushroom(mushroom, time) {
    if (mushroom.picked) return;
    const position = getBackgroundMushroomPosition(mushroom, time);
    drawMushroomGraphic(position.x, position.y, position.size, mushroom.orange ? 'orange' : 'red', time, mushroom.phase);
    if (activeHarvest && activeHarvest.mushroom === mushroom && activeHarvest.phase === 'approach') {
      forestContext.save();
      forestContext.strokeStyle = 'rgba(255, 238, 187, .9)';
      forestContext.lineWidth = 2;
      forestContext.setLineDash([4, 4]);
      forestContext.beginPath();
      forestContext.ellipse(position.x, position.y - position.size * 0.72, Math.max(10, position.size * 0.76), Math.max(9, position.size * 0.72), 0, 0, Math.PI * 2);
      forestContext.stroke();
      forestContext.restore();
    }
  }

  function drawPickableMushroom(mushroom, time) {
    if (mushroom.picked) return;
    const age = Math.max(0, time - mushroom.sproutedAt);
    const growth = reducedMotion.matches ? 1 : Math.min(1, age / 360);
    const size = mushroom.size * (0.72 + growth * 0.28);
    drawMushroomGraphic(mushroom.x, mushroom.y, size, mushroom.type, time, mushroom.phase, true);
    if (activeHarvest && activeHarvest.mushroom === mushroom && activeHarvest.phase === 'approach') {
      forestContext.save();
      forestContext.strokeStyle = 'rgba(255, 238, 187, .9)';
      forestContext.lineWidth = 2;
      forestContext.setLineDash([4, 4]);
      forestContext.beginPath();
      forestContext.ellipse(mushroom.x, mushroom.y - size * 0.72, size * 0.76, size * 0.72, 0, 0, Math.PI * 2);
      forestContext.stroke();
      forestContext.restore();
    }
  }

  function isHiddenByHouse(x, y) {
    return entryPage
      && gateState === 'closed'
      && x > houseX - houseWidth * 0.64
      && x < houseX + houseWidth * 0.64
      && y > groundY - houseWidth * 1.08;
  }

  function sproutGameMushroom(time) {
    const margin = width * 0.06;
    const leftEnd = houseX - houseWidth * 0.64 - 12;
    const rightStart = houseX + houseWidth * 0.64 + 12;
    const zones = [];
    if (leftEnd > margin + 18) zones.push([margin, leftEnd]);
    if (rightStart < width - margin - 18) zones.push([rightStart, width - margin]);
    if (!zones.length) zones.push([margin, Math.max(margin + 20, width - margin)]);
    const zone = zones[Math.floor(Math.random() * zones.length)];
    const roll = Math.random();
    const type = roll < 0.045 ? 'gold' : roll < 0.16 ? 'purple' : roll < 0.44 ? 'orange' : 'red';

    gameMushrooms.push({
      x: zone[0] + Math.random() * (zone[1] - zone[0]),
      y: groundY - (18 + Math.random() * Math.min(42, height * 0.055)),
      size: 19 + Math.random() * 12,
      type,
      phase: Math.random() * Math.PI * 2,
      sproutedAt: time,
      picked: false
    });
  }

  function getMushroomCandidateAt(x, y, time) {
    let bestCandidate = null;
    let bestDistance = Infinity;

    gameMushrooms.forEach((mushroom) => {
      if (mushroom.picked || isHiddenByHouse(mushroom.x, mushroom.y)) return;
      const size = mushroom.size;
      const capY = mushroom.y - size * 0.78;
      const radiusX = Math.max(12, size * 0.68);
      const radiusY = Math.max(12, size * 0.58);
      const distance = Math.pow((x - mushroom.x) / radiusX, 2) + Math.pow((y - capY) / radiusY, 2);
      if (distance <= 1.8 && distance < bestDistance) {
        bestDistance = distance;
        bestCandidate = { mushroom, source: 'sprout', type: mushroom.type, x: mushroom.x, y: mushroom.y, size };
      }
    });

    mushrooms.forEach((mushroom) => {
      if (mushroom.picked) return;
      const position = getBackgroundMushroomPosition(mushroom, time);
      if (isHiddenByHouse(position.x, position.y)) return;
      const type = mushroom.orange ? 'orange' : 'red';
      const capY = position.y - position.size * 0.78;
      const radiusX = Math.max(12, position.size * 0.7);
      const radiusY = Math.max(12, position.size * 0.62);
      const distance = Math.pow((x - position.x) / radiusX, 2) + Math.pow((y - capY) / radiusY, 2);
      if (distance <= 1.8 && distance < bestDistance) {
        bestDistance = distance;
        bestCandidate = { mushroom, source: 'forest', type, x: position.x, y: position.y, size: position.size };
      }
    });

    return bestCandidate;
  }

  function startMushroomHarvest(candidate, time) {
    if (!candidate || activeHarvest || gateState !== 'closed') return;
    const points = candidate.type === 'gold' ? 5 : candidate.type === 'purple' ? -1 : 1;
    candidate.mushroom.selected = true;
    activeHarvest = {
      ...candidate,
      points,
      phase: 'approach',
      startX: walkerX,
      startedAt: time,
      duration: Math.max(320, Math.min(1500, Math.abs(candidate.x - walkerX) / 0.38))
    };
  }

  function addGameBurst(x, y, kind, time) {
    const colors = kind === 'confetti'
      ? ['#ff96b4', '#f7d57a', '#9be3cb', '#c4a4ef', '#fff2db']
      : kind === 'gold'
        ? ['#fff0a8', '#ffd667', '#fff8d6']
        : ['#d8b7ff', '#fff0a8', '#f5c5e0'];
    const count = kind === 'confetti' ? 30 : kind === 'gold' ? 14 : 8;
    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (kind === 'confetti' ? 45 : 28) + Math.random() * (kind === 'confetti' ? 105 : 62);
      gameParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (kind === 'confetti' ? 50 : 18),
        size: 2 + Math.random() * (kind === 'confetti' ? 4 : 3),
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind,
        startedAt: time,
        life: kind === 'confetti' ? 1400 : 780
      });
    }
  }

  function announceHarvest(harvest) {
    playMushroomPickup();
    const scoreText = harvest.points > 0 ? `+${harvest.points}` : String(harvest.points);
    gamePopups.push({
      x: harvest.x,
      y: harvest.y - harvest.size * 1.2,
      text: harvest.type === 'gold' ? '+5!' : scoreText,
      color: harvest.type === 'purple' ? '#e5c4ff' : harvest.type === 'gold' ? '#ffe58c' : '#fff4da',
      startedAt: performance.now(),
      life: 950
    });

    basketScore += harvest.points;
    pickedMushroomCount += 1;
    if (harvest.points > 0) basketMushrooms += 1;
    if (basketScoreDisplay) basketScoreDisplay.textContent = String(basketScore);
    if (pickedCountDisplay) pickedCountDisplay.textContent = String(pickedMushroomCount);
    if (gameStatus) {
      const itemName = harvest.type === 'gold' ? 'Golden mushroom' : harvest.type === 'purple' ? 'Silly purple mushroom' : 'Mushroom';
      gameStatus.textContent = `${itemName}: ${scoreText} point${Math.abs(harvest.points) === 1 ? '' : 's'}. ${pickedMushroomCount} picked.`;
    }

    if (harvest.type === 'gold') addGameBurst(harvest.x, harvest.y - harvest.size * 0.7, 'gold', performance.now());
    if (harvest.type === 'purple') addGameBurst(harvest.x, harvest.y - harvest.size, 'purple', performance.now());
    if (pickedMushroomCount % 10 === 0) {
      addGameBurst(walkerX, groundY - 82, 'confetti', performance.now());
      if (scoreWidget) {
        scoreWidget.classList.remove('is-celebrating');
        void scoreWidget.offsetWidth;
        scoreWidget.classList.add('is-celebrating');
        window.setTimeout(() => scoreWidget.classList.remove('is-celebrating'), 780);
      }
    }
  }

  function updateMushroomGame(time, delta) {
    if (!entryPage || gateState !== 'closed') return;
    if (time >= nextSproutAt) {
      if (gameMushrooms.length < 9) sproutGameMushroom(time);
      nextSproutAt = time + 1150 + Math.random() * 850;
    }

    gameMushrooms = gameMushrooms.filter((mushroom) => {
      const heldForPicking = activeHarvest && activeHarvest.mushroom === mushroom;
      return heldForPicking || (!mushroom.picked && time - mushroom.sproutedAt < 16000);
    });

    if (!activeHarvest) return;
    if (activeHarvest.phase === 'approach') {
      const progress = Math.min(1, (time - activeHarvest.startedAt) / activeHarvest.duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      walkerX = activeHarvest.startX + (activeHarvest.x - activeHarvest.startX) * eased;
      walkerDirection = activeHarvest.x >= activeHarvest.startX ? 1 : -1;
      walkPhase += delta * 0.016;
      if (progress >= 1) {
        activeHarvest.phase = 'picking';
        activeHarvest.startedAt = time;
        activeHarvest.mushroom.picked = true;
      }
    } else if (activeHarvest.phase === 'picking') {
      walkerX = activeHarvest.x;
      if (time - activeHarvest.startedAt >= (reducedMotion.matches ? 100 : 420)) {
        announceHarvest(activeHarvest);
        activeHarvest.phase = 'toss';
        activeHarvest.startedAt = time;
      }
    } else if (time - activeHarvest.startedAt >= (reducedMotion.matches ? 1 : 360)) {
      activeHarvest = null;
    }
  }

  function drawTossedMushroom(time) {
    if (!activeHarvest || activeHarvest.phase !== 'toss') return;
    const progress = Math.min(1, (time - activeHarvest.startedAt) / (reducedMotion.matches ? 1 : 360));
    const scale = Math.max(0.68, Math.min(1.12, Math.min(width / 480, height / 650)));
    const facing = walkerDirection < 0 ? -1 : 1;
    const startX = walkerX + facing * 17 * scale;
    const endX = walkerX + facing * 25 * scale;
    const x = startX + (endX - startX) * progress;
    const startY = groundY - 56 * scale;
    const endY = groundY - 31 * scale;
    const y = startY + (endY - startY) * progress - Math.sin(Math.PI * progress) * 18 * scale;
    drawMushroomGraphic(x, y, Math.max(7, 9 * scale), activeHarvest.type, time, activeHarvest.startedAt, true);
  }

  function drawGameEffects(time) {
    gamePopups = gamePopups.filter((popup) => time - popup.startedAt < popup.life);
    gamePopups.forEach((popup) => {
      const progress = Math.min(1, (time - popup.startedAt) / popup.life);
      forestContext.save();
      forestContext.globalAlpha = 1 - progress;
      forestContext.font = '700 17px "DM Sans", sans-serif';
      forestContext.textAlign = 'center';
      forestContext.lineWidth = 3;
      forestContext.strokeStyle = 'rgba(27, 24, 27, .8)';
      forestContext.fillStyle = popup.color;
      const y = popup.y - (reducedMotion.matches ? 0 : progress * 28);
      forestContext.strokeText(popup.text, popup.x, y);
      forestContext.fillText(popup.text, popup.x, y);
      forestContext.restore();
    });

    gameParticles = gameParticles.filter((particle) => time - particle.startedAt < particle.life);
    gameParticles.forEach((particle) => {
      const seconds = (time - particle.startedAt) / 1000;
      const progress = Math.min(1, (time - particle.startedAt) / particle.life);
      const x = particle.x + particle.vx * seconds;
      const y = particle.y + particle.vy * seconds + 78 * seconds * seconds;
      forestContext.save();
      forestContext.globalAlpha = 1 - progress;
      forestContext.translate(x, y);
      forestContext.rotate(particle.rotation + particle.spin * seconds);
      forestContext.fillStyle = particle.color;
      if (particle.kind === 'confetti') {
        forestContext.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.68);
      } else {
        forestContext.beginPath();
        forestContext.moveTo(0, -particle.size);
        forestContext.lineTo(particle.size * 0.35, -particle.size * 0.35);
        forestContext.lineTo(particle.size, 0);
        forestContext.lineTo(particle.size * 0.35, particle.size * 0.35);
        forestContext.lineTo(0, particle.size);
        forestContext.lineTo(-particle.size * 0.35, particle.size * 0.35);
        forestContext.lineTo(-particle.size, 0);
        forestContext.lineTo(-particle.size * 0.35, -particle.size * 0.35);
        forestContext.closePath();
        forestContext.fill();
      }
      forestContext.restore();
    });
  }

  function handleMushroomPointer(event) {
    if (!entryPage || gateState !== 'closed' || activeHarvest) return;
    if (event.target instanceof Element && event.target.closest('a, button, input, select, textarea, .forest-score-widget, .forest-entry-hint')) return;
    const candidate = getMushroomCandidateAt(event.clientX, event.clientY, performance.now());
    if (!candidate) return;
    resumeForestAudioContext();
    event.preventDefault();
    startMushroomHarvest(candidate, performance.now());
  }

  function drawHouseWindow(x, y, size) {
    const windowWidth = size * 0.15;
    const windowHeight = size * 0.16;
    forestContext.fillStyle = '#442c29';
    forestContext.beginPath();
    forestContext.roundRect(x - windowWidth / 2, y - windowHeight / 2, windowWidth, windowHeight, size * 0.025);
    forestContext.fill();
    forestContext.strokeStyle = '#17201f';
    forestContext.lineWidth = Math.max(2, size * 0.018);
    forestContext.stroke();
    const windowGlow = forestContext.createLinearGradient(x, y - windowHeight / 2, x, y + windowHeight / 2);
    windowGlow.addColorStop(0, '#fff0bd');
    windowGlow.addColorStop(1, '#e9a95e');
    forestContext.fillStyle = windowGlow;
    forestContext.fillRect(x - windowWidth * 0.38, y - windowHeight * 0.39, windowWidth * 0.76, windowHeight * 0.78);
    forestContext.strokeStyle = '#382827';
    forestContext.lineWidth = Math.max(1.5, size * 0.014);
    forestContext.beginPath();
    forestContext.moveTo(x, y - windowHeight * 0.38);
    forestContext.lineTo(x, y + windowHeight * 0.38);
    forestContext.moveTo(x - windowWidth * 0.36, y);
    forestContext.lineTo(x + windowWidth * 0.36, y);
    forestContext.stroke();
    forestContext.strokeStyle = 'rgba(255,244,198,.65)';
    forestContext.lineWidth = 1;
    forestContext.beginPath();
    forestContext.moveTo(x - windowWidth * 0.3, y - windowHeight * 0.25);
    forestContext.lineTo(x - windowWidth * 0.08, y - windowHeight * 0.25);
    forestContext.stroke();
  }

  function drawKnockingHand(time, doorLeft, doorTop, doorWidth, doorHeight, size) {
    if (gateState !== 'knocking') return;

    const elapsed = time - gateStarted;
    const reach = Math.min(1, Math.max(0, (elapsed - 90) / 260));
    const unit = Math.max(0.7, Math.min(1.2, size / 320));
    const tap = elapsed > 330 ? Math.max(0, Math.sin((elapsed - 330) * 0.045)) * 2.2 : 0;
    const handX = doorLeft + doorWidth * (1.3 - reach * 0.88);
    const handY = doorTop + doorHeight * 0.46 + tap;
    const contactX = doorLeft + doorWidth * 0.2;
    const contactY = doorTop + doorHeight * 0.46;

    for (let knock = 0; knock < 3; knock += 1) {
      const age = elapsed - (300 + knock * 235);
      if (age < 0 || age > 260) continue;
      const radius = 4 + age * 0.075;
      forestContext.save();
      forestContext.globalAlpha = 1 - age / 260;
      forestContext.strokeStyle = '#f4d184';
      forestContext.lineWidth = 2.5;
      forestContext.beginPath();
      forestContext.arc(contactX, contactY, radius, -0.7, 0.7);
      forestContext.stroke();
      forestContext.beginPath();
      forestContext.arc(contactX, contactY, radius, Math.PI - 0.7, Math.PI + 0.7);
      forestContext.stroke();
      forestContext.restore();
    }

    forestContext.save();
    forestContext.translate(handX, handY);
    forestContext.scale(unit, unit);
    forestContext.lineCap = 'round';
    forestContext.lineJoin = 'round';
    forestContext.strokeStyle = '#1a2021';
    forestContext.lineWidth = 17;
    forestContext.beginPath();
    forestContext.moveTo(41, 14);
    forestContext.quadraticCurveTo(29, 11, 12, 4);
    forestContext.stroke();
    forestContext.strokeStyle = '#efe4cc';
    forestContext.lineWidth = 12;
    forestContext.stroke();
    forestContext.strokeStyle = '#c4ac87';
    forestContext.lineWidth = 2;
    for (let stripe = 0; stripe < 3; stripe += 1) {
      const stripeX = 25 + stripe * 5;
      forestContext.beginPath();
      forestContext.moveTo(stripeX, -1 + stripe * 0.45);
      forestContext.lineTo(stripeX - 2, 8 + stripe * 0.4);
      forestContext.stroke();
    }
    forestContext.fillStyle = '#f2c8a9';
    forestContext.strokeStyle = '#1a2021';
    forestContext.lineWidth = 3;
    forestContext.beginPath();
    forestContext.moveTo(12, 3);
    forestContext.quadraticCurveTo(9, -5, 2, -7);
    forestContext.lineTo(-14, -8);
    forestContext.quadraticCurveTo(-19, -8, -19, -4);
    forestContext.quadraticCurveTo(-19, 0, -14, 0);
    forestContext.lineTo(-7, 0);
    forestContext.quadraticCurveTo(-13, 2, -15, 5);
    forestContext.quadraticCurveTo(-16, 9, -11, 10);
    forestContext.quadraticCurveTo(-6, 16, 2, 14);
    forestContext.quadraticCurveTo(10, 12, 12, 3);
    forestContext.closePath();
    forestContext.fill();
    forestContext.stroke();
    forestContext.strokeStyle = '#a86c53';
    forestContext.lineWidth = 1.4;
    forestContext.beginPath();
    forestContext.moveTo(-9, 3);
    forestContext.quadraticCurveTo(-5, 6, 0, 5);
    forestContext.moveTo(-6, 9);
    forestContext.quadraticCurveTo(-2, 11, 2, 10);
    forestContext.stroke();
    forestContext.restore();
  }

  function drawHouse(time) {
    const size = houseWidth;
    const wallTop = groundY - size * 0.55;
    const doorLeft = houseX - doorWidth / 2;
    const doorBottom = groundY - size * 0.015;
    const doorTop = doorBottom - doorHeight;
    const rawOpening = gateState === 'open' ? 1 : gateState === 'opening'
      ? Math.min(1, (time - gateStarted) / (reducedMotion.matches ? 1 : 1050))
      : 0;
    const opening = easeInOutCubic(rawOpening);
    const knockTime = gateState === 'knocking' ? time - gateStarted : -1;
    const knockShake = knockTime >= 0 && knockTime < 950
      ? Math.sin(knockTime * 0.055) * (1 - knockTime / 1100) * 0.035
      : 0;

    forestContext.save();
    forestContext.fillStyle = 'rgba(0, 0, 0, .38)';
    forestContext.beginPath();
    forestContext.ellipse(houseX, groundY + 2, size * 0.65, size * 0.095, 0, 0, Math.PI * 2);
    forestContext.fill();

    const wallGradient = forestContext.createLinearGradient(houseX - size * 0.4, wallTop, houseX + size * 0.4, groundY);
    wallGradient.addColorStop(0, '#fff1d2');
    wallGradient.addColorStop(0.48, '#e9d8b8');
    wallGradient.addColorStop(1, '#bda889');
    forestContext.fillStyle = wallGradient;
    forestContext.strokeStyle = '#17201f';
    forestContext.lineWidth = Math.max(3, size * 0.014);
    forestContext.lineJoin = 'round';
    forestContext.beginPath();
    forestContext.moveTo(houseX - size * 0.32, groundY);
    forestContext.bezierCurveTo(houseX - size * 0.46, groundY - size * 0.1, houseX - size * 0.37, groundY - size * 0.28, houseX - size * 0.38, groundY - size * 0.4);
    forestContext.quadraticCurveTo(houseX - size * 0.4, wallTop, houseX, wallTop);
    forestContext.quadraticCurveTo(houseX + size * 0.4, wallTop, houseX + size * 0.38, groundY - size * 0.4);
    forestContext.bezierCurveTo(houseX + size * 0.37, groundY - size * 0.28, houseX + size * 0.46, groundY - size * 0.1, houseX + size * 0.32, groundY);
    forestContext.closePath();
    forestContext.fill();
    forestContext.stroke();

    drawHouseWindow(houseX - size * 0.235, groundY - size * 0.34, size);
    drawHouseWindow(houseX + size * 0.235, groundY - size * 0.34, size);

    forestContext.fillStyle = '#211b1b';
    forestContext.strokeStyle = '#17201f';
    forestContext.lineWidth = Math.max(3, size * 0.015);
    forestContext.beginPath();
    forestContext.roundRect(doorLeft - size * 0.018, doorTop - size * 0.018, doorWidth + size * 0.036, doorHeight + size * 0.025, [size * 0.095, size * 0.095, 2, 2]);
    forestContext.fill();
    forestContext.stroke();

    if (opening > 0) {
      forestContext.save();
      forestContext.globalAlpha = opening;
      const warmLight = forestContext.createRadialGradient(houseX, doorTop + doorHeight * 0.45, 0, houseX, doorTop + doorHeight * 0.45, size * 0.48);
      warmLight.addColorStop(0, 'rgba(255, 224, 147, .95)');
      warmLight.addColorStop(0.52, 'rgba(244, 177, 91, .35)');
      warmLight.addColorStop(1, 'rgba(255, 195, 106, 0)');
      forestContext.fillStyle = warmLight;
      forestContext.fillRect(houseX - size * 0.42, doorTop - size * 0.14, size * 0.84, doorHeight + size * 0.26);
      const insideScale = Math.min(Math.max(0.55, Math.min(width / 480, height / 650)), doorHeight / 164);
      drawGirl(houseX + doorWidth * 0.1, time, -1, false, basketMushrooms, insideScale, false);
      forestContext.restore();
    }

    const doorAngle = opening * Math.PI * 0.49;
    const doorScale = Math.max(0.06, Math.cos(doorAngle));
    forestContext.save();
    forestContext.translate(doorLeft, doorTop);
    forestContext.rotate(knockShake);
    forestContext.transform(doorScale, 0, -Math.sin(doorAngle) * 0.12, 1, 0, 0);
    const doorGradient = forestContext.createLinearGradient(0, 0, doorWidth, 0);
    doorGradient.addColorStop(0, '#603b2e');
    doorGradient.addColorStop(0.18, '#986243');
    doorGradient.addColorStop(0.72, '#ad754e');
    doorGradient.addColorStop(1, '#754631');
    forestContext.fillStyle = doorGradient;
    forestContext.strokeStyle = '#18201f';
    forestContext.lineWidth = Math.max(2.5, size * 0.012);
    forestContext.beginPath();
    forestContext.roundRect(0, 0, doorWidth, doorHeight, [size * 0.085, size * 0.085, 2, 2]);
    forestContext.fill();
    forestContext.stroke();
    forestContext.strokeStyle = 'rgba(236, 195, 143, .72)';
    forestContext.lineWidth = Math.max(1.5, size * 0.008);
    forestContext.beginPath();
    forestContext.roundRect(doorWidth * 0.13, doorHeight * 0.11, doorWidth * 0.74, doorHeight * 0.77, [size * 0.045, size * 0.045, 2, 2]);
    forestContext.stroke();
    forestContext.strokeStyle = 'rgba(64, 39, 31, .75)';
    forestContext.lineWidth = Math.max(1, size * 0.005);
    for (let plank = 1; plank < 4; plank += 1) {
      forestContext.beginPath();
      forestContext.moveTo(doorWidth * plank / 4, doorHeight * 0.15);
      forestContext.lineTo(doorWidth * plank / 4, doorHeight * 0.83);
      forestContext.stroke();
    }
    forestContext.fillStyle = '#f1cc7d';
    forestContext.strokeStyle = '#382822';
    forestContext.lineWidth = Math.max(1, size * 0.006);
    forestContext.beginPath();
    forestContext.arc(doorWidth * 0.78, doorHeight * 0.53, Math.max(3, size * 0.018), 0, Math.PI * 2);
    forestContext.fill();
    forestContext.stroke();
    for (let hinge = 0; hinge < 3; hinge += 1) {
      const hingeY = doorHeight * (0.17 + hinge * 0.32);
      const hingeHeight = Math.max(7, size * 0.026);
      forestContext.fillStyle = '#c99553';
      forestContext.fillRect(0, hingeY, doorWidth * 0.08, hingeHeight);
      forestContext.strokeStyle = '#332620';
      forestContext.lineWidth = 1;
      forestContext.strokeRect(0, hingeY, doorWidth * 0.08, hingeHeight);
    }
    forestContext.restore();

    forestContext.fillStyle = '#f4e3c3';
    forestContext.beginPath();
    forestContext.ellipse(houseX, groundY - size * 0.49, size * 0.42, size * 0.065, 0, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.strokeStyle = '#1a2021';
    forestContext.lineWidth = Math.max(2, size * 0.01);
    forestContext.stroke();

    const capGradient = forestContext.createLinearGradient(houseX - size * 0.35, groundY - size, houseX + size * 0.25, groundY - size * 0.38);
    capGradient.addColorStop(0, '#ff8170');
    capGradient.addColorStop(0.46, '#e94c4c');
    capGradient.addColorStop(1, '#a92c3d');
    forestContext.fillStyle = capGradient;
    forestContext.beginPath();
    forestContext.moveTo(houseX - size * 0.59, groundY - size * 0.48);
    forestContext.bezierCurveTo(houseX - size * 0.63, groundY - size * 0.79, houseX - size * 0.34, groundY - size * 1.06, houseX, groundY - size * 1.07);
    forestContext.bezierCurveTo(houseX + size * 0.34, groundY - size * 1.06, houseX + size * 0.63, groundY - size * 0.79, houseX + size * 0.59, groundY - size * 0.48);
    forestContext.bezierCurveTo(houseX + size * 0.37, groundY - size * 0.36, houseX - size * 0.37, groundY - size * 0.36, houseX - size * 0.59, groundY - size * 0.48);
    forestContext.fill();
    forestContext.strokeStyle = '#17201f';
    forestContext.lineWidth = Math.max(4, size * 0.016);
    forestContext.lineJoin = 'round';
    forestContext.stroke();
    forestContext.strokeStyle = 'rgba(255, 198, 155, .72)';
    forestContext.lineWidth = Math.max(2, size * 0.012);
    forestContext.beginPath();
    forestContext.moveTo(houseX - size * 0.4, groundY - size * 0.74);
    forestContext.quadraticCurveTo(houseX - size * 0.26, groundY - size * 0.96, houseX - size * 0.04, groundY - size * 0.98);
    forestContext.stroke();

    const houseSpots = [
      [-0.39, -0.67, 0.052, 0.037, -0.2], [-0.23, -0.86, 0.045, 0.031, -0.14],
      [-0.04, -0.72, 0.06, 0.043, 0.08], [0.18, -0.88, 0.046, 0.032, 0.18],
      [0.39, -0.68, 0.054, 0.038, 0.25], [0.23, -0.58, 0.035, 0.025, 0.1],
      [-0.12, -0.55, 0.029, 0.021, -0.18]
    ];
    drawOrganicSpots(houseX, groundY, size, houseSpots, { spot: '#fff5e6', edge: 'rgba(80, 45, 54, .58)' });
    forestContext.strokeStyle = 'rgba(255, 222, 174, .74)';
    forestContext.lineWidth = Math.max(1, size * 0.006);
    for (let texture = 0; texture < 8; texture += 1) {
      const startX = houseX - size * (0.44 - texture * 0.11);
      const startY = groundY - size * (0.48 + Math.sin(texture * 1.7) * 0.07);
      forestContext.beginPath();
      forestContext.moveTo(startX, startY);
      forestContext.quadraticCurveTo(startX + size * 0.03, startY + size * 0.012, startX + size * 0.06, startY + size * 0.01);
      forestContext.stroke();
    }
    drawKnockingHand(time, doorLeft, doorTop, doorWidth, doorHeight, size);
    forestContext.restore();
  }

  function drawGirl(x, time, direction, picking, basketCount, scaleOverride = 0, moving = true) {
    const scale = scaleOverride || Math.max(0.68, Math.min(1.12, Math.min(width / 480, height / 650)));
    const stride = !moving || picking ? 0 : Math.sin(walkPhase) * 5;
    const armSwing = !moving || picking ? 0 : Math.sin(walkPhase + Math.PI) * 2.5;
    const crouch = picking ? 3 : 0;
    const bob = moving && !picking ? Math.abs(Math.sin(walkPhase * 2)) * 1.2 : 0;
    const facing = direction < 0 ? -1 : 1;
    const handX = picking ? 22 : 18 + armSwing;
    const handY = picking ? -18 : -56;
    const sockTop = -18;

    forestContext.save();
    forestContext.translate(x, groundY);
    forestContext.scale(scale * facing, scale);
    forestContext.fillStyle = 'rgba(0, 0, 0, .3)';
    forestContext.beginPath();
    forestContext.ellipse(0, 1, 17, 4, 0, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.translate(0, crouch - bob);

    forestContext.fillStyle = '#d96d32';
    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 2.6;
    forestContext.beginPath();
    forestContext.ellipse(0, -105, 28, 35, 0, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.stroke();

    forestContext.lineCap = 'round';
    forestContext.lineJoin = 'round';

    forestContext.strokeStyle = '#17191b';
    forestContext.lineWidth = 8;
    forestContext.beginPath();
    forestContext.moveTo(-7, -47);
    forestContext.lineTo(-7 - stride, -27);
    forestContext.lineTo(-7 - stride * 1.35, -5);
    forestContext.moveTo(7, -47);
    forestContext.lineTo(7 + stride, -27);
    forestContext.lineTo(7 + stride * 1.35, -5);
    forestContext.stroke();
    forestContext.strokeStyle = '#f2c9a9';
    forestContext.lineWidth = 5;
    forestContext.stroke();

    forestContext.strokeStyle = '#17191b';
    forestContext.lineWidth = 8;
    forestContext.beginPath();
    forestContext.moveTo(-7 - stride, sockTop);
    forestContext.lineTo(-7 - stride * 1.35, -5);
    forestContext.moveTo(7 + stride, sockTop);
    forestContext.lineTo(7 + stride * 1.35, -5);
    forestContext.stroke();
    forestContext.strokeStyle = '#f6f0e5';
    forestContext.lineWidth = 5;
    forestContext.stroke();
    forestContext.strokeStyle = '#27262a';
    forestContext.lineWidth = 2.3;
    for (let stripe = 0; stripe < 4; stripe += 1) {
      const ratio = 0.17 + stripe * 0.2;
      const leftX = -7 - stride * (1 + ratio * 0.35);
      const rightX = 7 + stride * (1 + ratio * 0.35);
      const stripeY = sockTop + ratio * (-5 - sockTop);
      forestContext.beginPath();
      forestContext.moveTo(leftX - 3, stripeY);
      forestContext.lineTo(leftX + 3, stripeY);
      forestContext.moveTo(rightX - 3, stripeY);
      forestContext.lineTo(rightX + 3, stripeY);
      forestContext.stroke();
    }

    [-7 - stride * 1.35, 7 + stride * 1.35].forEach((shoeX) => {
      forestContext.fillStyle = '#272329';
      forestContext.strokeStyle = '#17191b';
      forestContext.lineWidth = 1.8;
      forestContext.beginPath();
      forestContext.ellipse(shoeX, -3, 7, 3.8, 0, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.stroke();
      forestContext.strokeStyle = '#d9b786';
      forestContext.lineWidth = 1.1;
      forestContext.beginPath();
      forestContext.moveTo(shoeX - 2, -4);
      forestContext.quadraticCurveTo(shoeX, -5.5, shoeX + 2, -4);
      forestContext.stroke();
    });

    forestContext.fillStyle = '#19191c';
    forestContext.strokeStyle = '#111417';
    forestContext.lineWidth = 2.2;
    forestContext.beginPath();
    forestContext.moveTo(-12, -51);
    forestContext.quadraticCurveTo(-14, -50, -14, -46);
    forestContext.lineTo(-12, -37);
    forestContext.quadraticCurveTo(0, -34, 12, -37);
    forestContext.lineTo(14, -46);
    forestContext.quadraticCurveTo(14, -50, 12, -51);
    forestContext.closePath();
    forestContext.fill();
    forestContext.stroke();
    forestContext.strokeStyle = '#776453';
    forestContext.lineWidth = 1.2;
    forestContext.beginPath();
    forestContext.moveTo(0, -48);
    forestContext.lineTo(0, -35);
    forestContext.stroke();

    forestContext.fillStyle = '#ead9bc';
    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 2.2;
    forestContext.beginPath();
    forestContext.moveTo(-10, -83);
    forestContext.quadraticCurveTo(0, -88, 10, -83);
    forestContext.quadraticCurveTo(14, -81, 13, -76);
    forestContext.lineTo(13, -50);
    forestContext.quadraticCurveTo(0, -46, -13, -50);
    forestContext.lineTo(-13, -76);
    forestContext.quadraticCurveTo(-14, -81, -10, -83);
    forestContext.closePath();
    forestContext.fill();
    forestContext.save();
    forestContext.beginPath();
    forestContext.moveTo(-10, -83);
    forestContext.quadraticCurveTo(0, -88, 10, -83);
    forestContext.quadraticCurveTo(14, -81, 13, -76);
    forestContext.lineTo(13, -50);
    forestContext.quadraticCurveTo(0, -46, -13, -50);
    forestContext.lineTo(-13, -76);
    forestContext.quadraticCurveTo(-14, -81, -10, -83);
    forestContext.closePath();
    forestContext.clip();
    forestContext.strokeStyle = '#302b2b';
    forestContext.lineWidth = 3;
    for (let stripeY = -79; stripeY <= -50; stripeY += 7) {
      forestContext.beginPath();
      forestContext.moveTo(-17, stripeY);
      forestContext.lineTo(17, stripeY);
      forestContext.stroke();
    }
    forestContext.restore();
    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 2.2;
    forestContext.beginPath();
    forestContext.moveTo(-10, -83);
    forestContext.quadraticCurveTo(0, -88, 10, -83);
    forestContext.quadraticCurveTo(14, -81, 13, -76);
    forestContext.lineTo(13, -50);
    forestContext.quadraticCurveTo(0, -46, -13, -50);
    forestContext.lineTo(-13, -76);
    forestContext.quadraticCurveTo(-14, -81, -10, -83);
    forestContext.closePath();
    forestContext.stroke();

    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 10;
    forestContext.lineCap = 'round';
    forestContext.lineJoin = 'round';
    forestContext.beginPath();
    forestContext.moveTo(-10, -78);
    forestContext.bezierCurveTo(-18 - armSwing, -76, -18 - armSwing, -67, -17 - armSwing, -60);
    forestContext.moveTo(10, -78);
    forestContext.bezierCurveTo(18 + armSwing * 0.5, -76, 18 + armSwing, -67, 17 + armSwing, -61);
    forestContext.bezierCurveTo(16, -55, handX, handY + 8, handX, handY);
    forestContext.stroke();
    forestContext.strokeStyle = '#ead9bc';
    forestContext.lineWidth = 6.5;
    forestContext.stroke();
    forestContext.strokeStyle = '#302b2b';
    forestContext.lineWidth = 1.8;
    forestContext.beginPath();
    forestContext.moveTo(-18 - armSwing, -69);
    forestContext.quadraticCurveTo(-15 - armSwing, -71, -12 - armSwing, -71);
    forestContext.moveTo(12, -71);
    forestContext.quadraticCurveTo(16, -69, 19, -68);
    forestContext.stroke();

    [-17 - armSwing, handX].forEach((handPositionX, index) => {
      const handPositionY = index === 0 ? -60 : handY;
      forestContext.fillStyle = '#f2c9a9';
      forestContext.strokeStyle = '#1b2022';
      forestContext.lineWidth = 1.4;
      forestContext.beginPath();
      forestContext.arc(handPositionX, handPositionY, 3.2, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.stroke();
    });

    forestContext.strokeStyle = '#17191b';
    forestContext.lineWidth = 1.7;
    forestContext.beginPath();
    forestContext.moveTo(-6, -82);
    forestContext.quadraticCurveTo(0, -74, 6, -82);
    forestContext.quadraticCurveTo(3, -68, 0, -56);
    forestContext.quadraticCurveTo(-3, -68, -6, -82);
    forestContext.stroke();
    forestContext.strokeStyle = '#92918c';
    forestContext.lineWidth = 0.7;
    forestContext.beginPath();
    forestContext.moveTo(-4, -80);
    forestContext.quadraticCurveTo(1, -72, 1, -60);
    forestContext.stroke();
    forestContext.fillStyle = '#303236';
    forestContext.strokeStyle = '#17191b';
    forestContext.lineWidth = 1.2;
    forestContext.beginPath();
    forestContext.arc(0, -55, 2.4, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.stroke();

    forestContext.strokeStyle = '#282428';
    forestContext.lineWidth = 2.4;
    forestContext.beginPath();
    forestContext.arc(25, -32, 6, Math.PI, 0);
    forestContext.stroke();
    forestContext.fillStyle = '#b9824d';
    forestContext.strokeStyle = '#282428';
    forestContext.lineWidth = 1.8;
    forestContext.beginPath();
    forestContext.roundRect(19, -33, 12, 12, [2, 2, 3, 3]);
    forestContext.fill();
    forestContext.stroke();
    forestContext.strokeStyle = '#e2bd82';
    forestContext.lineWidth = 0.8;
    forestContext.beginPath();
    forestContext.moveTo(22, -31);
    forestContext.lineTo(22, -22);
    forestContext.moveTo(27, -31);
    forestContext.lineTo(27, -22);
    forestContext.stroke();
    for (let index = 0; index < Math.min(basketCount, 3); index += 1) {
      const mushroomX = 21 + index * 4;
      const mushroomY = -35 - (index % 2) * 2;
      forestContext.fillStyle = '#ba3843';
      forestContext.strokeStyle = '#5c2930';
      forestContext.lineWidth = 0.7;
      forestContext.beginPath();
      forestContext.ellipse(mushroomX, mushroomY, 3, 2, 0, Math.PI, 0);
      forestContext.fill();
      forestContext.stroke();
      forestContext.fillStyle = '#fff3de';
      forestContext.beginPath();
      forestContext.arc(mushroomX, mushroomY - 0.6, 0.55, 0, Math.PI * 2);
      forestContext.fill();
    }

    forestContext.fillStyle = '#d99b69';
    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 2;
    forestContext.beginPath();
    forestContext.ellipse(-20, -103, 4, 6, 0, 0, Math.PI * 2);
    forestContext.ellipse(20, -103, 4, 6, 0, 0, Math.PI * 2);
    forestContext.closePath();
    forestContext.fill();
    forestContext.stroke();

    forestContext.fillStyle = '#f6d8bf';
    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 2.5;
    forestContext.beginPath();
    forestContext.ellipse(0, -104, 21, 23, 0, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.stroke();

    forestContext.fillStyle = '#d99b69';
    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 2;
    forestContext.beginPath();
    forestContext.ellipse(-20, -103, 4, 6, 0, 0, Math.PI * 2);
    forestContext.ellipse(20, -103, 4, 6, 0, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.stroke();
    forestContext.fillStyle = '#f6d8bf';
    forestContext.lineWidth = 2.5;
    forestContext.beginPath();
    forestContext.ellipse(0, -104, 21, 23, 0, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.stroke();
    const noseBlush = forestContext.createRadialGradient(0, -101, 0, 0, -101, 5);
    noseBlush.addColorStop(0, 'rgba(238, 139, 151, .2)');
    noseBlush.addColorStop(0.55, 'rgba(238, 139, 151, .08)');
    noseBlush.addColorStop(1, 'rgba(238, 139, 151, 0)');
    forestContext.fillStyle = noseBlush;
    forestContext.beginPath();
    forestContext.ellipse(0, -101, 5, 1.8, 0, 0, Math.PI * 2);
    forestContext.fill();

    forestContext.fillStyle = '#fff8ef';
    forestContext.strokeStyle = '#31221f';
    forestContext.lineWidth = 1.4;
    [-8.5, 8.5].forEach((eyeX) => {
      forestContext.beginPath();
      forestContext.ellipse(eyeX, -108, 6.4, 8.1, eyeX < 0 ? -0.08 : 0.08, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.stroke();
      forestContext.fillStyle = '#82502f';
      forestContext.beginPath();
      forestContext.ellipse(eyeX + 0.7, -107.5, 4.1, 5.5, 0, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.fillStyle = '#241a18';
      forestContext.beginPath();
      forestContext.ellipse(eyeX + 1, -107.2, 2.4, 4, 0, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.fillStyle = '#fffefa';
      forestContext.beginPath();
      forestContext.arc(eyeX - 0.5, -110.2, 1.8, 0, Math.PI * 2);
      forestContext.arc(eyeX + 2.4, -104.8, 0.8, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.fillStyle = '#fff8ef';
    });

    forestContext.strokeStyle = '#55372e';
    forestContext.lineWidth = 1.7;
    forestContext.beginPath();
    forestContext.moveTo(-14, -118);
    forestContext.quadraticCurveTo(-9, -121, -5, -118);
    forestContext.moveTo(5, -118);
    forestContext.quadraticCurveTo(10, -121, 14, -118);
    forestContext.stroke();

    forestContext.fillStyle = '#db927f';
    forestContext.beginPath();
    forestContext.arc(0, -99, 1.5, 0, Math.PI * 2);
    forestContext.fill();
    forestContext.strokeStyle = '#9b5b54';
    forestContext.lineWidth = 1.8;
    forestContext.beginPath();
    forestContext.moveTo(-4.5, -92.5);
    forestContext.quadraticCurveTo(0, -87.5, 4.5, -92.5);
    forestContext.stroke();

    forestContext.strokeStyle = '#1b2022';
    forestContext.lineWidth = 7;
    forestContext.beginPath();
    forestContext.moveTo(-22, -125);
    forestContext.bezierCurveTo(-26, -115, -26, -99, -23, -83);
    forestContext.moveTo(22, -125);
    forestContext.bezierCurveTo(26, -115, 26, -99, 23, -83);
    forestContext.stroke();
    forestContext.strokeStyle = '#d96d32';
    forestContext.lineWidth = 4.5;
    forestContext.stroke();

    forestContext.restore();
  }

  function updateEntryScene(time) {
    if (!entryPage || !doorButton) return;

    const delta = lastCharacterTime ? Math.min(50, time - lastCharacterTime) : 0;
    lastCharacterTime = time;

    if (gateState === 'closed') {
      updateMushroomGame(time, delta);
      if (!activeHarvest) {
        walkerX += walkerDirection * delta * 0.045;
        walkPhase += delta * 0.006;
        if (walkerX >= width * 0.48) walkerDirection = -1;
        if (walkerX <= width * 0.1) walkerDirection = 1;
      }
    } else if (gateState === 'knocking') {
      if (time - gateStarted >= (reducedMotion.matches ? 80 : 1050)) {
        gateState = 'approaching';
        gateStarted = time;
        approachStartX = walkerX;
        approachTargetX = Math.max(width * 0.1, houseX - doorWidth * 0.72);
        doorButton.classList.remove('is-knocking');
        if (gateStatus) gateStatus.textContent = 'She heard the knock and is coming to open the door.';
      }
    } else if (gateState === 'approaching') {
      const duration = reducedMotion.matches ? 1 : Math.max(1300, Math.abs(approachTargetX - approachStartX) / 0.2);
      const progress = Math.min(1, (time - gateStarted) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      walkerX = approachStartX + (approachTargetX - approachStartX) * eased;
      walkPhase += delta * 0.009;
      walkerDirection = approachTargetX >= approachStartX ? 1 : -1;
      if (progress >= 1) {
        gateState = 'opening';
        gateStarted = time;
        if (gateStatus) gateStatus.textContent = 'The mushroom house door is opening.';
      }
    } else if (gateState === 'opening') {
      walkerX = approachTargetX;
      walkerDirection = 1;
      if (time - gateStarted >= (reducedMotion.matches ? 1 : 1050)) {
        gateState = 'open';
        playPrincessSparkle();
        document.body.classList.add('forest-gate-open');
        document.documentElement.classList.remove('forest-gate-closed');
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        doorButton.hidden = true;
        if (gateStatus) gateStatus.textContent = 'Welcome inside. The navigation and page content are now available.';
        const navToggle = document.querySelector('.nav-toggle');
        const firstNavLink = document.querySelector('#primary-nav a');
        if (navToggle && window.getComputedStyle(navToggle).display !== 'none') {
          navToggle.focus();
        } else if (firstNavLink) {
          firstNavLink.focus();
        }
      }
    } else {
      walkerX = approachTargetX;
      walkerDirection = 1;
    }

    if (gateState === 'opening') {
      const progress = Math.min(1, (time - gateStarted) / (reducedMotion.matches ? 1 : 1050));
      doorButton.style.opacity = String(1 - progress);
      doorButton.style.pointerEvents = 'none';
    } else if (gateState === 'closed' || gateState === 'knocking' || gateState === 'approaching') {
      doorButton.style.opacity = '1';
      doorButton.style.pointerEvents = 'auto';
    }
  }

  function drawEntryScene(time) {
    if (!entryPage) return;
    drawHouse(time);
    if (gateState === 'opening' || gateState === 'open') return;
    const picking = activeHarvest && activeHarvest.phase === 'picking';
    drawGirl(walkerX, time, walkerDirection, picking, basketMushrooms);
    drawTossedMushroom(time);
  }

  function drawForest(time) {
    const seconds = time / 1000;
    const sky = forestContext.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#102729');
    sky.addColorStop(0.48, '#173736');
    sky.addColorStop(1, '#091a1a');
    forestContext.fillStyle = sky;
    forestContext.fillRect(0, 0, width, height);

    const moonGlow = forestContext.createRadialGradient(width * 0.76, height * 0.2, 0, width * 0.76, height * 0.2, height * 0.55);
    moonGlow.addColorStop(0, 'rgba(116, 164, 151, .2)');
    moonGlow.addColorStop(1, 'rgba(23, 55, 54, 0)');
    forestContext.fillStyle = moonGlow;
    forestContext.fillRect(0, 0, width, height * 0.9);

    const sunbeams = [
      [0.12, 0.3, 0.32, 0.47],
      [0.48, 0.62, 0.57, 0.73],
      [0.82, 0.71, 0.98, 0.9]
    ];
    forestContext.save();
    sunbeams.forEach(([top, bottom, spreadTop, spreadBottom], index) => {
      const beam = forestContext.createLinearGradient(0, height * 0.04, 0, height * 0.76);
      beam.addColorStop(0, 'rgba(255, 213, 135, .12)');
      beam.addColorStop(0.35, 'rgba(255, 210, 125, .07)');
      beam.addColorStop(1, 'rgba(255, 194, 109, 0)');
      const drift = reducedMotion.matches ? 0 : Math.sin(seconds * 0.18 + index) * width * 0.012;
      forestContext.fillStyle = beam;
      forestContext.beginPath();
      forestContext.moveTo(width * top + drift, height * 0.04);
      forestContext.lineTo(width * spreadTop + drift, height * 0.04);
      forestContext.lineTo(width * spreadBottom + drift, height * 0.76);
      forestContext.lineTo(width * bottom + drift, height * 0.76);
      forestContext.closePath();
      forestContext.fill();
    });
    forestContext.restore();

    forestContext.fillStyle = 'rgba(5, 18, 20, .34)';
    forestContext.beginPath();
    forestContext.ellipse(width * 0.53, height * 0.88, width * 0.9, height * 0.2, 0, 0, Math.PI * 2);
    forestContext.fill();

    trees.filter((tree) => !tree.layer).forEach((tree) => drawTree(tree, seconds, offsetX * 0.17));

    fireflies.forEach((fly, index) => {
      const drift = reducedMotion.matches ? 0 : Math.sin(seconds * 0.8 + fly.phase) * 11;
      const x = fly.x + offsetX * 0.28 + Math.sin(seconds * 0.3 + fly.phase) * (reducedMotion.matches ? 0 : 7);
      const y = fly.y + drift + offsetY * 0.16;
      const pulse = reducedMotion.matches ? 0.7 : 0.48 + (Math.sin(seconds * 2 + fly.phase) + 1) * 0.23;
      const glow = forestContext.createRadialGradient(x, y, 0, x, y, fly.size * 5);
      glow.addColorStop(0, `rgba(206, 230, 155, ${pulse})`);
      glow.addColorStop(1, 'rgba(206, 230, 155, 0)');
      forestContext.fillStyle = glow;
      forestContext.beginPath();
      forestContext.arc(x, y, fly.size * 5, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.fillStyle = index % 3 === 0 ? '#f0efaf' : '#cce59b';
      forestContext.globalAlpha = pulse;
      forestContext.beginPath();
      forestContext.arc(x, y, fly.size * 0.65, 0, Math.PI * 2);
      forestContext.fill();
      forestContext.globalAlpha = 1;
    });

    trees.filter((tree) => tree.layer).forEach((tree) => drawTree(tree, seconds, offsetX * 0.48));

    const ground = forestContext.createLinearGradient(0, height * 0.81, 0, height);
    ground.addColorStop(0, '#19382e');
    ground.addColorStop(0.48, '#10281f');
    ground.addColorStop(1, '#071714');
    forestContext.fillStyle = ground;
    forestContext.beginPath();
    forestContext.moveTo(0, height * 0.86);
    forestContext.quadraticCurveTo(width * 0.35, height * 0.79, width * 0.66, height * 0.88);
    forestContext.quadraticCurveTo(width * 0.85, height * 0.92, width, height * 0.83);
    forestContext.lineTo(width, height);
    forestContext.lineTo(0, height);
    forestContext.closePath();
    forestContext.fill();

    forestContext.strokeStyle = 'rgba(83, 125, 87, .48)';
    forestContext.lineWidth = 1;
    for (let blade = 0; blade < width / 13; blade += 1) {
      const x = (blade * 37) % width;
      const y = height * (0.86 + ((blade * 17) % 13) / 100);
      forestContext.beginPath();
      forestContext.moveTo(x, y + 9);
      forestContext.quadraticCurveTo(x + (blade % 2 ? 5 : -5), y, x + (blade % 2 ? 8 : -8), y - 7);
      forestContext.stroke();
    }

    mushrooms.slice().sort((first, second) => first.depth - second.depth)
      .forEach((mushroom) => drawMushroom(mushroom, time));
    if (entryPage && gateState === 'closed') {
      gameMushrooms.forEach((mushroom) => drawPickableMushroom(mushroom, time));
    }

    const shade = forestContext.createLinearGradient(0, 0, 0, height);
    shade.addColorStop(0, 'rgba(4, 17, 20, .18)');
    shade.addColorStop(0.56, 'rgba(4, 16, 18, .16)');
    shade.addColorStop(1, 'rgba(3, 12, 12, .43)');
    forestContext.fillStyle = shade;
    forestContext.fillRect(0, 0, width, height);
    drawEntryScene(time);
    if (entryPage) drawGameEffects(time);
  }

  function animateForest(time) {
    animationFrame = 0;
    if (reducedMotion.matches) {
      offsetX = 0;
      offsetY = 0;
    } else {
      offsetX += (targetX - offsetX) * 0.035;
      offsetY += (targetY - offsetY) * 0.035;
    }
    updateEntryScene(time);
    drawForest(time);
    if (!reducedMotion.matches || (entryPage && gateState !== 'open')) {
      animationFrame = window.requestAnimationFrame(animateForest);
    }
  }

  function startForest() {
    if ((!reducedMotion.matches || (entryPage && gateState !== 'open')) && !animationFrame && !document.hidden) {
      animationFrame = window.requestAnimationFrame(animateForest);
    }
  }

  function stopForest() {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  window.addEventListener('resize', resizeForest);
  window.addEventListener('pointermove', (event) => {
    if (!reducedMotion.matches) {
      targetX = ((event.clientX / width) - 0.5) * 42;
      targetY = ((event.clientY / height) - 0.5) * 24;
    }
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopForest();
    } else {
      startForest();
    }
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      stopForest();
      offsetX = 0;
      offsetY = 0;
      drawForest(0);
      startForest();
    } else {
      startForest();
    }
  });

  resizeForest();
  if (entryPage && doorButton) {
    document.body.classList.add('forest-entry-ready');
    document.documentElement.classList.add('forest-gate-closed');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    doorButton.hidden = false;
    if (gateStatus) gateStatus.textContent = 'Knock on the red mushroom house door to come inside.';
    document.addEventListener('pointerdown', handleMushroomPointer);
    doorButton.addEventListener('click', () => {
      if (gateState !== 'closed') return;
      const audioReady = resumeForestAudioContext();
      playWoodenKnock(audioReady);
      if (activeHarvest) activeHarvest.mushroom.selected = false;
      activeHarvest = null;
      gateState = 'knocking';
      gateStarted = performance.now();
      doorButton.disabled = true;
      doorButton.classList.add('is-knocking');
      if (gateStatus) gateStatus.textContent = 'Knock, knock. Someone is home.';
      startForest();
    });
  }
  startForest();
}

if (navigationToggle && navigationLinks) {
  navigationToggle.addEventListener('click', () => {
    const expanded = navigationToggle.getAttribute('aria-expanded') === 'true';
    navigationToggle.setAttribute('aria-expanded', String(!expanded));
    navigationLinks.classList.toggle('is-open', !expanded);
  });

  navigationLinks.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navigationToggle.setAttribute('aria-expanded', 'false');
      navigationLinks.classList.remove('is-open');
    }
  });
}

const profileImage = document.querySelector('.profile-photo img');

if (profileImage) {
  const showProfileImage = () => {
    if (profileImage.naturalWidth > 0) {
      profileImage.closest('.profile-photo').classList.add('has-photo');
    }
  };

  if (profileImage.complete) {
    showProfileImage();
  } else {
    profileImage.addEventListener('load', showProfileImage, { once: true });
  }
}

const quizPanel = document.querySelector('#quiz-panel');
const quizPrompt = document.querySelector('#quiz-prompt');
const quizAnswers = document.querySelector('#quiz-answers');
const quizFeedback = document.querySelector('#quiz-feedback');
const quizAlert = document.querySelector('#quiz-alert');
const quizProgress = document.querySelector('#quiz-progress');
const quizProgressLabel = document.querySelector('#quiz-progress-label');
const quizScore = document.querySelector('#quiz-score');
const quizAction = document.querySelector('#quiz-action');
const quizResult = document.querySelector('#quiz-result');
const quizResultTitle = document.querySelector('#quiz-result-title');
const quizResultCopy = document.querySelector('#quiz-result-copy');
const quizRestart = document.querySelector('#quiz-restart');

if (quizPanel && quizPrompt && quizAnswers && quizFeedback && quizAlert && quizProgress instanceof HTMLProgressElement &&
    quizProgressLabel && quizScore && quizAction instanceof HTMLButtonElement && quizResult &&
    quizResultTitle && quizResultCopy && quizRestart instanceof HTMLButtonElement) {
  const questions = [
    {
      prompt: 'What was Chichak’s state exam score?',
      answers: ['639.1', '603.9', '693.1', '631.9'],
      correct: 0
    },
    {
      prompt: 'Which subject did Chichak love and compete in Olympiads for, reaching the finals?',
      answers: ['Physics', 'Math', 'Informatics', 'Biology'],
      correct: 3
    },
    {
      prompt: 'Which subject did Chichak study last month and get a full score in?',
      answers: ['Math', 'Physics', 'Chemistry', 'Literature'],
      correct: 2
    },
    {
      prompt: 'Which creative activity has Chichak loved since childhood?',
      answers: ['Composing film scores', 'Writing novels', 'Drawing from imagination and references', 'Making animations'],
      correct: 2
    },
    {
      prompt: 'What is Chichak’s plan after completing an EEE bachelor’s degree?',
      answers: ['Study physics and work toward a PhD', 'Switch to filmmaking', 'Become a literature professor', 'Stop studying'],
      correct: 0
    }
  ];

  let questionIndex = 0;
  let correctAnswers = 0;
  let answered = false;

  const renderQuestion = () => {
    const question = questions[questionIndex];
    quizPrompt.textContent = question.prompt;
    quizAnswers.replaceChildren();
    question.answers.forEach((answer, answerIndex) => {
      const label = document.createElement('label');
      label.className = 'quiz-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'about-quiz-answer';
      input.value = String(answerIndex);
      label.append(input, document.createTextNode(answer));
      quizAnswers.append(label);
    });
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
    quizAlert.hidden = true;
    quizAction.disabled = true;
    quizAction.textContent = 'Check answer';
    quizProgressLabel.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
    quizProgress.max = questions.length;
    quizProgress.value = questionIndex;
    quizProgress.textContent = `${questionIndex} of ${questions.length} questions answered`;
    answered = false;
  };

  quizAnswers.addEventListener('change', () => {
    if (!answered) quizAction.disabled = false;
  });

  quizAction.addEventListener('click', () => {
    const audioReady = resumeForestAudioContext();
    if (!answered) {
      const selected = quizAnswers.querySelector('input:checked');
      if (!(selected instanceof HTMLInputElement)) return;

      const selectedIndex = Number(selected.value);
      const question = questions[questionIndex];
      const isCorrect = selectedIndex === question.correct;
      if (isCorrect) correctAnswers += 1;
      quizScore.textContent = String(correctAnswers);
      quizProgress.value = questionIndex + 1;
      quizProgress.textContent = `${questionIndex + 1} of ${questions.length} questions answered`;
      quizAnswers.querySelectorAll('input').forEach((input) => {
        input.disabled = true;
      });
      const selectedOption = selected.closest('.quiz-option');
      if (selectedOption) selectedOption.classList.add(isCorrect ? 'is-correct' : 'is-incorrect');
      if (isCorrect) {
        speakForestFeedback('Yay!', 1.75, 1.05);
      } else {
        playWrongAnswerAlarm(audioReady);
        speakForestFeedback('Daaang!', 0.65, 0.75);
        quizAlert.hidden = false;
        quizFeedback.classList.add('is-wrong');
        const correctOption = quizAnswers.querySelectorAll('.quiz-option')[question.correct];
        if (correctOption) correctOption.classList.add('is-answer-key');
      }
      if (isCorrect) {
        quizFeedback.classList.add('is-right');
        quizFeedback.textContent = 'That’s right!';
      } else {
        quizFeedback.textContent = `Not quite — the answer is “${question.answers[question.correct]}.”`;
      }
      quizAction.textContent = questionIndex === questions.length - 1
        ? 'See my score'
        : 'Next question';
      answered = true;
      return;
    }

    if (questionIndex < questions.length - 1) {
      questionIndex += 1;
      renderQuestion();
      return;
    }

    quizPanel.hidden = true;
    quizResult.hidden = false;
    quizProgress.value = questions.length;
    quizProgress.textContent = `${questions.length} of ${questions.length} questions answered`;
    quizProgressLabel.textContent = 'Quiz complete!';
    const moreThanThreeIncorrect = questions.length - correctAnswers > 3;
    quizResultTitle.textContent = moreThanThreeIncorrect
      ? 'CONGRATZ U WERE HORRIBLE :333'
      : correctAnswers === questions.length
        ? 'A perfect score!'
        : 'Thanks for playing!';
    quizResultCopy.textContent = `You got ${correctAnswers} out of ${questions.length} correct. Thanks for getting to know me — there’s always more to discover about physics, drawing, and everything in between.`;
    if (moreThanThreeIncorrect) {
      speakForestFeedback('Congrats, you were horrible!', 1.2, 0.95);
    } else {
      playPrincessSparkle(audioReady);
      speakForestFeedback('Congratulations!', 1.65, 0.95);
    }
    quizRestart.focus();
  });

  quizRestart.addEventListener('click', () => {
    questionIndex = 0;
    correctAnswers = 0;
    quizScore.textContent = '0';
    quizResult.hidden = true;
    quizPanel.hidden = false;
    renderQuestion();
    quizPrompt.focus();
  });

  renderQuestion();
}

const projectScreenshots = Array.from(document.querySelectorAll('.project-screenshot'));

projectScreenshots.forEach((screenshot) => {
  const projectVisual = screenshot.closest('.project-visual');
  const fallbackArtwork = projectVisual ? projectVisual.querySelector('.project-art') : null;
  const useFallback = () => {
    screenshot.classList.add('is-unavailable');
  };
  const useScreenshot = () => {
    if (fallbackArtwork) fallbackArtwork.classList.add('is-hidden');
  };

  if (screenshot.complete) {
    if (screenshot.naturalWidth > 0) {
      useScreenshot();
    } else {
      useFallback();
    }
  } else {
    screenshot.addEventListener('load', useScreenshot, { once: true });
    screenshot.addEventListener('error', useFallback, { once: true });
  }
});

const videoModal = document.querySelector('#project-video-modal');
const projectVideo = document.querySelector('#project-video');
const videoModalTitle = document.querySelector('#video-modal-title');
const videoModalStatus = document.querySelector('#video-modal-status');
const videoModalClose = document.querySelector('.video-modal-close');
const videoButtons = Array.from(document.querySelectorAll('.watch-video'));

if (videoModal instanceof HTMLDialogElement && projectVideo instanceof HTMLIFrameElement &&
    videoModalTitle && videoModalStatus && videoModalClose && videoButtons.length) {
  let videoTrigger = null;

  videoButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (videoModal.open) return;
      const videoId = button.getAttribute('data-youtube-id');
      const title = button.getAttribute('data-video-title');
      if (!videoId || !title) return;

      videoTrigger = button;
      videoModalTitle.textContent = title;
      videoModalStatus.textContent = 'If playback does not start automatically, use the player controls.';
      videoModal.showModal();
      projectVideo.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    });
  });

  videoModalClose.addEventListener('click', () => {
    if (videoModal.open) videoModal.close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && videoModal.open) {
      event.preventDefault();
      videoModal.close();
    }
  });
  videoModal.addEventListener('click', (event) => {
    if (event.target === videoModal) videoModal.close();
  });
  videoModal.addEventListener('close', () => {
    projectVideo.removeAttribute('src');
    videoModalStatus.textContent = '';
    if (videoTrigger && videoTrigger.isConnected) videoTrigger.focus();
    videoTrigger = null;
  });
}
