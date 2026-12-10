document.addEventListener("DOMContentLoaded", () => {
    const calendarGrid = document.getElementById("calendar-grid");
    const quizModal = document.getElementById("quiz-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const modalTitle = document.getElementById("modal-title");
    const quizzesContainer = document.getElementById("quizzes-container");
    const resetBtn = document.getElementById("reset-btn");

    // Salva nello storage del browser quali giorni sono stati completati (entrambi i quiz risposti)
    let completedDays = JSON.parse(localStorage.getItem("adventCompletedDays")) || [];

    // Genera le 24 caselle
    function renderCalendar() {
        calendarGrid.innerHTML = "";
        adventData.forEach((item) => {
            const box = document.createElement("div");
            box.classList.add("day-box");
            if (completedDays.includes(item.day)) {
                box.classList.add("completed");
            }
            box.textContent = item.day;
            box.addEventListener("click", () => openDayModal(item));
            calendarGrid.appendChild(box);
        });
    }

    // Apre il modale con i 2 quiz della casella selezionata
    function openDayModal(dayData) {
        modalTitle.textContent = `Casella del ${dayData.day} Dicembre`;
        quizzesContainer.innerHTML = "";

        let answeredCount = 0;

        dayData.quizzes.forEach((quiz, qIndex) => {
            const quizBlock = document.createElement("div");
            quizBlock.classList.add("quiz-block");

            const questionEl = document.createElement("div");
            questionEl.classList.add("quiz-question");
            questionEl.textContent = `${qIndex + 1}. ${quiz.question}`;
            quizBlock.appendChild(questionEl);

            const optionsList = document.createElement("div");
            optionsList.classList.add("options-list");

            const feedbackBox = document.createElement("div");
            feedbackBox.classList.add("feedback-box");
            feedbackBox.style.display = "none";

            quiz.options.forEach((optionText, optIndex) => {
                const btn = document.createElement("button");
                btn.classList.add("option-btn");
                btn.textContent = optionText;

                btn.addEventListener("click", () => {
                    // Disabilita tutti i bottoni di questo specifico quiz dopo la risposta
                    const allButtons = optionsList.querySelectorAll(".option-btn");
                    allButtons.forEach(b => b.disabled = true);

                    const isCorrect = optIndex === quiz.correctIndex;

                    if (isCorrect) {
                        btn.classList.add("correct");
                        feedbackBox.classList.add("success");
                        feedbackBox.innerHTML = `<strong>Esatto!</strong> ${quiz.explanation}`;
                    } else {
                        btn.classList.add("wrong");
                        // Evidenzia anche qual era la risposta corretta
                        allButtons[quiz.correctIndex].classList.add("correct");
                        feedbackBox.classList.add("error");
                        feedbackBox.innerHTML = `<strong>Risposta errata.</strong> La soluzione corretta è: <em>${quiz.options[quiz.correctIndex]}</em>.<br><br><strong>Spiegazione:</strong> ${quiz.explanation}`;
                    }

                    feedbackBox.style.display = "block";
                    answeredCount++;

                    // Se entrambi i quiz della casella hanno ricevuto risposta, segna il giorno come completato
                    if (answeredCount === dayData.quizzes.length) {
                        markDayAsCompleted(dayData.day);
                    }
                });

                optionsList.appendChild(btn);
            });

            quizBlock.appendChild(optionsList);
            quizBlock.appendChild(feedbackBox);
            quizzesContainer.appendChild(quizBlock);
        });

        quizModal.classList.remove("hidden");
    }

    function markDayAsCompleted(day) {
        if (!completedDays.includes(day)) {
            completedDays.push(day);
            localStorage.setItem("adventCompletedDays", JSON.stringify(completedDays));
            renderCalendar();
        }
    }

    // Chiusura modale
    closeModalBtn.addEventListener("click", () => {
        quizModal.classList.add("hidden");
    });

    quizModal.addEventListener("click", (e) => {
        if (e.target === quizModal) {
            quizModal.classList.add("hidden");
        }
    });

    // Reset progressi
    resetBtn.addEventListener("click", () => {
        if (confirm("Vuoi davvero azzerare tutte le caselle completate?")) {
            completedDays = [];
            localStorage.removeItem("adventCompletedDays");
            renderCalendar();
        }
    });

    renderCalendar();
});
