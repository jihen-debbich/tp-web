document.addEventListener("DOMContentLoaded", () => {
  const WIN_SCORE = 5;
  const THINK_TIME = 700; // durée de l'animation avant de révéler le choix (ms)

  // Pour chaque coup : son emoji, son nom, et le coup qu'il bat
  const MOVES = {
    pierre:  { emoji: "✊", name: "Pierre",  beats: "ciseaux" },
    feuille: { emoji: "✋", name: "Feuille", beats: "pierre" },
    ciseaux: { emoji: "✌️", name: "Ciseaux", beats: "feuille" }
  };
  const choices = Object.keys(MOVES);

  let playerScore = 0;
  let cpuScore = 0;
  let roundNum = 0;
  let locked = false;   // vrai pendant l'animation ou quand la partie est finie
  let timerId = null;

  const playerScoreEl = document.getElementById("player-score");
  const cpuScoreEl = document.getElementById("cpu-score");
  const playerPips = document.querySelectorAll("#player-pips .pip");
  const cpuPips = document.querySelectorAll("#cpu-pips .pip");
  const arenaEl = document.getElementById("arena");
  const duelEl = document.getElementById("duel");
  const statusEl = document.getElementById("round-status");
  const playerHandEl = document.getElementById("player-hand");
  const cpuHandEl = document.getElementById("cpu-hand");
  const playerPickEl = document.getElementById("player-pick");
  const cpuPickEl = document.getElementById("cpu-pick");
  const choiceBtns = document.querySelectorAll(".choice-btn");
  const resetBtn = document.getElementById("reset-btn");
  const historyList = document.getElementById("history-list");

  const getCpuChoice = () => choices[Math.floor(Math.random() * choices.length)];

  // Retourne "win", "lose" ou "draw" du point de vue du joueur
  const getResult = (player, cpu) => {
    if (player === cpu) return "draw";
    return MOVES[player].beats === cpu ? "win" : "lose";
  };

  // Remplit les ronds du score (1 rond par point)
  const updatePips = (pips, score) => {
    pips.forEach((pip, i) => pip.classList.toggle("on", i < score));
  };

  // Petite animation sur le chiffre du score qui vient de changer
  const bumpScore = (el) => {
    el.classList.remove("bump");
    void el.offsetWidth; // force le navigateur à relancer l'animation
    el.classList.add("bump");
  };

  const setButtonsDisabled = (disabled) => {
    choiceBtns.forEach((btn) => (btn.disabled = disabled));
  };

  const addHistory = (player, cpu, result) => {
    // On enlève le message "aucune manche" s'il est encore là
    const empty = historyList.querySelector(".history-empty");
    if (empty) empty.remove();

    const labels = { win: "Gagné", lose: "Perdu", draw: "Égalité" };

    const li = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = `Manche ${roundNum} : ${MOVES[player].emoji} vs ${MOVES[cpu].emoji}`;
    const badge = document.createElement("strong");
    badge.className = `badge-result ${result}`;
    badge.textContent = labels[result];

    li.append(text, badge);
    historyList.prepend(li);
  };

  // Étape 2 : on révèle les choix et on calcule le résultat
  const revealRound = (playerChoice, cpuChoice) => {
    const result = getResult(playerChoice, cpuChoice);
    roundNum += 1;

    duelEl.classList.remove("thinking");
    duelEl.classList.add("reveal");
    playerHandEl.textContent = MOVES[playerChoice].emoji;
    cpuHandEl.textContent = MOVES[cpuChoice].emoji;
    playerPickEl.textContent = MOVES[playerChoice].name;
    cpuPickEl.textContent = MOVES[cpuChoice].name;

    const messages = { win: "Gagné !", lose: "Perdu !", draw: "Égalité !" };
    arenaEl.classList.remove("is-win", "is-lose", "is-draw");
    arenaEl.classList.add(`is-${result}`);
    statusEl.textContent = `Manche ${roundNum} : ${messages[result]}`;

    if (result === "win") {
      playerScore += 1;
      playerScoreEl.textContent = String(playerScore);
      updatePips(playerPips, playerScore);
      bumpScore(playerScoreEl);
    } else if (result === "lose") {
      cpuScore += 1;
      cpuScoreEl.textContent = String(cpuScore);
      updatePips(cpuPips, cpuScore);
      bumpScore(cpuScoreEl);
    }

    addHistory(playerChoice, cpuChoice, result);

    // Fin de partie : le premier à 5 points gagne
    if (playerScore === WIN_SCORE || cpuScore === WIN_SCORE) {
      const playerWon = playerScore === WIN_SCORE;
      statusEl.textContent = playerWon
        ? "🏆 Félicitations, vous remportez la partie !"
        : "💻 L'ordinateur remporte la partie !";
      arenaEl.classList.remove("is-win", "is-lose", "is-draw");
      arenaEl.classList.add(playerWon ? "is-win" : "is-lose");
      setButtonsDisabled(true);
      return; // on reste verrouillé jusqu'à "Réinitialiser"
    }

    locked = false;
    setButtonsDisabled(false);
  };

  // Étape 1 : le joueur clique, les mains secouent, puis on révèle
  const playRound = (playerChoice) => {
    if (locked) return;
    locked = true;
    setButtonsDisabled(true);

    const cpuChoice = getCpuChoice();

    arenaEl.classList.remove("is-win", "is-lose", "is-draw");
    duelEl.classList.remove("reveal");
    duelEl.classList.add("thinking");
    playerHandEl.textContent = MOVES.pierre.emoji;
    cpuHandEl.textContent = MOVES.pierre.emoji;
    playerPickEl.textContent = MOVES[playerChoice].name;
    cpuPickEl.textContent = "...";
    statusEl.textContent = "L'ordinateur réfléchit...";

    timerId = setTimeout(() => revealRound(playerChoice, cpuChoice), THINK_TIME);
  };

  choiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => playRound(btn.dataset.choice));
  });

  resetBtn.addEventListener("click", () => {
    clearTimeout(timerId); // annule une manche en cours d'animation
    playerScore = 0;
    cpuScore = 0;
    roundNum = 0;
    locked = false;

    playerScoreEl.textContent = "0";
    cpuScoreEl.textContent = "0";
    updatePips(playerPips, 0);
    updatePips(cpuPips, 0);

    duelEl.classList.remove("thinking", "reveal");
    arenaEl.classList.remove("is-win", "is-lose", "is-draw");
    playerHandEl.textContent = "❓";
    cpuHandEl.textContent = "❓";
    playerPickEl.textContent = "—";
    cpuPickEl.textContent = "—";
    statusEl.textContent = "Partie réinitialisée. Choisissez votre coup !";

    historyList.innerHTML = "";
    const empty = document.createElement("li");
    empty.className = "history-empty";
    empty.textContent = "Aucune manche jouée pour le moment.";
    historyList.append(empty);

    setButtonsDisabled(false);
  });
});
