(function () {
  "use strict";

  const POINTS = [100, 80, 60, 40, 20];
  const MAX_CLUES = POINTS.length;
  const ROUNDS = 5;

  const els = {
    shootZone: document.getElementById("shootZone"),
    difficulty: document.querySelector(".difficulty"),
    diffBtns: Array.from(document.querySelectorAll(".diff-btn")),
    poolCount: document.getElementById("poolCount"),
    stats: document.getElementById("stats"),
    round: document.getElementById("roundCounter"),
    score: document.getElementById("totalScore"),
    pts: document.getElementById("ptsPill"),
    ptsValue: document.getElementById("ptsValue"),
    clues: document.getElementById("clues"),
    form: document.getElementById("guessForm"),
    guess: document.getElementById("guess"),
    feedback: document.getElementById("feedback"),
    nextClue: document.getElementById("nextClue"),
    nextClueMeta: document.getElementById("nextClueMeta"),
    giveUp: document.getElementById("giveUp"),
    reveal: document.getElementById("answerReveal"),
    answerName: document.getElementById("answerName"),
    nextPlayer: document.getElementById("nextPlayer"),
    homeCard: document.getElementById("homeCard"),
    startBtn: document.getElementById("startBtn"),
    brandLink: document.getElementById("brandLink"),
    homeBtn: document.getElementById("homeBtn"),
    gameCard: document.getElementById("gameCard"),
    endCard: document.getElementById("endCard"),
    finalScore: document.getElementById("finalScore"),
    finalMax: document.getElementById("finalMax"),
    finalGrade: document.getElementById("finalGrade"),
    playAgain: document.getElementById("playAgain")
  };

  const state = {
    queue: [],
    idx: 0,
    cluesShown: 1,
    totalScore: 0,
    difficulty: "medium",  // "easy" | "medium" | "hard"
    phase: "home"  // "home" | "playing" | "revealed" | "done"
  };

  // ---------- helpers ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalise(s) {
    return s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "") // strip diacritics
      .toLowerCase()
      .replace(/[.'`’]/g, "")               // strip apostrophes / dots
      .replace(/[^a-z0-9\s-]/g, " ")        // non-alphanum -> space
      .replace(/\s+/g, " ")
      .trim();
  }

  function isMatch(input, player) {
    const guess = normalise(input);
    if (!guess) return false;
    const pool = [player.name, ...(player.accept || [])].map(normalise);
    return pool.includes(guess);
  }

  function currentPlayer() {
    return state.queue[state.idx];
  }

  function pointsAvailable() {
    return POINTS[state.cluesShown - 1] || 0;
  }

  function nextTierLabel() {
    const next = POINTS[state.cluesShown];
    return next == null ? null : `next: ${next} pts`;
  }

  // ---------- rendering ----------
  function renderClues() {
    const player = currentPlayer();
    els.clues.innerHTML = "";
    const limit = state.phase === "revealed" ? MAX_CLUES : state.cluesShown;
    for (let i = 0; i < limit; i++) {
      const li = document.createElement("li");
      li.textContent = player.clues[i];
      els.clues.appendChild(li);
    }
  }

  function renderHeader() {
    els.round.textContent = `${state.idx + 1} / ${state.queue.length}`;
    els.score.textContent = state.totalScore;
    if (state.phase === "playing") {
      els.ptsValue.textContent = pointsAvailable();
      els.pts.querySelector(".pts-suffix").textContent = "pts";
      els.pts.removeAttribute("data-state");
    } else {
      els.ptsValue.textContent = "";
      els.pts.querySelector(".pts-suffix").textContent = "Round over";
      els.pts.setAttribute("data-state", "over");
    }
  }

  function renderControls() {
    if (state.phase === "playing") {
      els.form.style.display = "";
      els.nextClue.parentElement.style.display = "";
      els.reveal.hidden = true;
      els.guess.disabled = false;
      els.form.querySelector("button").disabled = false;

      const next = POINTS[state.cluesShown];
      if (next != null && state.cluesShown < MAX_CLUES) {
        els.nextClue.disabled = false;
        els.nextClue.querySelector("span:first-child").textContent = "Reveal next clue";
        els.nextClueMeta.textContent = `next: ${next} pts`;
      } else {
        els.nextClue.disabled = true;
        els.nextClue.querySelector("span:first-child").textContent = "All clues revealed";
        els.nextClueMeta.textContent = "20 pts max";
      }
      els.giveUp.disabled = false;
    } else if (state.phase === "revealed") {
      els.form.style.display = "none";
      els.nextClue.parentElement.style.display = "none";
      els.reveal.hidden = false;
      els.answerName.textContent = currentPlayer().name;
    }
  }

  function bumpScore() {
    els.score.classList.remove("bump");
    void els.score.offsetWidth;
    els.score.classList.add("bump");
  }

  function render() {
    if (state.phase === "home") {
      els.homeCard.hidden = false;
      els.gameCard.hidden = true;
      els.endCard.hidden = true;
      els.stats.hidden = true;
      return;
    }
    if (state.phase === "done") {
      els.homeCard.hidden = true;
      els.gameCard.hidden = true;
      els.endCard.hidden = false;
      els.stats.hidden = true;
      const max = state.queue.length * POINTS[0];
      els.finalScore.textContent = state.totalScore;
      els.finalMax.textContent = max;
      els.finalGrade.textContent = grade(state.totalScore / max);
      return;
    }
    els.homeCard.hidden = true;
    els.gameCard.hidden = false;
    els.endCard.hidden = true;
    els.stats.hidden = false;
    renderClues();
    renderHeader();
    renderControls();
  }

  function grade(ratio) {
    if (ratio >= 0.85) return "Hall of Fame. You know your hoops.";
    if (ratio >= 0.65) return "All-Star caliber.";
    if (ratio >= 0.45) return "Solid rotation player.";
    if (ratio >= 0.25) return "Coming off the bench.";
    return "Time to hit the film room.";
  }

  function setFeedback(msg, kind) {
    els.feedback.textContent = msg || "";
    els.feedback.className = "feedback" + (kind ? " is-" + kind : "");
  }

  // ---------- handlers ----------
  function onSubmit(e) {
    e.preventDefault();
    if (state.phase !== "playing") return;
    const value = els.guess.value;
    if (!value.trim()) return;

    if (isMatch(value, currentPlayer())) {
      const earned = pointsAvailable();
      state.totalScore += earned;
      state.phase = "revealed";
      setFeedback(`✓ Correct! +${earned} points`, "success");
      render();
      bumpScore();
      els.nextPlayer.focus();
    } else {
      els.guess.classList.remove("shake");
      // force reflow so the animation can replay
      void els.guess.offsetWidth;
      els.guess.classList.add("shake");
      setFeedback("Not quite — try again or reveal another clue.", "error");
      els.guess.select();
    }
  }

  function onNextClue() {
    if (state.phase !== "playing") return;
    if (state.cluesShown >= MAX_CLUES) return;
    state.cluesShown += 1;
    setFeedback(`Clue ${state.cluesShown} revealed — now worth ${pointsAvailable()} pts.`, "info");
    render();
    els.guess.focus();
  }

  function onGiveUp() {
    if (state.phase !== "playing") return;
    state.phase = "revealed";
    setFeedback("No points this round.", "info");
    render();
    els.nextPlayer.focus();
  }

  function onNextPlayer() {
    state.idx += 1;
    if (state.idx >= state.queue.length) {
      state.phase = "done";
      render();
      els.playAgain.focus();
      return;
    }
    state.cluesShown = 1;
    state.phase = "playing";
    setFeedback("", null);
    els.guess.value = "";
    render();
    els.guess.focus();
  }

  function onPlayAgain() {
    startGame();
  }

  // ---------- boot ----------
  function showHome() {
    state.phase = "home";
    setFeedback("", null);
    // Reset shoot-zone so animation can replay
    els.startBtn.disabled = false;
    els.startBtn.classList.remove("shooting");
    els.shootZone.classList.remove("shooting");
    const net = document.querySelector(".net-group");
    if (net) net.classList.remove("swishing");
    render();
  }

  function poolForDifficulty(diff) {
    return window.PLAYERS.filter(function (p) { return p.difficulty === diff; });
  }

  function setDifficulty(diff) {
    state.difficulty = diff;
    els.difficulty.setAttribute("data-difficulty", diff);
    els.diffBtns.forEach(function (btn) {
      const active = btn.dataset.difficulty === diff;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });
    if (els.poolCount) {
      els.poolCount.textContent = poolForDifficulty(diff).length;
    }
  }

  function startGame() {
    if (!Array.isArray(window.PLAYERS) || !window.PLAYERS.length) {
      els.gameCard.innerHTML = "<p>Couldn't load players. Make sure players.js loaded.</p>";
      return;
    }
    const pool = poolForDifficulty(state.difficulty);
    if (pool.length < ROUNDS) {
      // Fallback: top up from full roster if a difficulty is short
      const extras = shuffle(window.PLAYERS.filter(function (p) { return p.difficulty !== state.difficulty; }));
      state.queue = shuffle(pool).concat(extras).slice(0, ROUNDS);
    } else {
      state.queue = shuffle(pool).slice(0, ROUNDS);
    }
    state.idx = 0;
    state.cluesShown = 1;
    state.totalScore = 0;
    state.phase = "playing";
    setFeedback("", null);
    els.guess.value = "";
    render();
    els.guess.focus();
  }

  els.form.addEventListener("submit", onSubmit);
  els.nextClue.addEventListener("click", onNextClue);
  els.giveUp.addEventListener("click", onGiveUp);
  els.nextPlayer.addEventListener("click", onNextPlayer);
  els.playAgain.addEventListener("click", onPlayAgain);
  els.diffBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setDifficulty(btn.dataset.difficulty);
    });
  });
  // Initialise to current state
  setDifficulty(state.difficulty);

  els.startBtn.addEventListener("click", function handleShot() {
    if (els.startBtn.disabled) return;
    els.startBtn.disabled = true;

    // Start the shot animation
    els.shootZone.classList.add("shooting");
    els.startBtn.classList.add("shooting");

    // Net swish fires when ball passes through (~640ms into 900ms animation)
    setTimeout(function () {
      const net = document.querySelector(".net-group");
      if (net) {
        net.classList.remove("swishing");
        void net.offsetWidth; // reflow
        net.classList.add("swishing");
      }
    }, 640);

    // Start game after full shot animation completes
    setTimeout(startGame, 980);
  });

  function confirmAndGoHome() {
    if (state.phase === "home") return;
    if (state.phase === "done") { showHome(); return; }
    if (state.phase === "playing" && state.totalScore === 0 && state.idx === 0 && state.cluesShown === 1) {
      showHome();
      return;
    }
    if (confirm("Quit this game and return to the home screen? Your score will be lost.")) {
      showHome();
    }
  }
  els.homeBtn.addEventListener("click", confirmAndGoHome);
  els.brandLink.addEventListener("click", function (e) {
    e.preventDefault();
    confirmAndGoHome();
  });

  showHome();
})();
