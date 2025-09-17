// Game logic only - navigation is handled by Flask routing
document.addEventListener('DOMContentLoaded', function() {
    console.log('EduFun Games loaded successfully!');
});

// Game logic
function showGame(type) {
    const gameArea = document.getElementById('gameArea');
    if(type === 'math') {
        gameArea.innerHTML = `<div id="math-quiz"></div>`;
        startMathQuiz();
    }
    if(type === 'memory') {
        gameArea.innerHTML = `<div id="memory-game"></div>`;
        startMemoryGame();
    }
    if(type === 'word') {
        gameArea.innerHTML = `<div id="word-game"></div>`;
        startWordGame();
    }
    if(type === 'capital') {
        gameArea.innerHTML = `<div id="capital-game"></div>`;
        startCapitalGame();
    }
}

// Math Quiz Game
function startMathQuiz() {
    const quizDiv = document.getElementById('math-quiz');
    let score = 0, total = 0;
    
    function newQuestion() {
        const ops = ['+', '-', '×', '÷'];
        const op = ops[Math.floor(Math.random()*ops.length)];
        let a = Math.floor(Math.random()*20)+1;
        let b = Math.floor(Math.random()*20)+1;
        let answer;
        
        if(op === '+') answer = a + b;
        if(op === '-') answer = a - b;
        if(op === '×') answer = a * b;
        if(op === '÷') { 
            answer = a; 
            a = a*b; 
        }
        
        quizDiv.innerHTML = `
            <h3>Math Quiz</h3>
            <p><b>Score:</b> ${score} / ${total}</p>
            <p><b>What is ${a} ${op} ${b}?</b></p>
            <input type="number" id="ans" autocomplete="off" placeholder="Enter your answer">
            <br><br>
            <button id="submitAns">Submit Answer</button>
            <div id="math-feedback"></div>
            <br><br>
            <button onclick="document.getElementById('gameArea').innerHTML=''">Exit Game</button>
        `;
        
        document.getElementById('submitAns').onclick = () => {
            total++;
            let userAns = Number(document.getElementById('ans').value);
            let correct = op === '÷' ? (userAns === answer) : (userAns === answer);
            
            if (correct) {
                score++;
                document.getElementById('math-feedback').innerHTML = '<span style="color:green">✓ Correct!</span>';
            } else {
                document.getElementById('math-feedback').innerHTML = `<span style="color:red">✗ Wrong! The answer was ${answer}.</span>`;
            }
            setTimeout(newQuestion, 1500);
        };
        
        // Allow Enter key to submit
        document.getElementById('ans').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                document.getElementById('submitAns').click();
            }
        });
    }
    newQuestion();
}

// Memory Game
function startMemoryGame() {
    const pairs = 4;
    let cards = [];
    for(let i=1; i<=pairs; i++) { 
        cards.push(i,i); 
    }
    cards = cards.sort(()=>Math.random()-0.5);
    let open = [], matched = [], moves = 0;
    const memDiv = document.getElementById('memory-game');
    
    function render() {
        memDiv.innerHTML = `
            <h3>Memory Flip</h3>
            <p><b>Moves:</b> ${moves}</p>
            <p><b>Matched:</b> ${matched.length/2} / ${pairs}</p>
            <div style="display:grid;grid-template-columns:repeat(4,60px);gap:10px;justify-content:center;">
                ${cards.map((v,i)=>
                    `<button style="height:60px;font-size:1.5rem;"
                     ${matched.includes(i) ? 'disabled style="background:#44bd32;color:white;"':''}
                     onclick="flipCard(${i})">
                     ${open.includes(i)||matched.includes(i)?v:''}
                    </button>`
                ).join('')}
            </div>
            <div id="mem-feedback"></div>
            <br><br>
            <button onclick="document.getElementById('gameArea').innerHTML=''">Exit Game</button>
        `;
    }
    
    window.flipCard = function(i) {
        if(open.length==2 || open.includes(i) || matched.includes(i)) return;
        open.push(i);
        render();
        
        if(open.length==2) {
            moves++;
            if(cards[open[0]]==cards[open[1]]) {
                matched.push(...open);
                open = [];
                if(matched.length==cards.length) {
                    document.getElementById('mem-feedback').innerHTML = '<b style="color:green">🎉 Congratulations! You won!</b>';
                }
            } else {
                setTimeout(()=>{ open=[]; render(); }, 1000);
            }
        }
    }
    render();
}

// Word Builder Game
function startWordGame() {
    const words = ['elephant', 'school', 'puzzle', 'computer', 'language', 'planet', 'garden', 'holiday', 'beautiful', 'adventure'];
    let score = 0, total = 0;
    const maxRounds = 10;
    const wordDiv = document.getElementById('word-game');
    let usedIndexes = [];
    
    function newWord() {
        if (total >= maxRounds) {
            wordDiv.innerHTML = `
                <h3>Word Builder</h3>
                <p><b>Game Over!</b></p>
                <p>Final score: <b>${score}/${maxRounds}</b></p>
                <p>Percentage: <b>${Math.round((score/maxRounds)*100)}%</b></p>
                <button onclick="startWordGame()">Play Again</button>
                <button style="margin-left:1rem" onclick="document.getElementById('gameArea').innerHTML=''">Exit Game</button>
            `;
            return;
        }
        
        let idx;
        do { 
            idx = Math.floor(Math.random()*words.length); 
        } while (usedIndexes.includes(idx) && usedIndexes.length < words.length);
        
        usedIndexes.push(idx);
        let word = words[idx];
        let scrambled = word.split('').sort(()=>Math.random()-0.5).join('');
        while(scrambled === word) {
            scrambled = word.split('').sort(()=>Math.random()-0.5).join('');
        }
        
        wordDiv.innerHTML = `
            <h3>Word Builder</h3>
            <p><b>Score:</b> ${score} / ${total}</p>
            <p><b>Round:</b> ${total + 1} / ${maxRounds}</p>
            <p>Unscramble the word: <b style="font-size:1.5em;color:#2e86de;">${scrambled}</b></p>
            <input type="text" id="wordAns" autocomplete="off" placeholder="Enter the correct word">
            <br><br>
            <button id="submitWord">Submit Answer</button>
            <div id="word-feedback"></div>
            <br><br>
            <button onclick="document.getElementById('gameArea').innerHTML=''">Exit Game</button>
        `;
        
        document.getElementById('submitWord').onclick = () => {
            total++;
            let userAns = document.getElementById('wordAns').value.toLowerCase().trim();
            
            if (userAns === word) {
                score++;
                document.getElementById('word-feedback').innerHTML = '<span style="color:green">✓ Correct! Well done!</span>';
            } else {
                document.getElementById('word-feedback').innerHTML = `<span style="color:red">✗ Wrong! The word was "${word}".</span>`;
            }
            setTimeout(newWord, 1500);
        };
        
        // Allow Enter key to submit
        document.getElementById('wordAns').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                document.getElementById('submitWord').click();
            }
        });
    }
    newWord();
}

// Capital Cities Game
function startCapitalGame() {
    const qa = [
        {country:"France", capital:"Paris"},
        {country:"Japan", capital:"Tokyo"},
        {country:"Brazil", capital:"Brasilia"},
        {country:"Australia", capital:"Canberra"},
        {country:"Canada", capital:"Ottawa"},
        {country:"India", capital:"New Delhi"},
        {country:"Egypt", capital:"Cairo"},
        {country:"Russia", capital:"Moscow"},
        {country:"Kenya", capital:"Nairobi"},
        {country:"Italy", capital:"Rome"},
        {country:"Germany", capital:"Berlin"},
        {country:"Spain", capital:"Madrid"},
        {country:"China", capital:"Beijing"},
        {country:"Mexico", capital:"Mexico City"},
        {country:"Argentina", capital:"Buenos Aires"}
    ];
    let score = 0, total = 0;
    let qIndexes = [];
    const maxRounds = 10;
    const capDiv = document.getElementById('capital-game');
    
    function newCapitalQ() {
        if (total >= maxRounds) {
            capDiv.innerHTML = `
                <h3>Capital Cities</h3>
                <p><b>Game Over!</b></p>
                <p>Final score: <b>${score}/${maxRounds}</b></p>
                <p>Percentage: <b>${Math.round((score/maxRounds)*100)}%</b></p>
                <button onclick="startCapitalGame()">Play Again</button>
                <button style="margin-left:1rem" onclick="document.getElementById('gameArea').innerHTML=''">Exit Game</button>
            `;
            return;
        }
        
        let idx;
        do { 
            idx = Math.floor(Math.random()*qa.length); 
        } while (qIndexes.includes(idx) && qIndexes.length < qa.length);
        
        qIndexes.push(idx);
        let q = qa[idx];
        let opts = [q.capital];
        
        // pick 3 random distractors
        while(opts.length < 4) {
            let oidx = Math.floor(Math.random()*qa.length);
             if (qa[oidx].capital !== q.capital && !opts.includes(qa[oidx].capital)) {
                opts.push(qa[oidx].capital);
            }
        }
        opts = opts.sort(()=>Math.random()-0.5);
        
        capDiv.innerHTML = `
            <h3>Capital Cities</h3>
            <p><b>Score:</b> ${score} / ${total}</p>
            <p><b>Round:</b> ${total + 1} / ${maxRounds}</p>
            <p>What is the capital of <b style="color:#2e86de;">${q.country}</b>?</p>
            <div style="margin:1rem 0;">
                ${opts.map(opt=>`<button class="capital-opt">${opt}</button>`).join('')}
            </div>
            <div id="capital-feedback"></div>
            <br><br>
            <button onclick="document.getElementById('gameArea').innerHTML=''">Exit Game</button>
        `;
        
        document.querySelectorAll('.capital-opt').forEach(btn=>{
            btn.onclick = () => {
                total++;
                if (btn.textContent === q.capital) {
                    score++;
                    document.getElementById('capital-feedback').innerHTML = '<span style="color:green">✓ Correct!</span>';
                } else {
                    document.getElementById('capital-feedback').innerHTML = `<span style="color:red">✗ Wrong! The answer was ${q.capital}.</span>`;
                }
                setTimeout(newCapitalQ, 1500);
            };
        });
    }
    newCapitalQ();
}
