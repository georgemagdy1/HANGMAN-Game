  
    const words = [
      { word: "SCHOOL",    hint: "Education" },
      { word: "TABLE",     hint: "Furniture" },
      { word: "CHAIR",     hint: "Furniture" },
      { word: "KEYBOARD",  hint: "Technology" },
      { word: "SCREEN",    hint: "Technology" },
      { word: "BROWSER",   hint: "Technology" },
      { word: "COMPUTER",  hint: "Technology" },
      { word: "WEBSITE",   hint: "Internet" },
      { word: "PROGRAM",   hint: "Technology" },
      { word: "NETWORK",   hint: "Technology" },
      { word: "EGYPT",     hint: "Geography" },
      { word: "PYRAMID",   hint: "History" },
      { word: "DESERT",    hint: "Geography" },
      { word: "PHARAOH",   hint: "History" },
    ];

    let selectedWord = "";
    let selectedHint = "";
    let guessedLetters = [];
    let wrongGuesses = 0;
    const maxWrong = 6;
    const bodyParts = ['head','body','arm-l','arm-r','leg-l','leg-r'];

    function buildPips() {
      const container = document.getElementById('pips');
      container.innerHTML = '';
      for (let i = 0; i < maxWrong; i++) {
        const pip = document.createElement('div');
        pip.className = 'pip' + (i < wrongGuesses ? ' used' : '');
        container.appendChild(pip);
      }
    }

    function initGame() {
      const entry = words[Math.floor(Math.random() * words.length)];
      selectedWord = entry.word;
      selectedHint = entry.hint;
      guessedLetters = [];
      wrongGuesses = 0;

      document.getElementById('reset-btn').style.display = 'none';
      document.getElementById('win-img').style.display = 'none';
      document.getElementById('lose-img').style.display = 'none';
      document.getElementById('result-msg').textContent = '';
      document.getElementById('result-msg').className = '';

      document.querySelectorAll('.body-part').forEach(p => p.classList.remove('show'));

      document.querySelector('.category-tag').textContent = 'Category: ' + selectedHint;

      buildPips();
      setupKeyboard();
      updateWordDisplay();
    }

    function setupKeyboard() {
      const kb = document.getElementById('keyboard');
      kb.innerHTML = '';
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(letter => {
        const btn = document.createElement('button');
        btn.textContent = letter;
        btn.className = 'letter-btn';
        btn.onclick = () => handleGuess(letter, btn);
        kb.appendChild(btn);
      });
    }

    function updateWordDisplay() {
      const display = document.getElementById('word-display');
      display.innerHTML = '';
      selectedWord.split('').forEach(letter => {
        const slot = document.createElement('div');
        slot.className = 'letter-slot' + (guessedLetters.includes(letter) ? ' revealed' : '');
        slot.textContent = guessedLetters.includes(letter) ? letter : '';
        display.appendChild(slot);
      });
    }

    function handleGuess(letter, btn) {
      if (wrongGuesses >= maxWrong || guessedLetters.includes(letter)) return;
      btn.disabled = true;
      guessedLetters.push(letter);

      if (selectedWord.includes(letter)) {
        btn.classList.add('correct-guess');
        updateWordDisplay();
      } else {
        btn.classList.add('wrong-guess');
        wrongGuesses++;
        drawHangmanPart();
        buildPips();
      }
      checkGameStatus();
    }

    function drawHangmanPart() {
      if (wrongGuesses <= bodyParts.length) {
        document.querySelector(`.body-part.${bodyParts[wrongGuesses-1]}`).classList.add('show');
      }
    }

    function checkGameStatus() {
      const won = selectedWord.split('').every(l => guessedLetters.includes(l));
      if (won) {
        triggerFireworks();
        document.getElementById('win-img').style.display = 'block';
        const msg = document.getElementById('result-msg');
        msg.textContent = '🎉 YOU GOT IT! LEGEND!';
        msg.className = 'win';
        document.getElementById('reset-btn').style.display = 'inline-block';
        disableAll();
      } else if (wrongGuesses === maxWrong) {
        document.getElementById('lose-img').style.display = 'block';
        const msg = document.getElementById('result-msg');
        msg.textContent = `💀 DEAD. The word was: ${selectedWord}`;
        msg.className = 'lose';
        // reveal the word
        selectedWord.split('').forEach((l, i) => {
          const slots = document.getElementById('word-display').children;
          if (slots[i]) { slots[i].textContent = l; slots[i].classList.add('revealed'); }
        });
        document.getElementById('reset-btn').style.display = 'inline-block';
        disableAll();
      }
    }

    function disableAll() {
      document.querySelectorAll('.letter-btn').forEach(b => b.disabled = true);
    }

    function triggerFireworks() {
      const container = document.getElementById('fireworks-container');
      const colors = ['#ff3c3c','#ffcc00','#00e676','#00b0ff','#ea80fc','#ff6d00'];
      for (let i = 0; i < 80; i++) {
        setTimeout(() => {
          const p = document.createElement('div');
          p.className = 'firework-particle';
          p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
          p.style.left = (20 + Math.random() * 60) + '%';
          p.style.top  = (10 + Math.random() * 60) + '%';
          const angle = Math.random() * 2 * Math.PI;
          const dist  = 40 + Math.random() * 80;
          p.style.setProperty('--tx', Math.cos(angle)*dist + 'px');
          p.style.setProperty('--ty', Math.sin(angle)*dist + 'px');
          container.appendChild(p);
          setTimeout(() => p.remove(), 1000);
        }, Math.random() * 600);
      }
    }

    initGame();
  