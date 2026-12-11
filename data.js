const adventData = [
    {
        id: "23-12",
        day: 23,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "Quiz 1 (23 Dicembre): In attesa del testo definitivo",
                options: ["Opzione A", "Opzione B", "Opzione C", "Opzione D"],
                correctIndex: 0,
                explanation: "Spiegazione della soluzione per il Quiz 1 del 23 Dicembre."
            },
            {
                question: "Quiz 2 (23 Dicembre): In attesa del testo definitivo",
                options: ["Opzione A", "Opzione B", "Opzione C", "Opzione D"],
                correctIndex: 1,
                explanation: "Spiegazione della soluzione per il Quiz 2 del 23 Dicembre."
            }
        ]
    }
];

const scheduleDates = [
    { day: 24, month: 12, monthLabel: "Dicembre" },
    { day: 25, month: 12, monthLabel: "Dicembre" },
    { day: 26, month: 12, monthLabel: "Dicembre" },
    { day: 27, month: 12, monthLabel: "Dicembre" },
    { day: 28, month: 12, monthLabel: "Dicembre" },
    { day: 29, month: 12, monthLabel: "Dicembre" },
    { day: 30, month: 12, monthLabel: "Dicembre" },
    { day: 31, month: 12, monthLabel: "Dicembre" },
    { day: 1, month: 1, monthLabel: "Gennaio" },
    { day: 2, month: 1, monthLabel: "Gennaio" },
    { day: 3, month: 1, monthLabel: "Gennaio" },
    { day: 4, month: 1, monthLabel: "Gennaio" },
    { day: 5, month: 1, monthLabel: "Gennaio" },
    { day: 6, month: 1, monthLabel: "Gennaio" }
];

scheduleDates.forEach(({ day, month, monthLabel }) => {
    adventData.push({
        id: `${day}-${month}`,
        day,
        month,
        monthLabel,
        quizzes: [
            {
                question: `Quiz 1 (${day} ${monthLabel}): In attesa del testo definitivo`,
                options: ["Opzione A", "Opzione B", "Opzione C", "Opzione D"],
                correctIndex: 0,
                explanation: `Spiegazione della soluzione per il Quiz 1 del ${day} ${monthLabel}.`
            },
            {
                question: `Quiz 2 (${day} ${monthLabel}): In attesa del testo definitivo`,
                options: ["Opzione A", "Opzione B", "Opzione C", "Opzione D"],
                correctIndex: 1,
                explanation: `Spiegazione della soluzione per il Quiz 2 del ${day} ${monthLabel}.`
            }
        ]
    });
});
