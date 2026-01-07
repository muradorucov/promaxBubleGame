const display = document.querySelector(".game-display");
const overlay = document.querySelector(".stop-overlay");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const audio = document.querySelector("audio");
const easy = document.getElementById("easy")
const medium = document.getElementById("medium")
const hard = document.getElementById("hard");
const scoreElem = document.getElementById('score')
const highScoreElem = document.getElementById('high-score')
const resetBtn = document.getElementById('reset');
const username = document.getElementById("username")
const levelBtns = document.querySelectorAll(".level-btns button");
const showListBtn = document.getElementById("showList")
const gamerListElem = document.getElementById("gamerList");
const listElem = document.getElementById("list")
let users = [];
const localData = JSON.parse(localStorage.getItem("users"));
if (localData) {
  users = localData;
}

let anonimUsersLen = users.filter(usr => usr.name.includes("Anonim Gamer")).length
while (true) {
  var userName = prompt("Enter Player Name..") || `Anonim Gamer ${anonimUsersLen + 1}`;
  const fndUsr = users.find(usr => usr.name === userName);
  if (fndUsr) {
    alert("Bu ad artiq istifade edilir");
  } else {
    break;
  }
}

users.push({
  name: userName,
  easy: 0,
  medium: 0,
  hard: 0
})
localStorage.setItem("users", JSON.stringify(users))


usersRender()

username.innerText = userName;
let totalScore = 0;
let time = 1000;
let selectLevel = 0;
function generateBallon() {
  const ballon = document.createElement("div");
  ballon.className = "ballon";
  let randomLeft = Math.floor(Math.random() * 530);
  let randomTop = Math.floor(Math.random() * 465);
  ballon.style.left = `${randomLeft}px`;
  ballon.style.top = `${randomTop}px`;
  var randomColor = Math.floor(Math.random() * 16777215).toString(16);
  ballon.style.background = `#${randomColor}`;
  display.append(ballon);

  ballon.addEventListener("click", () => {
    audio.play()
    ballon.remove();
    totalScore += 2;
    scoreElem.innerText = totalScore;
  })
}

function gameOver() {
  const ballons = document.querySelectorAll(".ballon");
  if (ballons.length >= 50) {
    clearInterval(interval);
    display.innerHTML = "";
    userUpdate();
    getHighScore();
    levelBtns.forEach(item => item.disabled = false);
    startBtn.disabled = false;
    stopBtn.disabled = true;
  }
}



let interval;
startBtn.addEventListener("click", () => {
  overlay.style.display = "none"
  startBtn.disabled = true;
  stopBtn.disabled = false;
  interval = setInterval(() => {
    generateBallon();
    gameOver();
  }, time);
  levelBtns.forEach((_, index) => index !== selectLevel && (levelBtns[index].disabled = true));
})

stopBtn.addEventListener("click", stopGame)

easy.addEventListener("click", () => {
  time = 1000;
  stopGame();
})
medium.addEventListener("click", () => {
  time = 700;
  stopGame();
})
hard.addEventListener("click", () => {
  time = 500;
  stopGame()
})

resetBtn.addEventListener("click", () => {
  userUpdate();
  getHighScore();
  stopGame();
  display.innerHTML = "";
  levelBtns.forEach(item => item.disabled = false);
})


function stopGame() {
  clearInterval(interval);
  overlay.style.display = "block";
  startBtn.disabled = false;
  stopBtn.disabled = true;
}


function getHighScore() {
  if (highScoreElem.innerText < totalScore) {
    highScoreElem.innerText = totalScore;
  }
  totalScore = 0;
  scoreElem.innerText = totalScore;
}




levelBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    levelBtns.forEach(item => item.disabled = true);
    btn.disabled = false
    selectLevel = index;
  })
})




// Gamer List 
let isShow = false
showListBtn.addEventListener("click", () => {
  console.log(isShow);

  if (isShow) {
    gamerListElem.classList.add("hidden");
    showListBtn.lastElementChild.firstElementChild.classList.add("hidden")
    showListBtn.lastElementChild.lastElementChild.classList.remove("hidden")
    isShow = false
  } else {
    gamerListElem.classList.remove("hidden");
    showListBtn.lastElementChild.firstElementChild.classList.remove("hidden")
    showListBtn.lastElementChild.lastElementChild.classList.add("hidden")
    isShow = true
  }
})


function usersRender() {
  listElem.innerHTML = ""
  users.sort((b, a) => {
    return (a.easy + a.medium + a.hard) - (b.easy + b.medium + b.hard)
  }).forEach(user => {
    listElem.innerHTML += `
                <tr class="hover:bg-slate-50 transition">
                  <td class="px-8 py-5 font-medium">
                   ${user.name}
                  </td>
                  <td class="px-6 py-5 text-center font-semibold text-emerald-600">
                    ${user.easy}
                  </td>
                  <td class="px-6 py-5 text-center font-semibold text-amber-600">
                    ${user.medium}
                  </td>
                  <td class="px-6 py-5 text-center font-semibold text-rose-600">
                    ${user.hard}
                  </td>
                   <td class="px-6 py-5 text-center font-semibold text-rose-600">
                    ${user.hard + user.easy + user.medium}
                  </td>
                </tr>
  `
  })
}



function userUpdate() {
  const foundUser = users.find(usr => usr.name === userName);

  if (selectLevel == 0) {
    foundUser.easy = totalScore
  } else if (selectLevel == 1) {
    foundUser.medium = totalScore
  } else if (selectLevel == 2) {
    foundUser.hard = totalScore
  }
  console.log("Upd", foundUser);

  localStorage.setItem("users", JSON.stringify(users))
  usersRender()
}