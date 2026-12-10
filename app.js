document.addEventListener("DOMContentLoaded", () => {
    const calendarGrid = document.getElementById("calendar-grid");
    const quizModal = document.getElementById("quiz-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const modalTitle = document.getElementById("modal-title");
    const quizzesContainer = document.getElementById("quizzes-container");
    const resetBtn = document.getElementById("reset-btn");

    let completedDays = JSON.parse(localStorage.getItem("adventCompletedDays")) || [];

    function isDayUnlocked(day) {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get("test") === "1") {
            return true;
        }

        const now = new Date();
        const currentMonth = now.getMonth();
        const currentDay = now.getDate();

        if (currentMonth === 11) {
            return day <= currentDay;
        }

        return false;
    }

    function renderCalendar() {
        calendarGrid.innerHTML = "";
        adventData.forEach((item) => {
            const box = document.createElement("div");
            box.classList.add("day-box");

            const unlocked = isDayUnlocked(item.day);

            if (!unlocked) {
                box.classList.add("locked");
                box.title = `Disponibile dal ${item.day} Dicembre`;
            } else if (completedDays.includes(item.day)) {
                box.classList.add("completed");
            }

            box.textContent = item.day;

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
                    const allButtons = optionsList.querySelectorAll(".option-btn");
                    allButtons.forEach(b => b.disabled = true);

                    const isCorrect = optIndex === quiz.correctIndex;

                    if (isCorrect) {
                        btn.classList.add("correct");
                        feedbackBox.classList.add("success");
                        feedbackBox.innerHTML = `<strong>Esatto!</strong> ${quiz.explanation}`;
                    } else {
                        btn.classList.add("wrong");
                        allButtons[quiz.correctIndex].classList.add("correct");
                        feedbackBox.classList.add("error");
                        feedbackBox.innerHTML = `<strong>Risposta errata.</strong> La soluzione corretta è: <em>${quiz.options[quiz.correctIndex]}</em>.<br><br><strong>Spiegazione:</strong> ${quiz.explanation}`;
                    }

                    feedbackBox.style.display = "block";
                    answeredCount++;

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

    closeModalBtn.addEventListener("click", () => {
        quizModal.classList.add("hidden");
    });

    quizModal.addEventListener("click", (e) => {
        if (e.target === quizModal) {
            quizModal.classList.add("hidden");
        }
    });

    resetBtn.addEventListener("click", () => {
        if (confirm("Vuoi davvero azzerare tutte le caselle completate?")) {
            completedDays = [];
            localStorage.removeItem("adventCompletedDays");
            renderCalendar();
        }
    });

    renderCalendar();
});
