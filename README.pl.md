# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** częściowo — tekst książki, 8 dołączonych języków, wyszukiwanie, notatki i mapa gałęzi działają offline; internet jest potrzebny do obrazów z alexio.tf, głosu online, tłumaczenia na inne języki i funkcji AI (zob. „Prywatność i sieć”)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktywna powieść SF o misji Artemis 2, „zrecenzowana przez gwiazdy i hipercywilizacje”, ze zintegrowanym audiobookiem.

**Na żywo:** https://chiuta.github.io/PrintreInteligente/

![Zrzut ekranu](screenshot.png)

## Czym jest

„Printre inteligențe” to żywa książka, opublikowana jako aplikacja internetowa (jeden duży plik `index.html`, a do tego `sw.js`, `robots.txt`, `sitemap.xml` i obrazy podglądu). Powieść, zainspirowana misją NASA Artemis 2 (lunarnym lotem testowym, zakończonym 10 kwietnia 2026 r.), umieszcza załogę w całkowicie fikcyjnym scenariuszu, w którym awaria techniczna zmusza ją do awaryjnego lądowania na Księżycu. Według strony książka zawiera Prolog, dwa rozdziały, Epilog, 17 alternatywnych scenariuszy pogrupowanych w 5 rodzin oraz 108 fikcyjnych recenzji w 12 kategoriach (literackie, filozoficzne, czytelnicze, od przyszłych AI, NHI, hipercywilizacji itd.). Strona deklaruje, że jest dziełem fikcji, niezwiązanym z NASA ani CSA, oraz że jest współpracą człowieka i AI, ujawnioną w Epilogu.

## Funkcje

- Nawigacja po sekcjach (menu boczne): książka, scenariusze, recenzje.
- Zintegrowany audiobook z syntezą mowy (usługa online lub lokalny głos przeglądarki), ustawienia głosu i odtwarzania.
- Funkcje generatywne „✨ Twoja recenzja” i „🚀 Twoje zakończenie”, które wywołują API AI przez konfigurowalny punkt końcowy (`/api/claude`).
- Wyszukiwanie, motyw dzienny/nocny, tryb czytania, opcjonalne tła i efekty dźwiękowe, postęp czytania i zakładki.
- Książka (Epilog, rozdziały, 17 scenariuszy i 108 recenzji) istnieje w 8 językach (rumuński oryginał oraz angielski, francuski, włoski, hiszpański, portugalski, niemiecki i węgierski) dołączonych do pliku: język przełącza się z menu „Tłumaczenia” bez żadnego żądania sieciowego, a wyszukiwanie, eksport A4, metadane strony i audiobook podążają za wybranym językiem. Dla pozostałych języków z menu (łącznie 62) strona jest tłumaczona na żądanie przez Google Translate.
- Tłumaczenia dołączone do pliku powstały z pomocą AI i **wymagają weryfikacji przez native speakerów**; strony prawne i teksty demonstracyjne pozostają po rumuńsku (tłumaczone są tylko ich tytuły); treści prawne oraz fragmenty medyczne/fizjologiczne (wartości dotyczące tlenu, dawki) również wymagają weryfikacji specjalistów.
- Panel skrótów klawiszowych (otwierany klawiszem `?`).
- Wbudowane strony prawne: prywatność/RODO, pliki cookie, przycisk „Usuń wszystkie dane lokalne”.
- PWA: manifest i Service Worker (`sw.js`).

## Mapa gałęzi i aplikacja towarzysząca (v2.1.0)

- **Mapa gałęzi.** W oknie drzewa opowieści (🌳) nowa sekcja „Mapa gałęzi” przedstawia całą strukturę książki: wspólny początek (Prolog, Rozdziały 1–2), 5 rodzin scenariuszy (A Biegun Południowy, B Równik, C 45°N, D Kosmos, E Ekstrema) z ich 17 scenariuszami oraz wspólne zakończenie (Epilog). Każdy węzeł jest przyciskiem, który otwiera stronę lub przechodzi do znajdującego się na niej scenariusza; otwarte przez Ciebie rodziny A–C są oznaczone jako odwiedzone. **Od wersji 2.2.0** każdy z 17 scenariuszy otrzymuje również ✓, gdy pozostanie w środkowym pasie ekranu przez co najmniej 3 sekundy (scenariusz zobaczony, a nie dowód, że został przeczytany), dzięki czemu można teraz oznaczać także rodziny D i E (w Epilogu). Oznaczenia są przechowywane tylko w tej przeglądarce i są usuwane przez „Usuń zapisane wybory”. Mapa korzysta wyłącznie z własnych danych książki i lokalnego postępu; bez sieci.
- **NOMIA.** To samo okno ma teraz wyraźny odnośnik do **NOMIA**, aplikacji towarzyszącej temu tomowi (protokoły kontaktu Człowiek·AI·NHI): https://chiuta.github.io/NOMIA/. Otwiera się w nowej karcie tylko po kliknięciu; NOMIA to fikcja i modele koncepcyjne, a nie zweryfikowane fakty.
- Nowe teksty interfejsu są w 8 językach aplikacji; wersje fr/it/es/pt/de/hu powstały z pomocą AI i nie zostały zweryfikowane przez native speakerów. Test: `tests/harta.test.mjs`.

## Przewodnik użytkownika

Skróty wyświetlane przez aplikację:

- `← →` poprzednia / następna strona; `↑ ↓` przewijanie
- `Esc` zamyka każde okno modalne lub panel
- `/` lub `Ctrl+F` otwiera wyszukiwanie
- `H` strona główna; `D` przełącza motyw dzienny/nocny
- `A` otwiera audiobook; `Spacja` odtwarzanie/pauza audiobooka
- `?` pokazuje listę skrótów

Kroki:

1. Czytaj z menu bocznego: Prolog, Rozdziały 1-2, scenariusze, recenzje, Epilog.
2. Aby uruchomić audiobook, naciśnij `A` i użyj Odtwórz/Pauza.
3. Aby zmienić język, otwórz menu „Tłumaczenia” i wybierz język. 8 języków dołączonych do pliku działa offline; pozostałe korzystają z Google Translate (zob. sekcja o sieci).
4. „✨ Twoja recenzja” i „🚀 Twoje zakończenie” wysyłają Twój tekst do API AI tylko wtedy, gdy podejmiesz taką czynność (i potwierdzisz).
5. Dane lokalne można usunąć przyciskiem „🗑️ Usuń teraz wszystkie dane lokalne” na stronie cookies/prywatności.

## Prywatność i sieć

Lokalnie (`localStorage`/`sessionStorage`), według strony cookies aplikacji: preferencje wizualne i dźwiękowe (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` itd.), postęp i zakładki (`pi-progress`, `pi-bookmarks`), Twoje własne recenzje i zakończenia (`pi-reviews`, `pi-endings`, `c108entries`), potwierdzenie banera prawnego oraz `nlSubs` (adresy wpisane w formularzu newslettera są zapisywane przez ten kod tylko lokalnie).

Serwery stron trzecich, z którymi następuje połączenie:

- `alexio.tf`: obrazy ilustracyjne (pobierane przy ładowaniu; jedyne żądanie zewnętrzne bez działania użytkownika) oraz podglądy udostępniania.
- `tts-proxy.chiuta.workers.dev` (Cloudflare Worker do Azure Neural TTS): **tylko jeśli wyraźnie zaznaczysz** „Głos online Azure Neural” w panelu głosu audiobooka (opt-in, domyślnie wyłączone; preferencja jest przechowywana w `pi_azure_tts`); wtedy wysyłane jest żądanie testowe, a czytany tekst trafia do proxy w celu syntezy; bez opt-in używany jest lokalny głos przeglądarki i przy ładowaniu nie jest wysyłane żadne żądanie do tej usługi.
- `translate.googleapis.com`: tylko jeśli z menu „Tłumaczenia” wybierzesz język inny niż 8 dołączonych do pliku (ro, en, fr, it, es, pt, de, hu); tekst strony jest wysyłany do Google Translate.
- API AI przez `/api/claude` (proxy `claude-proxy.worker.js` w repozytorium, do API Anthropic): tylko jeśli korzystasz z „Twojej recenzji” / „Twojego zakończenia”.
- Google Fonts: zweryfikowano w audycie (2026-10-10) — nie ma żądania do `fonts.googleapis.com` / `fonts.gstatic.com`; strona prywatności wspomina o nich jedynie warunkowo.
- Formularz „Następna opowieść” (newsletter): adres e-mail jest zapisywany tylko lokalnie, w `localStorage` (`nlSubs`); nie jest nigdzie wysyłany i nikt nie otrzyma na jego podstawie powiadomień, choć komunikat potwierdzenia mówi „Dam Ci znać, gdy pojawi się coś nowego”.

Strona hostowana na GitHub Pages nie ma trasy `/api/claude`, więc funkcje generatywne prawdopodobnie tam nie odpowiadają, chyba że skonfigurowano `window.PI_API_ENDPOINT`.

## Zastrzeżenie

Fikcja / spekulacja: powieść, scenariusze i 108 recenzji są dziełami fikcji; recenzje są fikcyjne, a wartości „aktywnych czytelników” są symulowane (na stronie oznaczone „~simulated”). Opowieść używa prawdziwych nazwisk członków załogi Artemis 2 (Koch, Wiseman, Glover, Hansen) jako postaci w całkowicie wyimaginowanym scenariuszu; nie jest związana z NASA, CSA, ESA ani z załogą. Teksty generowane przez „Twoją recenzję” / „Twoje zakończenie” są tworzone przez model AI i mogą zawierać błędy.

## Użycie lokalne / offline

Pobierz repozytorium i otwórz `index.html`: tekst książki jest zawarty w pliku i można go czytać bez internetu. Internet jest potrzebny do: audiobooka z głosem online (opcjonalnie; w przeciwnym razie głos lokalny), tłumaczeń na inne języki niż 8 dołączonych, funkcji generatywnych i obrazów z alexio.tf. Service Worker rejestruje się pod ścieżką `/sw.js` i działa tylko przez http(s), nie z pliku lokalnego.

## Licencja

MIT — zob. plik [LICENSE](LICENSE). Prawa autorskie są zachowane; kod i tekst książki mogą być używane, kopiowane, modyfikowane i redystrybuowane z zachowaniem noty licencyjnej.

## Nowe funkcje (v1.1.0)

- **Zakładki i notatki do fragmentów** (przycisk 📝 na górnym pasku): zaznaczasz fragment ze strony (książka, scenariusze, recenzje) i dodajesz notatkę; jest ona przechowywana tylko w przeglądarce (FFF.store), „Przejdź do fragmentu” prowadzi do danej strony i akapitu, a notatki można usuwać i eksportować jako Markdown. Są oddzielone od istniejących zakładek (`pi-bookmarks`), które pozostają bez zmian.
- **Kopia zapasowa .fff.json** przez etykietę „Przejrzystość” (kliknij `v 1.1.0 · 2026-10-14` w „Regulamin i prywatność”): eksportuje/importuje (opcjonalnie szyfrowane hasłem) postęp, zakładki, notatki i Twoje własne recenzje; pokazuje przechowywane klucze i deklarowaną sieć.
- Wspólny zestaw (core, label, bundle). Istniejące wyszukiwanie (Ctrl+K), audiobook i tłumaczenie nie zostały zmodyfikowane. Pamięć podręczna Service Worker: pi-v15.
- Nowe teksty są w ro, en, fr, it, es, pt, hu, de; tłumaczenia fr/it/es/pt/hu/de są automatyczne i nie zostały zweryfikowane przez native speakerów.
- Testy: `tests/fff-r8.test.mjs` (sieć zablokowana; obrazy z alexio.tf, żądane także wcześniej, są wyłączone z liczenia; 1280 i 360 px, axe 0 naruszeń przy otwartym oknie dialogowym).

## Historia / Dziennik zmian

Pełny dziennik zmian: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (poprzednia: v2.0.0)
- 2.2.0 (2026-10-27, poprzednia: v2.1.0): mapa gałęzi oznacza teraz 17 scenariuszy (oraz rodziny D i E) jako zobaczone po ≥3 s na ekranie; nowy test `tests/scenarii-vazute.test.mjs`.
- Nowość: „Mapa gałęzi” (5 rodzin, 17 scenariuszy, wspólny początek/zakończenie) w drzewie opowieści; wyraźny odnośnik do aplikacji towarzyszącej NOMIA; uwagi o statusie/offline. Pamięć podręczna Service Worker: pi-v24.

### 2.0.0 — 2026-10-26
- Ścieżka czytelnika: scenariusz wybrany w Rozdziale 2 jest zapisywany lokalnie, drzewo opowieści (🌳) pokazuje odwiedzone gałęzie i historię wyborów, a wybraną ścieżkę można wyeksportować jako samodzielny odcinek (HTML/TXT) z niezmienionego tekstu książki.

### 1.2.9 — 2026-10-23

- Natywne okna `confirm()` zastąpiono dostępnym, przetłumaczonym `FFF.dialog` (kit 1.2.0); zachowanie bez zmian.
- Klucze pamięci lokalnej mają teraz prefiks `printreinteligente.` (`FFF.store.migrate` przy starcie, przed jakimkolwiek odczytem): istniejące dane są zachowywane automatycznie, a stare kopie zapasowe `.fff.json` można nadal importować.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe i rozmiar tekstu.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.5 — 2026-10-22
- Pamięć: ogólne klucze localStorage (tło, tryb Księżyca, tryb czytania, efekty dźwiękowe, głosy, recenzja 108 słów, newsletter) mają teraz unikalny prefiks `printreinteligente.`; istniejące wartości są automatycznie migrowane ze starych kluczy.
- Dostępność: pole wyszukiwania ma nazwę dostępną; fokus klawiatury jest widoczny w panelu wyszukiwania i w polu wyszukiwania paska bocznego.
- Blokujące komunikaty `alert()` zastąpiono nie-modalnymi przetłumaczonymi powiadomieniami (role=status).

### 1.2.4 — 2026-10-22
- Ostatnie ciągi interfejsu, które w pozostałych językach nadal wyświetlały się po rumuńsku, są teraz przetłumaczone: pełny indeks scenariuszy, transmisja końcowa z cytatem zamykającym i notą o wsparciu oraz przyrostek „obraz wymaga połączenia z internetem” w podpisach rysunków. Sama powieść i recenzje celowo pozostają tak, jak zostały przetłumaczone.

### 1.2.3 — 2026-10-22
- Tytuł strony, tytuły kart społecznościowych i opisy obrazów podążają teraz za językiem interfejsu (fragment powieści w opisie pozostaje po rumuńsku, jako tekst źródłowy).

### 1.2.2 — 2026-10-19
- Cały tekst narracyjny (Epilog, rozdziały, scenariusze i 108 recenzji: 115 stron) jest dostępny w 7 tłumaczeniach oprócz rumuńskiego oryginału (en, fr, it, es, pt, de, hu), bez powrotu do rumuńskiego; wyszukiwanie, eksport A4, metadane strony i audiobook używają wybranego języka. Teksty prawne/demonstracyjne pozostają po rumuńsku. Pamięć podręczna SW pi-v18.

### 1.1.0 — 2026-10-14
- Nowość: zakładki i notatki do fragmentów z eksportem Markdown; kopia zapasowa .fff.json i etykieta przejrzystości (wspólny zestaw). Pamięć podręczna SW pi-v15.

### 1.0.0 — 2026-10-12
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (okno „Regulamin i prywatność”).

### 11 października 2026 (runda 7)
- Naprawiono: zwinięte grupy w menu bocznym (KSIĄŻKA, SCENARIUSZE, AKCJE itd.) ukrywały odnośniki tylko wizualnie (`max-height:0`); pozostawały w kolejności Tab i pod sąsiednimi elementami (prawdziwe kliknięcie było przechwytywane przez tytuły grup). Teraz zwinięte grupy mają `visibility:hidden` (z przejściem), więc nie mogą już otrzymywać fokusu ani być odczytywane przez czytniki ekranu. Zweryfikowano: prawdziwe kliknięcie „Prologu” po otwarciu grupy, 0 naruszeń axe-core. Pamięć podręczna Service Worker: pi-v14.
- Naprawiono: w widoku czytania panel audiobooka, pasek „Zastrzeżenie i regulamin” oraz powiadomienie „Nowe funkcje” nie znajdowały się w żadnym landmarku ARIA (axe-core `region`); mają teraz `role="region"`/`role="status"`.

### 11 października 2026 (runda 6)
- Naprawiono: 354 inline handlery (`onclick`, `onchange` itd.) zastąpiono delegowanym dyspozytorem (`data-on-*` + jeden listener, bez eval/Function; dynamiczne argumenty przechodzą przez białą listę funkcji). Zgodność zweryfikowana na 495 elementach (0 różnic). CSP ma teraz `script-src` z 16 skrótami sha256, bez `'unsafe-inline'`.

### 11 października 2026
- Zaktualizowano: prawdziwa misja Artemis 2 nie jest już opisywana jako „zaplanowana”: lot testowy wokół Księżyca, wystartował w kwietniu 2026 r., wodowanie na Pacyfiku 10 kwietnia 2026 r. (załoga Wiseman, Glover, Koch, Hansen). Źródła zweryfikowane 11.10.2026: NBC Palm Springs (10.04.2026), NASA. Fikcyjny tekst powieści nie został zmodyfikowany.
- Naprawiono: kinowe intro można zamknąć z klawiatury (przycisk × jest teraz `<button>`, plus klawisz Escape); czas trwania intra, 18,35 s, pozostaje decyzją artystyczną autora.
- Naprawiono: obrazy książki (serwowane z alexio.tf) mają zamiennik w postaci tekstu alternatywnego w razie braku sieci, zamiast uszkodzonej ikony.
- Naprawiono: zamknięte okna/nakładki nie pozostają już fokusowalne (visibility:hidden); `<footer>`, dekoracyjne elementy `aria-hidden`, brak dodatniego `tabindex`; 0 naruszeń axe-core przy 1280 i 360 px.
- Dodano: politykę CSP (meta) z zadeklarowanymi hostami (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev); pamięć podręczna Service Worker pi-v12 (teraz pi-v13).
- Bez zmian: licznik „czyta teraz” pozostaje symulowany i tak oznaczony; licencja/prawa autorskie nie zostały zmodyfikowane (decyzja autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie po angielsku

„Printre inteligențe” to interaktywna powieść SF (rumuński oryginał, z tłumaczeniami na 7 języków) osnuta wokół misji NASA Artemis 2, opublikowana jako aplikacja internetowa: prolog, rozdziały, epilog, 17 alternatywnych scenariuszy i 108 fikcyjnych recenzji, ze zintegrowanym audiobookiem. Przechowuje preferencje, postęp czytania i teksty użytkownika w localStorage. Łączy się z alexio.tf (obrazy), proxy TTS w Cloudflare Workers, Google Translate (tylko jeśli wybierzesz język spoza 8 dołączonych) i punktem końcowym API AI (tylko dla funkcji generatywnych). Licencja: MIT.

## Audyt

Runda 2 (2026-10-11): żądanie testowe do proxy TTS przy ładowaniu zastąpiono wyraźnym opt-in w panelu głosu; sformułowania „offline / bez telemetrii / działa w całości w przeglądarce” w nagłówku, FAQ, stronie prywatności i podsumowaniu EN zostały doprecyzowane (tekst książki można czytać offline; obrazy, głos online, tłumaczenie i funkcje AI korzystają z usług zewnętrznych); uwagę o fikcji dotyczącą prawdziwych nazwisk członków załogi uzupełniono na stronie (RO i EN). Licencja: MIT.

Audyt: 2026-10-10 — twierdzenia o sieci w tym README zgadzają się z kodem (fetch do `tts-proxy.chiuta.workers.dev` — w tym żądanie testowe przy ładowaniu —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; obrazy z `alexio.tf`). Nagłówek aplikacji mówi „offline-first, no telemetry”, a strona zawiera bezwzględne sformułowania („działa w całości w przeglądarce”, w podsumowaniu angielskim), które nie uwzględniają tych wywołań; licencję ustawiono później jako MIT. Naprawiono dostępność (kontrast we wszystkich motywach, etykiety pól wyboru).
