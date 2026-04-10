const levels = [
  {
    id: 1,
    title: 'Diseños estructurales',
    subtitle: 'Nivel 1',
    grid: 3,
    image: 'assets/disenos.jpg',
    description: 'Gaudí trabajó el diseño arquitectónico con una intensa atención a la estructura, al equilibrio y a la relación entre forma y función.'
  },
  {
    id: 2,
    title: 'Modelo de plomadas',
    subtitle: 'Nivel 2',
    grid: 3,
    image: 'assets/plomadas.jpg',
    description: 'Las maquetas funiculares de cuerdas y pesos permitían estudiar arcos y cargas. Al invertirlas, aparecía la forma estructural buscada.'
  },
  {
    id: 3,
    title: 'Palacio episcopal',
    subtitle: 'Nivel 3',
    grid: 4,
    image: 'assets/palacio.jpg',
    description: 'La arquitectura monumental de Gaudí combina volumen, simbolismo y un uso expresivo de la piedra para construir espacios con identidad propia.'
  },
  {
    id: 4,
    title: 'Naturaleza orgánica',
    subtitle: 'Nivel 4',
    grid: 4,
    image: 'assets/naturaleza.jpeg',
    description: 'La observación de plantas, frutos y formas naturales fue una fuente constante en la obra de Gaudí, tanto a nivel decorativo como estructural.'
  },
  {
    id: 5,
    title: 'Trencadís',
    subtitle: 'Nivel 5',
    grid: 5,
    image: 'assets/trencadis.jpg',
    description: 'El trencadís, elaborado con fragmentos cerámicos, aporta textura, color y ritmo visual a numerosas superficies del universo gaudiniano.'
  }
];

const state = {
  currentLevelIndex: null,
  board: [],
  moves: 0,
  seconds: 0,
  timerId: null,
  started: false,
  completed: false
};

const homeScreen = document.getElementById('homeScreen');
const menuScreen = document.getElementById('menuScreen');
const gameScreen = document.getElementById('gameScreen');
const levelsGrid = document.getElementById('levelsGrid');
const enterButton = document.getElementById('enterButton');
const backToMenuButton = document.getElementById('backToMenuButton');
const restartButton = document.getElementById('restartButton');
const puzzleBoard = document.getElementById('puzzleBoard');
const gameSubtitle = document.getElementById('gameSubtitle');
const gameTitle = document.getElementById('gameTitle');
const gridValue = document.getElementById('gridValue');
const timeValue = document.getElementById('timeValue');
const movesValue = document.getElementById('movesValue');
const descriptionCard = document.getElementById('descriptionCard');
const completionModal = document.getElementById('completionModal');
const finalTime = document.getElementById('finalTime');
const finalMoves = document.getElementById('finalMoves');
const completionMenuButton = document.getElementById('completionMenuButton');
const nextLevelButton = document.getElementById('nextLevelButton');

function showScreen(target) {
  [homeScreen, menuScreen, gameScreen].forEach(screen => screen.classList.remove('active'));
  target.classList.add('active');
}

function formatTime(totalSeconds) {
  const min = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const sec = (totalSeconds % 60).toString().padStart(2, '0');
  return `${min}:${sec}`;
}

function renderLevels() {
  levelsGrid.innerHTML = '';
  levels.forEach((level, index) => {
    const card = document.createElement('article');
    card.className = 'level-card';
    card.innerHTML = `
      <div class="level-card-image" style="background-image:url('${level.image}')"></div>
      <div class="level-card-body">
        <p class="eyebrow">${level.subtitle}</p>
        <h3>${level.title}</h3>
        <div class="level-meta">
          <span>${level.grid} x ${level.grid}</span>
          <span>Puzle deslizante</span>
        </div>
        <p>${level.description}</p>
        <button class="primary-button" data-level-index="${index}">Jugar</button>
      </div>
    `;
    levelsGrid.appendChild(card);
  });
}

function createSolvedBoard(grid) {
  return Array.from({ length: grid * grid }, (_, i) => (i + 1) % (grid * grid));
}

function getEmptyIndex(board) {
  return board.indexOf(0);
}

function getNeighbors(index, grid) {
  const neighbors = [];
  const row = Math.floor(index / grid);
  const col = index % grid;
  if (row > 0) neighbors.push(index - grid);
  if (row < grid - 1) neighbors.push(index + grid);
  if (col > 0) neighbors.push(index - 1);
  if (col < grid - 1) neighbors.push(index + 1);
  return neighbors;
}

function shuffleBoard(board, grid, steps = 300) {
  let current = [...board];
  let emptyIndex = getEmptyIndex(current);
  let previousIndex = -1;
  for (let i = 0; i < steps; i++) {
    let neighbors = getNeighbors(emptyIndex, grid).filter(index => index !== previousIndex);
    if (!neighbors.length) neighbors = getNeighbors(emptyIndex, grid);
    const nextIndex = neighbors[Math.floor(Math.random() * neighbors.length)];
    [current[emptyIndex], current[nextIndex]] = [current[nextIndex], current[emptyIndex]];
    previousIndex = emptyIndex;
    emptyIndex = nextIndex;
  }
  if (isSolved(current)) {
    return shuffleBoard(board, grid, steps + 50);
  }
  return current;
}

function isSolved(board) {
  return board.every((value, index) => value === ((index + 1) % board.length));
}

function updateStats() {
  timeValue.textContent = formatTime(state.seconds);
  movesValue.textContent = String(state.moves);
}

function startTimerIfNeeded() {
  if (state.started || state.completed) return;
  state.started = true;
  state.timerId = window.setInterval(() => {
    state.seconds += 1;
    updateStats();
  }, 1000);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function renderBoard() {
  const level = levels[state.currentLevelIndex];
  puzzleBoard.innerHTML = '';
  puzzleBoard.style.gridTemplateColumns = `repeat(${level.grid}, 1fr)`;
  puzzleBoard.style.setProperty('--grid-size', String(level.grid));

  state.board.forEach((value, index) => {
    const tile = document.createElement('button');
    tile.className = 'tile';
    tile.type = 'button';
    if (value === 0) {
      tile.classList.add('empty');
      tile.disabled = true;
      tile.setAttribute('aria-label', 'Espacio vacío');
    } else {
      const solvedIndex = value - 1;
      const x = solvedIndex % level.grid;
      const y = Math.floor(solvedIndex / level.grid);
      tile.style.backgroundImage = `url('${level.image}')`;
      tile.style.backgroundPosition = `${(x / (level.grid - 1)) * 100}% ${(y / (level.grid - 1)) * 100}%`;
      tile.setAttribute('aria-label', `Mover pieza ${value}`);
      tile.addEventListener('click', () => attemptMove(index));
    }
    puzzleBoard.appendChild(tile);
  });
}

function attemptMove(tileIndex) {
  if (state.completed) return;
  const level = levels[state.currentLevelIndex];
  const emptyIndex = getEmptyIndex(state.board);
  const neighbors = getNeighbors(emptyIndex, level.grid);
  if (!neighbors.includes(tileIndex)) return;
  startTimerIfNeeded();
  [state.board[emptyIndex], state.board[tileIndex]] = [state.board[tileIndex], state.board[emptyIndex]];
  state.moves += 1;
  updateStats();
  renderBoard();
  if (isSolved(state.board)) {
    completeLevel();
  }
}

function openLevel(index) {
  const level = levels[index];
  state.currentLevelIndex = index;
  state.moves = 0;
  state.seconds = 0;
  state.started = false;
  state.completed = false;
  stopTimer();
  state.board = shuffleBoard(createSolvedBoard(level.grid), level.grid);

  gameSubtitle.textContent = level.subtitle;
  gameTitle.textContent = level.title;
  gridValue.textContent = `${level.grid} x ${level.grid}`;
  descriptionCard.textContent = level.description;
  updateStats();
  renderBoard();
  completionModal.classList.add('hidden');
  showScreen(gameScreen);
}

function completeLevel() {
  state.completed = true;
  stopTimer();
  finalTime.textContent = formatTime(state.seconds);
  finalMoves.textContent = String(state.moves);
  completionModal.classList.remove('hidden');
}

enterButton.addEventListener('click', () => showScreen(menuScreen));
backToMenuButton.addEventListener('click', () => {
  stopTimer();
  showScreen(menuScreen);
});
restartButton.addEventListener('click', () => {
  if (state.currentLevelIndex !== null) openLevel(state.currentLevelIndex);
});
completionMenuButton.addEventListener('click', () => {
  completionModal.classList.add('hidden');
  showScreen(menuScreen);
});
nextLevelButton.addEventListener('click', () => {
  completionModal.classList.add('hidden');
  const nextIndex = state.currentLevelIndex + 1;
  if (nextIndex < levels.length) {
    openLevel(nextIndex);
  } else {
    showScreen(menuScreen);
  }
});
completionModal.addEventListener('click', (event) => {
  if (event.target === completionModal) completionModal.classList.add('hidden');
});
levelsGrid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-level-index]');
  if (!button) return;
  openLevel(Number(button.dataset.levelIndex));
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.timerId) {
    stopTimer();
  } else if (!document.hidden && state.started && !state.completed && !state.timerId) {
    state.timerId = window.setInterval(() => {
      state.seconds += 1;
      updateStats();
    }, 1000);
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  });
}

renderLevels();
showScreen(homeScreen);
