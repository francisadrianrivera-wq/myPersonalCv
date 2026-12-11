const EMOJI = { rock: "✊", paper: "✋", scissors: "✌️" };
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
const WIN_SCORE = 5;

let score = { you: 0, cpu: 0, draws: 0 };
let locked = false;

const $ = id => document.getElementById(id);
const buttons = document.querySelectorAll(".choices button");

function cpuMove() {
  const moves = Object.keys(BEATS);
  return moves[Math.floor(Math.random() * moves.length)];
}

function play(player) {
  if (locked) return;
  locked = true;
  buttons.forEach(b => (b.disabled = true));

  const yourHand = $("yourHand"), cpuHand = $("cpuHand");
  yourHand.textContent = cpuHand.textContent = "✊";
  yourHand.classList.add("shake");
  cpuHand.classList.add("shake");
  $("result").className = "result";
  $("result").textContent = "Rock... paper... scissors...";

  setTimeout(() => {
    yourHand.classList.remove("shake");
    cpuHand.classList.remove("shake");
    const cpu = cpuMove();
    yourHand.textContent = EMOJI[player];
    cpuHand.textContent = EMOJI[cpu];
    resolve(player, cpu);
  }, 550);
}

function resolve(player, cpu) {
  let outcome;
  if (player === cpu) { outcome = "draw"; score.draws++; }
  else if (BEATS[player] === cpu) { outcome = "win"; score.you++; }
  else { outcome = "lose"; score.cpu++; }

  const msg = {
    win: `You win! ${player} beats ${cpu}`,
    lose: `You lose! ${cpu} beats ${player}`,
    draw: "It's a draw!"
  }[outcome];

  $("result").textContent = msg;
  if (outcome !== "draw") $("result").classList.add(outcome);
  addHistory(player, cpu, outcome);
  updateScore();

  if (score.you === WIN_SCORE || score.cpu === WIN_SCORE) {
    $("result").textContent = score.you === WIN_SCORE ? "🏆 YOU WON THE MATCH!" : "💻 CPU WON THE MATCH!";
    $("result").classList.add(score.you === WIN_SCORE ? "win" : "lose");
    return; // stay locked until reset
  }
  locked = false;
  buttons.forEach(b => (b.disabled = false));
}

function updateScore() {
  $("you").textContent = score.you;
  $("cpu").textContent = score.cpu;
  $("draws").textContent = score.draws;
}

function addHistory(player, cpu, outcome) {
  const li = document.createElement("li");
  const label = { win: "WIN", lose: "LOSE", draw: "DRAW" }[outcome];
  li.textContent = `${EMOJI[player]} vs ${EMOJI[cpu]} — ${label}`;
  $("history").prepend(li);
}

function reset() {
  score = { you: 0, cpu: 0, draws: 0 };
  locked = false;
  updateScore();
  $("history").innerHTML = "";
  $("yourHand").textContent = $("cpuHand").textContent = "❔";
  $("result").className = "result";
  $("result").textContent = "Pick your move!";
  buttons.forEach(b => (b.disabled = false));
}

buttons.forEach(b => b.addEventListener("click", () => play(b.dataset.move)));
$("reset").addEventListener("click", reset);
