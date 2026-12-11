const SUPABASE_URL = "https://gxrqomxrlkqsdrnasytd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_0To814uu4QTKCD_gCsq0Hg_kSYK6VzQ";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener("DOMContentLoaded", () => {
    const loginScreen = document.getElementById("login-screen");
    const appScreen = document.getElementById("app-screen");

    const loginForm = document.getElementById("login-form");
    const loginSubmitBtn = document.getElementById("login-submit-btn");
    const tesseraInput = document.getElementById("tessera-input");
    const loginError = document.getElementById("login-error");
    const headerTesseraLabel = document.getElementById("header-tessera-label");
    const logoutBtn = document.getElementById("logout-btn");

    const calendarGrid = document.getElementById("calendar-grid");
    const quizModal = document.getElementById("quiz-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const modalTitle = document.getElementById("modal-title");
    const quizzesContainer = document.getElementById("quizzes-container");

    const rankingList = document.getElementById("ranking-list");
    const toggleRankingBtn = document.getElementById("toggle-ranking-btn");
    const mostWrongList = document.getElementById("most-wrong-list");

    const ACTIVE_USER_KEY = "basketAdventActiveTessera";
    const TESSERA_REGEX = /^A0\d{5}$/;

    let activeTessera = localStorage.getItem(ACTIVE_USER_KEY) || "";
    let currentPlayer = null;
    let allPlayersData = [];
    let isRankingExpanded = false;

    // Simulazione data corrente: 27 Dicembre 2026
    function isDayUnlocked(item) {
        const simulatedToday = new Date(2026, 11, 27); // Mese 11 = Dicembre
        simulatedToday.setHours(0, 0, 0, 0);

        const targetYear = item.month === 12 ? 2026 : 2027;
        const boxDate = new Date(targetYear, item.month - 1, item.day);
        boxDate.setHours(0, 0, 0, 0);

        return boxDate <= simulatedToday;
    }

    function showLoginError(message) {
        loginError.textContent = message;
        loginError.classList.remove("hidden");
        tesseraInput.classList.add("input-error");
    }

    function clearLoginError() {
        loginError.textContent = "";
        loginError.classList.add("hidden");
        tesseraInput.classList.remove("input-error");
    }

    function validateTessera(rawValue) {
        const clean = rawValue.trim().toUpperCase();

        if (!clean) {
            return { valid: false, error: "Inserisci il tuo numero di tessera (es. A012345)." };
        }

        if (!clean.startsWith("A0")) {
            return { valid: false, error: "Il numero di tessera deve iniziare con A0 seguito da 5 cifre (es. A012345)." };
        }

        const digitsPart = clean.slice(2);
        if (!/^\d+$/.test(digitsPart)) {
            return { valid: false, error: "Dopo A0 puoi inserire solo numeri (5 cifre, es. A012345)." };
        }

        if (digitsPart.length !== 5) {
            return { valid: false, error: "Dopo A0 devono esserci esattamente 5 cifre (es. A012345)." };
        }

        return { valid: true, value: clean };
    }

    tesseraInput.addEventListener("input", () => {
        if (!loginError.classList.contains("hidden")) {
            clearLoginError();
        }
    });

    async function fetchOrCreatePlayer(tessera) {
        const { data, error } = await supabaseClient
            .from("classifica_basket")
            .select("*")
            .eq("tessera", tessera)
            .maybeSingle();

        if (error) {
            console.error("Errore lettura tessera:", error);
            showLoginError("Errore di connessione al database. Riprova tra poco.");
            return null;
        }

        if (data) {
            return {
                tessera: data.tessera,
                points: data.points || 0,
                answeredQuizzes: data.answered_quizzes || {},
                completedDays: data.completed_days || []
            };
        }

        const newPlayer = {
            tessera: tessera,
            points: 0,
            answered_quizzes: {},
            completed_days: []
        };

        const { error: insertError } = await supabaseClient
            .from("classifica_basket")
            .insert([newPlayer]);

        if (insertError) {
            console.error("Errore creazione tessera:", insertError);
            showLoginError("Impossibile registrare la tessera su Supabase.");
            return null;
        }

        return {
            tessera: newPlayer.tessera,
            points: 0,
            answeredQuizzes: {},
            completedDays: []
        };
    }

    async function syncPlayerToCloud() {
        if (!currentPlayer) return;

        const { error } = await supabaseClient
            .from("classifica_basket")
            .update({
                points: currentPlayer.points,
                answered_quizzes: currentPlayer.answeredQuizzes,
                completed_days: currentPlayer.completedDays,
                updated_at: new Date().toISOString()
            })
            .eq("tessera", currentPlayer.tessera);

        if (error) {
            console.error("Errore salvataggio punteggio:", error);
        }
    }

    async function loadDataFromCloud() {
        const { data, error } = await supabaseClient
            .from("classifica_basket")
            .select("tessera, points, answered_quizzes, updated_at")
            .order("points", { ascending: false })
            .order("updated_at", { ascending: true });

        if (!error && data) {
            allPlayersData = data;
            renderRanking();
            renderMostWrongQuizzes();
        }
    }

    async function enterApp(rawTessera) {
        const check = validateTessera(rawTessera);
        if (!check.valid) {
            showLoginError(check.error);
            tesseraInput.focus();
            return;
        }

        clearLoginError();
        const cleanTessera = check.value;

        loginSubmitBtn.disabled = true;
        loginSubmitBtn.textContent = "Accesso in corso...";

        const player = await fetchOrCreatePlayer(cleanTessera);

        loginSubmitBtn.disabled = false;
        loginSubmitBtn.textContent = "Entra nel Calendario";

        if (!player) return;

        activeTessera = cleanTessera;
        currentPlayer = player;
        localStorage.setItem(ACTIVE_USER_KEY, activeTessera);

        headerTesseraLabel.textContent = activeTessera;
        loginScreen.classList.add("hidden");
        appScreen.classList.remove("hidden");

        renderCalendar();
        await loadDataFromCloud();
    }

    function exitApp() {
        activeTessera = "";
        currentPlayer = null;
        isRankingExpanded = false;
        localStorage.removeItem(ACTIVE_USER_KEY);
        tesseraInput.value = "";
        clearLoginError();
        appScreen.classList.add("hidden");
        loginScreen.classList.remove("hidden");
    }

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        enterApp(tesseraInput.value);
    });

    logoutBtn.addEventListener("click", exitApp);

    toggleRankingBtn.addEventListener("click", () => {
        isRankingExpanded = !isRankingExpanded;
        renderRanking();
    });

    function renderRanking() {
        rankingList.innerHTML = "";

        const visiblePlayers = isRankingExpanded
            ? allPlayersData
            : allPlayersData.slice(0, 5);

        visiblePlayers.forEach((row, index) => {
            const li = document.createElement("li");
            li.classList.add("ranking-item");
            if (row.tessera === activeTessera) {
                li.classList.add("active-user");
            }

            const answers = row.answered_quizzes || {};
            const totalTried = Object.keys(answers).length;
            const correctCount = Math.floor((row.points || 0) / 10);

            const leftDiv = document.createElement("div");
            leftDiv.classList.add("ranking-left");

            const posSpan = document.createElement("span");
            posSpan.classList.add("rank-pos");
            posSpan.textContent = index + 1;

            const nameSpan = document.createElement("span");
            nameSpan.classList.add("rank-name");
            nameSpan.innerHTML = `${row.tessera} <span class="rank-accuracy">(${correctCount}/${totalTried})</span>`;

            leftDiv.appendChild(posSpan);
            leftDiv.appendChild(nameSpan);

            const pointsSpan = document.createElement("span");
            pointsSpan.classList.add("ranking-points");
            pointsSpan.textContent = `${row.points} pt`;

            li.appendChild(leftDiv);
            li.appendChild(pointsSpan);

            rankingList.appendChild(li);
        });

        if (allPlayersData.length > 5) {
            toggleRankingBtn.classList.remove("hidden");
            toggleRankingBtn.textContent = isRankingExpanded
                ? "Mostra solo Top 5"
                : `Mostra tutti (${allPlayersData.length})`;
        } else {
            toggleRankingBtn.classList.add("hidden");
        }
    }

    function renderMostWrongQuizzes() {
        mostWrongList.innerHTML = "";

        const quizLookup = {};
        adventData.forEach((dayItem) => {
            dayItem.quizzes.forEach((quiz, qIndex) => {
                quizLookup[`${dayItem.id}_${qIndex}`] = {
                    dayLabel: `${dayItem.day} ${dayItem.monthLabel}`,
                    tiroNumber: qIndex + 1,
                    question: quiz.question,
                    correctIndex: quiz.correctIndex,
                    wrongCount: 0,
                    totalAttempts: 0
                };
            });
        });

        allPlayersData.forEach((playerRow) => {
            const answers = playerRow.answered_quizzes || {};
            Object.entries(answers).forEach(([quizKey, chosenIndex]) => {
                const stat = quizLookup[quizKey];
                if (stat) {
                    stat.totalAttempts++;
                    if (chosenIndex !== stat.correctIndex) {
                        stat.wrongCount++;
                    }
                }
            });
        });

        const wrongSorted = Object.values(quizLookup)
            .filter(item => item.wrongCount > 0)
            .sort((a, b) => {
                if (b.wrongCount !== a.wrongCount) {
                    return b.wrongCount - a.wrongCount;
                }
                const rateB = b.wrongCount / b.totalAttempts;
                const rateA = a.wrongCount / a.totalAttempts;
                return rateB - rateA;
            })
            .slice(0, 3);

        if (wrongSorted.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.classList.add("empty-stats");
            emptyLi.textContent = "Nessun errore registrato finora.";
            mostWrongList.appendChild(emptyLi);
            return;
        }

        wrongSorted.forEach((item) => {
            const li = document.createElement("li");
            li.classList.add("wrong-item");

            const errorPercent = Math.round((item.wrongCount / item.totalAttempts) * 100);

            const headerDiv = document.createElement("div");
            headerDiv.classList.add("wrong-item-header");

            const dayTag = document.createElement("span");
            dayTag.classList.add("wrong-day-tag");
            dayTag.textContent = `${item.dayLabel} • Tiro ${item.tiroNumber}`;

            const badgeSpan = document.createElement("span");
            badgeSpan.classList.add("wrong-badge");
            badgeSpan.textContent = `${item.wrongCount}/${item.totalAttempts} err (${errorPercent}%)`;

            headerDiv.appendChild(dayTag);
            headerDiv.appendChild(badgeSpan);

            const qText = document.createElement("div");
            qText.classList.add("wrong-question-text");
            qText.style.marginBottom = "0";
            qText.textContent = item.question;

            li.appendChild(headerDiv);
            li.appendChild(qText);

            mostWrongList.appendChild(li);
        });
    }

    function renderCalendar() {
        calendarGrid.innerHTML = "";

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

            const numSpan = document.createElement("span");
            numSpan.classList.add("day-number");
            numSpan.textContent = item.day;

            const monthSpan = document.createElement("span");
            monthSpan.classList.add("day-month");
            monthSpan.textContent = item.monthLabel;

            box.appendChild(numSpan);
            box.appendChild(monthSpan);

            box.addEventListener("click", () => {
                if (!unlocked) {
                    box.classList.remove("shake");
                    void box.offsetWidth;
                    box.classList.add("shake");
                    return;
                }
                openDayModal(item);
            });

            calendarGrid.appendChild(box);
        });
    }

    function openDayModal(dayData) {
        if (!currentPlayer) return;

        modalTitle.textContent = `${dayData.day} ${dayData.monthLabel}`;
        quizzesContainer.innerHTML = "";

        dayData.quizzes.forEach((quiz, qIndex) => {
            const quizKey = `${dayData.id}_${qIndex}`;
            const alreadyAnswered = Object.prototype.hasOwnProperty.call(currentPlayer.answeredQuizzes, quizKey);
            const savedChoice = currentPlayer.answeredQuizzes[quizKey];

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

                btn.addEventListener("click", async () => {
                    if (Object.prototype.hasOwnProperty.call(currentPlayer.answeredQuizzes, quizKey)) return;

                    currentPlayer.answeredQuizzes[quizKey] = optIndex;
                    if (optIndex === quiz.correctIndex) {
                        currentPlayer.points += 10;
                    }

                    const allDayAnswered = dayData.quizzes.every((_, idx) =>
                        Object.prototype.hasOwnProperty.call(currentPlayer.answeredQuizzes, `${dayData.id}_${idx}`)
                    );

                    if (allDayAnswered && !currentPlayer.completedDays.includes(dayData.id)) {
                        currentPlayer.completedDays.push(dayData.id);
                    }

                    showFeedback(optIndex);
                    renderCalendar();

                    await syncPlayerToCloud();
                    await loadDataFromCloud();
                });

                optionsList.appendChild(btn);
            });

            quizBlock.appendChild(optionsList);
            quizBlock.appendChild(feedbackBox);
            quizzesContainer.appendChild(quizBlock);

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

    if (activeTessera && TESSERA_REGEX.test(activeTessera)) {
        enterApp(activeTessera);
    } else if (activeTessera) {
        localStorage.removeItem(ACTIVE_USER_KEY);
    }
});
