/* ==========================================================================
   Re:CUT — Archiwum wyciętych scen z Light Novel Re:Zero (S1–S4)
   ========================================================================== */

(() => {
  "use strict";

  // =========================================================================
  // KONFIGURACJA LINKÓW I PAMIĘCI
  // =========================================================================
  const SITE_LINKS = {
    main: "https://niekapi.github.io/Re-Counter/",
    rankings: "https://niekapi.github.io/Re-list/",
    quiz: "https://niekapi.github.io/Re-quiz/",
    cut: "https://niekapi.github.io/Re-cut/",
    if: "https://niekapi.github.io/Re-iF/",
    dle: "https://niekapi.github.io/Re-DLE/"
  };

  const STORAGE_KEYS = {
    read: "recut_read_v1",
    hideFuture: "recut_hide_s34_v1",
    audioVol: "recounter_audio_vol_v1",
    audioPaused: "recounter_audio_paused_v1",
    audioTrack: "recounter_audio_track_v1",
    audioTime: "recounter_audio_time_v1",
    audioTs: "recounter_audio_ts_v1"
  };

  const PLAYLIST = [
    { file: "assets/audio/Memento.mp3", title: "Memento", subtitle: "nonoc · Re:Zero S2 ED1" },
    { file: "assets/audio/Greatest_Battle.mp3", title: "Takt of Heroes", subtitle: "Re:Zero Battle OST" },
    { file: "assets/audio/Reweave.mp3", title: "Reweave", subtitle: "Konomi Suzuki · Re:Zero S3 OP" },
    { file: "assets/audio/NOX_LUX.mp3", title: "NOX LUX", subtitle: "MYTH & ROID · Re:Zero S3 ED" },
    { file: "assets/audio/Rondo_of_Love_and_Darkness.mp3", title: "Rondo of Love & Darkness", subtitle: "Kenichiro Suehiro · Re:Zero S1 OST" }
  ];

  const CHAR_NAMES = {
    subaru: "Subaru",
    emilia: "Emilia",
    rem: "Rem",
    ram: "Ram",
    beatrice: "Beatrice",
    otto: "Otto",
    garfiel: "Garfiel",
    roswaal: "Roswaal",
    puck: "Puck",
    frederica: "Frederica",
    petra: "Petra",
    ryuzu: "Ryuzu",
    meili: "Meili",
    felt: "Felt",
    reinhard: "Reinhard",
    rom: "Rom",
    crusch: "Crusch",
    felix: "Felix",
    wilhelm: "Wilhelm",
    anastasia: "Anastasia",
    julius: "Julius",
    ricardo: "Ricardo",
    mimi: "Mimi",
    priscilla: "Priscilla",
    aldebaran: "Al (Aldebaran)",
    heinkel: "Heinkel",
    satella: "Satella",
    echidna: "Echidna",
    minerva: "Minerva",
    carmilla: "Carmilla",
    daphne: "Daphne",
    typhon: "Typhon",
    sekhmet: "Sekhmet",
    pandora: "Pandora",
    petelgeuse: "Petelgeuse",
    regulus: "Regulus",
    sirius: "Sirius",
    capella: "Capella",
    ley: "Ley",
    louis: "Louis Arneb",
    elsa: "Elsa",
    fortuna: "Fortuna",
    theresia: "Theresia",
    liliana: "Liliana",
    shaula: "Shaula",
    reid: "Reid Astrea",
    patrasche: "Patrasche",
    kenichi: "Kenichi"
  };

  // =========================================================================
  // 48 KANONICZNYCH WPISÓW UCIĘTEGO CONTENTU Z LIGHT NOVEL (S1–S4)
  // =========================================================================
  const CUT_ENTRIES = [
    // =======================================================================
    // SEZON I — ARC 1–3 (18 wpisów)
    // =======================================================================
    {
      id: "s1e01_insignia",
      season: 1,
      epCode: "S01E01",
      epShort: "S1E01",
      volume: "Tom 1 LN",
      importance: "lore",
      chars: ["emilia", "felt", "puck"],
      title: "Sekret insygnium Emilii i dziwne ostrzeżenia Pucka",
      teaser: "W książce znacznie dokładniej wyjaśniono wagę skradzionego klejnotu i nienaturalną reakcję Pucka na śmierć Emilii.",
      anime: "Insygnium pojawia się jako ważny przedmiot, który Felt ukradła Emilii, a Subaru pomaga jej go odzyskać w magazynie łupów.",
      ln: "Light Novel od pierwszego tomu tłumaczy, że Smoczy Klejnot nie jest zwykłą biżuterią — reaguje wyłącznie na wybrane kandydatki z przepowiedni Smoczej Tablicy. Co więcej, w wewnętrznych rozważaniach i rozmowach z Puckiem pojawiają się znacznie wyraźniejsze zgrzyty dotyczące jego kontraktu oraz faktu, że nigdy nie opuszcza Emilii bez ścisłych godzin działania (9:00–17:00).",
      why: "Ten kontekst od samego początku sygnalizuje, że Emilia nie jest przypadkową półelfką, a jej relacja z Puckiem kryje śmiertelnie poważny kontrakt, który wychodzi na jaw dopiero w S1E15 i S2."
    },
    {
      id: "s1e02_shadow_garden",
      season: 1,
      epCode: "S01E02",
      epShort: "S1E02",
      volume: "Tom 1–9 LN (powracające)",
      importance: "critical",
      chars: ["satella", "subaru"],
      title: "Ogród Cieni (Shadow Garden): ukryte spotkania duszy Subaru z Satellą",
      teaser: "W Light Novel po śmierci Subaru nie zawsze budzi się od razu — jego dusza wielokrotnie trafia do tajemniczej ciemności.",
      anime: "Gdy Subaru umiera, obraz po prostu urywa się i wraca natychmiast do punktu zapisu, bez żadnej sceny pomiędzy.",
      ln: "W książkach pomiędzy kolejnymi zgonami bezcielesna dusza Subaru budzi się w nieprzeniknionym mroku zwanym Ogrodem Cieni. Z początku nie ma tam oczu, uszu ani ust, lecz mimo to ogarnia go tam obezwładniająca, wręcz nieludzka miłość i tęsknota do tajemniczej obecności w ciemności (Satelli). Co najbardziej niepokojące: za każdym razem, gdy w trakcie fabuły Subaru wchłonie kolejny Czynnik Wiedźmy, w Ogrodzie Cieni zyskuje nowy zmysł i zbliża się do odzyskania tam pełnego ciała.",
      why: "To jedna z najbardziej tajemniczych, powracających nici całego Re:Zero — dowodzi, że niewytłumaczalna więź duszy Subaru z Satellą istniała jeszcze przed 1. odcinkiem i ewoluuje wraz z każdym kolejnym Arcem oraz zdobytym Czynnikiem Wiedźmy."
    },
    {
      id: "s1e04_magic",
      season: 1,
      epCode: "S01E04",
      epShort: "S1E04",
      volume: "Tom 2 LN",
      importance: "lore",
      chars: ["subaru", "beatrice", "puck"],
      title: "System 6 żywiołów magii, Brama Subaru i rola Beatrice",
      teaser: "Wycięta lekcja magii w rezydencji Roswaala wyjaśnia, czemu Subaru jest praktycznie bezbronny magicznie.",
      anime: "Puck krótko sprawdza predyspozycje Subaru, stwierdza żywioł Yin (mrok) i temat magii szybko schodzi na dalszy plan.",
      ln: "Puck i Beatrice dokładnie wykładają Subaru podstawy magii świata Re:Zero: cztery główne żywioły (Ogień = temperatura/lód, Woda = leczenie, Wiatr, Ziemia) oraz rzadkie Yin (osłabianie zmysłów/przestrzeń) i Yang (wzmacnianie/światło). Subaru dowiaduje się, że jego „Brama” (organ przepływu many) była nieużywana przez 17 lat, jest jak u niemowlęcia, a przeciążenie jej grozi trwałym uszkodzeniem.",
      why: "Dzięki temu znacznie lepiej rozumiesz, dlaczego Emilia mimo używania lodu jest właściwie użytkowniczką magii Ognia (kontroli temperatury), oraz czemu późniejsze złamanie Bramy Subaru w S2 ma tak ogromne konsekwencje."
    },
    {
      id: "s1e08_ram_horn",
      season: 1,
      epCode: "S01E08",
      epShort: "S1E08",
      volume: "Tom 2–3 LN",
      importance: "character",
      chars: ["ram", "rem", "roswaal"],
      title: "Utracony róg Ram, prawdziwa potęga „Boga Oni” i jej codzienny ból",
      teaser: "W książce dużo mocniej wyjaśniono, jak potężna była kiedyś Ram i dlaczego bez Roswaala nie mogłaby normalnie funkcjonować.",
      anime: "Z retrospekcji Rem dowiadujemy się, że Kult Wiedźmy odciął róg Ram, przez co straciła swoją dawną siłę bojową.",
      ln: "Light Novel podkreśla, że przed utratą rogu Ram była nazywana „reinkarnacją Boga Oni” — jej naturalny potencjał stawiał ją w absolutnej czołówce najsilniejszych istot świata. Po odcięciu rogu jej ciało straciło zdolność swobodnego pobierania many z powietrza, przez co Ram codziennie zmaga się z wyczerpaniem i fizycznym bólem. Aby przeżyć i utrzymać sprawność, musi regularnie przechodzić bolesne zabiegi uzupełniania many bezpośrednio przez Roswaala.",
      why: "Tłumaczy, skąd bierze się bezgraniczne przywiązanie Ram do Roswaala, jej chłodny dystans oraz to, dlaczego nawet ułamek jej dawnej mocy w walce z Roswaalem w S2 był tak porażający."
    },
    {
      id: "s1e12_al_japan",
      season: 1,
      epCode: "S01E12",
      epShort: "S1E12",
      volume: "Tom 4 LN",
      importance: "critical",
      chars: ["aldebaran", "subaru", "priscilla"],
      title: "BOMBA: Aldebaran (Al) również pochodzi z Japonii!",
      teaser: "Jedna z największych wyciętych scen w historii anime — w powozie Priscilli Al wyznaje Subaru, że też został tu przeniesiony z Ziemi!",
      anime: "W 12. odcinku Al wymienia z Subaru tylko kilka luźnych zdań w powozie, zachowując się jak zwykły, wyluzowany rycerz Priscilli.",
      ln: "W 4. tomie LN Al bez ogródek rzuca japońskie nawiązania i wyznaje zszokowanemu Subaru, że dokładnie tak jak on pochodzi z Japonii! Twierdzi, że trafił do tego świata 18 lat temu, szybko stracił lewą rękę, przeżył piekło na arenie gladiatorów w Imperium Vollachii i nigdy nie znalazł drogi powrotnej. Wprost ostrzega Subaru, żeby nie zadzierał ze szlachtą, bo ten świat nie jest miłą grą.",
      why: "To absolutny fundament pod późniejsze sezony (S3 i dalej)! Bez tej wyciętej sceny widz anime nie ma pojęcia, że Subaru NIE jest jedynym przybyszem z Japonii w tym świecie."
    },
    {
      id: "s1e12_al_twins",
      season: 1,
      epCode: "S01E12",
      epShort: "S1E12",
      volume: "Tom 4 LN",
      importance: "critical",
      chars: ["aldebaran", "ram", "rem"],
      title: "Szokująca reakcja Al-a na wzmiankę o bliźniaczkach Ram i Rem",
      teaser: "Gdy Subaru wspomina o dwóch pokojówkach w rezydencji Roswaala, zazwyczaj wyluzowany Al nagle wpada w przerażenie.",
      anime: "Ten dialog w ogóle nie pojawił się w serialu.",
      ln: "Podczas tej samej rozmowy w powozie Subaru wspomina mimochodem o siostrach pokojówkach pracujących dla Roswaala. Al reaguje niespodziewanie gwałtownie — pyta z napięciem, czy „młodsza siostra naprawdę żyje” i jak ma na imię. Kiedy słyszy imię „Rem”, niemal traci panowanie nad sobą, po czym nagle ucina temat, jakby coś nie zgadzało się z tym, co wiedział wcześniej.",
      why: "Ta krótka scena otwiera jedną z największych tajemnic całego Re:Zero: skąd Al wiedział o bliźniaczkach oni i dlaczego był przekonany, że młodsza z nich nie powinna żyć?"
    },
    {
      id: "s1e12_al_vollachia",
      season: 1,
      epCode: "S01E12",
      epShort: "S1E12",
      volume: "Tom 4 LN",
      importance: "lore",
      chars: ["aldebaran", "priscilla", "subaru"],
      title: "Przeszłość Al-a w Imperium Vollachii, oszpecona twarz i luki w pamięci",
      teaser: "Dlaczego Al nigdy nie zdejmuje żelaznego hełmu i jak okrutnie potraktowało go sąsiednie Imperium?",
      anime: "Al nosi hełm bez większego wyjaśnienia i wygląda na zwykłego, lekko cynicznego ochroniarza Priscilli.",
      ln: "W 4. tomie Al zdradza kulisy swojego przybycia do tego świata: w przeciwieństwie do Subaru nie wylądował w spokojnej stolicy Luguniki, lecz w bezlitosnym, południowym Imperium Vollachii. Został rzucony jako niewolnik na wyspę gladiatorów Ginunhive, gdzie przez lata walczył o przetrwanie, stracił lewą rękę i miał potwornie oszpeconą twarz — dlatego nie pokazuje jej nawet bliskim. Co zastanawiające, Al mimochodem przyznaje, że ma dziwne luki w pamięci dotyczące dawnych wydarzeń.",
      why: "Pokazuje brutalny kontrast między królestwem Luguniki a sąsiednim Imperium Vollachii, rządzonym prawem silniejszego, i uświadamia, jak wiele szczęścia miał Subaru, że trafił właśnie do stolicy."
    },
    {
      id: "s1e13_julius",
      season: 1,
      epCode: "S01E13",
      epShort: "S1E13",
      volume: "Tom 4 LN",
      importance: "critical",
      chars: ["julius", "subaru", "reinhard"],
      title: "Prawdziwe intencje Juliusa podczas upokarzającego pojedynku",
      teaser: "Julius wcale nie pobił Subaru z dumy — w Light Novel uratował mu tym dosłownie życie i sam poniósł za to surową karę.",
      anime: "W 13. odcinku Julius sprawia wrażenie wyniosłego arystokraty, który z zimną krwią miażdży Subaru na arenie po jego wpadce w sali tronowej.",
      ln: "Po tym, jak Subaru publicznie obraził Zakon Królewskich Rycerzy, kilku dumnych rycerzy chciało po cichu dopaść go w stolicy i zabić za zniewagę. Julius celowo sprowokował oficjalny pojedynek na drewniane miecze i brutalnie go pobił na oczach wszystkich, aby zaspokoić gniew Zakonu. Reinhard później zdradza, że za to „niehonorowe” pobicie cywila Julius dobrowolnie przyjął karę aresztu domowego i zawieszenia.",
      why: "Całkowicie zmienia ocenę Juliusa już od połowy 1. sezonu — zamiast buca widzisz najlepszego rycerza w królestwie, który poświęcił własną reputację, by ocalić bezczelnego chłopaka."
    },
    {
      id: "s1e13_royal",
      season: 1,
      epCode: "S01E13",
      epShort: "S1E13",
      volume: "Tom 4 LN",
      importance: "lore",
      chars: ["felt", "reinhard", "rom", "anastasia"],
      title: "Wymarcie rodziny królewskiej, Smocza Tablica i pochodzenie Felt",
      teaser: "Wycięte tło polityczne Wyboru Królewskiego tłumaczy, czemu królestwo pilnie potrzebuje nowej władczyni.",
      anime: "Dowiadujemy się skrótowo, że rodzina królewska zmarła na chorobę, a teraz pięć kandydatek walczy o tron.",
      ln: "W Light Novel dokładnie opisano tajemniczą epidemię, która w kilka miesięcy zabiła całą królewską linię Luguniki — co wywołało panikę, bo wygasał 400-letni pakt ochronny z Boskim Smokiem Volcanicą. Co więcej, w scenie prezentacji Felt w sali tronowej pojawienie się starego Roma i pełne napięcia reakcje Rady Mędrców sugerują, że zaginiona przed laty księżniczka i królewska krew mogą mieć zaskakujący związek z dziewczyną ze slumsów.",
      why: "Tłumaczy, dlaczego Wybór Królewski to nie zwykła walka o prestiż, ale wyścig z czasem o bezpieczeństwo całego kraju przed atakiem sąsiednich mocarstw."
    },
    {
      id: "s1e13_crusch_puck",
      season: 1,
      epCode: "S01E13",
      epShort: "S1E13",
      volume: "Tom 4 LN",
      importance: "lore",
      chars: ["crusch", "felix", "puck", "emilia"],
      title: "Puck w Sali Tronowej i wycięta więź Crusch z księciem Fourierem",
      teaser: "Dlaczego Crusch chce zerwać 400-letni pakt ze Smokiem? Jej motywacja miała bardzo osobiste, tragiczne źródło.",
      anime: "W Sali Tronowej Crusch brzmi jak zimna pani generał, a Puck w ogóle nie bierze udziału w obradach.",
      ln: "W 4. tomie Puck otwarcie ujawnia się w Sali Tronowej w obronie Emilii, budząc poruszenie wśród Rady Mędrców. Wycięto też kluczowe tło emocjonalne Crusch i Felixa: oboje byli najbliższymi przyjaciółmi zmarłego następcy tronu, księcia Fouriera Luguniki, który szczerze kochał Crusch i podarował jej swój mundur. Kiedy Fourier umierał na nieuleczalną chorobę, Boski Smok Volcanica w ogóle nie zareagował — dlatego Crusch poprzysięgła uniezależnić królestwo od kaprysów Smoka.",
      why: "Ten kontekst (rozwinięty szerzej w tomie pobocznym EX 1) zamienia pozornie chłodny program polityczny Crusch w osobistą przysięgę złożoną zmarłemu przyjacielowi."
    },
    {
      id: "s1e15_cave",
      season: 1,
      epCode: "S01E15",
      epShort: "S1E15",
      volume: "Tom 5 LN",
      importance: "character",
      chars: ["subaru", "rem", "petelgeuse"],
      title: "Dlaczego Subaru udawał katatonię w jaskini Petelgeuse",
      teaser: "W książce dużo mocniej widać psychologiczny mechanizm ucieczki Subaru i to, co myślał, patrząc na poświęcenie Rem.",
      anime: "Subaru siedzi bez słowa z pustym wzrokiem, a Petelgeuse torturuje Rem tuż przed nim.",
      ln: "W narracji z 5. tomu okazuje się, że Subaru w tej pętli nie stracił całkowicie świadomości — jego umysł świadomie „wyłączył się” i udawał pustą skorupę ze strachu przed bólem i odpowiedzialnością. Dopiero widok połamanej, czołgającej się ku niemu Rem, która ostatkiem sił przegryza jego łańcuchy i wyznaje mu miłość, brutalnie wybudził go z paraliżu i zamienił strach w czystą nienawiść do Kultu.",
      why: "Późniejsza rozmowa z Rem w S1E18 i wyznanie Subaru, jak bardzo nienawidzi samego siebie, wybrzmiewają jeszcze mocniej, gdy wiesz, że w jaskini świadomie chował się przed rzeczywistością."
    },
    {
      id: "s1e15_puck_petelgeuse",
      season: 1,
      epCode: "S01E15",
      epShort: "S1E15",
      volume: "Tom 5 i 8 LN",
      importance: "critical",
      chars: ["puck", "petelgeuse", "beatrice", "emilia"],
      title: "Puck znał Petelgeuse z dawnych czasów — i miał zakaz ingerencji",
      teaser: "W starciu z Petelgeuse w 15. odcinku Puck rzucił wycięte zdania zdradzające, że kiedyś się znali!",
      anime: "Olbrzymi Puck po prostu zamraża Petelgeuse na śmierć, wspominając jedynie o grzechach i końcu świata.",
      ln: "W 5. tomie LN podczas tej samej konfrontacji Puck zwraca się do Petelgeuse ze znajomością i chłodnym rozczarowaniem, mówiąc, jak żałośnie upadł w porównaniu z tym, kim był przed laty. Ponadto w tomach 8–9 doprecyzowano, że zakazana biblioteka Beatrice izolowała ją częściowo od praw świata zewnętrznego (dzięki czemu skutki ataków Kultu i wymazywania pamięci nie działały na nią od razu tak jak na innych), a Puck zniknął tuż przed atakiem Kultu, bo ograniczał go tajny warunek własnego kontraktu.",
      why: "Wycięte słowa Pucka z 1. sezonu były pierwszą, ukrytą zapowiedzią wielkiej tragedii z Lasu Elior (S2E18–19), w której okazuje się, że Puck i dawny, dobry Geuse naprawdę byli starymi znajomymi!"
    },
    {
      id: "s1e16_hoshin",
      season: 1,
      epCode: "S01E16",
      epShort: "S1E16",
      volume: "Tom 5–6 LN",
      importance: "lore",
      chars: ["anastasia", "subaru", "julius"],
      title: "Trzeci ślad z Ziemi: Hoshin z Pustkowi i założyciel Kararagi",
      teaser: "Państwo-miasto Kararagi, z którego pochodzi Anastasia, zostało założone 400 lat temu przez człowieka wzorującego je na Japonii!",
      anime: "Kararagi pojawia się w dialogach jedynie jako bogate, kupieckie państwo na zachodzie, z którego przybyła Anastasia.",
      ln: "W 5. i 6. tomie Subaru dowiaduje się o legendarnym kupcu sprzed 400 lat — Hoshinie z Pustkowi (Alec Hoshin), który założył państwo-miasto Kararagi. Co szokujące dla Subaru, kultura Kararagi pełna jest żywcem przeniesionych elementów Japonii: kimona, maty tatami, łaźnie onsen, japońskie przysłowia, jedzenie, a nawet charakterystyczny dialekt Kansai, którym na co dzień posługuje się Anastasia!",
      why: "W zestawieniu z Subaru, Alem i Mędrcem Flügelem pokazuje to, że 400 lat temu ten świat miał niezwykle silne powiązania z ludźmi lub wiedzą pochodzącą prosto z Japonii."
    },
    {
      id: "s1e17_whale_pride",
      season: 1,
      epCode: "S01E17",
      epShort: "S1E17",
      volume: "Tom 6–7 LN",
      importance: "critical",
      chars: ["petelgeuse", "subaru", "rem", "crusch"],
      title: "Biały Wieloryb nie pojawił się przypadkiem + puste krzesło Pychy",
      teaser: "Dlaczego Petelgeuse obsesyjnie pytał Subaru, czy jest „Pychą”, i czemu Wieloryb zablokował akurat drogę do rezydencji?",
      anime: "Wieloryb wygląda jak przypadkowa, błąkająca się po niebie bestia, a pytanie Petelgeuse o Pychę brzmi jak losowy bełkot szaleńca.",
      ln: "Light Novel wyjaśnia pełną strukturę Kultu Wiedźmy: 6 stanowisk Arcybiskupów odpowiada 6 grzechom głównym, ale stołek Arcybiskupa Pychy (Pride) pozostaje pusty od wielu pokoleń! Dlatego gdy Petelgeuse wyczuł na Subaru przytłaczający zapach Wiedźmy, naprawdę wierzył, że spotkał nowo wybranego Arcybiskupa Pychy. Co więcej, pojawienie się Białego Wieloryba dokładnie na trasie z odsieczą ze stolicy nie było zbiegiem okoliczności — bestię (stworzoną przez Wiedźmę Obżarstwa) skoordynowano z akcją Kultu według Ewangelii.",
      why: "Wprowadza hierarchię pozostałych Arcybiskupów Grzechu (Gniewu, Chciwości, Obżarstwa i Pożądania), którzy odegrają główne role w 3. sezonie — i wyjaśnia, czemu w tym świecie wciąż brakuje oficjalnego Arcybiskupa Pychy."
    },
    {
      id: "s1e19_flugel",
      season: 1,
      epCode: "S01E19",
      epShort: "S1E19",
      volume: "Tom 6 LN",
      importance: "critical",
      chars: ["subaru", "rem", "crusch"],
      title: "Japoński napis „Flügel tu był!” wyryty na Wielkim Drzewie",
      teaser: "Na korze legendarnego drzewa sprzed 400 lat Subaru znajduje napis w… języku japońskim!",
      anime: "Drzewo Flügela pojawia się po prostu jako gigantyczne drzewo, pod którym toczy się bitwa z Białym Wielorybem.",
      ln: "Przed bitwą Subaru przygląda się gigantycznemu pniu Drzewa Flügela i z niedowierzaniem odczytuje wyryte na korze znaki z prawdziwego świata (pismo japońskie): „Flügel sanjou!” („Flügel tu był!”). Oznacza to, że legendarny Mędrzec sprzed 400 lat, który zasadził to drzewo i zapieczętował Wiedźmę Zazdrości, pochodził z Ziemi lub miał bezpośredni kontakt z Japonią!",
      why: "Jedna z absolutnie najważniejszych wskazówek lore w całej serii — łączy tajemnicę Mędrca Flügela, pochodzenie Subaru i kluczowe wydarzenia w 4. sezonie (Wieża Plejad)."
    },
    {
      id: "s1e21_second_wife",
      season: 1,
      epCode: "S01E21",
      epShort: "S1E21",
      volume: "Tom 7 LN",
      importance: "critical",
      chars: ["rem", "subaru", "emilia"],
      title: "Scena pod Drzewem Flügela: Rem i propozycja „drugiej żony”",
      teaser: "Słynna wycięta rozmowa po zabiciu Białego Wieloryba, w której uczucia Subaru wobec Rem zostają powiedziane wprost.",
      anime: "Po pokonaniu Wieloryba Subaru i Rem krótko się żegnają, zanim Rem wyrusza z ranną Crusch do stolicy.",
      ln: "W 7. tomie LN ranna Rem na chwilę udaje, że umiera, aby skłonić Subaru do wyznania prawdy. Zrozpaczony Subaru krzyczy, że ją kocha równie mocno jak Emilię i nie potrafi bez niej żyć. Wtedy Rem otwiera oczy z łobuzerskim uśmiechem i mówi, że jeśli Emilia się zgodzi, ona z radością zostanie jego „drugą żoną”. Subaru — zaskoczony, ale wzruszony — odpowiada, że jeśli Emilia na to pozwoli, nie będzie miał nic przeciwko!",
      why: "Anime mocno złagodziło tę relację, przez co część widzów myśli, że Subaru odrzucił Rem. W kanonie LN Subaru naprawdę kocha obie dziewczyny — dlatego utrata Rem w S2E01 łamie go aż tak boleśnie."
    },
    {
      id: "s1e23_petelgeuse_spirit",
      season: 1,
      epCode: "S01E23",
      epShort: "S1E23",
      volume: "Tom 8–9 LN",
      importance: "lore",
      chars: ["petelgeuse", "subaru", "julius", "felix"],
      title: "Dlaczego Petelgeuse mógł opętać akurat Subaru (prawdziwa natura ducha)",
      teaser: "Opętanie Subaru nie było losowe — ujawniło jedną z jego najrzadszych, wrodzonych cech w tym świecie!",
      anime: "Pod koniec 23. odcinka Petelgeuse nagle przejmuje ciało Subaru, a Julius i Felix muszą go zabić na jego własną prośbę.",
      ln: "W 8. i 9. tomie wyjaśniono mechanizm tej mocy: Petelgeuse nie jest zwykłym człowiekiem, lecz prastarym, zepsutym Duchem Ziemi, który na siłę wnika w ciała swoich „Palców”. Może opętać wyłącznie osoby z wyjątkowo wysokim powinowactwem do duchów (Spirit Affinity), które nie mają aktualnie żadnego kontraktu z duchem. Okazuje się, że Subaru ma kosmicznie wysokie powinowactwo do duchów! Dlatego w finałowej pętli Julius użyczył mu swojego mini-ducha Ii nie tylko do widzenia Niewidzialnych Rąk, ale też po to, by zablokować Petelgeuse dostęp do ciała Subaru.",
      why: "Wyjaśnia zarówno finałową walkę 1. sezonu, jak i to, dlaczego wielkie duchy (takie jak Beatrice) od początku wyczuwały w Subaru idealnego kandydata na partnera do kontraktu."
    },
    {
      id: "s1e25_who_is_rem",
      season: 1,
      epCode: "S01E25",
      epShort: "S1E25",
      volume: "Tom 9 LN",
      importance: "critical",
      chars: ["subaru", "emilia", "rem"],
      title: "Prawdziwe zakończenie 9. tomu: „Kim jest Rem?”",
      teaser: "W 1. sezonie anime (2016) wycięto mroczny cliffhanger z samego końca książki i przesunięto go dopiero do Director’s Cut i S2E01.",
      anime: "Oryginalny finał S1 z 2016 roku kończył się romantycznym happy endem pod drzewem, gdy Subaru wyznaje Emilii miłość.",
      ln: "W 9. tomie LN dosłownie kilka minut po wyznaniu Emilii rozmowa schodzi na Rem — i Emilia zadaje mrożące krew w żyłach pytanie: „Kim jest Rem?”. Zanim jeszcze zacznie się Arc 4, Subaru biegnie do stolicy i nawet próbuje zabić się w szoku, lecz odkrywa, że punkt zapisu już się zaktualizował po ataku Obżarstwa.",
      why: "Na szczęście studio naprawiło to w wersji Director’s Cut oraz w S2E01, ale w 2016 roku czytelnicy Light Novel przez 4 lata musieli trzymać w tajemnicy tę największą bombę przed widzami anime!"
    },

    // =======================================================================
    // SEZON II — ARC 4 (18 wpisów)
    // =======================================================================
    {
      id: "s2e01_gluttony_rules",
      season: 2,
      epCode: "S02E01",
      epShort: "S2E01",
      volume: "Tom 10 LN",
      importance: "lore",
      chars: ["ley", "rem", "crusch", "regulus"],
      title: "Dokładne zasady mocy Obżarstwa: Imię vs Wspomnienia",
      teaser: "Dlaczego Crusch obudziła się bez pamięci, a Rem zapadła w głęboką śpiączkę i zniknęła ze wspomnień świata?",
      anime: "Widzimy skutki ataku na konwój, ale podział na „zjedzenie imienia” i „zjedzenie wspomnień” jest podany dość skrótowo.",
      ln: "Light Novel precyzuje trzy warianty działania Authority Obżarstwa: 1) Zjedzenie samych Wspomnień (przypadek Crusch) — ofiara budzi się jako „czysta karta”, ale wszyscy ją pamiętają. 2) Zjedzenie samego Imienia — ofiara zachowuje pamięć, lecz cały świat ją zapomina i zrywają się jej kontrakty. 3) Zjedzenie obu naraz (przypadek Rem) — ciało przechodzi w zawieszenie (śpiączkę „Śpiącej Królewny”), nie starzeje się i nie wymaga jedzenia.",
      why: "Zrozumienie tej trójstopniowej zasady dokładnie wyjaśnia różnicę między stanem Rem i Crusch oraz pokazuje, jak absurdalnie niebezpieczną bronią dysponuje Arcybiskup Obżarstwa."
    },
    {
      id: "s2e01_wilhelm_wound",
      season: 2,
      epCode: "S02E01",
      epShort: "S2E01",
      volume: "Tom 10 LN",
      importance: "critical",
      chars: ["wilhelm", "theresia", "crusch", "subaru"],
      title: "Stara rana Wilhelma od „Błogosławieństwa Boga Śmierci” Theresii",
      teaser: "W 10. tomie blizna na ramieniu Wilhelma, którą zadała mu przed laty zmarła żona, nagle znów zaczyna krwawić!",
      anime: "W S2E01 Wilhelm rozmawia z Subaru w rezydencji Crusch, lecz wątek jego tajemniczej rany został całkowicie wycięty.",
      ln: "W 10. tomie Wilhelm zdradza niepokojącą rzecz: dawna rana na jego ramieniu, zadana przez ukochaną Theresię za pomocą jej Boskiego Błogosławieństwa Boga Śmierci (które sprawia, że jej cięcia nigdy nie goją się, dopóki właścicielka mocy żyje), niespodziewanie otworzyła się i znów zaczęła krwawić! Ponieważ Błogosławieństwo powinno zniknąć wraz ze śmiercią Theresii 14 lat wcześniej, nagły powrót krwawienia zwiastował coś nienaturalnego.",
      why: "To genialna, wycięta z 2. sezonu zapowiedź jednego z najbardziej bolesnych zwrotów akcji w 3. sezonie podczas bitwy w Priestelli!"
    },
    {
      id: "s2e03_dona_tea",
      season: 2,
      epCode: "S02E03",
      epShort: "S2E03",
      volume: "Tom 10 LN",
      importance: "lore",
      chars: ["echidna", "subaru"],
      title: "Prawdziwe działanie „herbaty Dona” Echidny",
      teaser: "Słynny żart z płynami ustrojowymi Echidny miał w Light Novel bardzo konkretny, fabularny cel.",
      anime: "Wypicie herbaty Echidny wygląda głównie jak ekscentryczny żart Wiedźmy Chciwości na pierwszym spotkaniu.",
      ln: "W 10. tomie wyjaśniono, że po zabiciu Petelgeuse w 1. sezonie jego Czynnik Wiedźmy Lenistwa przeszedł na Subaru, ale pozostawał w uśpieniu. Herbata Echidny („płyny ustrojowe” jej duszy) posłużyła jako katalizator, który ustabilizował uśpiony Czynnik w ciele Subaru — dzięki czemu później potrafił obudzić własną, choć bolesną wersję Niewidzialnej Ręki (Invisible Providence) w walce z Garfielem.",
      why: "To dlatego Subaru w S2E16 nagle zdołał uderzyć Garfiela niewidzialnym ramieniem — bez herbaty Echidny Czynnik Lenistwa w ogóle by się nie przebudził!"
    },
    {
      id: "s2e05_sanctuary_volcanica",
      season: 2,
      epCode: "S02E05",
      epShort: "S2E05",
      volume: "Tom 10–11 LN",
      importance: "lore",
      chars: ["echidna", "roswaal", "ryuzu"],
      title: "Echidna zapieczętowana w Sanktuarium na rozkaz Smoka Volcaniki",
      teaser: "Sanktuarium nie powstało przypadkiem — było 400-letnią bronią awaryjną na wypadek powrotu Wiedźmy Zazdrości.",
      anime: "Grobowiec Echidny w Sanktuarium przedstawiono głównie jako stare miejsce spoczynku martwej Wiedźmy i jej eksperymentów z nieśmiertelnością.",
      ln: "Light Novel doprecyzowuje, że 400 lat temu sam Boski Smok Volcanica przerwał badania Echidny i zapieczętował jej duszę w Grobowcu, powierzając opiekę nad tym terenem rodowi Mathersów. Sanktuarium miało pełnić rolę tajnej linii obrony i „zabezpieczenia”, gdyby pieczęć Wiedźmy Zazdrości kiedykolwiek pękła — a sama Echidna zgodziła się na ten układ z własnych, wyrachowanych pobudek.",
      why: "Wyjaśnia, dlaczego ród Roswaala przez 400 lat pilnował właśnie tej ukrytej wioski półludzi i jak głęboko Echidna była związana ze Smokiem Volcanicą."
    },
    {
      id: "s2e08_rabbit",
      season: 2,
      epCode: "S02E08",
      epShort: "S2E08",
      volume: "Tom 11 LN",
      importance: "character",
      chars: ["subaru", "echidna"],
      title: "Pełny koszmar śmierci od Wielkiego Królika",
      teaser: "W książce scena w śnieżycy jest znacznie bardziej makabryczna, co tłumaczy totalne załamanie Subaru w kolejnych odcinkach.",
      anime: "Anime pokazało odgryzienie dłoni i tłum królików rzucający się na Subaru, ale ze względu na cenzurę telewizyjną ucięło resztę.",
      ln: "W 11. tomie LN Subaru doświadcza swojej najboleśniejszej śmierci w całej serii: króliki nie tylko zjadają go z zewnątrz, ale wciskają się przez gardło i otwarte rany, pożerając jego organy od środka, gdy on wciąż jest przytomny. Dopiero to w pełni wyjaśnia, dlaczego po powrocie do Grobowca Subaru dosłownie wije się na ziemi w szoku, nie może przestać wymiotować i kurczowo chwyta się Echidny jako jedynej osoby, której może wyznać prawdę o RBD.",
      why: "Ukazuje realną cenę psychiczną Powrotu przez Śmierć i to, jak blisko absolutnego szaleństwa był Subaru w środku 2. sezonu."
    },
    {
      id: "s2e09_shadow",
      season: 2,
      epCode: "S02E09",
      epShort: "S2E09",
      volume: "Tom 12 LN",
      importance: "lore",
      chars: ["satella", "emilia", "echidna", "subaru"],
      title: "Dlaczego Cień Zazdrości pojawił się w Sanktuarium, skoro Zamek Snów go blokował",
      teaser: "Szczegóły mechanizmu kary za złamanie tabu Powrotu przez Śmierć i przejęcia ciała Emilii.",
      anime: "Subaru zdradza Echidnie prawdę o Powrocie przez Śmierć, a po wyjściu z grobowca czarna mgła z ciałem Emilii połyka Sanktuarium.",
      ln: "W Light Novel doprecyzowano, że w Zamku Snów Echidny zakaz Wiedźmy nie mógł ukarać samego Subaru ani Echidny — więc wściekła Wiedźma Zazdrości wylała się na świat fizyczny, przejmując ciało Emilii jako naczynie najbliższe Subaru. Co ważne, w tej pętli nawet Garfiel w pełnej formie tygrysa nie miał z nią najmniejszych szans, a sama mgła nie zabijała Subaru — przeciwnie, chciała go zamknąć w „bezpiecznym mroku” razem z nią.",
      why: "Pokazuje ogromną różnicę między fizycznym zagrożeniem ze strony Cienia a tym, jak niejednoznaczna jest prawdziwa motywacja Satelli wobec Subaru."
    },
    {
      id: "s2e12_satella_split",
      season: 2,
      epCode: "S02E12",
      epShort: "S2E12",
      volume: "Tom 13 LN",
      importance: "critical",
      chars: ["satella", "echidna", "minerva", "sekhmet", "typhon", "daphne"],
      title: "KLUCZOWE: Satella i Wiedźma Zazdrości to DWIE różne osobowości!",
      teaser: "Jeden z najważniejszych wyciętych dialogów w całym Re:Zero — całkowicie zmienia spojrzenie na głównego „antagonistę” serii!",
      anime: "Na Herbaciarni w S2E12–13 Subaru rozmawia z Satellą, ale anime całkowicie wycięło wyjaśnienie pozostałych Wiedźm o rozdwojeniu jej jaźni.",
      ln: "W 13. tomie LN pozostałe Wiedźmy (zwłaszcza Minerva, Daphne i Sekhmet) tłumaczą Subaru, że Satella i Wiedźma Zazdrości to dwie odrębne osobowości w jednym ciele! 400 lat temu Satella wchłonęła Czynnik Zazdrości, z którym nie była kompatybilna — i to zrodziło obłąkaną osobowość „Wiedźmy Zazdrości”, która zniszczyła pół świata i powtarza „Kocham cię”. Prawdziwa Satella była dobrą, łagodną półelfką — i niemal wszystkie pozostałe Wiedźmy (poza Echidną!) tak naprawdę ją lubiły!",
      why: "To absolutny kamień węgielny całej fabuły Re:Zero! Wyjaśnia, dlaczego na Herbaciarni Satella mówiła spokojnie, ciepło i prosiła Subaru, żeby „pokochał samego siebie”, zamiast zachowywać się jak bezmyślny potwór z S2E09."
    },
    {
      id: "s2e12_echidna_contract",
      season: 2,
      epCode: "S02E12",
      epShort: "S2E12",
      volume: "Tom 13 LN",
      importance: "lore",
      chars: ["echidna", "subaru", "minerva"],
      title: "Co naprawdę kryło się w kontrakcie Echidny (i czemu Minerva go powstrzymała)",
      teaser: "W anime mowa Echidny trwa 4 minuty — w Light Novel ujawnia się, jak potwornie bezduszna byłaby ich „współpraca”.",
      anime: "Echidna proponuje Subaru kontrakt: jej bezgraniczna wiedza w zamian za możliwość obserwowania jego Powrotu przez Śmierć.",
      ln: "W książce Echidna szczerze przyznaje, że gdyby Subaru podpisał kontrakt, doprowadziłaby go do idealnego zakończenia… ale po drodze celowo kazałaby mu umierać dziesiątki tysięcy razy, żeby sprawdzić każdy możliwy scenariusz — nawet tak absurdalnie błahe rzeczy jak to, czy jutro spadnie deszcz albo jak ktoś zareaguje na inne słowo! Minerva i Sekhmet ostro jej przerywają, ujawniając Subaru, że Echidna jest całkowicie pozbawiona ludzkiej empatii.",
      why: "Pokazuje prawdziwą naturę Chciwości Echidny — a zarazem wyjaśnia, na czym opiera się mroczna, słynna ścieżka alternatywna Greed IF!"
    },
    {
      id: "s2e13_second_trial",
      season: 2,
      epCode: "S02E13",
      epShort: "S2E13",
      volume: "Tom 12 LN",
      importance: "character",
      chars: ["subaru", "emilia", "reinhard", "julius", "felix"],
      title: "Rozszerzona Druga Próba: reakcje świata po kolejnych zgonach Subaru",
      teaser: "„Niemożliwa Teraźniejszość” w Light Novel jest jeszcze bardziej bolesna i pokazuje m.in. złamanego Reinharda oraz Felixa.",
      anime: "W S2E12 widzimy serię krótkich, bolesnych scen po śmierciach Subaru (z Puckiem, Rem, Emilią i Beatrice).",
      ln: "W 12. tomie LN scena po samobójstwie Subaru z S1E07 i po opętaniu przez Petelgeuse z S1E23 ma znacznie więcej dialogów. Widzimy m.in. załamanego Felixa i Juliusa po tym, jak musieli zabić Subaru w lesie, oraz przerażająco ciężką rozmowę z Reinhardem, który oskarża sam siebie o porażkę po zamrożeniu świata przez Pucka. Każda z tych wizji sprawiała, że Subaru jeszcze dotkliwiej czuł, iż jego śmierć nie „kasuje” bólu bliskich.",
      why: "Nadaje ogromną wagę momentowi, w którym Subaru przestaje bezmyślnie rzucać się na śmierć, by resetować pętle przy każdym niepowodzeniu."
    },
    {
      id: "s2e13_sage_and_witches",
      season: 2,
      epCode: "S02E13",
      epShort: "S2E13",
      volume: "Tom 13 LN",
      importance: "critical",
      chars: ["echidna", "minerva", "sekhmet", "daphne", "typhon", "carmilla"],
      title: "Subaru jako „Kandydat na Mędrca” i prawdziwe zgony 6 Wiedźm Grzechu",
      teaser: "Oficjalna historia świata kłamie: Satella wcale nie zabiła wszystkich Wiedźm — a Subaru ma wyjątkowy status!",
      anime: "Na Herbaciarni słyszymy tylko ogólnie, że Wiedźma Zazdrości „pochłonęła 6 Wiedźm Grzechu”, a termin „Kandydat na Mędrca” w ogóle nie pada.",
      ln: "W 13. tomie padają dwa potężne fakty. Po pierwsze, Echidna nazywa Subaru „Kandydatem na Mędrca” (Sage Candidate) — niezwykle rzadkim typem człowieka zdolnym bezpiecznie wchłaniać wiele Czynników Wiedźm naraz. Po drugie, okazuje się, że nie wszystkie Wiedźmy zabiła Satella: Daphne zagłodziła się na pustyni, Typhon utonęła w pułapce wodnej, Carmilla spłonęła w ogniu, Minerva wpadła w pułapkę z udziałem elfów i oszalała, a Sekhmet spadła za Wielki Wodospad, ścierając się ze Smokiem Volcanicą!",
      why: "Dowodzi, że oficjalne kroniki sprzed 400 lat zostały mocno zniekształcone — a status Subaru jako „Kandydata na Mędrca” staje się jednym z kluczowych filarów w 4. sezonie (Wieża Plejad)!"
    },
    {
      id: "s2e14_puck_human",
      season: 2,
      epCode: "S02E14",
      epShort: "S2E14",
      volume: "Tom 13–14 LN",
      importance: "critical",
      chars: ["puck", "emilia", "echidna"],
      title: "Zerwanie kontraktu Pucka: powrót wspomnień i sugestia, że był człowiekiem!",
      teaser: "W chwili zerwania paktu z Emilią wraca do Pucka utracona pamięć o pakcie z Echidną i jego dawnym życiu!",
      anime: "Puck zrywa kontrakt z Emilią i wycofuje się do kryształu, żeby pozwolić jej odzyskać zapieczętowane wspomnienia z dzieciństwa.",
      ln: "W Light Novel scena zerwania kontraktu ma gigantyczny haczyk: gdy pakt pęka, do Pucka wracają jego własne, zablokowane wspomnienia! Pojawia się tam mocna sugestia, że 400 lat temu Puck był kiedyś człowiekiem, zanim Echidna przemieniła go w sztucznego Wielkiego Ducha Ognia z jedną misją — odnaleźć i chronić „tamtą dziewczynę” (Emilię). Jeśli złamie warunki paktu i zbyt mocno ingeruje w jej los, kara odbiera mu pamięć o przeszłości.",
      why: "Łączy pochodzenie Pucka bezpośrednio z Echidną, tajemnicą przeszłości Emilii oraz powodem, dla którego Puck przez tak długi czas nie potrafił wrócić z kryształu."
    },
    {
      id: "s2e18_cult_factions",
      season: 2,
      epCode: "S02E18",
      epShort: "S2E18",
      volume: "Tom 14 LN",
      importance: "lore",
      chars: ["petelgeuse", "regulus", "fortuna", "pandora"],
      title: "Rozłam w Kulcie Wiedźmy: frakcja umiarkowana (Geuse) vs radykalna (Regulus)",
      teaser: "Jak tak dobry człowiek jak dawny Geuse w ogóle mógł być przywódcą w przerażającym Kulcie Wiedźmy?",
      anime: "W retrospekcji Lasu Elior widzimy nagle łagodnego, szlachetnego Geuse, ale serial nie tłumaczy, jak pogodzić to z naturą Kultu.",
      ln: "W 14. tomie wyjaśniono, że 100 lat temu Kult Wiedźmy był rozdarty między dwie frakcje: umiarkowaną (którą współtworzył Geuse — potajemnie pomagając prześladowanym osadom elfów i dostarczając im zapasy) oraz radykalną (fanatyków takich jak Regulus Corneas). Dopiero atak Pandory na Las Elior i szaleństwo Geuse sprawiły, że frakcja umiarkowana całkowicie wyginęła, a Kult zamienił się w znaną dziś sektę rzeźników.",
      why: "Rozwiązuje pozorną sprzeczność między szlachetnym Geuse z wspomnień Emilii a krwawym Kultem Wiedźmy, z którym Subaru walczył w 1. sezonie."
    },
    {
      id: "s2e19_emilia_mother",
      season: 2,
      epCode: "S02E19",
      epShort: "S2E19",
      volume: "Tom 14 LN",
      importance: "critical",
      chars: ["echidna", "emilia", "fortuna", "minerva"],
      title: "Echidna znała matkę Emilii — i wyznała, kogo nienawidzi z równą siłą!",
      teaser: "Złośliwość Echidny wobec Emilii w Grobowcu nie wynikała z zazdrości o Subaru — miała korzenie w przeszłości rodziców Emilii!",
      anime: "Podczas Prób w Grobowcu Echidna traktuje Emilię wyjątkowo oschle i nazywa ją pogardliwie „córką wiedźmy”, nie rozwijając tematu.",
      ln: "W książce nienawiść Echidny ma konkretne źródło: daje ona wyraźnie do zrozumienia, że osobiście znała biologiczną matkę Emilii (ludzką kobietę powiązaną ze środowiskiem Wiedźm, podczas gdy brat Fortuny był elfem!). W jednej z wyciętych wymian zdań Echidna przyznaje, że nienawidzi Emilii właśnie ze względu na jej matkę — oraz że istnieje jeszcze jedna osoba, której nienawidzi równie gorąco.",
      why: "To jedna z największych nierozwiązanych zagadek całego Re:Zero: wskazuje, że rodzice Emilii i tajemnicza „Pieczęć w Lesie Elior”, którą chciała otworzyć Pandora, mają bezpośredni związek z wydarzeniami sprzed 400 lat!"
    },
    {
      id: "s2e22_third_trial",
      season: 2,
      epCode: "S02E22",
      epShort: "S2E22",
      volume: "Tom 14 LN",
      importance: "critical",
      chars: ["emilia", "reinhard", "garfiel", "julius", "subaru"],
      title: "Wycięte wizje przyszłości z Trzeciej Próby Emilii",
      teaser: "W 22. odcinku S2 widzimy tylko ułamek przyszłych głosów, które Emilia usłyszała w Grobowcu!",
      anime: "Podczas Trzeciej Próby Emilia widzi kilka migawek przyszłości — m.in. zamarzniętą salę i zrozpaczonego Subaru.",
      ln: "W Light Novel Trzecia Próba zawiera aż kilkanaście konkretnych cytatów z przyszłych wydarzeń! Emilia słyszy m.in.: chłodne słowa Reinharda „Dziękuję, że jesteś bohaterem — bohater to wszystko, czym potrafisz być”, krzyczącego Garfiela przysięgającego nienawiść, rozpaczliwe przeprosiny Juliusa, zimne słowa Priscilli, a przede wszystkim swój własny głos przepełniony czystą nienawiścią mówiący: „Nienawidzę cię… odkąd tylko cię spotkałam!” — skierowany do nieznanej osoby w płonącej sali tronowej!",
      why: "Te wycięte cytaty to mapa nadchodzących dramatów w późniejszych Arcach Re:Zero (Arc 5–9+) — fani do dziś odhaczają kolejne linie, gdy wreszcie wydarzą się w fabule!"
    },
    {
      id: "s2e23_elsa_meili_boss",
      season: 2,
      epCode: "S02E23",
      epShort: "S2E23",
      volume: "Tom 14–15 LN",
      importance: "critical",
      chars: ["elsa", "meili", "roswaal", "sekhmet"],
      title: "Wampirza natura Elsy, spotkanie z Sekhmet i tajemniczy „Szef” Meili",
      teaser: "Roswaal wynajął do ataku na rezydencję TYLKO Elsę — obecność Meili była dla niego kompletnym zaskoczeniem!",
      anime: "Elsa regeneruje rany jak trudna do zabicia zabójczyni, a Meili towarzyszy jej w ataku na rezydencję z polecenia Roswaala.",
      ln: "Light Novel odsłania trzy wycięte sekrety: 1) Elsa nie jest zwykłym człowiekiem — to „przeklęta lalka” (rodzaj wampira z północnego królestwa Gusteko), której regeneracja stopniowo odbiera człowieczeństwo. 2) Po Trzeciej Próbie Emilia spotkała na krótko w Grobowcu Sekhmet (Wiedźmę Lenistwa). 3) Najważniejsze: Roswaal zapłacił wyłącznie za wynajęcie Elsy — Meili została tam wysłana niezależnie, przez tajemniczą „Mamę”, która stoi na czele całej północnej organizacji zabójców!",
      why: "Oznacza to, że za atakiem mabeastów z 1. sezonu i wysłaniem Meili w 2. sezonie stała inna, potężna siła spoza planu Roswaala — której tożsamość wychodzi na jaw w 3. sezonie!"
    },
    {
      id: "s2e24_beatrice_contract",
      season: 2,
      epCode: "S02E24",
      epShort: "S2E24",
      volume: "Tom 15 LN",
      importance: "lore",
      chars: ["beatrice", "subaru"],
      title: "Prawdziwa cena i ograniczenia nowego kontraktu Subaru z Beatrice",
      teaser: "Dlaczego po wyjściu z biblioteki Beatrice nie może już rozwalać wszystkich wrogów magią jak dawniej?",
      anime: "Beatrice zawiera kontrakt z Subaru, pokonują razem Wielkiego Królika i odtąd towarzyszy mu wszędzie.",
      ln: "W 15. tomie dokładnie opisano drastyczne warunki ich paktu: 1) Brama Subaru została na stałe rozbita w starciu z Garfielem i nie potrafi już sama wypuszczać many (groziłoby mu zatrucie maną i śmierć). 2) Beatrice musi codziennie wysysać nadmiar many z Subaru, żeby przeżyć — i nie wolno jej pobierać many z powietrza ani od nikogo innego! Ponieważ Subaru ma malutki zapas many, Beatrice ze „światowej klasy Wielkiego Ducha” staje się oszczędnym wsparciem taktycznym, które musi gromadzić energię na kryzysowe chwile.",
      why: "Bez tej informacji można się dziwić, czemu potężna Beatrice tak szybko traci siły w kolejnych walkach — a w rzeczywistości to genialnie zbalansowana zależność, w której nawzajem utrzymują się przy życiu!"
    },
    {
      id: "s2e25_roswaal_threat",
      season: 2,
      epCode: "S02E25",
      epShort: "S2E25",
      volume: "Tom 15 LN",
      importance: "critical",
      chars: ["roswaal", "subaru", "ram", "emilia"],
      title: "Mroczna przysięga Roswaala po przegranej: „Zabiję każdego, kto zostanie”",
      teaser: "Roswaal wcale nie przeszedł cudownej przemiany w dobrego wujka — rzucił Subaru mrożącą krew w żyłach groźbę!",
      anime: "Po spaleniu Ewangelii i pokonaniu Królika Roswaal przyjmuje porażkę, dostaje ciosy od obozu i uśmiecha się na ceremonii pasowania Subaru.",
      ln: "W 15. tomie rozmowa z Roswaalem kończy się przerażającym ultimatum! Roswaal (który nadal wie, że Subaru potrafi cofać czas, choć nie zna warunku śmierci) mówi mu prosto w oczy: dotrzyma obietnicy i pomoże Emilii zostać królową, ALE jeśli choć jedna osoba z obozu Emilii kiedykolwiek zginie, a Subaru pozwoli jej pozostać martwą — Roswaal osobiście wymorduje wszystkich pozostałych, żeby zmusić Subaru do cofnięcia czasu i ocalenia każdego!",
      why: "Pokazuje, że Roswaal w dalszej części historii wcale nie jest zwykłym sojusznikiem — wisi nad Subaru jak tykająca bomba, zmuszając go w kolejnych sezonach do perfekcyjnego przejścia każdego kryzysu bez ofiar!"
    },
    {
      id: "s2e25_omega",
      season: 2,
      epCode: "S02E25",
      epShort: "S2E25",
      volume: "Tom 15 LN (Epilog)",
      importance: "critical",
      chars: ["echidna", "ryuzu", "roswaal"],
      title: "NAJWIĘKSZA BOMBA S2: Wycięty epilog — Echidna uciekła w ciele Ryuzu jako OMEGA!",
      teaser: "Finał 2. sezonu całkowicie pominął epilog, w którym Echidna wraca do świata żywych i wyrusza w podróż z duszami pozostałych Wiedźm!",
      anime: "Sezon 2 kończy się szczęśliwym tańcem pod księżycem i pasowaniem Subaru na rycerza — wygląda na to, że wątek Echidny i Sanktuarium został zamknięty.",
      ln: "W ostatnim rozdziale 15. tomu LN po zdjęciu bariery jedna z kopii Ryuzu (Ryuzu Shima) budzi się ze zmienionym, chłodnym uśmiechem. Okazuje się, że Echidna podstępnie przetransferowała swoją duszę z Zamku Snów do ciała Ryuzu, przyjęła nowe imię Omega, zabrała ze sobą w magicznym krysztale dusze pozostałych Wiedźm Grzechu i niezauważona przez Subaru ani Roswaala opuściła Sanktuarium, wyruszając zwiedzać współczesny świat!",
      why: "To jedna z najbardziej szokujących wyciętych scen całego anime — Echidna (Omega) żyje, chodzi wolno po świecie Re:Zero w ciele małej elfki i realizuje własne plany w późniejszych opowiadaniach pobocznych oraz głównej fabule!"
    },

    // =======================================================================
    // SEZON III — ARC 5 (7 wpisów)
    // =======================================================================
    {
      id: "s3e01_scarfdona",
      season: 3,
      epCode: "S03E01",
      epShort: "S3E01",
      volume: "Tom 16 LN",
      importance: "critical",
      chars: ["anastasia", "echidna", "priscilla", "subaru"],
      title: "Rok przerwy po S2 i tajemnica białego lisiego szalika Anastazji",
      teaser: "W książce znacznie wyraźniej zaznaczono roczny trening Subaru oraz dziwne zachowanie sztucznego ducha na szyi Anastazji.",
      anime: "Sezon 3 szybko przeskakuje do zaproszenia do Priestelli, a dziwna natura szalika Anastazji jest ledwie muśnięta pod koniec sezonu.",
      ln: "W 16. tomie LN szczegółowo opisano rok spokoju w posiadłości Miload: Subaru nauczył się akrobatyki, parkouru i walki biczem (którym może nawet chwytać obiekty i rozpraszać wrogów). Równocześnie subtelne wskazówki z rozmów Priscilli (która nazywa Anastazję „lisicą”) i dziwne luki w zachowaniu Anastazji budują tajemnicę jej białego lisiego szalika — sztucznego ducha o imieniu Echidna („Scarfdona”), stworzonego 400 lat temu przez oryginalną Wiedźmę Chciwości.",
      why: "Wyjaśnia zarówno skąd u Subaru nagle pojawił się bicz i świetna sprawność fizyczna w S3, jak i przygotowuje grunt pod wielki zwrot akcji z Anastazją w S4!"
    },
    {
      id: "s3e06_al_authority",
      season: 3,
      epCode: "S03E06",
      epShort: "S3E06",
      volume: "Tom 17–19 LN",
      importance: "critical",
      chars: ["aldebaran", "subaru", "priscilla", "capella"],
      title: "Sekret Aldebarana w Priestelli: ślady jego własnej „mocy pętli”",
      teaser: "W Light Novel Al zachowuje się w Priestelli tak podejrzanie, że uważny czytelnik odkrywa jego przerażającą moc.",
      anime: "Al pomaga Subaru przed przemową, walczy z Capellą i topi wieżę kontrolną — ale wiele jego dwuznacznych komentarzy skrócono.",
      ln: "W tomach 17–19 LN Al wielokrotnie wchodzi w konfrontacje z Capellą i kultystami, dysponując wiedzą, której nie miał prawa posiadać, a w jednym z kluczowych momentów celowo zatapia dzielnicę i eliminuje Radę Dziesięciu z Priestelli, jakby znał przyszłe zagrożenia. Jego zagadkowe komentarze do Subaru (w tym żal, że „nie potrafi być bohaterem” i dziwne zniknięcia) to bezpośrednie poszlaki jego własnej Authority przypominającej lokalną pętlę czasu (Terytorium).",
      why: "W połączeniu z wyciętą sceną z S1E12 (że Al jest z Japonii!) czyni to Aldebarana jedną z najbardziej intrygujących i niebezpiecznych zagadek całego Re:Zero."
    },
    {
      id: "s3e08_four_demands",
      season: 3,
      epCode: "S03E08",
      epShort: "S3E08",
      volume: "Tom 17–18 LN",
      importance: "lore",
      chars: ["capella", "regulus", "sirius", "ley"],
      title: "Pełny podział 4 żądań Kultu Wiedźmy w Priestelli — kto czego chciał",
      teaser: "Każdy z czterech Arcybiskupów miał w Priestelli własny cel — książka precyzyjnie wyjaśnia sens każdego żądania.",
      anime: "Transmisja Kultu podaje cztery żądania naraz, lecz w szybkim tempie walk łatwo stracić z oczu, dlaczego Kult zażądał akurat tych rzeczy.",
      ln: "Light Novel porządkuje intrygę wokół czterech żądań: 1) „Księga Mądrości” — chodziło o spaloną Ewangelię Roswaala, którą Otto oddał w mieście do renowacji! 2) „Sztuczny Duch” — cel powiązany z planem Kultu wobec wyjątkowych duchów w mieście (Beatrice i Scarfdony). 3) „Kości Wiedźmy” — szczątki Typhon (Wiedźmy Pychy) spoczywające pod miastem i podtrzymujące magiczną tamę, których zabranie zatopiłoby Priestellę! 4) „Srebrnowłosa panna młoda” — osobista obsesja Regulusa wobec Emilii.",
      why: "Spina wszystkie wątki ataku na Priestellę w logiczną całość i pokazuje, dlaczego Kult w ogóle wybrał to konkretne miasto na miejsce uderzenia."
    },
    {
      id: "s3e12_regulus_lore",
      season: 3,
      epCode: "S03E12",
      epShort: "S3E12",
      volume: "Tom 19 LN",
      importance: "lore",
      chars: ["regulus", "subaru", "reinhard", "emilia"],
      title: "Pełna dedukcja „Serca Lwa” i absurdalna skala Błogosławieństw Reinharda",
      teaser: "Walka z Regulusem w książce to genialna łamigłówka astronomiczna i pokaz tego, jak kompletnie „zepsuty” jest Reinhard.",
      anime: "Walka z Regulusem jest bardzo widowiskowa, ale przemyślenia Subaru i długa lista Błogosławieństw Reinharda zostały mocno skondensowane.",
      ln: "W 19. tomie Subaru prowadzi długą dedukcję opartą na gwiazdozbiorze Lwa (gdzie najjaśniejsza gwiazda Regulus nazywa się właśnie Cor Leonis — „Serce Lwa” lub „Mały Król”), łącząc to z obsesją Regulusa na punkcie tytułu „Małego Króla” i bezsensownej liczby żon. Co więcej, gdy Regulus zabija Reinharda jednym ciosem, ten natychmiast wraca do życia dzięki jednorazowemu Błogosławieństwu Feniksa — a po chwili po prostu prosi świat o „Błogosławieństwo Feniksa: Kolejne”!",
      why: "Pokazuje dokładnie, jak genialnie Tappei Nagatsuki wiąże nazwy gwiazd z mocami Arcybiskupów — i dlaczego nawet Arcybiskup nie potrafi trwale zabić Reinharda."
    },
    {
      id: "s3e14_sphinx_necromancy",
      season: 3,
      epCode: "S03E14",
      epShort: "S3E14",
      volume: "Tom 19–20 LN",
      importance: "critical",
      chars: ["theresia", "wilhelm", "reinhard", "pandora"],
      title: "Nekromanta z Wojny Półludzi (Sphinx): kto naprawdę wskrzesił Theresię i Kurgana",
      teaser: "Zakazana nekromancja użyta w Priestelli łączy tragedię rodu Astrea bezpośrednio z eksperymentami Echidny z Sanktuarium!",
      anime: "Ożywione zwłoki Theresii i Kurgana pojawiają się po stronie Kultu Wiedźmy, a uwaga skupia się głównie na samym starciu rodzinnym.",
      ln: "W Light Novel doprecyzowano, że zakazana magia „Sakramentu Nieśmiertelnego Króla” (wskrzeszająca zmarłych jako bezduszne marionetki) jest znakiem rozpoznawczym Sphinx — zbuntowanej kopii Ryuzu (nieudanego naczynia Echidny!), która 40 lat temu dowodziła półludźmi w Wojnie Domowej Luguniki (opisywanej w tomach pobocznych EX 2 i EX 3). Co więcej, w trakcie walki wychodzi na jaw wstrząsający udział Pandory w prawdziwej śmierci Theresii 14 lat wcześniej!",
      why: "Łączy Wojnę Półludzi sprzed 40 lat, eksperymenty Echidny z Sanktuarium, obecność Pandory i tragedię klanu Astrea w jedną wielką intrygę, która powróci jeszcze mocniej w przyszłych Arcach!"
    },
    {
      id: "s3e15_otto_gluttony",
      season: 3,
      epCode: "S03E15",
      epShort: "S3E15",
      volume: "Tom 19–20 LN",
      importance: "character",
      chars: ["otto", "ley", "beatrice", "felt"],
      title: "Rozszerzone starcie Otto z Obżarstwem i obrona spalonej Księgi Mądrości",
      teaser: "W książce Otto dostaje jeden ze swoich najlepszych momentów w serii — sam stawia czoła Arcybiskupowi bez wielkiej magii!",
      anime: "Ucieczka Otto przez ulice Priestelli ze spaloną Ewangelią i jego starcie z Leyem Batenkaitosem zostały znacznie skrócone.",
      ln: "W 19. i 20. tomie Otto toczy długą, desperacką grę w kotka i myszkę z samym Arcybiskupem Obżarstwa, wykorzystując wyłącznie spryt, komunikację ze zwierzętami, alchemię i pomoc sojuszników, by nie oddać odtwarzanej Księgi Mądrości. Doznaje przy tym poważnych obrażeń nóg, ale zmusza nawet przerażającego Leya do uznania „zwykłego kupca” za wyjątkowo irytującego i groźnego przeciwnika.",
      why: "Ukazuje, dlaczego w Light Novel Otto uchodzi za nieformalnego taktyka obozu Emilii oraz wyjaśnia, czemu z powodu poważnej kontuzji nóg musiał zostać w Priestelli zamiast wyruszyć w dalszą drogę."
    },
    {
      id: "s3e16_aftermath",
      season: 3,
      epCode: "S03E16",
      epShort: "S3E16",
      volume: "Tom 20 LN",
      importance: "critical",
      chars: ["heinkel", "julius", "anastasia", "wilhelm", "reinhard"],
      title: "Wycięte napięcia po Priestelli: tajemnica Heinkela i decyzja o Wieży Plejad",
      teaser: "W 20. tomie narada po bitwie ma znacznie gęstszy klimat polityczny i wyjaśnia powód rozłamu w rodzinie Astrea.",
      anime: "Finał skupia się na wzruszającym, szokującym momencie zapomnienia Juliusa i krótkiej zapowiedzi kolejnej podróży.",
      ln: "W książce szerzej ukazano tragiczną motywację Heinkela Astrei (ojca Reinharda) — jego chora, pogrążona w śpiączce żona Louanna (ofiara „Śpiącej Królewny” jeszcze przed Rem!) była powodem, dla którego stał się zgorzkniałym pijakiem i służył Priscilli, desperacko szukając Smoczej Krwi. Ponadto znacznie mocniej zaznaczono moment, w którym „Anastazja” (w rzeczywistości duch z jej szalika!) przejmuje inicjatywę i kieruje drużynę w stronę Wieży Plejad.",
      why: "Bez tego tła Heinkel wydaje się jednowymiarowym draniem, a w rzeczywistości jego tragedia bezpośrednio lustruje walkę Subaru o wybudzenie Rem."
    },

    // =======================================================================
    // SEZON IV — ARC 6 (5 wpisów)
    // =======================================================================
    {
      id: "s4e03_shaula_flugel",
      season: 4,
      epCode: "S04E03",
      epShort: "S4E03",
      volume: "Tom 21–22 LN",
      importance: "lore",
      chars: ["shaula", "subaru", "emilia", "beatrice"],
      title: "Wskazówki Shauli i zagadki z gwiazd łączące Subaru z Flügelem",
      teaser: "W Wieży Plejad niemal każde piętro i słowo Shauli krzyczy o tajemniczym związku Subaru z Mędrcem sprzed 400 lat.",
      anime: "Shaula od razu nazywa Subaru „Mistrzem”, a drużyna rozwiązuje zagadkę gwiazdozbioru Plejad.",
      ln: "W Light Novel uwagi Shauli są znacznie bardziej szczegółowe: rozpoznaje w Subaru nie tylko intensywny zapach Wiedźmy (3 czynniki w jednym ciele!), ale i specyficzny, „dziwaczny” sposób mówienia i żarty żywcem wyjęte ze współczesnej Japonii — dokładnie takie, jakich 400 lat temu używał jej Mistrz, Mędrzec Flügel. Nawet same nazwy pięter (Taygeta, Electra, Asterope) oraz mechanizm testu z gwiazd zostały zaprojektowane tak, by rozwiązać je mógł właśnie ktoś znający ziemską astronomię.",
      why: "Łączy się bezpośrednio z wyciętym napisem „Flügel tu był!” z S1E19 — pokazując, że cała Wieża Plejad była szykowana przez 400 lat dokładnie na przybycie kogoś takiego jak Subaru."
    },
    {
      id: "s4e06_reid_astrea",
      season: 4,
      epCode: "S04E06",
      epShort: "S4E06",
      volume: "Tom 22–24 LN",
      importance: "lore",
      chars: ["reid", "julius", "emilia", "subaru"],
      title: "Pierwszy Święty Miecza Reid Astrea: kunszt spoza zasad magii",
      teaser: "Legenda o Trzech Bohaterach sprzed 400 lat była kłamstwem — prawdziwy Reid był wulgarnym potworem o niemożliwej sile.",
      anime: "Reid pojawia się w Drugiej Próbie Wieży Plejad jako chamski, niezwykle silny szermierz, z którym mierzy się Julius.",
      ln: "W Light Novel szerzej ukazano absurdalną skalę Reida Astrea — pierwszego Świętego Miecza sprzed 400 lat, który podróżował z Flügelem i Volcanicą. W przeciwieństwie do szlachetnego wizerunku z podań, Reid był wulgarnym, aroganckim brutalem, lecz jego poziom „Niebiańskiego Miecza” pozwalał mu zwykłymi drewnianymi pałeczkami przecinać niewidzialne więzi magiczne, światło, a nawet samą przestrzeń i koncepcje! Jego rewanż z Juliusem to jeden z najbardziej emocjonalnych pojedynków całej serii.",
      why: "Pokazuje ogromną przepaść między bajkową legendą o dawnych bohaterach a ich prawdziwymi charakterami — i staje się kulminacją rozwoju Juliusa po utracie imienia."
    },
    {
      id: "s4e09_amnesia_depth",
      season: 4,
      epCode: "S04E09",
      epShort: "S4E09",
      volume: "Tom 22–23 LN",
      importance: "character",
      chars: ["subaru", "emilia", "beatrice", "julius"],
      title: "Psychologiczna otchłań amnezji Subaru i brutalność pętli w Wieży",
      teaser: "Wewnętrzny konflikt „chłopaka ze sklepu” z legendą „Natsuki Subaru” zajmuje w książkach dziesiątki mrożących krew stron.",
      anime: "Odcinki 7–10 świetnie oddają paranoję, ale ze względu na czas ekranowy musiały skrócić ogromną część monologów wewnętrznych.",
      ln: "W Light Novel „amnezyjny Subaru” nie boi się wyłącznie potworów — jego największym koszmarem jest to, że wszyscy patrzą na niego jak na niezłomnego bohatera, podczas gdy on czuje się tchórzliwym nastolatkiem wyrwanym przed chwilą z japońskiego sklepu spożywczego. Jego narastająca zazdrość i nienawiść wobec „tamtego Natsuki Subaru”, wraz z wyjątkowo brutalnymi zgonami w korytarzach i na wydmach, czynią ten fragment najmroczniejszym psychologicznie w całym Re:Zero.",
      why: "Dzięki temu późniejszy odcinek „Natsuki Subaru” (S4E16), w którym obie połówki jego osobowości wreszcie się akceptują i jednoczą, staje się absolutnym szczytem rozwoju postaci."
    },
    {
      id: "s4e11_od_lagna",
      season: 4,
      epCode: "S04E11",
      epShort: "S4E11",
      volume: "Tom 23 LN",
      importance: "critical",
      chars: ["louis", "subaru", "ley"],
      title: "Mechanika Korytarza Wspomnień, Od Lagna i Ksiąg Umarłych",
      teaser: "Rozmowa z Louis Arneb odsłania fundamentalną kosmologię świata Re:Zero — co dzieje się z duszami po śmierci.",
      anime: "Subaru trafia do białego Korytarza Wspomnień, spotyka Louis Arneb i odkrywa jej udział w swojej amnezji.",
      ln: "W 23. tomie LN szerzej wyłożono czym jest Od Lagna — „serce” i źródło całej many w świecie Re:Zero, które rozdaje Błogosławieństwa (np. Reinhardowi) i filtruje dusze zmarłych w Korytarzu Wspomnień, zmywając z nich pamięć przed kolejnym cyklem życia. Te zmyte wspomnienia zapisują się jako Księgi Umarłych w bibliotece Taygeta — a moc Obżarstwa działa jak pasożyt podpięty prosto do tego systemu!",
      why: "To klucz do zrozumienia, dlaczego Authority (Czynniki Wiedźm) stoją ponad Boskimi Błogosławieństwami, skąd biorą się Księgi Umarłych i czemu Louis tak rozpaczliwie pragnęła przeżyć życie Subaru."
    },
    {
      id: "s4e19_volcanica",
      season: 4,
      epCode: "S04E19",
      epShort: "S4E19",
      volume: "Tom 25 LN",
      importance: "lore",
      chars: ["emilia", "shaula", "patrasche", "satella"],
      title: "Zagadkowe słowa Boskiego Smoka Volcaniki do Emilii i… Patrasche!",
      teaser: "W 25. tomie reakcja prastarego Smoka na widok Emilii oraz Patrasche zostawia gigantyczną zagadkę fabularną.",
      anime: "Emilia przechodzi finałową próbę na szczycie wieży przed Boskim Smokiem Volcanicą.",
      ln: "W książce na wpół uśpiony, niemal pozbawiony dawnej świadomości Boski Smok Volcanica reaguje z wyraźnym poruszeniem nie tylko na twarz i głos Emilii (myląc ją przez chwilę z Satellą sprzed 400 lat i okazując jej głęboki smutek!), ale także… rozpoznaje smoczycę ziemną Patrasche, wymawiając jej imię z nutą dawnego żalu i znajomości!",
      why: "Wskazuje to, że zagadki sprzed 400 lat (Satella, Flügel, Volcanica, a nawet imię i więź z Patrasche!) są ze sobą splątane znacznie głębiej, niż ktokolwiek podejrzewał od 1. sezonu."
    }
  ];

  // =========================================================================
  // STAN APLIKACJI (localStorage)
  // =========================================================================
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // ignoruj
    }
  }

  let readMap = loadJson(STORAGE_KEYS.read, {});
  let hideFutureSeasons = true;
  try {
    const savedHide = localStorage.getItem(STORAGE_KEYS.hideFuture);
    if (savedHide === "0") hideFutureSeasons = false;
  } catch (_) {
    // ignoruj
  }

  let seasonFilter = "all";
  let onlyCritical = false;
  let searchQuery = "";
  const openIds = new Set();
  const revealedCardIds = new Set(); // Każdy czerwony kafelek (KLUCZOWE) zaczyna zasłonięty tarczą spoilerową!
  let toastTimeout = null;

  // =========================================================================
  // CACHE ELEMENTÓW DOM
  // =========================================================================
  const el = {
    seasonFilterGroup: document.getElementById("season-filter-group"),
    btnOnlyCritical: document.getElementById("btn-only-critical"),
    btnSpoilerShield: document.getElementById("btn-spoiler-shield"),
    cutSearch: document.getElementById("cut-search"),
    readSummary: document.getElementById("read-summary"),
    readProgressFill: document.getElementById("read-progress-fill"),

    cutList: document.getElementById("cut-list"),
    spoilerLockBanner: document.getElementById("spoiler-lock-banner"),
    spoilerLockText: document.getElementById("spoiler-lock-text"),
    btnUnlockFuture: document.getElementById("btn-unlock-future"),

    audioBar: document.getElementById("audio-bar"),
    audioToggle: document.getElementById("audio-toggle"),
    audioTrackBtn: document.getElementById("audio-track-btn"),
    audioTrackName: document.getElementById("audio-track-name"),
    audioTrackIdx: document.getElementById("audio-track-idx"),
    audioNext: document.getElementById("audio-next"),
    audioVolume: document.getElementById("audio-volume"),
    audioProgressTrack: document.getElementById("audio-progress-track"),
    audioProgressFill: document.getElementById("audio-progress-fill"),
    audioProgressThumb: document.getElementById("audio-progress-thumb"),
    audioProgressTooltip: document.getElementById("audio-progress-tooltip"),
    bgAudio: document.getElementById("bg-audio"),
    toast: document.getElementById("toast")
  };

  function setText(node, text) {
    if (node) node.textContent = text;
  }

  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add("is-visible");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.toast.classList.remove("is-visible"), 2800);
  }

  function encodeAssetPath(path) {
    return path.split("/").map(encodeURIComponent).join("/");
  }

  const SEASON_ROMAN = {
    1: "SEZON I · ARC 1–3 (TOMY 1–9)",
    2: "SEZON II · ARC 4 — SANKTUARIUM (TOMY 10–15)",
    3: "SEZON III · ARC 5 — PRIESTELLA (TOMY 16–20)",
    4: "SEZON IV · ARC 6 — WIEŻA PLEJAD (TOMY 21–25)"
  };

  const IMP_LABELS = {
    critical: "KLUCZOWE",
    lore: "LORE & ŚWIAT",
    character: "RELACJE & SCENY"
  };

  // Bezpieczne podpowiedzi wyświetlane na zasłoniętych czerwonych kafelkach (KLUCZOWE)
  const CRITICAL_SPOILER_HINTS = {
    s1e02_shadow_garden: "Spoiler dotyczy: scen między zgonami Subaru i jego więzi z Satellą",
    s1e12_al_japan: "Spoiler dotyczy: prawdziwego pochodzenia i przeszłości Aldebarana (Al)",
    s1e12_al_twins: "Spoiler dotyczy: niepokojącej wiedzy Al-a o bliźniaczkach Ram i Rem",
    s1e13_julius: "Spoiler dotyczy: prawdziwych intencji Juliusa w pojedynku z Subaru",
    s1e15_puck_petelgeuse: "Spoiler dotyczy: dawnej znajomości Pucka z Petelgeuse i jego kontraktu",
    s1e17_whale_pride: "Spoiler dotyczy: planu Kultu Wiedźmy, Białego Wieloryba i pustego miejsca Pychy",
    s1e19_flugel: "Spoiler dotyczy: tajemniczego napisu na Wielkim Drzewie i Mędrca Flügela",
    s1e21_second_wife: "Spoiler dotyczy: wyciętej rozmowy Subaru i Rem pod Drzewem Flügela",
    s1e25_who_is_rem: "Spoiler dotyczy: oryginalnego finału 9. tomu i losu Rem po 1. sezonie",
    s2e01_wilhelm_wound: "Spoiler dotyczy: starej rany Wilhelma i jej znaczenia w dalszej fabule",
    s2e12_satella_split: "Spoiler dotyczy: prawdziwej natury Satelli oraz Wiedźmy Zazdrości",
    s2e13_sage_and_witches: "Spoiler dotyczy: wyjątkowego statusu Subaru i prawdziwych zgonów 6 Wiedźm Grzechu",
    s2e14_puck_human: "Spoiler dotyczy: prawdziwego pochodzenia Pucka i jego paktu z Echidną",
    s2e19_emilia_mother: "Spoiler dotyczy: biologicznej matki Emilii i powodu niechęci Echidny",
    s2e22_third_trial: "Spoiler dotyczy: wyciętych wizji przyszłości z Trzeciej Próby Emilii",
    s2e23_elsa_meili_boss: "Spoiler dotyczy: prawdziwej natury Elsy i tajemniczego zleceniodawcy Meili",
    s2e25_roswaal_threat: "Spoiler dotyczy: mrocznej groźby Roswaala po finale Sanktuarium",
    s2e25_omega: "Spoiler dotyczy: wyciętego epilogu 2. sezonu i losu Echidny po Sanktuarium",
    s3e01_scarfdona: "Spoiler dotyczy: tajemnicy białego lisiego szalika Anastazji",
    s3e06_al_authority: "Spoiler dotyczy: ukrytej umiejętności Aldebarana (Al) w Priestelli",
    s3e14_sphinx_necromancy: "Spoiler dotyczy: źródła zakazanej nekromancji i historii rodu Astrea",
    s3e16_aftermath: "Spoiler dotyczy: tajemnicy Heinkela Astrei i kulis decyzji po Priestelli",
    s4e11_od_lagna: "Spoiler dotyczy: działania Korytarza Wspomnień, Od Lagna i Ksiąg Umarłych"
  };

  function getUnlockedEntries() {
    return hideFutureSeasons ? CUT_ENTRIES.filter((e) => e.season <= 2) : CUT_ENTRIES;
  }

  function getVisibleEntries() {
    let list = getUnlockedEntries();

    if (seasonFilter !== "all") {
      const sid = parseInt(seasonFilter, 10);
      list = list.filter((e) => e.season === sid);
    }

    if (onlyCritical) {
      list = list.filter((e) => e.importance === "critical");
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((e) => {
        const charNames = e.chars.map((cid) => (CHAR_NAMES[cid] || cid).toLowerCase()).join(" ");
        const hint = (CRITICAL_SPOILER_HINTS[e.id] || "").toLowerCase();
        return (
          e.title.toLowerCase().includes(q) ||
          e.teaser.toLowerCase().includes(q) ||
          e.ln.toLowerCase().includes(q) ||
          e.epShort.toLowerCase().includes(q) ||
          e.epCode.toLowerCase().includes(q) ||
          hint.includes(q) ||
          charNames.includes(q)
        );
      });
    }

    return list;
  }

  function syncToolbar() {
    if (hideFutureSeasons && (seasonFilter === "3" || seasonFilter === "4")) {
      seasonFilter = "all";
    }

    el.seasonFilterGroup.querySelectorAll(".pill-btn").forEach((btn) => {
      const s = btn.dataset.season;
      const locked = hideFutureSeasons && (s === "3" || s === "4");
      btn.classList.toggle("is-locked", locked);
      btn.classList.toggle("is-active", !locked && s === seasonFilter);
    });

    el.btnOnlyCritical.classList.toggle("is-active", onlyCritical);
    el.btnOnlyCritical.setAttribute("aria-pressed", String(onlyCritical));

    el.btnSpoilerShield.classList.toggle("is-active", hideFutureSeasons);
    el.btnSpoilerShield.setAttribute("aria-pressed", String(hideFutureSeasons));
  }

  function renderProgress() {
    const unlockedList = getUnlockedEntries();
    const hiddenCount = CUT_ENTRIES.length - unlockedList.length;
    const readCount = unlockedList.filter((e) => Boolean(readMap[e.id])).length;
    const ratio = unlockedList.length > 0 ? readCount / unlockedList.length : 0;

    setText(el.readSummary, `${readCount} / ${unlockedList.length}`);
    if (el.readProgressFill) {
      el.readProgressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (hiddenCount > 0) {
      el.spoilerLockBanner.hidden = false;
      setText(
        el.spoilerLockText,
        `Ukryto ${hiddenCount} wpisów z Sezonu III i IV, żeby nie zepsuć Ci oglądania.`
      );
    } else {
      el.spoilerLockBanner.hidden = true;
    }
  }

  function buildCard(entry) {
    const isRead = Boolean(readMap[entry.id]);
    const isCritical = entry.importance === "critical";
    const isCovered = isCritical && !revealedCardIds.has(entry.id);

    const card = document.createElement("article");

    // 1. Cały czerwony kafelek (KLUCZOWE) zasłonięty spoilerem do momentu kliknięcia
    if (isCovered) {
      card.className = `cut-card is-critical is-spoiler-covered${isRead ? " is-read" : ""}`;
      const coverBtn = document.createElement("button");
      coverBtn.type = "button";
      coverBtn.className = "cut-spoiler-cover";
      coverBtn.setAttribute("aria-expanded", "false");

      const hintText = CRITICAL_SPOILER_HINTS[entry.id] || "Spoiler dotyczy: kluczowego wątku fabularnego";

      coverBtn.innerHTML = `
        <div class="cut-spoiler-shield-box" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-6.94"/>
            <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.82 21.82 0 0 1-2.16 3.19"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
          </svg>
          <span class="cut-spoiler-shield-ep">${entry.epShort}</span>
        </div>
        <div class="cut-head-main">
          <div class="cut-meta-row">
            <span class="cut-badge cut-badge--critical">KLUCZOWE &middot; SPOILER</span>
            <span class="cut-vol-tag">${entry.volume}</span>
            ${isRead ? `<span class="cut-read-pill">✓ PRZECZYTANE</span>` : ""}
          </div>
          <h2 class="cut-spoiler-hint"></h2>
          <p class="cut-spoiler-sub">Kafelek zasłonięty — kliknij, aby odsłonić ten wpis</p>
        </div>
        <div class="cut-spoiler-cta">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          <span>Odkryj</span>
        </div>
      `;
      coverBtn.querySelector(".cut-spoiler-hint").textContent = hintText;

      coverBtn.addEventListener("click", () => {
        revealedCardIds.add(entry.id);
        openIds.add(entry.id);
        card.replaceWith(buildCard(entry));
      });

      card.appendChild(coverBtn);
      return card;
    }

    // 2. Normalny kafelek (lub odkryty czerwony kafelek)
    const isOpen = openIds.has(entry.id);
    card.className = `cut-card is-${entry.importance}${isOpen ? " is-open" : ""}${isRead ? " is-read" : ""}`;

    const head = document.createElement("button");
    head.type = "button";
    head.className = "cut-head";
    head.setAttribute("aria-expanded", String(isOpen));

    const charAvatarsHtml = entry.chars
      .slice(0, 4)
      .map(
        (cid) =>
          `<img src="assets/img/chars/${cid}.jpg" alt="${CHAR_NAMES[cid] || cid}" title="${CHAR_NAMES[cid] || cid}" class="cut-char-avatar" width="32" height="32" loading="lazy" decoding="async">`
      )
      .join("");

    head.innerHTML = `
      <div class="cut-thumb-wrap">
        <img src="assets/img/ep/${entry.epCode}.jpg" alt="${entry.epShort}" class="cut-thumb" width="126" height="71" loading="lazy" decoding="async">
        <span class="cut-ep-overlay">${entry.epShort}</span>
      </div>
      <div class="cut-head-main">
        <div class="cut-meta-row">
          <span class="cut-badge cut-badge--${entry.importance}">${IMP_LABELS[entry.importance]}</span>
          <span class="cut-vol-tag">${entry.volume}</span>
          ${isRead ? `<span class="cut-read-pill">✓ PRZECZYTANE</span>` : ""}
        </div>
        <h2 class="cut-title"></h2>
        <p class="cut-teaser"></p>
      </div>
      <div class="cut-head-right">
        <div class="cut-char-stack">${charAvatarsHtml}</div>
        <span class="cut-chevron" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </span>
      </div>
    `;
    head.querySelector(".cut-title").textContent = entry.title;
    head.querySelector(".cut-teaser").textContent = entry.teaser;

    const body = document.createElement("div");
    body.className = "cut-body";
    body.hidden = !isOpen;

    const charListText = entry.chars.map((cid) => CHAR_NAMES[cid] || cid).join(" · ");
    body.innerHTML = `
      <div class="cut-compare-grid">
        <div class="cut-col">
          <span class="cut-col-label">CO BYŁO W ANIME</span>
          <p class="cut-anime-text"></p>
        </div>
        <div class="cut-col cut-col--ln">
          <span class="cut-col-label">CO WYCIĘTO Z LIGHT NOVEL</span>
          <p class="cut-ln-text"></p>
        </div>
      </div>
      <div class="cut-why-box${isCritical ? " cut-why-box--critical" : ""}">
        <strong>DLACZEGO TO WAŻNE</strong>
        <p class="cut-why-text"></p>
      </div>
      <div class="cut-body-footer">
        <span class="cut-char-names">Postacie: ${charListText}</span>
        <div class="cut-footer-actions">
          ${isCritical ? `<button type="button" class="cut-rehide-btn">Zasłoń spoiler</button>` : ""}
          <button type="button" class="cut-mark-btn${isRead ? " is-checked" : ""}">
            ${isRead ? "✓ Przeczytane" : "Oznacz jako przeczytane"}
          </button>
        </div>
      </div>
    `;
    body.querySelector(".cut-anime-text").textContent = entry.anime;
    body.querySelector(".cut-ln-text").textContent = entry.ln;
    body.querySelector(".cut-why-text").textContent = entry.why;

    head.addEventListener("click", () => {
      const nowOpen = !openIds.has(entry.id);
      if (nowOpen) openIds.add(entry.id);
      else openIds.delete(entry.id);
      card.classList.toggle("is-open", nowOpen);
      head.setAttribute("aria-expanded", String(nowOpen));
      body.hidden = !nowOpen;
    });

    if (isCritical) {
      const rehideBtn = body.querySelector(".cut-rehide-btn");
      if (rehideBtn) {
        rehideBtn.addEventListener("click", (evt) => {
          evt.stopPropagation();
          revealedCardIds.delete(entry.id);
          openIds.delete(entry.id);
          card.replaceWith(buildCard(entry));
        });
      }
    }

    body.querySelector(".cut-mark-btn").addEventListener("click", (evt) => {
      evt.stopPropagation();
      if (readMap[entry.id]) delete readMap[entry.id];
      else readMap[entry.id] = true;
      saveJson(STORAGE_KEYS.read, readMap);
      renderProgress();
      card.replaceWith(buildCard(entry));
    });

    card.appendChild(head);
    card.appendChild(body);
    return card;
  }

  function renderCutList() {
    const list = getVisibleEntries();
    el.cutList.innerHTML = "";

    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cut-empty";
      empty.textContent = "Brak wpisów spełniających wybrane filtry.";
      el.cutList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    let currentSeasonHeading = -1;

    list.forEach((entry) => {
      if (entry.season !== currentSeasonHeading) {
        currentSeasonHeading = entry.season;
        const divider = document.createElement("div");
        divider.className = "cut-season-divider";
        divider.innerHTML = `<span>${SEASON_ROMAN[entry.season]}</span><i></i>`;
        frag.appendChild(divider);
      }

      frag.appendChild(buildCard(entry));
    });

    el.cutList.appendChild(frag);
  }

  function renderAll() {
    syncToolbar();
    renderProgress();
    renderCutList();
  }

  // =========================================================================
  // WSPÓLNE KOMPONENTY: PRZEJŚCIE STRON, MENU, TŁO WIDEO, AUDIO Z PRZEWIJANIEM
  // =========================================================================
  let isPageTransitioning = false;

  function saveAudioHandoff() {
    if (!el.bgAudio) return;
    try {
      if (Number.isFinite(el.bgAudio.currentTime) && el.bgAudio.currentTime > 0.5) {
        localStorage.setItem(STORAGE_KEYS.audioTime, el.bgAudio.currentTime.toFixed(2));
        localStorage.setItem(STORAGE_KEYS.audioTs, String(Date.now()));
      }
    } catch (_) {
      // ignoruj
    }
  }

  function initPageTransition() {
    const overlay = document.getElementById("page-transition");
    if (!overlay) return;

    const clearOverlay = () => {
      isPageTransitioning = false;
      overlay.classList.remove("is-leaving", "is-entering");
      if (el.bgAudio && el.audioVolume) {
        const v = parseInt(el.audioVolume.value, 10);
        el.bgAudio.volume = (Number.isNaN(v) ? 35 : v) / 100;
      }
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        overlay.classList.remove("is-entering");
      }, 90);
    });

    window.addEventListener("pageshow", (evt) => {
      if (evt.persisted) clearOverlay();
    });
    window.addEventListener("pagehide", saveAudioHandoff);
  }

  function navigateWithTransition(href, labelText) {
    if (!href || isPageTransitioning) return;
    saveAudioHandoff();

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = document.getElementById("page-transition");
    if (!overlay || prefersReduced) {
      window.location.href = href;
      return;
    }

    isPageTransitioning = true;
    const labelEl = document.getElementById("page-transition-label");
    if (labelEl && labelText) labelEl.textContent = labelText;

    if (el.bgAudio && !el.bgAudio.paused) {
      el.bgAudio.volume = el.bgAudio.volume * 0.45;
    }

    overlay.classList.remove("is-entering");
    overlay.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.href = href;
    }, 560);
  }

  function initSideDrawer() {
    const trigger = document.getElementById("nav-trigger");
    const drawer = document.getElementById("side-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");
    const linkMain = document.getElementById("nav-link-main");
    const linkRankings = document.getElementById("nav-link-rankings");
    const linkQuiz = document.getElementById("nav-link-quiz");
    const linkCut = document.getElementById("nav-link-cut");
    const linkIf = document.getElementById("nav-link-if");
    const linkDle = document.getElementById("nav-link-dle");

    if (!trigger || !drawer || !backdrop) return;

    if (window.location.protocol !== "file:") {
      if (linkMain && SITE_LINKS.main) linkMain.href = SITE_LINKS.main;
      if (linkRankings && SITE_LINKS.rankings) linkRankings.href = SITE_LINKS.rankings;
      if (linkQuiz && SITE_LINKS.quiz) linkQuiz.href = SITE_LINKS.quiz;
      if (linkCut && SITE_LINKS.cut) linkCut.href = SITE_LINKS.cut;
      if (linkIf && SITE_LINKS.if) linkIf.href = SITE_LINKS.if;
      if (linkDle && SITE_LINKS.dle) linkDle.href = SITE_LINKS.dle;
    }

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }

    [linkMain, linkRankings, linkQuiz, linkCut, linkIf, linkDle].forEach((link) => {
      if (!link) return;
      link.addEventListener("click", (evt) => {
        if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey || evt.button !== 0) return;
        evt.preventDefault();
        setOpen(false);
        if (link.classList.contains("is-current")) return;
        navigateWithTransition(link.href, link.dataset.transitionLabel || "COUNTER");
      });
    });

    trigger.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });
  }

  function initBackgroundVideo() {
    const bgVideo = document.getElementById("bg-video");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!bgVideo || prefersReducedMotion) return;

    bgVideo.muted = true;
    bgVideo.addEventListener("playing", () => document.body.classList.add("has-bg-video"));
    bgVideo.addEventListener("error", () => document.body.classList.remove("has-bg-video"));

    function syncVideoPlayback() {
      if (!document.hidden) {
        const p = bgVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => document.body.classList.remove("has-bg-video"));
        }
      } else {
        bgVideo.pause();
      }
    }

    document.addEventListener("visibilitychange", syncVideoPlayback);
    syncVideoPlayback();
  }

  function initAudioPlayer() {
    if (!el.audioBar || PLAYLIST.length === 0) return;

    const audio = el.bgAudio || new Audio();
    audio.preload = "metadata";

    let trackIndex = 0;
    let userPaused = false;
    let unlockArmed = false;
    let isScrubbing = false;
    let scrubRatio = 0;
    let pendingSeekRatio = null;
    let pendingResumeSec = null;

    try {
      const savedIdx = parseInt(localStorage.getItem(STORAGE_KEYS.audioTrack), 10);
      if (!Number.isNaN(savedIdx) && savedIdx >= 0 && savedIdx < PLAYLIST.length) {
        trackIndex = savedIdx;
      }
      const savedVol = parseInt(localStorage.getItem(STORAGE_KEYS.audioVol), 10);
      if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 100) {
        el.audioVolume.value = String(savedVol);
      }
      userPaused = localStorage.getItem(STORAGE_KEYS.audioPaused) === "1";

      const savedTs = parseInt(localStorage.getItem(STORAGE_KEYS.audioTs), 10);
      const savedTime = parseFloat(localStorage.getItem(STORAGE_KEYS.audioTime));
      if (!Number.isNaN(savedTs) && Date.now() - savedTs < 10000 && Number.isFinite(savedTime) && savedTime > 0.5) {
        pendingResumeSec = savedTime;
      }
      localStorage.removeItem(STORAGE_KEYS.audioTs);
    } catch (_) {
      // ignoruj
    }

    function formatAudioTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const total = Math.floor(sec);
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    }

    const initVol = parseInt(el.audioVolume.value, 10);
    audio.volume = (Number.isNaN(initVol) ? 35 : initVol) / 100;
    audio.autoplay = !userPaused;
    audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);

    function applyProgressVisual(ratio, active) {
      const clamped = Math.min(1, Math.max(0, ratio));
      if (el.audioProgressFill) {
        el.audioProgressFill.classList.toggle("is-active", active);
        el.audioProgressFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
      if (el.audioProgressThumb) {
        el.audioProgressThumb.classList.toggle("is-visible", active);
        el.audioProgressThumb.style.left = `${(clamped * 100).toFixed(2)}%`;
      }
      if (el.audioProgressTrack) {
        el.audioProgressTrack.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      }
    }

    function updateAudioProgress() {
      if (!el.audioProgressFill || isScrubbing) return;
      const dur = audio.duration;
      const ratio = Number.isFinite(dur) && dur > 0 ? Math.min(1, Math.max(0, audio.currentTime / dur)) : 0;
      applyProgressVisual(ratio, !audio.paused || ratio > 0);
    }

    function getRatioFromPointer(evt) {
      if (!el.audioProgressTrack) return 0;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return 0;
      return Math.min(1, Math.max(0, (evt.clientX - rect.left) / rect.width));
    }

    function updateScrubTooltip(clientX, ratio) {
      if (!el.audioProgressTrack || !el.audioProgressTooltip) return;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return;
      const x = Math.min(Math.max(clientX - rect.left, 44), Math.max(44, rect.width - 44));
      el.audioProgressTooltip.style.left = `${x.toFixed(1)}px`;
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        el.audioProgressTooltip.textContent = `${formatAudioTime(ratio * dur)} / ${formatAudioTime(dur)}`;
        el.audioProgressTooltip.classList.add("has-time");
      } else {
        el.audioProgressTooltip.classList.remove("has-time");
      }
    }

    function seekToRatio(ratio) {
      const clamped = Math.min(1, Math.max(0, ratio));
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        audio.currentTime = Math.min(Math.max(0, clamped * dur), Math.max(0, dur - 0.1));
        pendingSeekRatio = null;
        applyProgressVisual(clamped, true);
      } else {
        pendingSeekRatio = clamped;
        applyProgressVisual(clamped, true);
      }
    }

    function updateAudioUI() {
      const track = PLAYLIST[trackIndex];
      const playing = !audio.paused && !audio.ended;
      el.audioBar.classList.toggle("is-playing", playing);
      el.audioBar.classList.toggle("is-armed", unlockArmed && !playing && !userPaused);
      setText(el.audioTrackName, track.title);
      setText(el.audioTrackIdx, `${trackIndex + 1}/${PLAYLIST.length}`);
      el.audioTrackBtn.title = playing
        ? `${track.title} (${track.subtitle}) — gra w pętli`
        : unlockArmed && !userPaused
          ? `${track.title} — kliknij dowolne miejsce na stronie lub ▶, aby uruchomić muzykę`
          : `${track.title} (${track.subtitle}) — wstrzymano`;
      updateAudioProgress();
    }

    function loadTrack(index, shouldPlay) {
      trackIndex = ((index % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
      const track = PLAYLIST[trackIndex];
      pendingSeekRatio = null;
      isScrubbing = false;
      if (el.audioProgressTrack) el.audioProgressTrack.classList.remove("is-scrubbing");
      applyProgressVisual(0, false);
      audio.src = encodeAssetPath(track.file);
      try {
        localStorage.setItem(STORAGE_KEYS.audioTrack, String(trackIndex));
      } catch (_) {
        // ignoruj
      }
      updateAudioUI();
      if (shouldPlay) attemptPlay(false);
    }

    function disarmUnlock() {
      if (!unlockArmed) return;
      unlockArmed = false;
      window.removeEventListener("mousedown", handleFirstInteraction, true);
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("touchend", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
    }

    function handleFirstInteraction(evt) {
      if (el.audioBar.contains(evt.target) || (el.audioProgressTrack && el.audioProgressTrack.contains(evt.target))) {
        return;
      }
      if (!userPaused && audio.paused) attemptPlay(false);
    }

    function armUnlock() {
      if (unlockArmed || userPaused) return;
      unlockArmed = true;
      window.addEventListener("mousedown", handleFirstInteraction, true);
      window.addEventListener("click", handleFirstInteraction, true);
      window.addEventListener("touchend", handleFirstInteraction, true);
      window.addEventListener("keydown", handleFirstInteraction, true);
      updateAudioUI();
    }

    function attemptPlay(isAutoAttempt) {
      if (!audio.src) audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(
          () => {
            disarmUnlock();
            updateAudioUI();
          },
          () => {
            if (isAutoAttempt) armUnlock();
            else updateAudioUI();
          }
        );
      } else {
        disarmUnlock();
        updateAudioUI();
      }
    }

    function togglePlay() {
      disarmUnlock();
      if (audio.paused) {
        userPaused = false;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
        } catch (_) {
          // ignoruj
        }
        attemptPlay(false);
      } else {
        userPaused = true;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "1");
        } catch (_) {
          // ignoruj
        }
        audio.pause();
        updateAudioUI();
      }
    }

    function playNextTrack() {
      disarmUnlock();
      userPaused = false;
      try {
        localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
      } catch (_) {
        // ignoruj
      }
      loadTrack(trackIndex + 1, true);
      showToast(`Odtwarzanie: ${PLAYLIST[trackIndex].title} (${trackIndex + 1}/${PLAYLIST.length})`);
    }

    audio.addEventListener("ended", () => loadTrack(trackIndex + 1, true));
    audio.addEventListener("play", updateAudioUI);
    audio.addEventListener("pause", updateAudioUI);
    audio.addEventListener("timeupdate", updateAudioProgress);
    audio.addEventListener("loadedmetadata", () => {
      if (pendingSeekRatio !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(Math.max(0, pendingSeekRatio * audio.duration), Math.max(0, audio.duration - 0.1));
        pendingSeekRatio = null;
        pendingResumeSec = null;
      } else if (pendingResumeSec !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(pendingResumeSec, Math.max(0, audio.duration - 0.5));
        pendingResumeSec = null;
      }
      updateAudioProgress();
    });

    if (el.audioProgressTrack) {
      el.audioProgressTrack.addEventListener("pointerdown", (evt) => {
        if (evt.pointerType === "mouse" && evt.button !== 0) return;
        evt.preventDefault();
        isScrubbing = true;
        scrubRatio = getRatioFromPointer(evt);
        el.audioProgressTrack.classList.add("is-scrubbing");
        try {
          el.audioProgressTrack.setPointerCapture(evt.pointerId);
        } catch (_) {
          // ignoruj
        }
        applyProgressVisual(scrubRatio, true);
        updateScrubTooltip(evt.clientX, scrubRatio);
      });

      el.audioProgressTrack.addEventListener("pointermove", (evt) => {
        const ratio = getRatioFromPointer(evt);
        if (isScrubbing) {
          scrubRatio = ratio;
          applyProgressVisual(scrubRatio, true);
          updateScrubTooltip(evt.clientX, scrubRatio);
        } else if (evt.pointerType === "mouse") {
          el.audioProgressTrack.classList.add("is-hovering");
          updateScrubTooltip(evt.clientX, ratio);
        }
      });

      const finishScrub = (evt) => {
        if (!isScrubbing) return;
        isScrubbing = false;
        el.audioProgressTrack.classList.remove("is-scrubbing");
        try {
          if (el.audioProgressTrack.hasPointerCapture(evt.pointerId)) {
            el.audioProgressTrack.releasePointerCapture(evt.pointerId);
          }
        } catch (_) {
          // ignoruj
        }
        seekToRatio(scrubRatio);
        if (!userPaused && audio.paused) attemptPlay(false);
      };

      el.audioProgressTrack.addEventListener("pointerup", finishScrub);
      el.audioProgressTrack.addEventListener("pointercancel", finishScrub);
      el.audioProgressTrack.addEventListener("pointerleave", () => {
        el.audioProgressTrack.classList.remove("is-hovering");
      });

      el.audioProgressTrack.addEventListener("keydown", (evt) => {
        const dur = audio.duration;
        if (!Number.isFinite(dur) || dur <= 0) return;
        if (evt.key === "ArrowRight") {
          evt.preventDefault();
          seekToRatio((audio.currentTime + 5) / dur);
        } else if (evt.key === "ArrowLeft") {
          evt.preventDefault();
          seekToRatio((audio.currentTime - 5) / dur);
        } else if (evt.key === "Home") {
          evt.preventDefault();
          seekToRatio(0);
        } else if (evt.key === "End") {
          evt.preventDefault();
          seekToRatio(1);
        }
      });
    }

    el.audioToggle.addEventListener("click", togglePlay);
    el.audioTrackBtn.addEventListener("click", togglePlay);
    el.audioNext.addEventListener("click", playNextTrack);
    el.audioVolume.addEventListener("input", () => {
      const vol = parseInt(el.audioVolume.value, 10) || 0;
      audio.volume = vol / 100;
      try {
        localStorage.setItem(STORAGE_KEYS.audioVol, String(vol));
      } catch (_) {
        // ignoruj
      }
    });

    updateAudioUI();
    if (!userPaused) attemptPlay(true);
  }

  // =========================================================================
  // PODPIĘCIE ZDARZEŃ I START
  // =========================================================================
  function setHideFuture(shouldHide) {
    hideFutureSeasons = shouldHide;
    try {
      localStorage.setItem(STORAGE_KEYS.hideFuture, shouldHide ? "1" : "0");
    } catch (_) {
      // ignoruj
    }
    renderAll();
  }

  el.seasonFilterGroup.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = btn.dataset.season;
      if (hideFutureSeasons && (s === "3" || s === "4")) {
        showToast("S3 i S4 są ukryte — kliknij „Ukryj S3–S4”, aby odblokować.");
        return;
      }
      seasonFilter = s;
      renderAll();
    });
  });

  el.btnOnlyCritical.addEventListener("click", () => {
    onlyCritical = !onlyCritical;
    renderAll();
  });

  el.btnSpoilerShield.addEventListener("click", () => {
    setHideFuture(!hideFutureSeasons);
    showToast(
      hideFutureSeasons
        ? "Ukryto wpisy z S3 i S4 (bez spoilerów)."
        : "Odblokowano pełne archiwum S1–S4."
    );
  });

  el.btnUnlockFuture.addEventListener("click", () => {
    setHideFuture(false);
    showToast("Odblokowano wpisy z Sezonu III i IV.");
  });

  el.cutSearch.addEventListener("input", () => {
    searchQuery = el.cutSearch.value.trim();
    renderCutList();
  });

  initPageTransition();
  initSideDrawer();
  initBackgroundVideo();
  initAudioPlayer();
  renderAll();
})();
