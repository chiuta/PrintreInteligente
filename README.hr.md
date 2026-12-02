# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilno · **Izvan mreže:** djelomično — tekst knjige, 8 uključenih jezika, pretraga, bilješke i karta grananja rade izvan mreže; internet je potreban za slike s alexio.tf, mrežni glas, prijevod na druge jezike i značajke umjetne inteligencije (vidi „Privatnost i mreža”)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivni znanstvenofantastični roman o misiji Artemis 2, „recenziran od zvijezda i hipercivilizacija”, s ugrađenom zvučnom knjigom.

**Uživo:** https://chiuta.github.io/PrintreInteligente/

![Snimka zaslona](screenshot.png)

## Što je to

„Printre inteligențe” je živa knjiga, objavljena kao web-aplikacija (jedna velika datoteka `index.html`, uz `sw.js`, `robots.txt`, `sitemap.xml` i slike za pretpregled). Roman, inspiriran NASA-inom misijom Artemis 2 (probni let oko Mjeseca, završen 10. travnja 2026.), smješta posadu u posve izmišljen scenarij u kojem ih tehnički kvar prisiljava na hitno spuštanje na Mjesec. Prema stranici, knjiga sadrži Prolog, dva poglavlja, Epilog, 17 alternativnih scenarija grupiranih u 5 obitelji i 108 izmišljenih recenzija u 12 kategorija (književne, filozofske, čitateljske, od budućih umjetnih inteligencija, NHI, hipercivilizacija itd.). Stranica navodi da je riječ o djelu fikcije, nepovezanom s NASA-om ni CSA-om, te da je riječ o suradnji čovjeka i umjetne inteligencije, što je otkriveno u Epilogu.

## Značajke

- Navigacija po odjeljcima (bočni izbornik): knjiga, scenariji, recenzije.
- Ugrađena zvučna knjiga, sa sintezom govora (mrežna usluga ili lokalni glas preglednika), postavkama glasa i reprodukcije.
- Generativne značajke „✨ Tvoja recenzija” i „🚀 Tvoj kraj”, koje pozivaju API umjetne inteligencije preko podesive krajnje točke (`/api/claude`).
- Pretraga, dnevna/noćna tema, način čitanja, neobavezne pozadine i zvučni efekti, napredak čitanja i knjižne oznake.
- Knjiga (Epilog, poglavlja, 17 scenarija i 108 recenzija) postoji na 8 jezika (rumunjski izvornik te engleski, francuski, talijanski, španjolski, portugalski, njemački i mađarski) uključenih u datoteku: jezik se mijenja iz izbornika „Prijevodi” bez ikakvog mrežnog zahtjeva, a pretraga, A4 izvoz, metapodaci stranice i zvučna knjiga prate odabrani jezik. Za ostale jezike iz izbornika (ukupno 62) stranica se prevodi na zahtjev preko Google Translatea.
- Prijevodi uključeni u datoteku izrađeni su uz pomoć umjetne inteligencije i **trebaju provjeru izvornih govornika**; pravne stranice i demo tekstovi ostaju na rumunjskom (prevode se samo njihovi naslovi); pravni sadržaj i medicinski/fiziološki odlomci (podaci o kisiku, doze) također trebaju stručnu provjeru.
- Ploča s tipkovničkim prečacima (otvara se tipkom `?`).
- Pravne stranice u aplikaciji: privatnost/GDPR, kolačići, gumb „Izbriši sve lokalne podatke”.
- PWA: manifest i Service Worker (`sw.js`).

## Karta grananja i prateća aplikacija (v2.1.0)

- **Karta grananja.** U dijalogu stabla priče (🌳) novi odjeljak „Karta grananja” prikazuje cijelu strukturu knjige: zajednički početak (Prolog, poglavlja 1–2), 5 obitelji scenarija (A Južni pol, B Ekvator, C 45° S, D Svemir, E Krajnosti) s njihovih 17 scenarija i zajednički kraj (Epilog). Svaki čvor je gumb koji otvara stranicu ili skače na scenarij unutar nje; otvorene obitelji A–C označene su kao posjećene. **Od 2.2.0** svaki od 17 scenarija dobiva i oznaku ✓ nakon što je ostao u srednjem pojasu zaslona najmanje 3 sekunde (viđeni scenarij, a ne dokaz da je pročitan), tako da se sada mogu označiti i obitelji D i E (unutar Epiloga). Oznake se čuvaju samo u ovom pregledniku, a brišu se opcijom „Izbriši spremljene odabire”. Koristi samo podatke same knjige i lokalni napredak; bez mreže.
- **NOMIA.** Isti dijalog sada ima izričitu poveznicu na **NOMIA**, prateću aplikaciju ovog sveska (protokoli kontakta Čovjek·UI·NHI): https://chiuta.github.io/NOMIA/. Otvara se u novoj kartici samo kad kliknete; NOMIA je fikcija i konceptualni modeli, a ne provjerene činjenice.
- Novi tekstovi sučelja nalaze se na 8 jezika aplikacije; verzije fr/it/es/pt/de/hu izrađene su uz pomoć umjetne inteligencije i nisu provjerene od izvornih govornika. Test: `tests/harta.test.mjs`.

## Korisnički vodič

Prečaci koje prikazuje aplikacija:

- `← →` prethodna / sljedeća stranica; `↑ ↓` pomicanje
- `Esc` zatvara svaki modalni prozor ili ploču
- `/` ili `Ctrl+F` otvara pretragu
- `H` početna; `D` prebacuje dnevnu/noćnu temu
- `A` otvara zvučnu knjigu; `Space` pokreće/pauzira zvučnu knjigu
- `?` prikazuje popis prečaca

Koraci:

1. Čitajte iz bočnog izbornika: Prolog, poglavlja 1-2, scenariji, recenzije, Epilog.
2. Za zvučnu knjigu pritisnite `A` i koristite Reprodukcija/Pauza.
3. Za drugi jezik otvorite izbornik „Prijevodi” i odaberite jezik. 8 jezika uključenih u datoteku radi izvan mreže; ostali koriste Google Translate (vidi odjeljak o mreži).
4. „✨ Tvoja recenzija” i „🚀 Tvoj kraj” šalju vaš tekst API-ju umjetne inteligencije samo kad to učinite (i potvrdite).
5. Lokalni podaci mogu se izbrisati opcijom „🗑️ Izbriši sve lokalne podatke odmah” na stranici o kolačićima/privatnosti.

## Privatnost i mreža

Lokalno (`localStorage`/`sessionStorage`), prema stranici o kolačićima aplikacije: vizualne i zvučne postavke (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` itd.), napredak i knjižne oznake (`pi-progress`, `pi-bookmarks`), vaše vlastite recenzije i krajevi (`pi-reviews`, `pi-endings`, `c108entries`), potvrda pravne obavijesti i `nlSubs` (adrese unesene u obrazac za bilten samo se lokalno spremaju ovim kodom).

Kontaktirani poslužitelji trećih strana:

- `alexio.tf`: ilustrativne slike (traže se pri učitavanju; jedini vanjski zahtjev bez radnje korisnika) i pretpregledi dijeljenja.
- `tts-proxy.chiuta.workers.dev` (Cloudflare Worker prema Azure Neural TTS): **samo ako izričito označite** „Azure Neural mrežni glas” u ploči glasa zvučne knjige (izričit pristanak, isključeno prema zadanim postavkama; postavka se čuva u `pi_azure_tts`); tada se šalje probni zahtjev, a tekst koji se čita odlazi proxyju radi sinteze; bez pristanka koristi se lokalni glas preglednika i pri učitavanju se ovoj usluzi ne šalje nikakav zahtjev.
- `translate.googleapis.com`: samo ako u „Prijevodi” odaberete jezik različit od 8 uključenih u datoteku (ro, en, fr, it, es, pt, de, hu); tekst stranice šalje se Google Translateu.
- API umjetne inteligencije preko `/api/claude` (proxy `claude-proxy.worker.js` u repozitoriju, prema API-ju Anthropic): samo ako koristite „Tvoja recenzija” / „Tvoj kraj”.
- Google Fonts: provjereno u reviziji (2026-10-10) — nema zahtjeva prema `fonts.googleapis.com` / `fonts.gstatic.com`; stranica o privatnosti ih spominje samo uvjetno.
- Obrazac „Sljedeća priča” (bilten): adresa e-pošte sprema se samo lokalno, u `localStorage` (`nlSubs`); nigdje se ne šalje i nitko neće primati obavijesti na temelju nje, iako poruka potvrde kaže „Javit ću ti kad se pojavi nešto novo”.

Stranica smještena na GitHub Pagesu nema rutu `/api/claude`, pa generativne značajke ondje vjerojatno ne odgovaraju osim ako je `window.PI_API_ENDPOINT` podešen.

## Odricanje od odgovornosti

Fikcija / spekulacija: roman, scenariji i 108 recenzija djela su fikcije; recenzije su izmišljene, a vrijednosti „aktivnih čitatelja” simulirane su (na stranici označene „~simulirano”). Priča koristi stvarna imena članova posade Artemisa 2 (Koch, Wiseman, Glover, Hansen) kao likove u posve imaginarnom scenariju; nije povezana s NASA-om, CSA-om, ESA-om ni s posadom. Tekstove generirane preko „Tvoja recenzija” / „Tvoj kraj” proizvodi model umjetne inteligencije i mogu sadržavati pogreške.

## Lokalna upotreba / izvan mreže

Preuzmite repozitorij i otvorite `index.html`: tekst knjige uključen je u datoteku i može se čitati bez interneta. Internet je potreban za: zvučnu knjigu s mrežnim glasom (neobavezno; inače lokalni glas), prijevode na jezike osim 8 uključenih, generativne značajke i slike s alexio.tf. Service Worker se registrira na putanji `/sw.js` i radi samo preko http(s), ne iz lokalne datoteke.

## Licencija

MIT — vidi datoteku [LICENSE](LICENSE). Autorska prava zadržana su; kod i tekst knjige smiju se upotrebljavati, kopirati, mijenjati i ponovno distribuirati uz zadržavanje obavijesti o licenciji.

## Nove značajke (v1.1.0)

- **Knjižne oznake i bilješke uz odlomke** (gumb 📝 u gornjoj traci): odaberete ulomak sa stranice (knjiga, scenariji, recenzije) i dodate bilješku; čuva se samo u pregledniku (FFF.store), „Idi na ulomak” vodi na dotičnu stranicu i odlomak, bilješke se mogu brisati i izvesti kao Markdown. Odvojene su od postojećih knjižnih oznaka (`pi-bookmarks`), koje ostaju nepromijenjene.
- **Sigurnosna kopija .fff.json** preko oznake „Transparentnost” (klik na `v 1.1.0 · 2026-10-14` u „Uvjeti i privatnost”): izvozi/uvozi (neobavezno šifrirano lozinkom) napredak, knjižne oznake, bilješke i vaše vlastite recenzije; prikazuje pohranjene ključeve i prijavljenu mrežu.
- Zajednički komplet (core, label, bundle). Postojeća pretraga (Ctrl+K), zvučna knjiga i prijevod nisu mijenjani. Predmemorija Service Workera: pi-v15.
- Novi tekstovi su na ro, en, fr, it, es, pt, hu, de; prijevodi fr/it/es/pt/hu/de su automatski i nisu provjereni od izvornih govornika.
- Testovi: `tests/fff-r8.test.mjs` (mreža blokirana; slike s alexio.tf, koje su se i prije tražile, isključene su iz brojanja; 1280 i 360 px, axe 0 povreda s otvorenim dijalogom).

## Povijest / Popis promjena

Cjeloviti popis promjena: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (prethodna: v2.0.0)
- 2.2.0 (2026-10-27, prethodna: v2.1.0): karta grananja sada označava 17 scenarija (te obitelji D i E) kao viđene nakon ≥3 s na zaslonu; novi test `tests/scenarii-vazute.test.mjs`.
- Novo: „Karta grananja” (5 obitelji, 17 scenarija, zajednički početak/kraj) u stablu priče; izričita poveznica na prateću aplikaciju NOMIA; bilješke o statusu/radu izvan mreže. Predmemorija Service Workera: pi-v24.

### 2.0.0 — 2026-10-26
- Put čitatelja: scenarij odabran u 2. poglavlju sprema se lokalno, stablo priče (🌳) prikazuje posjećene grane i povijest odabira, a odabrani put može se izvesti kao samostalna epizoda (HTML/TXT) iz neizmijenjenog teksta knjige.

### 1.2.9 — 2026-10-23

- Izvorni dijalozi `confirm()` zamijenjeni su pristupačnim, prevedenim `FFF.dialog` (komplet 1.2.0); ponašanje nepromijenjeno.
- Ključevi lokalne pohrane sada koriste prefiks `printreinteligente.` (`FFF.store.migrate` pri pokretanju, prije svakog čitanja): postojeći podaci čuvaju se automatski, a stare sigurnosne kopije `.fff.json` i dalje se mogu uvesti.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta; ciljevi dodira i veličina teksta ispravljeni.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga

### 1.2.5 — 2026-10-22
- Pohrana: generički ključevi localStorage (pozadina, način Mjeseca, način čitanja, zvučni efekti, glasovi, recenzija od 108 riječi, bilten) sada nose jedinstveni prefiks `printreinteligente.`; postojeće vrijednosti automatski se migriraju sa starih ključeva.
- Pristupačnost: polje za pretragu ima pristupačan naziv; fokus tipkovnice vidljiv je u ploči pretrage i u polju pretrage bočnog izbornika.
- Blokirajuće poruke `alert()` zamijenjene su nemodalnim prevedenim obavijestima (role=status).

### 1.2.4 — 2026-10-22
- Posljednji nizovi sučelja koji su se na ostalim jezicima još prikazivali na rumunjskom sada su prevedeni: potpuno kazalo scenarija, završni prijenos sa završnim citatom i napomenom o podršci te nastavak „slika zahtijeva internetsku vezu” u opisima slika. Sam roman i recenzije namjerno ostaju onakvi kakvi su prevedeni.

### 1.2.3 — 2026-10-22
- Naslov stranice, naslovi društvenih kartica i opisi slika sada slijede jezik sučelja (ulomak romana u opisu ostaje na rumunjskom, kao izvorni tekst).

### 1.2.2 — 2026-10-19
- Cjelokupni narativni tekst (Epilog, poglavlja, scenariji i 108 recenzija: 115 stranica) dostupan je u 7 prijevoda uz rumunjski izvornik (en, fr, it, es, pt, de, hu), bez povratka na rumunjski; pretraga, A4 izvoz, metapodaci stranice i zvučna knjiga koriste odabrani jezik. Pravni/demo tekstovi ostaju na rumunjskom. SW predmemorija pi-v18.

### 1.1.0 — 2026-10-14
- Novo: knjižne oznake i bilješke uz odlomke s izvozom u Markdown; sigurnosna kopija .fff.json i oznaka transparentnosti (zajednički komplet). SW predmemorija pi-v15.

### 1.0.0 — 2026-10-12
- Verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (prozor „Uvjeti i privatnost”).

### 11. listopada 2026. (7. krug)
- Ispravljeno: sažete skupine u bočnom izborniku (KNJIGA, SCENARIJI, RADNJE itd.) skrivale su poveznice samo vizualno (`max-height:0`); ostajale su u redoslijedu tipke Tab i ispod susjednih elemenata (stvarni klik presretale su naslovi skupina). Sada su sažete skupine `visibility:hidden` (s prijelazom), pa se više ne mogu fokusirati niti ih čitači zaslona čitaju. Provjereno: stvaran klik na „Prolog” nakon otvaranja skupine, 0 povreda axe-corea.
- Ispravljeno: u prikazu čitanja ploča zvučne knjige, traka „Odricanje i uvjeti” i obavijest „Nove značajke” nisu bili ni u jednom ARIA orijentiru (axe-core `region`); sada imaju `role="region"`/`role="status"`.

### 11. listopada 2026. (6. krug)
- Ispravljeno: 354 umetnuta rukovatelja (`onclick`, `onchange` itd.) zamijenjena su delegiranim dispečerom (`data-on-*` + jedan slušatelj, bez eval/Function; dinamički argumenti prolaze kroz popis dopuštenih funkcija). Paritet provjeren na 495 elemenata (0 razlika). CSP sada ima `script-src` s 16 sha256 sažetaka, bez `'unsafe-inline'`.

### 11. listopada 2026.
- Ažurirano: stvarna misija Artemis 2 više se ne opisuje kao „zakazana”: probni let oko Mjeseca, lansiran u travnju 2026., spuštanje u Tihi ocean 10. travnja 2026. (posada Wiseman, Glover, Koch, Hansen). Izvori provjereni 11. 10. 2026.: NBC Palm Springs (10. 4. 2026.), NASA. Izmišljeni tekst romana nije mijenjan.
- Ispravljeno: kinematografski uvod može se zatvoriti tipkovnicom (gumb × sada je `<button>`, plus tipka Escape); trajanje uvoda od 18,35 s ostaje umjetnička odluka autora.
- Ispravljeno: slike knjige (poslužene s alexio.tf) imaju zamjenu alternativnim tekstom kad nema mreže, umjesto pokvarene ikone.
- Ispravljeno: zatvoreni prozori/prekrivači više ne ostaju fokusabilni (visibility:hidden); `<footer>`, ukrasni elementi `aria-hidden`, bez pozitivnog `tabindex`; 0 povreda axe-corea pri 1280 i 360 px.
- Dodano: CSP politika (meta) s prijavljenim poslužiteljima (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev); predmemorija Service Workera pi-v12 (sada pi-v13).
- Nepromijenjeno: brojač „čita se sada” ostaje simuliran i tako označen; licencija/autorska prava nisu mijenjani (odluka autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

„Printre inteligențe” je interaktivni znanstvenofantastični roman (rumunjski izvornik, s prijevodima na 7 jezika) izgrađen oko NASA-ine misije Artemis 2, objavljen kao web-aplikacija: prolog, poglavlja, epilog, 17 alternativnih scenarija i 108 izmišljenih recenzija, s ugrađenom zvučnom knjigom. Postavke, napredak čitanja i korisničke tekstove sprema u localStorage. Kontaktira alexio.tf (slike), TTS proxy na Cloudflare Workersu, Google Translate (samo ako odaberete jezik izvan 8 uključenih) i krajnju točku API-ja umjetne inteligencije (samo za generativne značajke). Licencija: MIT.

## Revizija

2. krug (2026-10-11): probni zahtjev TTS proxyju pri učitavanju zamijenjen je izričitim pristankom u ploči glasa; formulacije „izvan mreže / bez telemetrije / radi u cijelosti u pregledniku” u zaglavlju, čestim pitanjima, stranici o privatnosti i sažetku na engleskom preciznije su oblikovane (tekst knjige može se čitati izvan mreže; slike, mrežni glas, prijevod i značajke umjetne inteligencije koriste vanjske usluge); napomena o fikciji o stvarnim imenima članova posade dopunjena je na stranici (RO i EN). Licencija: MIT.

Revizija: 2026-10-10 — mrežne tvrdnje u ovom README-u odgovaraju kodu (fetch prema `tts-proxy.chiuta.workers.dev` — uključujući probni zahtjev pri učitavanju —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; slike s `alexio.tf`). Zaglavlje aplikacije kaže „offline-first, bez telemetrije”, a stranica sadrži apsolutne formulacije („radi u cijelosti u pregledniku”, u sažetku na engleskom) koje ne uzimaju u obzir te pozive; licencija je naknadno određena kao MIT. Pristupačnost ispravljena (kontrast u svim temama, oznake na poljima za odabir).
