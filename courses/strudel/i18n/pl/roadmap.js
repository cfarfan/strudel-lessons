// Polski: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course strudel).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Poznaj REPL",
      "phase": "Pierwsze dźwięki",
      "intro": [
        "Strudel to instrument muzyczny, na którym grasz, pisząc. Działa w karcie przeglądarki na strudel.cc: napisz linijkę, naciśnij Ctrl+Enter i słuchaj, jak się zapętla. Zmień linijkę, naciśnij znowu, a muzyka zmieni się bez zatrzymywania.",
        "• Ctrl+Enter gra albo aktualizuje. Ctrl+. zatrzymuje.",
        "• Przykład na cały kurs: Mara buduje jeden utwór, linijka po linijce, na 20-minutowy set na żywo."
      ]
    },
    "step-1": {
      "title": "Cykle: zegar",
      "phase": "Pierwsze dźwięki",
      "intro": [
        "Strudel nie liczy uderzeń, tylko cykle. Wszystko w cudzysłowie jest ściskane do jednego cyklu, więc więcej dźwięków to szybsze dźwięki, a nigdy dłuższa pętla.",
        "• Domyślnie cykl trwa 2 sekundy: jeden takt 4/4 przy 120 BPM.",
        "• `setcpm` ustawia tempo w cyklach na minutę."
      ]
    },
    "step-2": {
      "title": "Nawiasy: czas w czasie",
      "phase": "Pierwsze dźwięki",
      "intro": [
        "Trzy rodzaje nawiasów i dwa operatory kształtują czas wewnątrz cyklu: nawiasy kwadratowe dzielą jeden slot, `*` i `/` przyspieszają i zwalniają, a nawiasy ostre grają na zmianę, po jednym elemencie na cykl."
      ]
    },
    "step-3": {
      "title": "Warstwy i rytmy",
      "phase": "Pierwsze dźwięki",
      "intro": [
        "Bit to kilka rzędów grających naraz. Przecinek układa rzędy jeden na drugim w jednym napisie, `$:` zaczyna osobny pattern, który możesz wyciszyć niezależnie, a nawiasy okrągłe rozkładają uderzenia równo algorytmem Euklidesa.",
        "• `bd(3,8)` znaczy 3 uderzenia rozłożone na 8 kroków."
      ]
    },
    "step-4": {
      "title": "Sample",
      "phase": "Pierwsze dźwięki",
      "intro": [
        "Sampel to krótki plik audio. Nazwa dźwięku wskazuje na folder z samplami: wybierz jeden numerem, podmień cały automat perkusyjny przez `bank`, wczytaj własne z adresu URL i potnij długie nagranie na kawałki, którymi da się grać."
      ]
    },
    "step-5": {
      "title": "Nuty",
      "phase": "Melodia",
      "intro": [
        "Dźwięki o określonej wysokości dostają `note`: literę z oktawą albo liczbę, gdzie 60 to środkowe C, a każdy krok to jeden klawisz pianina. `@` wydłuża nutę, a `!` ją powtarza."
      ]
    },
    "step-6": {
      "title": "Skale i akordy",
      "phase": "Melodia",
      "intro": [
        "Skala to zestaw nut, które dobrze razem brzmią. Pisz melodie jako pozycje w skali, a żadna liczba nie będzie błędna. Podaj nazwę akordu i pozwól, by Strudel wybrał, które nuty zagrać."
      ]
    },
    "step-7": {
      "title": "Synthy",
      "phase": "Melodia",
      "intro": [
        "Synth robi dźwięk z powtarzającej się fali, a nie z nagrania. Kształt fali decyduje, jak jasno brzmi, a obwiednia kształtuje głośność każdej nuty od początku do końca."
      ]
    },
    "step-8": {
      "title": "Efekty",
      "phase": "Kształtuj dźwięk",
      "intro": [
        "Efekty zmieniają dźwięk, gdy już powstał: filtr usuwa górę, delay go powtarza, reverb wstawia go do pomieszczenia. Ich kolejność ustala Strudel, a nie kolejność, w jakiej je piszesz.",
        "• Delay i reverb są wspólne dla wszystkich patternów na tym samym orbicie."
      ]
    },
    "step-9": {
      "title": "Sygnały",
      "phase": "Kształtuj dźwięk",
      "intro": [
        "Sygnał to wartość, która płynnie zmienia się w czasie, jak ręka powoli kręcąca gałką. Użyj go wszędzie tam, gdzie wpisujesz liczbę: sinus na głośności, rampa na filtrze."
      ]
    },
    "step-10": {
      "title": "Sztuczki z czasem",
      "phase": "Przekształcaj patterny",
      "intro": [
        "Funkcje patternów biorą pattern i oddają zmieniony: szybszy, od tyłu albo z przesuniętą kopią na wierzchu. Jedna krótka linijka zmienia zwykłą pętlę w coś, co ciągle się rusza."
      ]
    },
    "step-11": {
      "title": "Przypadek i warunki",
      "phase": "Przekształcaj patterny",
      "intro": [
        "Pętla, która nigdy się nie zmienia, nudzi po minucie. Wyrzucaj uderzenia losowo, zmieniaj coś co czwarty cykl albo zostaw nuty i narzuć im nowy rytm.",
        "• Losowość w Strudel zależy tylko od czasu, więc ten sam cykl zawsze brzmi tak samo."
      ]
    },
    "step-12": {
      "title": "Pod maską",
      "phase": "Graj na żywo",
      "intro": [
        "Pattern to nie lista nut. To funkcja: zapytaj ją o odcinek czasu, a odpowie zdarzeniami, które w nim są. Ten jeden pomysł tłumaczy, czemu możesz zmieniać kod, gdy muzyka gra."
      ]
    },
    "step-13": {
      "title": "Granie na żywo",
      "phase": "Graj na żywo",
      "intro": [
        "Set na żywo to kilka patternów, które wprowadzasz, zmieniasz i zdejmujesz, gdy ludzie słuchają. Patrz, co gra, rób małe zmiany i zawsze wiedz, jak wrócić do ciszy."
      ]
    }
  }
});
