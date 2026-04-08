// Data structure for levels
const levelsData = {
  1: [ // Level 1: Colors (Emojis)
    { sequence: ['🔴', '🔵', '🔴', '🔵', '?'], answer: '🔴', options: ['🔴', '🔵', '🟡'] },
    { sequence: ['🟡', '🟢', '🟡', '🟢', '?'], answer: '🟡', options: ['🟡', '🟢', '🔴'] },
    { sequence: ['🟣', '🟣', '🟠', '🟣', '🟣', '?'], answer: '🟠', options: ['🟣', '🟠', '🔵'] }
  ],
  2: [ // Level 2: Numbers
    { sequence: ['1', '2', '1', '2', '?'], answer: '1', options: ['1', '2', '3'] },
    { sequence: ['2', '4', '6', '8', '?'], answer: '10', options: ['9', '10', '12'] },
    { sequence: ['5', '10', '15', '?'], answer: '20', options: ['16', '20', '25'] }
  ],
  3: [ // Level 3: Shapes
    { sequence: ['⭐', '🌙', '⭐', '🌙', '?'], answer: '⭐', options: ['⭐', '🌙', '☀️'] },
    { sequence: ['🔺', '⬛', '⚪', '🔺', '⬛', '?'], answer: '⚪', options: ['🔺', '⬛', '⚪'] },
    { sequence: ['❤️', '💙', '💚', '❤️', '💙', '?'], answer: '💚', options: ['❤️', '💙', '💚'] }
  ],
  4: [ // Level 4: Mixed Logic
    { sequence: ['🔴', '2', '🔴', '4', '🔴', '?'], answer: '6', options: ['🔴', '5', '6'] },
    { sequence: ['A', 'B', 'C', 'A', 'B', '?'], answer: 'C', options: ['C', 'D', 'A'] },
    { sequence: ['🔺', '🔺', '🟦', '🔺', '🔺', '?'], answer: '🟦', options: ['🔺', '🟦', '🟢'] }
  ],
  5: [ // Level 5: Animals
    { sequence: ['🐶', '🐱', '🐶', '🐱', '?'], answer: '🐶', options: ['🐶', '🐱', '🐭'] },
    { sequence: ['🐸', '🐸', '🐷', '🐸', '🐸', '?'], answer: '🐷', options: ['🐸', '🐷', '🐵'] },
    { sequence: ['🦁', '🐯', '🐻', '🦁', '🐯', '?'], answer: '🐻', options: ['🐻', '🦁', '🐼'] }
  ],
  6: [ // Level 6: Fruits
    { sequence: ['🍎', '🍌', '🍎', '🍌', '?'], answer: '🍎', options: ['🍎', '🍌', '🍇'] },
    { sequence: ['🍉', '🍉', '🍓', '🍉', '🍉', '?'], answer: '🍓', options: ['🍓', '🍉', '🍒'] },
    { sequence: ['🥝', '🥥', '🍍', '🥝', '🥥', '?'], answer: '🍍', options: ['🍍', '🥥', '🥝'] }
  ],
  7: [ // Level 7: Math (+1)
    { sequence: ['1', '2', '3', '4', '?'], answer: '5', options: ['4', '5', '6'] },
    { sequence: ['5', '6', '7', '8', '?'], answer: '9', options: ['8', '9', '10'] },
    { sequence: ['10', '11', '12', '13', '?'], answer: '14', options: ['13', '14', '15'] }
  ],
  8: [ // Level 8: Math (+2)
    { sequence: ['2', '4', '6', '8', '?'], answer: '10', options: ['9', '10', '12'] },
    { sequence: ['1', '3', '5', '7', '?'], answer: '9', options: ['8', '9', '10'] },
    { sequence: ['10', '12', '14', '16', '?'], answer: '18', options: ['17', '18', '20'] }
  ],
  9: [ // Level 9: Vehicles
    { sequence: ['🚗', '🚕', '🚗', '🚕', '?'], answer: '🚗', options: ['🚗', '🚕', '🚓'] },
    { sequence: ['🚀', '🚀', '🛸', '🚀', '🚀', '?'], answer: '🛸', options: ['🛸', '🚀', '🚁'] },
    { sequence: ['🚲', '🛵', '🏍️', '🚲', '🛵', '?'], answer: '🏍️', options: ['🏍️', '🚲', '🛵'] }
  ],
  10: [ // Level 10: Master (Mixed logic, slightly longer)
    { sequence: ['🔴', '1', '🔵', '2', '🔴', '?'], answer: '1', options: ['1', '2', '3'] },
    { sequence: ['⭐', '⭐', '🌙', '🌙', '⭐', '?'], answer: '⭐', options: ['🌙', '⭐', '☀️'] },
    { sequence: ['A', '1', 'B', '2', 'C', '?'], answer: '3', options: ['3', '4', 'D'] }
  ]
};

// State
let currentLevel = 1;
const MAX_LEVELS = 10;
let currentPuzzleIndex = 0;
let unlockedLevel = parseInt(localStorage.getItem('unlockedLevel')) || 1;

// Audio Context (Simple Web Audio API beeps)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  if (type === 'correct') {
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
    oscillator.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.1); // C6
    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.3);
  } else if (type === 'complete') {
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // A4
    oscillator.frequency.setValueAtTime(554.37, audioCtx.currentTime + 0.1); // C#5
    oscillator.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.2); // E5
    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.5);
  }
}

// DOM Elements
const screens = {
  home: document.getElementById('home-screen'),
  game: document.getElementById('game-screen'),
  complete: document.getElementById('level-complete-screen')
};

const levelButtons = document.querySelectorAll('.level-btn');
const backBtn = document.getElementById('back-btn');
const levelTitle = document.getElementById('level-title');
const patternContainer = document.getElementById('pattern-container');
const optionsContainer = document.getElementById('options-container');
const feedbackMessage = document.getElementById('feedback-message');
const nextLevelBtn = document.getElementById('next-level-btn');
const homeBtn = document.getElementById('home-btn');

// Initialize
function init() {
  updateLevelLocks();
  
  levelButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const level = parseInt(e.target.dataset.level);
      if (level <= unlockedLevel) {
        startLevel(level);
      }
    });
  });

  backBtn.addEventListener('click', showHomeScreen);
  homeBtn.addEventListener('click', showHomeScreen);
  
  nextLevelBtn.addEventListener('click', () => {
    if (currentLevel < MAX_LEVELS) {
      startLevel(currentLevel + 1);
    } else {
      showHomeScreen();
    }
  });
}

function updateLevelLocks() {
  levelButtons.forEach(btn => {
    const level = parseInt(btn.dataset.level);
    if (level <= unlockedLevel) {
      btn.classList.remove('locked');
    } else {
      btn.classList.add('locked');
    }
  });
}

function showScreen(screenName) {
  Object.values(screens).forEach(screen => screen.classList.add('hidden'));
  screens[screenName].classList.remove('hidden');
}

function showHomeScreen() {
  updateLevelLocks();
  showScreen('home');
}

function startLevel(level) {
  currentLevel = level;
  currentPuzzleIndex = 0;
  levelTitle.textContent = `Level ${level}`;
  showScreen('game');
  loadPuzzle();
}

function loadPuzzle() {
  feedbackMessage.className = 'hidden';
  feedbackMessage.textContent = '';
  patternContainer.innerHTML = '';
  optionsContainer.innerHTML = '';

  const puzzle = levelsData[currentLevel][currentPuzzleIndex];

  // Render pattern sequence
  puzzle.sequence.forEach(item => {
    const div = document.createElement('div');
    div.className = 'pattern-item';
    if (item === '?') {
      div.classList.add('blank');
      div.id = 'blank-spot';
      div.textContent = '?';
    } else {
      div.textContent = item;
    }
    patternContainer.appendChild(div);
  });

  // If the sequence is longer than 5 items, inject the SVG connecting line
  if (puzzle.sequence.length > 5) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "svg-cue");
    svg.setAttribute("viewBox", "0 0 310 70");
    
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M 310 0 C 340 0, 340 35, 310 35 L 0 35 C -30 35, -30 70, 0 70 L 10 70");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#ffb74d");
    path.setAttribute("stroke-width", "4");
    path.setAttribute("stroke-dasharray", "8,6");
    path.setAttribute("stroke-linecap", "round");
    
    const polygon = document.createElementNS(svgNS, "polygon");
    polygon.setAttribute("points", "10,62 22,70 10,78");
    polygon.setAttribute("fill", "#ffb74d");
    
    svg.appendChild(path);
    svg.appendChild(polygon);
    patternContainer.appendChild(svg);
  }

  // Render options
  puzzle.options.forEach(option => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.addEventListener('click', () => checkAnswer(option, btn));
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selectedOption, btnElement) {
  const puzzle = levelsData[currentLevel][currentPuzzleIndex];
  const blankSpot = document.getElementById('blank-spot');

  if (selectedOption === puzzle.answer) {
    // Correct
    playSound('correct');
    blankSpot.textContent = puzzle.answer;
    blankSpot.classList.remove('blank');
    blankSpot.classList.add('correct-anim');
    
    feedbackMessage.textContent = '🌟 Correct! 🌟';
    feedbackMessage.className = 'correct-anim';
    feedbackMessage.style.color = '#4CAF50';

    // Disable all options
    document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

    setTimeout(() => {
      currentPuzzleIndex++;
      if (currentPuzzleIndex < levelsData[currentLevel].length) {
        loadPuzzle();
      } else {
        levelComplete();
      }
    }, 1500);

  } else {
    // Wrong
    btnElement.classList.add('wrong-anim');
    feedbackMessage.textContent = 'Oops! Try again 😊';
    feedbackMessage.className = '';
    feedbackMessage.style.color = '#FF6347';
    
    setTimeout(() => {
      btnElement.classList.remove('wrong-anim');
    }, 400);
  }
}

function levelComplete() {
  playSound('complete');
  if (currentLevel === unlockedLevel && currentLevel < MAX_LEVELS) {
    unlockedLevel++;
    localStorage.setItem('unlockedLevel', unlockedLevel);
  }
  
  if (currentLevel >= MAX_LEVELS) {
    nextLevelBtn.textContent = "Play Again! 🌟";
    nextLevelBtn.onclick = () => startLevel(1);
  } else {
    nextLevelBtn.textContent = "Next Level ➡️";
  }

  showScreen('complete');
}

// Start
init();