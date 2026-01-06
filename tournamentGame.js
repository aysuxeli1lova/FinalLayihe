
(function() {
    
    let gameBox2 = document.querySelector(".div2");
    if (gameBox2) {
        gameBox2.onclick = function () {
            location.href = "tournamentGame.html";
        };
    }

    const teams = [
        { name: "Azərbaycan", flag: "🇦🇿", wins: 0, goals: 0 },
        { name: "Türkiyə", flag: "🇹🇷", wins: 0, goals: 0 },
        { name: "Almaniya", flag: "🇩🇪", wins: 0, goals: 0 },
        { name: "İspaniya", flag: "🇪🇸", wins: 0, goals: 0 },
        { name: "Braziliya", flag: "🇧🇷", wins: 0, goals: 0 },
        { name: "Argentina", flag: "🇦🇷", wins: 0, goals: 0 },
        { name: "Fransa", flag: "🇫🇷", wins: 0, goals: 0 },
        { name: "İtaliya", flag: "🇮🇹", wins: 0, goals: 0 }
    ];

    let selectedTeam = null;
    let currentRound = [];
    let roundNumber = 1;
    let allTeams = [...teams];

    
    const startScreen = document.getElementById("startScreen");
    const gameScreen = document.getElementById("gameScreen");
    const winnerScreen = document.getElementById("winnerScreen");
    const teamsContainer = document.getElementById("teamsContainer");
    const startBtn = document.getElementById("startBtn");
    const playMatchBtn = document.getElementById("playMatchBtn");
    const restartBtn = document.getElementById("restartBtn");

    // Əgər elementlər yoxdursa, çıx (yəni tournamentGame.html açıq deyil)
    if (!teamsContainer) return;

    
    function displayTeams() {
        teamsContainer.innerHTML = "";
        teams.forEach((team, index) => {
            const card = document.createElement("div");
            card.className = "team-card";
            card.innerHTML = `
                <div class="team-info">
                    <div class="team-flag">${team.flag}</div>
                    <div class="team-name">${team.name}</div>
                </div>
                <div class="team-stats">
                    <div class="stat">
                        <div class="stat-label">Qələbə</div>
                        <div class="stat-value">${team.wins}</div>
                    </div>
                    <div class="stat">
                        <div class="stat-label">Qol</div>
                        <div class="stat-value">${team.goals}</div>
                    </div>
                </div>
            `;
            card.onclick = () => selectTeam(index, card);
            teamsContainer.append(card);
        });
    }

    
    function selectTeam(index, card) {
        document.querySelectorAll(".team-card").forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        selectedTeam = teams[index];
        startBtn.disabled = false;
    }

    
    startBtn.onclick = function () {
        if (!selectedTeam) return;

        allTeams = [...teams];
        currentRound = [...allTeams];
        roundNumber = 1;

        startScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");

        startNextMatch();
    };

    function startNextMatch() {
        if (currentRound.length === 1) {
            showWinner(currentRound[0]);
            return;
        }

        const roundNames = {
            4: "1/4 Final",
            2: "1/2 Final (Yarımfinal)",
            1: "Final"
        };

        document.getElementById("roundInfo").textContent = roundNames[currentRound.length / 2] || "Oyun";

        const team1 = currentRound[0];
        const team2 = currentRound[1];

        document.getElementById("team1Flag").textContent = team1.flag;
        document.getElementById("team1Name").textContent = team1.name;
        document.getElementById("team2Flag").textContent = team2.flag;
        document.getElementById("team2Name").textContent = team2.name;
        document.getElementById("scoreDisplay").textContent = "0 - 0";

        playMatchBtn.disabled = false;
    }

    
    playMatchBtn.onclick = function () {
        playMatchBtn.disabled = true;

        const team1 = currentRound[0];
        const team2 = currentRound[1];

        
        let score1 = Math.floor(Math.random() * 4);
        let score2 = Math.floor(Math.random() * 4);

        
        if (score1 === score2) {
            score1 += 1;
        }

        document.getElementById("scoreDisplay").textContent = `${score1} - ${score2}`;

       
        let winner;
        if (score1 > score2) {
            winner = team1;
        } else {
            winner = team2;
        }

        winner.wins += 1;
        winner.goals += Math.max(score1, score2);

        
        currentRound.shift();
        currentRound.shift();
        currentRound.push(winner);

        setTimeout(() => {
            if (currentRound.length === 1) {
                showWinner(currentRound[0]);
            } else if (currentRound.length % 2 === 0 && currentRound.length > 0) {
                startNextMatch();
            } else {
                const nextRound = [];
                for (let i = 0; i < currentRound.length; i += 2) {
                    if (currentRound[i + 1]) {
                        nextRound.push(currentRound[i]);
                        nextRound.push(currentRound[i + 1]);
                    } else {
                        nextRound.push(currentRound[i]);
                    }
                }
                currentRound = nextRound;
                roundNumber++;
                startNextMatch();
            }
        }, 2000);
    };

    
    function showWinner(winner) {
        gameScreen.classList.add("hidden");
        winnerScreen.classList.remove("hidden");

        document.getElementById("winnerName").textContent = `${winner.flag} ${winner.name}`;
        document.getElementById("winnerStats").textContent = `${winner.wins} qələbə • ${winner.goals} qol`;
    }

    restartBtn.onclick = function () {
        teams.forEach(team => {
            team.wins = 0;
            team.goals = 0;
        });

        selectedTeam = null;
        winnerScreen.classList.add("hidden");
        startScreen.classList.remove("hidden");
        displayTeams();
        startBtn.disabled = true;
    };

   
    displayTeams();
})();