// Italiano: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Conosci la REPL",
      "phase": "Primi suoni",
      "intro": [
        "Strudel è uno strumento musicale che suoni scrivendo. Gira in una scheda del browser su strudel.cc: scrivi una riga, premi Ctrl+Enter, la senti in loop; cambi la riga, premi di nuovo, e la musica cambia senza fermarsi.",
        "• Ctrl+Enter suona o aggiorna. Ctrl+. ferma.",
        "• L'esempio che ci accompagna: Mara costruisce una traccia, riga dopo riga, per un live set di 20 minuti."
      ]
    },
    "step-1": {
      "title": "Cicli: l'orologio",
      "phase": "Primi suoni",
      "intro": [
        "Strudel non conta i battiti, conta i cicli. Tutto quello che sta tra le virgolette viene compresso in un ciclo: più suoni vuol dire suoni più veloci, mai un loop più lungo.",
        "• Di base un ciclo dura 2 secondi: una battuta in 4/4 a 120 BPM.",
        "• `setcpm` imposta il tempo in cicli al minuto."
      ]
    },
    "step-2": {
      "title": "Parentesi: tempo dentro il tempo",
      "phase": "Primi suoni",
      "intro": [
        "Tre tipi di parentesi e due operatori danno forma al tempo dentro un ciclo: le parentesi quadre condividono uno slot, `*` e `/` accelerano e rallentano, e le parentesi angolari fanno a turno, un elemento per ciclo."
      ]
    },
    "step-3": {
      "title": "Strati e ritmi",
      "phase": "Primi suoni",
      "intro": [
        "Un beat è fatto di più strati che suonano insieme. Una virgola impila gli strati dentro una sola stringa, `$:` avvia un pattern separato che puoi silenziare da solo, e le parentesi tonde distribuiscono i colpi in modo uniforme con l'algoritmo euclideo.",
        "• `bd(3,8)` vuol dire 3 colpi distribuiti su 8 passi."
      ]
    },
    "step-4": {
      "title": "Sample",
      "phase": "Primi suoni",
      "intro": [
        "Un sample è un breve file audio. Il nome di un suono indica una cartella di sample: scegline uno con un numero, cambia tutta la drum machine con `bank`, carica i tuoi da un URL e taglia una registrazione lunga in pezzi da suonare."
      ]
    },
    "step-5": {
      "title": "Note",
      "phase": "Melodia",
      "intro": [
        "I suoni intonati prendono una `note`: una lettera con un'ottava, oppure un numero dove 60 è il do centrale e ogni passo è un tasto del pianoforte. `@` allunga una nota e `!` la ripete."
      ]
    },
    "step-6": {
      "title": "Scale e accordi",
      "phase": "Melodia",
      "intro": [
        "Una scala è un insieme di note che stanno bene insieme. Scrivi le melodie come posizioni nella scala e nessun numero può essere sbagliato; dai il nome di un accordo e lascia che Strudel scelga quali note suonare."
      ]
    },
    "step-7": {
      "title": "Synth",
      "phase": "Melodia",
      "intro": [
        "Un synth crea il suono da un'onda che si ripete, invece che da una registrazione. La forma dell'onda decide quanto è brillante, e un inviluppo decide quanto è forte ogni nota dall'inizio alla fine."
      ]
    },
    "step-8": {
      "title": "Effetti",
      "phase": "Dai forma al suono",
      "intro": [
        "Gli effetti cambiano un suono dopo che è stato creato: un filtro toglie gli acuti, il delay lo ripete, il riverbero lo mette in una stanza. Il loro ordine lo fissa Strudel, non l'ordine in cui li scrivi.",
        "• Delay e riverbero sono condivisi da tutti i pattern sulla stessa orbit."
      ]
    },
    "step-9": {
      "title": "Segnali",
      "phase": "Dai forma al suono",
      "intro": [
        "Un segnale è un valore che si muove in modo fluido nel tempo, come una mano che gira piano una manopola. Usane uno ovunque vada un numero: una sinusoide sul volume, una rampa sul filtro."
      ]
    },
    "step-10": {
      "title": "Trucchi col tempo",
      "phase": "Trasforma i pattern",
      "intro": [
        "Le funzioni di pattern prendono un pattern e ne restituiscono uno cambiato: più veloce, al contrario, o con sopra una copia spostata. Una riga corta trasforma un loop semplice in qualcosa che continua a muoversi."
      ]
    },
    "step-11": {
      "title": "Caso e condizioni",
      "phase": "Trasforma i pattern",
      "intro": [
        "Un loop che non cambia mai annoia in un minuto. Togli colpi a caso, cambia ogni quarto ciclo, oppure tieni le note e imponi loro un ritmo nuovo.",
        "• In Strudel il caso dipende solo dal tempo, quindi lo stesso ciclo suona sempre uguale."
      ]
    },
    "step-12": {
      "title": "Sotto il cofano",
      "phase": "Suona dal vivo",
      "intro": [
        "Un pattern non è una lista di note. È una funzione: gli chiedi di un tratto di tempo e lui risponde con gli eventi che ci sono dentro. Questa sola idea spiega perché puoi cambiare il codice mentre la musica suona."
      ]
    },
    "step-13": {
      "title": "Suonare dal vivo",
      "phase": "Suona dal vivo",
      "intro": [
        "Un live set è fatto di pochi pattern che fai entrare, cambi e togli mentre la gente ascolta. Guarda che cosa suona, fai cambi piccoli e sappi sempre come tornare al silenzio."
      ]
    }
  }
});
