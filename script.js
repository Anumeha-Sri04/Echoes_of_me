const form = document.getElementById('queryForm');
const userQuery = document.getElementById('userQuery');
const stagesSection = document.getElementById('stages');
const echoContainer = document.getElementById('persona-section');
const adviceChild = document.getElementById('advice-past');
const adviceAdult = document.getElementById('advice-present');
const adviceOld = document.getElementById('advice-old');
const miniQuestChild = document.getElementById('game-placeholder balloon');
const miniQuestAdult = document.getElementById('game-placeholder-maze');
const miniQuestOld = document.getElementById('game-placeholder-talk');
const music=document.getElementById('music');
let musicPlaying = false;

// Toggle music on click
function startMusicOnce() {
    if (!musicPlaying) {
        music.play().catch(()=> {});
        musicPlaying = true;
    }
}
window.addEventListener('click', startMusicOnce);
window.addEventListener('keydown', startMusicOnce);  
let currentStageIndex = 0;
let userFeeling = '';

const stages = ['past', 'present', 'future'];
const echoes = {
    past: {
        name: 'Past Self',
        avatar: '👧',
        style: 'color:#ffb347;font-size:2.5rem;',
        intro: 'Hey! I remember when everything felt possible. Let’s play a little game!',
        adviceChild: {
            default: 'Sometimes, the best answers come from letting your imagination run wild. What would you do if anything was possible?',
            life: 'When I was little, I wanted to be everything! Maybe you can try something new, just for fun.',
            stuck: 'Remember how we used to make up games when we were bored? Try changing the rules!',
            giveup: 'Giving up was never an option when there was a world to explore!'
        },
        quest: function (cb) {
            miniQuestChild.innerHTML = '<p>Click the floating balloon!</p><div id="balloon" style="width:60px;height:80px;background:linear-gradient(120deg,#ffb347,#ffcc80);border-radius:30px 30px 30px 30px/40px 40px 40px 40px;position:relative;left:50%;margin:1rem auto;cursor:pointer;box-shadow:0 2px 8px #ffb34755;"></div>';
            document.getElementById('balloon').onclick = cb;
        }
    },
     present: {
        name: 'Present Self',
        avatar: '🧑',
        style: 'color:#6b7280;font-size:2.5rem;',
        intro: 'Okay, let’s be real. Things are complicated. But you’re here, and that matters.',
        adviceAdult: {
            default: 'It’s okay to feel conflicted. Try to focus on one small thing you can do right now.',
            life: 'You don’t have to have it all figured out. Take it one step at a time.',
            stuck: 'Feeling stuck is normal. Maybe talk to someone or take a short walk.',
            giveup: 'Rest if you need, but don’t quit. You’re stronger than you think.'
        },
        quest: function (cb) {
            miniQuestAdult.innerHTML = `
                <p>Help guide your present self to clarity. Complete the Maze!</p>
                <div id="game-area"></div>
            `;

            function createMazeGame(onComplete) {
                const gameArea = document.getElementById('game-area');
                gameArea.innerHTML = '';
                const mazeRows = 6;
                const mazeCols = 10;
                // Simple maze: 0 = open, 1 = wall
                const maze = [
                    [0,0,1,0,0,0,1,0,0,0],
                    [1,0,1,0,1,0,1,0,1,0],
                    [1,0,0,0,1,0,0,0,1,0],
                    [1,1,1,0,1,1,1,0,1,0],
                    [0,0,0,0,0,0,1,0,0,0],
                    [0,1,1,1,1,0,1,1,1,0]
                ];
                let playerPos = {row: 0, col: 0};
                const goalPos = {row: 5, col: 9};

                // Render maze
                for (let r = 0; r < mazeRows; r++) {
                    for (let c = 0; c < mazeCols; c++) {
                        const cell = document.createElement('div');
                        cell.className = 'maze-cell' + (maze[r][c] ? ' wall' : '');
                        cell.style.gridRow = r+1;
                        cell.style.gridColumn = c+1;
                        cell.id = `cell-${r}-${c}`;
                        gameArea.appendChild(cell);
                    }
                }
                // Player
                const player = document.createElement('div');
                player.className = 'maze-player';
                gameArea.appendChild(player);
                // Goal
                const goal = document.createElement('div');
                goal.className = 'maze-goal';
                goal.style.gridRow = goalPos.row+1;
                goal.style.gridColumn = goalPos.col+1;
                gameArea.appendChild(goal);

                function updatePlayer() {
                    player.style.gridRow = playerPos.row+1;
                    player.style.gridColumn = playerPos.col+1;
                }
                updatePlayer();

                function handleKey(e) {
                    let moved = false;
                    let {row, col} = playerPos;
                    if (e.key === 'ArrowUp' && row > 0 && !maze[row-1][col]) { row--; moved = true; }
                    if (e.key === 'ArrowDown' && row < mazeRows-1 && !maze[row+1][col]) { row++; moved = true; }
                    if (e.key === 'ArrowLeft' && col > 0 && !maze[row][col-1]) { col--; moved = true; }
                    if (e.key === 'ArrowRight' && col < mazeCols-1 && !maze[row][col+1]) { col++; moved = true; }
                    if (moved) e.preventDefault(); // Prevent page scroll on arrow keys
                    playerPos = {row, col};
                    updatePlayer();
                    if (row === goalPos.row && col === goalPos.col) {
                        window.removeEventListener('keydown', handleKey);
                        onComplete();
                    }
                }
                window.addEventListener('keydown', handleKey);
            }

            createMazeGame(() => {
                document.getElementById('advice-present').style.display = 'block';
                speakAdvice(getAdvice('present', userFeeling));
                document.getElementById('next-to-old').style.display = 'inline-block';
            });
        }
    },
    future: {
        name: 'Future Self',
        avatar: '🧓',
        style: 'color:#5a4fcf;font-size:2.5rem;',
        intro: 'I’ve seen where you’re going. You’ll be okay. Let’s finish this journey.',
        adviceOld: {
            default: 'Trust yourself. Every step you take shapes your story.',
            life: 'The path ahead is open. Keep moving forward, even if it’s slow.',
            stuck: 'You’ll look back and see how far you’ve come. Keep going.',
            giveup: 'Hope is a quiet strength. You’ll find your way.'
        },
        quest: function (cb) {
            miniQuestOld.innerHTML = `
                <p>Did you find the previous challenges difficult? No, right?</p>
                <p>Just like that, what you're going through now will one day feel like a small bump. Time changes everything — including how we view our struggles.</p>
                <button id="reflect-done" style="margin-top:1rem;">I understand</button>
            `;
            document.getElementById('reflect-done').onclick = cb;
        }
    }
};

const personaImages = {
    past: 'assets/images/child img.svg',
    present: 'assets/images/adult img.svg',
    future: 'assets/images/old.svg'
};

const stageBackgrounds = {
    past: 'url(assets/images/child bg.jpg)',
    present: 'url(assets/images/adult b.jpg)',
    future: 'url(assets/images/old bg.jpg)'
};

const murfApiKey = 'YOUR_MURF_API_KEY'; // Replace with your actual Murf API key

function speakAdvice(text) {
    // Placeholder for Murf API integration
    // Replace this with actual Murf API call
    // Example: fetch('https://api.murf.ai/speak', ...)
    console.log('Murf API would speak:', text);
}

function getAdvice(stage, userInput) {
  // Simple keyword mapping for advice selection
  const keywords = [
    { key: 'life', words: ['life', 'purpose', 'future', 'meaning'] },
    { key: 'stuck', words: ['stuck', 'trapped', 'blocked', 'lost'] },
    { key: 'giveup', words: ['give up', 'quit', 'hopeless', 'tired'] }
  ];
  let adviceKey = 'default';
  for (const {key, words} of keywords) {
    if (words.some(w => userInput.includes(w))) {
      adviceKey = key;
      break;
    }
  }
  if (stage === 'past') return echoes.past.adviceChild[adviceKey];
  if (stage === 'present') return echoes.present.adviceAdult[adviceKey];
  if (stage === 'future') return echoes.future.adviceOld[adviceKey];
  return '';
}

function showStage(stage) {
    // Set background
    stagesSection.style.backgroundImage = stageBackgrounds[stage];
    // Show only the relevant stage section
    document.querySelectorAll('.stage-block').forEach(el => el.style.display = 'none');
    document.getElementById(`${stage}-stage`).style.display = 'flex';
    // Scroll to stage
    document.getElementById(`${stage}-stage`).scrollIntoView({ behavior: 'smooth' });

    let adviceText = getAdvice(stage, userFeeling);
    if (stage === 'past') {
      document.getElementById('advice-past').textContent = adviceText;
    } else if (stage === 'present') {
      document.getElementById('advice-present').textContent = adviceText;
    } else if (stage === 'future') {
      document.getElementById('advice-old').textContent = adviceText;
    }
}

function renderStage() {
  const stage = stages[currentStageIndex];
  echoContainer.textContent = prompts[stage](userFeeling);
  advice.textContent = advices[stage];

  nextButton.style.display = currentStageIndex < stages.length - 1 ? 'inline-block' : 'none';
}

form.addEventListener('submit', e => {
    e.preventDefault();
    userFeeling = userQuery.value.trim().toLowerCase();
    if (!userFeeling) return;
    currentStageIndex = 0;
    showStage('past');
});

// --- Child (Past) Stage ---
// Hide advice and next button initially
const advicePast = document.getElementById('advice-past');
advicePast.style.display = 'none';
document.getElementById('next-to-adult').style.display = 'none';

const balloon = document.getElementById('balloon');
balloon.onclick = () => {
    advicePast.style.display = 'block';
    speakAdvice(getAdvice('past', userFeeling));
    document.getElementById('next-to-adult').style.display = 'inline-block';
};

document.getElementById('next-to-adult').onclick = () => {
    showStage('present');
    // Hide advice and next button until maze is solved
    const advicePresent = document.getElementById('advice-present');
    advicePresent.style.display = 'none';
    document.getElementById('next-to-old').style.display = 'none';
    // Create and show the maze
    const miniQuestAdult = document.getElementById('game-placeholder-maze');
    miniQuestAdult.innerHTML = `
        <p>Help guide your present self to clarity. Complete the Maze!</p>
        <div id="game-area"></div>
    `;
    createMazeGame(() => {
        advicePresent.style.display = 'block';
        speakAdvice(getAdvice('present', userFeeling));
        document.getElementById('next-to-old').style.display = 'inline-block';
    });
};

// --- Adult (Present) Stage ---
function createMazeGame(onComplete) {
    const gameArea = document.getElementById('game-area');
    gameArea.innerHTML = '';
    const mazeRows = 6;
    const mazeCols = 10;
    // Simple maze: 0 = open, 1 = wall
    const maze = [
        [0,0,1,0,0,0,1,0,0,0],
        [1,0,1,0,1,0,1,0,1,0],
        [1,0,0,0,1,0,0,0,1,0],
        [1,1,1,0,1,1,1,0,1,0],
        [0,0,0,0,0,0,1,0,0,0],
        [0,1,1,1,1,0,1,1,1,0]
    ];
    let playerPos = {row: 0, col: 0};
    const goalPos = {row: 5, col: 9};

    // Render maze
    for (let r = 0; r < mazeRows; r++) {
        for (let c = 0; c < mazeCols; c++) {
            const cell = document.createElement('div');
            cell.className = 'maze-cell' + (maze[r][c] ? ' wall' : '');
            cell.style.gridRow = r+1;
            cell.style.gridColumn = c+1;
            cell.id = `cell-${r}-${c}`;
            gameArea.appendChild(cell);
        }
    }
    // Player
    const player = document.createElement('div');
    player.className = 'maze-player';
    gameArea.appendChild(player);
    // Goal
    const goal = document.createElement('div');
    goal.className = 'maze-goal';
    goal.style.gridRow = goalPos.row+1;
    goal.style.gridColumn = goalPos.col+1;
    gameArea.appendChild(goal);

    function updatePlayer() {
        player.style.gridRow = playerPos.row+1;
        player.style.gridColumn = playerPos.col+1;
    }
    updatePlayer();

    function handleKey(e) {
        let moved = false;
        let {row, col} = playerPos;
        if (e.key === 'ArrowUp' && row > 0 && !maze[row-1][col]) { row--; moved = true; }
        if (e.key === 'ArrowDown' && row < mazeRows-1 && !maze[row+1][col]) { row++; moved = true; }
        if (e.key === 'ArrowLeft' && col > 0 && !maze[row][col-1]) { col--; moved = true; }
        if (e.key === 'ArrowRight' && col < mazeCols-1 && !maze[row][col+1]) { col++; moved = true; }
        if (moved) e.preventDefault(); // Prevent page scroll on arrow keys
        playerPos = {row, col};
        updatePlayer();
        if (row === goalPos.row && col === goalPos.col) {
            window.removeEventListener('keydown', handleKey);
            onComplete();
        }
    }
    window.addEventListener('keydown', handleKey);
}

// --- Old (Future) Stage ---
document.getElementById('next-to-old').onclick = () => {
    showStage('future');
    document.getElementById('advice-old').style.display = 'none';
    // Only show advice after clicking finish
};

document.getElementById('reflect-done').onclick = () => {
    document.getElementById('advice-old').style.display = 'block';
    speakAdvice(getAdvice('future', userFeeling));
};

// --- Persona SVGs ---
document.querySelectorAll('.persona-img').forEach(img => {
    const stage = img.dataset.stage;
    img.src = personaImages[stage];
});