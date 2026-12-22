const adventData = [
    {
        id: "23-12",
        day: 23,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "La palla è viva quando è a disposizione del tiratore, durante un tiro libero.",
                options: [
                    "A) Vero",
                    "B) Falso"
                ],
                correctIndex: 0,
                explanation: "Riferimento: RT 10.2"
            },
            {
                question: "Due minuti prima dell'inizio della gara, A1 è sanzionato con un fallo tecnico di qualsiasi categoria. Come prosegue il gioco?",
                options: [
                    "A) 1 TL per Bx e la gara inizierà con salto a due",
                    "B) 1 TL per Bx e la gara inizierà con rimessa a metà campo per sq A",
                    "C) Non si possono dare falli tecnici prima di una gara",
                    "D) 1 TL per Bx e B1 al coach. La gara inizierà con salto a due"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI 12-2"
            }
        ]
    },
    {
        id: "24-12",
        day: 24,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "1:40 4Q, A2 palleggia nella sua zona di difesa quando è sanzionato un FT a Coach A. A seguito della sanzione Coach A richiede T.O. e chiede di poter eseguire la rimessa in zona di attacco. Tale richiesta potrà essere accordata?",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI 17-46"
            },
            {
                question: "La gara può iniziare se una squadra non ha 5 giocatori in campo pronti a giocare?",
                options: [
                    "A) Sì, con almeno 4 giocatori",
                    "B) No, ciascuna squadra deve avere 5 giocatori pronti",
                    "C) Sì, se l’altra squadra è d’accordo",
                    "D) Sì, ma la squadra perde un timeout."
                ],
                correctIndex: 1,
                explanation: "Una gara non può iniziare se una delle due squadre non è sul terreno di gioco con 5 giocatori pronti a giocare."
            }
        ]
    },
    {
        id: "25-12",
        day: 25,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "Il primo arbitro lancia la palla per il salto a due iniziale. Immediatamente dopo che la palla è legalmente toccata dal saltatore B1, B2 commette fallo flagrante su A1. Dopo l’esecuzione dei 2 tiri liberi da parte di A1 e prima che venga effettuata la successiva rimessa, che direzione indicherà la freccia di possesso alternato?",
                options: [
                    "A) Nessuna",
                    "B) Squadra A",
                    "C) Squadra B"
                ],
                correctIndex: 2,
                explanation: "Riferimento: OBRI 12-8"
            },
            {
                question: "Un'opportunità di sostituzione è appena terminata quando il sostituto A6 corre al tavolo degli ufficiali di campo, richiedendo ad alta voce una sostituzione. Il cronometrista agisce azionando erroneamente il segnale acustico. L'arbitro ignora il segnale acustico e non autorizza la sostituzione. È procedura corretta?",
                options: [
                    "A) No",
                    "B) Si"
                ],
                correctIndex: 1,
                explanation: "Riferimento: OBRI 18/19-8"
            }
        ]
    },
    {
        id: "26-12",
        day: 26,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "Nel marcare un giocatore che controlla la palla (trattenendola o palleggiandola) devono essere applicati gli elementi di tempo e di distanza.",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 1,
                explanation: "Riferimento: RT 33.3"
            },
            {
                question: "Quando si applica la regola dei 3 secondi?",
                options: [
                    "A) Sempre, con palla viva",
                    "B) Quando la squadra controlla una palla viva in zona d’attacco e il cronometro di gara è in funzione",
                    "C) Solo durante i tiri liberi",
                    "D) Solo quando il cronometro dei 24 secondi è in funzione"
                ],
                correctIndex: 1,
                explanation: "La regola dei 3 secondi si applica quando una squadra controlla una palla viva nella propria zona d'attacco e il cronometro di gara è in funzione."
            }
        ]
    },
    {
        id: "27-12",
        day: 27,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "A3, in atto di tiro, subisce fallo e realizza. Subito dopo, A9 e B22 vengono sanzionati con un FT per essersi insultati reciprocamente. Come riprende il gioco?",
                options: [
                    "A) 1TL A3, rimessa da fondo sq. B",
                    "B) 1TL A3, si procede come dopo un qualsiasi ultimo TL",
                    "C) 1TL Ax, rimessa da fondo sq. B",
                    "D) 1TL Ax, si procede come dopo un qualsiasi ultimo TL"
                ],
                correctIndex: 2,
                explanation: "Riferimento: RT 42.5"
            },
            {
                question: "A1, incaricato della rimessa in zona di difesa, passa la palla ad A2. B1 salta, dalla propria zona di attacco e prende la palla mentre è in aria. Prima di ritornare sul terreno di gioco, in zona di difesa, B1 passa la palla a B2, in zona di difesa.",
                options: [
                    "A) Azione legale",
                    "B) RPZD"
                ],
                correctIndex: 1,
                explanation: "Riferimento: OBRI 30-5"
            }
        ]
    },
    {
        id: "28-12",
        day: 28,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "A seguito di un contatto tra B12 e A8, quest’ultimo accentua la caduta. Senza svantaggiare nessuna squadra, può essere fermato il gioco ed essere richiamato A8?",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 1,
                explanation: "Riferimento: OBRI 36-12"
            },
            {
                question: "Un giocatore con la palla è strettamente marcato quando un avversario è in posizione di difesa attiva a non più di…",
                options: [
                    "A) 50 cm",
                    "B) 1 metro",
                    "C) 1,25 metri",
                    "D) 2 metri"
                ],
                correctIndex: 1,
                explanation: "Un giocatore con la palla è strettamente marcato quando un avversario si trova in posizione legale di difesa attiva a non più di 1 metro di distanza."
            }
        ]
    },
    {
        id: "29-12",
        day: 29,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "Durante un intervallo di gara (20 minuti, 10 minuti, 2 minuti), tutti i componenti della squadra autorizzati a giocare sono considerati:",
                options: [
                    "A) Giocatori",
                    "B) Tesserati",
                    "C) Atleti"
                ],
                correctIndex: 0,
                explanation: "Riferimento: RT 4.1.4"
            },
            {
                question: "A1 e A2 sono, con entrambi i piedi, nella loro zona di attacco, vicino alla linea centrale. A1 effettua un passaggio schiacciato ad A2. Durante il passaggio, la palla tocca la zona di difesa della squadra A, dopodiché la palla tocca A2, in zona di attacco.",
                options: [
                    "A) RPZD",
                    "B) Azione legale"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI 30-8"
            }
        ]
    },
    {
        id: "30-12",
        day: 30,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "A10, durante i TL di B15, si avvicina all’area della panchina e viene soccorso dal massaggiatore che entra sul terreno di gioco per fissare un nuovo taping ad A10, senza che tale intervento ritardi la ripresa del gioco. A10 dovrà essere sostituito?",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI 5-3"
            },
            {
                question: "Il segnale dei 24 secondi suona mentre la palla di un tiro è in aria. La palla entra nel canestro. Decisione?",
                options: [
                    "A) Violazione dei 24 secondi",
                    "B) Canestro valido",
                    "C) Canestro valido solo se da 3 punti",
                    "D) Possesso alternato"
                ],
                correctIndex: 1,
                explanation: "Se la palla ha lasciato le mani del tiratore prima del segnale dei 24 secondi ed entra nel canestro, il canestro è valido."
            }
        ]
    },
    {
        id: "31-12",
        day: 31,
        month: 12,
        monthLabel: "Dicembre",
        quizzes: [
            {
                question: "Un giocatore incaricato per una rimessa può palleggiare nell’area del fuori campo purché non si muova lateralmente per più di 1 metro. È corretto?",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI 17-33"
            },
            {
                question: "Quanto misura il raggio del semicerchio di no-sfondamento?",
                options: [
                    "A) 1 metro",
                    "B) 1,25 metri",
                    "C) 1,50 metri",
                    "D) 1,80 metri"
                ],
                correctIndex: 1,
                explanation: "Riferimento: RT 2.5.7"
            }
        ]
    },
    {
        id: "1-1",
        day: 1,
        month: 1,
        monthLabel: "Gennaio",
        quizzes: [
            {
                question: "A12 è in aria dopo un movimento continuo per un tiro a canestro quando cade addosso a B18, che con il tallone sta pestando il semicerchio di no-sfondamento.",
                options: [
                    "A) Azione legale",
                    "B) Fallo in attacco di A12"
                ],
                correctIndex: 0,
                explanation: "Riferimento: RT 33.10"
            },
            {
                question: "Dopo l’ultimo tiro libero di A1, la palla rimbalza sull'anello. B1 prova ad allontanare la palla, ma questa entra nel canestro. Come si prosegue?",
                options: [
                    "A) 1 punto sq A",
                    "B) 2 punti sq A",
                    "C) 2 punti al capitano sq A",
                    "D) 1 punto al capitano sq A"
                ],
                correctIndex: 2,
                explanation: "Riferimento: OBRI 31-6"
            }
        ]
    },
    {
        id: "2-1",
        day: 2,
        month: 1,
        monthLabel: "Gennaio",
        quizzes: [
            {
                question: "B8 indossa un tutore per il naso infortunato realizzato con materiale duro. B8 è autorizzato a giocare?",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 0,
                explanation: "Riferimento: RT 4.4.2"
            },
            {
                question: "Il segnale dei 24 suona con la palla in aria su un tiro di A. La palla non tocca l’anello e B ne prende subito un controllo chiaro. Decisione?",
                options: [
                    "A) Violazione dei 24 secondi, rimessa per B",
                    "B) Nessuna violazione, il gioco prosegue",
                    "C) Possesso alternato",
                    "D) Rimessa per A"
                ],
                correctIndex: 1,
                explanation: "Se la squadra difensiva acquisisce immediatamente un controllo chiaro della palla, il segnale dei 24 secondi viene ignorato e il gioco prosegue."
            }
        ]
    },
    {
        id: "3-1",
        day: 3,
        month: 1,
        monthLabel: "Gennaio",
        quizzes: [
            {
                question: "2:23 OT, la palla è in volo per un tiro a canestro di A7 quando suona il segnale acustico del cronometro dei 24”. La palla entra nel canestro. Squadra A richiede una sospensione. Tale richiesta verrà concessa?",
                options: [
                    "A) No",
                    "B) Si"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI 18/19-4"
            },
            {
                question: "A ha il controllo di palla. La squadra B è in bonus. A1 e B1 commettono un doppio fallo. Come si riprende il gioco?",
                options: [
                    "A) 2 tiri liberi per B1 e rimessa A",
                    "B) 2 tiri liberi per A1 e 1 tiro libero per B2, rimessa per possesso alternato",
                    "C) Nessun tiro libero, rimessa per A",
                    "D) Palla a due"
                ],
                correctIndex: 2,
                explanation: "Sul doppio fallo le sanzioni si elidono (nessun tiro libero) e il gioco riprende con una rimessa per la squadra A che aveva il controllo della palla."
            }
        ]
    },
    {
        id: "4-1",
        day: 4,
        month: 1,
        monthLabel: "Gennaio",
        quizzes: [
            {
                question: "Con 3:17 residui sul cronometro di gara, durante una rimessa per possesso alternato per la squadra A, A19, incaricato della rimessa, commette violazione di 5”. La freccia dovrà essere girata al primo controllo di palla viva. È procedura corretta?",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 1,
                explanation: "Riferimento: OBRI 12-25"
            },
            {
                question: "B1 commette un fallo su A1 nel secondo quarto. Questo è il quinto fallo della squadra B nel quarto. Alla squadra A viene assegnata erroneamente una rimessa. Immediatamente dopo, A2 palleggia e realizza. Come prosegue il gioco?",
                options: [
                    "A) Canestro valido ed errore ignorato",
                    "B) Canestro valido e fallo tecnico alla panchina A",
                    "C) Canestro non valido e si fanno tirare i liberi ad A1",
                    "D) Canestro non valido e si riprende il gioco con la regola del possesso alternato"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI 45-9"
            }
        ]
    },
    {
        id: "5-1",
        day: 5,
        month: 1,
        monthLabel: "Gennaio",
        quizzes: [
            {
                question: "A3 è in palleggio nella sua zona di attacco quando viene sanzionato un doppio fallo a B7 e A10, a seguito del quale viene espulso Coach B. Come riprenderà il gioco?",
                options: [
                    "A) 2TL per A10, 2 TL per B7, rimessa A nel punto più vicino a dove è stata commessa la violazione",
                    "B) 2TL per A, rimessa per A opposta alle panchine",
                    "C) 2TL per A10, 2 TL per B7, rimessa per possesso alternato"
                ],
                correctIndex: 1,
                explanation: "Riferimento: RT 35.2"
            },
            {
                question: "L’allenatore di B ha già due falli tecnici “B” per il comportamento della panchina. Ne arriva un terzo “B”. Cosa succede?",
                options: [
                    "A) Nulla, servono due tecnici “C”",
                    "B) L’allenatore viene espulso",
                    "C) Viene espulso il primo assistente",
                    "D) Si concede un tiro libero in più"
                ],
                correctIndex: 1,
                explanation: "Un allenatore viene espulso quando gli vengono sanzionati 3 falli tecnici di tipo \"B\" (o 2 \"C\", o 1 \"C\" e 2 \"B\")."
            }
        ]
    },
    {
        id: "6-1",
        day: 6,
        month: 1,
        monthLabel: "Gennaio",
        quizzes: [
            {
                question: "Una richiesta di sospensione può essere annullata solamente prima che venga azionato il segnale acustico del cronometrista. È definizione corretta?",
                options: [
                    "A) Si",
                    "B) No"
                ],
                correctIndex: 0,
                explanation: "Riferimento: RT 18.3.2"
            },
            {
                question: "Come viene scritto a referto un fallo tecnico di categoria 2?",
                options: [
                    "A) T",
                    "B) T2",
                    "C) T cerchiato",
                    "D) TT"
                ],
                correctIndex: 0,
                explanation: "Riferimento: OBRI B.8.6.3"
            }
        ]
    }
];
