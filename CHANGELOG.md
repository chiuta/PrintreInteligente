# Jurnal de modificări — Printre inteligențe

## 2.4.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Actualizare sigură: dacă pagina nu se descarcă la instalarea versiunii noi, instalarea eșuează și rămân versiunea veche și cache-ul ei (înainte, bara „versiune nouă” apărea oricum, iar „Actualizează” fără conexiune lăsa pagina de eroare a browserului).

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-19

- Fundalul animat: cu «mișcare redusă» activată în sistem (`prefers-reduced-motion`), `BGFX.setMode('off')` rula înaintea lui `BGFX.init()` (introul cinematic amână inițializarea), iar bucla de desen citea un context nul și arunca `Cannot read properties of null (reading 'clearRect')` la fiecare cadru până la pornirea efectelor; bucla nu mai desenează cât timp canvas-ul nu e inițializat, iar `init()` o repornește (constatat de bateria adversarială din 19 noiembrie 2026; verificat înainte/după cu mișcare redusă emulată în Chromium: erorile de pagină dispar)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.1 — 2026-11-02

Actualizare surse (verificate la 2026-11-02). Fără schimbări de logică.

- Termeni, Impressum/Informații legale și pagina de termeni scurți: platforma europeană ODR (`ec.europa.eu/consumers/odr`) a fost închisă la 20 iulie 2025 (Regulamentul (UE) 2024/3228); linkul către ea a fost înlocuit cu mențiunea închiderii și trimiterea la entitățile SAL / ANPC.
- `claude-proxy.worker.js`: comentariul despre cheia API trimite acum la platform.claude.com (fostul console.anthropic.com). Modelul `claude-sonnet-5-5` este activ; `claude-sonnet-4-20250514` e retras din 15.06.2026 (rămâne în lista permisă a workerului, neschimbată).

## 2.2.0 — 2026-10-27

Anterior: v2.1.0. Recenzie 2 (2026-10-27).

- Harta ramificațiilor: cele 17 scenarii (`sub-a1`…`sub-e2`) se marchează cu ✓ după ce au stat ≥3 s în banda centrală a ecranului (`IntersectionObserver`, fără rețea). Familiile D și E (din Epilog), care nu puteau fi marcate, devin „parcurse” prin acest mecanism. Marcajul înseamnă „văzut pe ecran”, nu „citit” (nota din aplicație spune asta). Stare nouă `sub` în cheia locală existentă `printreinteligente.cale`, validată strict (chei `sub-[a-e]\d`, valori pozitive); „Șterge alegerile salvate” o curăță.
- Text nou în 8 limbi (fr/it/es/pt/de/hu asistate de AI, neverificate de vorbitori nativi). Hash-ul CSP al scriptului `pi-cale` recalculat.
- Test nou `tests/scenarii-vazute.test.mjs` (trecere rapidă nu marchează, ≥3 s marchează, persistență, date ostile/corupte, ștergere).
- README: EN/RO actualizate; la fr/it/es/pt/de/hu doar versiunea aliniată.

Nu s-a implementat: traduceri verificate natural; README fr/it/es/pt/de/hu cu conținut nou (doar versiunea).

## 2.1.0 — 2026-10-27

Anterior: v2.0.0. Recenzie 2026-10-27.

- Nou: „Harta ramificațiilor” în dialogul „Arborele poveștii” (🌳): începutul comun, cele 5 familii de scenarii (A–E) cu cele 17 scenarii și finalul comun; fiecare nod deschide pagina sau sare la scenariu; familiile A–C parcurse sunt marcate. Fără rețea.
- Nou: legătură explicită spre aplicația-companion NOMIA (https://chiuta.github.io/NOMIA/), deschisă într-o filă nouă doar la clic, cu mențiunea că e ficțiune și modele conceptuale.
- Texte noi în cele 8 limbi (fr/it/es/pt/de/hu asistate de AI, neverificate de vorbitori nativi).
- README (EN/RO): „Stare: stabil”, „Offline: parțial” cu explicația; test nou `tests/harta.test.mjs`.
- Tehnic: hash-ul CSP al scriptului `pi-cale` recalculat; cache Service Worker pi-v24; versiunea în `app.json`, `fff-info`, subsol.

Nu s-a implementat: harta nu urmărește vizitarea fiecărui sub-scenariu (progresul existent se păstrează doar pe pagini: A, B, C, Epilog), deci familiile D și E nu pot fi marcate ca parcurse; celelalte șase README-uri lingvistice nu au fost actualizate.
