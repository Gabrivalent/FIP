const adventData = [
    {
        day: 1,
        quizzes: [
            {
                question: "Domanda 1 del Giorno 1: Qual è la capitale della Finlandia, patria di Babbo Natale?",
                options: ["Oslo", "Helsinki", "Stoccolma", "Copenaghen"],
                correctIndex: 1,
                explanation: "La risposta esatta è Helsinki. Rovaniemi, il villaggio ufficiale di Babbo Natale, si trova nella Lapponia finlandese."
            },
            {
                question: "Domanda 2 del Giorno 1: Quante renne trainano la slitta di Babbo Natale (inclusa Rudolph)?",
                options: ["6", "8", "9", "12"],
                correctIndex: 2,
                explanation: "Sono 9: Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen e infine Rudolph dal naso rosso."
            }
        ]
    },
    {
        day: 2,
        quizzes: [
            {
                question: "Domanda 1 del Giorno 2: In quale paese è nata la tradizione dell'albero di Natale?",
                options: ["Germania", "Stati Uniti", "Italia", "Inghilterra"],
                correctIndex: 0,
                explanation: "La tradizione moderna dell'albero di Natale decorato nacque in Germania nel XVI secolo."
            },
            {
                question: "Domanda 2 del Giorno 2: Quale dolce tipico natalizio italiano nasce a Milano?",
                options: ["Pandoro", "Panettone", "Torrone", "Struffoli"],
                correctIndex: 1,
                explanation: "Il Panettone è il dolce tipico della tradizione milanese, mentre il Pandoro è originario di Verona."
            }
        ]
    }
    // I giorni dal 3 al 24 vengono generati automaticamente come segnaposto sotto se non li scrivi qui,
    // oppure potrai incollare qui direttamente tutti i 24 oggetti completi.
];

// Generatore automatico di segnaposto per i giorni mancanti fino al 24 (utile in fase di test)
for (let d = adventData.length + 1; d <= 24; d++) {
    adventData.push({
        day: d,
        quizzes: [
            {
                question: `Quiz 1 del giorno ${d} (In attesa del testo definitivo)`,
                options: ["Opzione A", "Opzione B", "Opzione C", "Opzione D"],
                correctIndex: 0,
                explanation: `Spiegazione della soluzione per il Quiz 1 del giorno ${d}.`
            },
            {
                question: `Quiz 2 del giorno ${d} (In attesa del testo definitivo)`,
                options: ["Opzione A", "Opzione B", "Opzione C", "Opzione D"],
                correctIndex: 1,
                explanation: `Spiegazione della soluzione per il Quiz 2 del giorno ${d}.`
            }
        ]
    });
}
