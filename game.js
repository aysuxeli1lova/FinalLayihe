const homeBtn = document.querySelector(".homePage");
const leaderboardBox = document.querySelector(".containerNameDiv");
const nameInput = document.querySelector(".nameinp");
const startBtn = document.querySelector(".startGame");
const quizBox = document.querySelector(".quizGameDiv");
const scoreLabel = document.querySelector("h6");

let gameBox = document.querySelector(".div1");
if (gameBox) {
    gameBox.onclick = function () {
        location.href = "quizGame.html";
    };
}




let index = 0;
let score = 0;
let playerName = "";
let leaderboard = [];

const questions = [
    { q: "Hansı ölkə 2022-ci il Dünya Kubokunu qazandı?", a: ["Fransa", "Argentina", "Braziliya", "Almaniya"], c: 1 },
    { q: "Cristiano Ronaldo karyerasına harada başlayıb?", a: ["Real Madrid", "Manchester United", "Sporting Lisbon", "Juventus"], c: 2 },
    { q: "Futbol komandasında neçə oyunçu olur?", a: ["10", "11", "12", "9"], c: 1 },
    { q: "Ən çox Qızıl Top qazanan futbolçu kimdir?", a: ["Ronaldo", "Messi", "Platini", "Cruyff"], c: 1 },
    { q: "Çempionlar Liqasını ən çox qazanan klub?", a: ["Barcelona", "Bayern", "Real Madrid", "Milan"], c: 2 },
    { q: "Futbol oyunu neçə dəqiqə çəkir?", a: ["80", "90", "100", "120"], c: 1 },
    { q: "EURO 2020 qalibi kim idi?", a: ["İtaliya", "İngiltərə", "İspaniya", "Almaniya"], c: 0 },
    { q: "Pele hansı ölkədəndir?", a: ["Argentina", "Urugvay", "Braziliya", "Kolumbiya"], c: 2 },
    { q: "Qapıçı topu max neçə saniyə saxlayar?", a: ["4", "6", "8", "10"], c: 1 },
    { q: "'Qırmızı Şeytanlar' hansı klubdur?", a: ["Liverpool", "Arsenal", "Man United", "Milan"], c: 2 }
];


function loadLeaderboard() {
    let data = localStorage.getItem("footballQuizLeaderboard");
    if (data) {
        leaderboard = JSON.parse(data);
    }
    drawLeaderboard();
}

function drawLeaderboard() {
    leaderboardBox.innerHTML = "";


    if (leaderboard.length === 0) {
        leaderboardBox.innerHTML = "<p>No results yet</p>";
        return;
    }

    leaderboard.forEach((u, i) => {
        let row = document.createElement("div");
        row.className = "lb-row";
        row.innerHTML = `
            <span>${i + 1}</span>
            <span>${u.name}</span>
            <span>${u.score}</span>
             <button onclick="deleteLeader(${i})" style="
                background: #e74c3c;
                color: white;
                border: none;
                padding: 6px 12px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 0.85em;
            ">Sil</button>
            
        `;
        leaderboardBox.appendChild(row);
    });
}


function deleteLeader(idx) {
    if (confirm("Bu nəticəni silmək istəyirsiniz?")) {
        leaderboard.splice(idx, 1);
        saveLeaderboard();
        drawLeaderboard();
    }
}

function saveLeaderboard() {
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10);
    localStorage.setItem("footballQuizLeaderboard", JSON.stringify(leaderboard));
}

if (startBtn) {
    startBtn.onclick = startGame;
}

function startGame() {
    playerName = nameInput.value.trim();
    if (playerName === "") {
        alert("Adını daxil et");
        return;
    }

    nameInput.style.display = "none";
    startBtn.style.display = "none";
    document.querySelector(".leaderboard").style.display = "none";

    loadQuestion();
}

function loadQuestion() {
    let q = questions[index];
    scoreLabel.textContent = "Point: " + score;

    let div = document.createElement("div");
    div.className = "question-box";

    let html = `<h2>${q.q}</h2>`;
    q.a.forEach((opt, i) => {
        html += `<button data-i="${i}">${opt}</button>`;
    });

    div.innerHTML = html;
    scoreLabel.after(div);

    div.querySelectorAll("button").forEach(btn => {
        btn.onclick = function () {
            answer(parseInt(btn.dataset.i));
        };
    });
}

function answer(choice) {
    let q = questions[index];
    let buttons = document.querySelectorAll(".question-box button");

    buttons.forEach((b, i) => {
        b.disabled = true;
        if (i === q.c) b.style.background = "green";
        if (i === choice && choice !== q.c) b.style.background = "red";
    });

    if (choice === q.c) score += 10;

    setTimeout(() => {
        document.querySelector(".question-box").remove();
        index++;
        if (index < questions.length) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 1200);
}

function endGame() {
    leaderboard.push({ name: playerName, score: score });
    saveLeaderboard();

    quizBox.innerHTML = `
        <h1>Finished</h1>
        <h2>${score}</h2>
        <button onclick="location.reload()">Restart</button>
    `;
}

if (nameInput) {
    nameInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") startGame();
    });
}

loadLeaderboard();



//Chatden komek aldigim hisseler loadLeaderboard() funksiyasinin yazilisi
//DeleteLeader() funksiaysini ozum yazdim amma istifade edilme hissesini cahtden almisdim dersde sorusarsiz izah eleyerem.Bele yadimda deyil hansi hisse chat vermisdi.Dersde yadima duser
//Load questionuda tam ozum yazmamisam.