document.addEventListener("DOMContentLoaded", () => {
    const calendarGrid = document.getElementById("calendar-grid");
    const quizModal = document.getElementById("quiz-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const modalTitle = document.getElementById("modal-title");
    const quizzesContainer = document.getElementById("quizzes-container");
    const resetBtn = document.getElementById("reset-btn");

    const tesseraForm = document.getElementById("tessera-form");
    const tesseraInput = document.getElementById("tessera-input");
    const activePlayerBanner = document.getElementById("active-player-banner");
    const activeTesseraLabel = document.getElementById("active-tessera-label");
    const rankingList = document.getElementById("ranking-list");

    const STORAGE_KEY = "basketAdventPlayers";
    const ACTIVE_USER_KEY = "basketAdventActiveTessera";

    // Struttura salvata: { "012345": { points: 20, answeredQuizzes: { "24-12_0": true, "24-12_1": false }, completedDays: ["24-12"] } }
    let playersData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    let activeTessera = localStorage.getItem(ACTIVE_USER_KEY) || "";

    // Tutte le caselle sbloccate temporaneamente per il test
    function isDayUnlocked(item) {
        return true;
    }

    function savePlayersData() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(playersData));
    }

    function setActiveTessera(tessera) {
        const cleanTessera = tessera.trim().toUpperCase();
        if (!cleanTessera) return;

        activeTessera = cleanTessera;
        localStorage.setItem(ACTIVE_USER_KEY, activeTessera);

        if (!playersData[activeTessera]) {
            playersData[activeTessera] = {
                points: 0,
                answeredQuizzes: {},
                completedDays: []
            };
            savePlayersData();
        }

        activeTesseraLabel.textContent = `Tessera #${activeTessera}`;
        activePlayerBanner.classList.remove("hidden");
        renderCalendar();
        renderRanking();
    }

    tesseraForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!tesseraInput.value.trim()) return;
        setActiveTessera(tesseraInput.value);
        tesseraInput.value = "";
    });

    function renderRanking() {
        rankingList.innerHTML = "";
        const entries = Object.entries(playersData);

        if (entries.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.classList.add("ranking-empty");
            emptyLi.textContent = "Nessuna tessera registrata. Inserisci la tua qui sopra per iniziare!";
            rankingList.appendChild(emptyLi);
            return;
        }

        // Ordina dal punteggio più alto al più basso
        entries.sort((a, b) => b[1].points - a[1].points);

        entries.forEach(([tessera, data], index) => {
            const li = document.createElement("li");
            li.classList.add("ranking-item");
            if (tessera === activeTessera) {
                li.classList.add("active-user");
            }

            const leftDiv = document.createElement("div");
            leftDiv.classList.add("ranking-left");

            const posSpan = document.createElement("span");
            posSpan.classList.add("rank-pos");
            posSpan.textContent = index + 1;

            const nameSpan = document.createElement("span");
            nameSpan.textContent = `Tessera #${tessera}`;

            leftDiv.appendChild(posSpan);
            leftDiv.appendChild(nameSpan);

            const pointsSpan = document.createElement("span");
            pointsSpan.classList.add("ranking-points");
            pointsSpan.textContent = `${data.points} pt`;

            li.appendChild(leftDiv);
            li.appendChild(pointsSpan);

            // Cliccando su una riga della classifica la si può selezionare rapidamente
            li.addEventListener("click", () => {
                setActiveTessera(tessera);
            });

            rankingList.appendChild(li);
        });
    }

    function renderCalendar() {
        calendarGrid.innerHTML = "";
        const currentPlayer = activeTessera ? playersData[activeTessera] : null;

        adventData.forEach((item) => {
            const box = document.createElement("div");
            box.classList.add("day-box");

            const unlocked = isDayUnlocked(item);

            if (!unlocked) {
                box.classList.add("locked");
                box.title = `Disponibile dal ${item.day} ${item.monthLabel}`;
            } else if (currentPlayer && currentPlayer.completedDays.includes(item.id)) {
                box.classList.add("completed");
            }

            const iconSpan = document.createElement("span");
            iconSpan.classList.add("day-icon");
            iconSpan.textContent = item.day === 25 || item.day === 6 ? "🎄" : "🏀";

            const numSpan = document.createElement("span");
            numSpan.classList.add("day-number");
            numSpan.textContent = item.day;

            const monthSpan = document.createElement("span");
            monthSpan.classList.add("day-month");
            monthSpan.textContent = item.monthLabel;

            box.appendChild(iconSpan);
            box.appendChild(numSpan);
            box.appendChild(monthSpan);

            box.addEventListener("click", () => {
                if (!unlocked) {
                    box.classList.remove("shake");
                    void box.offsetWidth;
                    box.classList.add("shake");
                    return;
                }

                if (!activeTessera) {
                    alert("Inserisci prima il tuo numero di tessera nel riquadro a fianco per registrare i punti!");
                    tesseraInput.focus();
                    return;
                }

                openDayModal(item);
            });

            calendarGrid.appendChild(box);
        });
    }

    function openDayModal(dayData) {
        const player = playersData[activeTessera];
        modalTitle.textContent = `🏀 ${dayData.day} ${dayData.monthLabel} (Tessera #${activeTessera})`;
        quizzesContainer.innerHTML = "";

        dayData.quizzes.forEach((quiz, qIndex) => {
            const quizKey = `${dayData.id}_${qIndex}`;
            const alreadyAnswered = player.answeredQuizzes.hasOwnProperty(quizKey);
            const savedChoice = player.answeredQuizzes[quizKey];

            const quizBlock = document.createElement("div");
            quizBlock.classList.add("quiz-block");

            const questionEl = document.createElement("div");
            questionEl.classList.add("quiz-question");
            questionEl.textContent = `Tiro ${qIndex + 1}: ${quiz.question}`;
            quizBlock.appendChild(questionEl);

            const optionsList = document.createElement("div");
            optionsList.classList.add("options-list");

            const feedbackBox = document.createElement("div");
            feedbackBox.classList.add("feedback-box");
            feedbackBox.style.display = "none";

            function showFeedback(selectedIndex) {
                const allButtons = optionsList.querySelectorAll(".option-btn");
                allButtons.forEach(b => b.disabled = true);

                const isCorrect = selectedIndex === quiz.correctIndex;

                if (isCorrect) {
                    allButtons[selectedIndex].classList.add("correct");
                    feedbackBox.classList.add("success");
                    feedbackBox.innerHTML = `<strong>Canestro! (+10 punti)</strong> ${quiz.explanation}`;
                } else {
                    allButtons[selectedIndex].classList.add("wrong");
                    allButtons[quiz.correctIndex].classList.add("correct");
                    feedbackBox.classList.add("error");
                    feedbackBox.innerHTML = `<strong>Ferro! (0 punti)</strong> La soluzione corretta è: <em>${quiz.options[quiz.correctIndex]}</em>.<br><br><strong>Spiegazione:</strong> ${quiz.explanation}`;
                }

                feedbackBox.style.display = "block";
            }

            quiz.options.forEach((optionText, optIndex) => {
                const btn = document.createElement("button");
                btn.classList.add("option-btn");
                btn.textContent = optionText;

                btn.addEventListener("click", () => {
                    if (player.answeredQuizzes.hasOwnProperty(quizKey)) return;

                    player.answeredQuizzes[quizKey] = optIndex;
                    if (optIndex === quiz.correctIndex) {
                        player.points += 10;
                    }

                    // Controlla se entrambi i quiz della giornata sono stati completati
                    const allDayAnswered = dayData.quizzes.every((_, idx) =>
                        player.answeredQuizzes.hasOwnProperty(`${dayData.id}_${idx}`)
                    );

                    if (allDayAnswered && !player.completedDays.includes(dayData.id)) {
                        player.completedDays.push(dayData.id);
                    }

                    savePlayersData();
                    showFeedback(optIndex);
                    renderCalendar();
                    renderRanking();
                });

                optionsList.appendChild(btn);
            });

            quizBlock.appendChild(optionsList);
            quizBlock.appendChild(feedbackBox);
            quizzesContainer.appendChild(quizBlock);

            // Se questa tessera aveva già risposto a questo quiz, mostra subito l'esito bloccato
            if (alreadyAnswered) {
                showFeedback(savedChoice);
            }
        });

        quizModal.classList.remove("hidden");
    }

    closeModalBtn.addEventListener("click", () => {
        quizModal.classList.add("hidden");
    });

    quizModal.addEventListener("click", (e) => {
        if (e.target === quizModal) {
            quizModal.classList.add("hidden");
        }
    });

    resetBtn.addEventListener("click", () => {
        if (confirm("Vuoi davvero azzerare tutta la classifica e i progressi salvati su questo dispositivo?")) {
            playersData = {};
            activeTessera = "";
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(ACTIVE_USER_KEY);
            activePlayerBanner.classList.add("hidden");
            renderCalendar();
            renderRanking();
        }
    });

    if (activeTessera && playersData[activeTessera]) {
        activeTesseraLabel.textContent = `Tessera #${activeTessera}`;
        activePlayerBanner.classList.remove("hidden");
    }

    renderCalendar();
    renderRanking();
});
