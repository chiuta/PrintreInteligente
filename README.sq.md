# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësimi i fundit:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** pjesërisht — teksti i librit, 8 gjuhët e përfshira, kërkimi, shënimet dhe harta e degëve punojnë offline; interneti nevojitet për imazhet nga alexio.tf, zërin online, përkthimin në gjuhë të tjera dhe funksionet e IA-së (shih “Privatësia dhe rrjeti”)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një roman SF interaktiv për misionin Artemis 2, “i recensuar nga yjet dhe hiperqytetërimet”, me audiolibër të integruar.

**Drejtpërdrejt:** https://chiuta.github.io/PrintreInteligente/

![Pamje ekrani](screenshot.png)

## Çfarë është

“Printre inteligențe” është një libër i gjallë, i botuar si aplikacion uebi (një skedar i madh `index.html`, plus `sw.js`, `robots.txt`, `sitemap.xml` dhe imazhe pamjeje paraprake). Romani, i frymëzuar nga misioni Artemis 2 i NASA-s (një fluturim provë hënor, i përfunduar më 10 prill 2026), e vendos ekuipazhin në një skenar tërësisht fiktiv, ku një defekt teknik i detyron të bëjnë një ulje emergjente në Hënë. Sipas faqes, libri përmban një Prolog, dy kapituj, një Epilog, 17 skenarë alternativë të grupuar në 5 familje dhe 108 recensione fiktive në 12 kategori (letrare, filozofike, të lexuesve, nga IA-të e së ardhmes, NHI, hiperqytetërime etj.). Faqja deklaron se është vepër fiksioni, pa lidhje me NASA-n ose CSA-n, dhe se është një bashkëpunim njeri–IA, i zbuluar në Epilog.

## Veçoritë

- Navigim sipas seksioneve (menuja anësore): libri, skenarët, recensionet.
- Audiolibër i integruar, me sintezë të të folurit (shërbim online ose zëri lokal i shfletuesit), cilësime të zërit dhe të luajtjes.
- Funksione gjeneruese “✨ Recensioni yt” dhe “🚀 Fundi yt”, që thërrasin një API të IA-së përmes një pike fundore të konfigurueshme (`/api/claude`).
- Kërkim, temë ditore/natën, mënyra e leximit, sfonde dhe efekte zanore opsionale, ecuria e leximit dhe faqeshënuesit.
- Libri (Epilogu, kapitujt, 17 skenarët dhe 108 recensionet) ekziston në 8 gjuhë (origjinali rumun plus anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht) të përfshira në skedar: gjuha ndërrohet nga menuja “Përkthime” pa asnjë kërkesë rrjeti, ndërsa kërkimi, eksporti A4, metadatat e faqes dhe audiolibri ndjekin gjuhën e zgjedhur. Për gjuhët e tjera të menusë (62 gjithsej) faqja përkthehet sipas kërkesës përmes Google Translate.
- Përkthimet e përfshira në skedar janë bërë me ndihmën e IA-së dhe **kanë nevojë për rishikim nga folës amtarë**; faqet ligjore dhe tekstet demonstruese mbeten në rumanisht (përkthehen vetëm titujt e tyre); përmbajtja ligjore dhe pjesët mjekësore/fiziologjike (shifrat e oksigjenit, dozat) kanë gjithashtu nevojë për rishikim nga specialistë.
- Panel shkurtoresh të tastierës (hapet me `?`).
- Faqe ligjore të brendshme: privatësia/GDPR, cookies, një buton “Fshi të gjitha të dhënat lokale”.
- PWA: manifest dhe Service Worker (`sw.js`).

## Harta e degëve dhe aplikacioni shoqërues (v2.1.0)

- **Harta e degëve.** Në dritaren e pemës së tregimit (🌳) një seksion i ri “Harta e degëve” paraqet gjithë strukturën e librit: fillimin e përbashkët (Prologu, Kapitujt 1–2), 5 familjet e skenarëve (A Poli Jugor, B Ekuatori, C 45°N, D Hapësira, E Ekstremet) me 17 skenarët e tyre, dhe fundin e përbashkët (Epilogu). Çdo nyje është buton që hap faqen ose kalon te skenari brenda saj; familjet A–C që i keni hapur shënohen si të vizituara. **Që nga 2.2.0** secili nga 17 skenarët merr gjithashtu një ✓ pasi të ketë qëndruar në brezin e mesëm të ekranit për të paktën 3 sekonda (një skenar i parë, jo provë se është lexuar), kështu që tani mund të shënohen edhe familjet D dhe E (brenda Epilogut). Shënimet ruhen vetëm në këtë shfletues dhe fshihen me “Fshi zgjedhjet e ruajtura”. Përdor vetëm të dhënat e vetë librit dhe ecurinë lokale; pa rrjet.
- **NOMIA.** E njëjta dritare tani ka një lidhje të qartë me **NOMIA**, aplikacionin shoqërues të këtij vëllimi (protokolle kontakti Njeri·IA·NHI): https://chiuta.github.io/NOMIA/. Hapet në një skedë të re vetëm kur klikoni; NOMIA është fiksion dhe modele konceptuale, jo fakte të verifikuara.
- Tekstet e reja të ndërfaqes janë në 8 gjuhët e aplikacionit; versionet fr/it/es/pt/de/hu janë bërë me ndihmën e IA-së dhe nuk janë verifikuar nga folës amtarë. Testi: `tests/harta.test.mjs`.

## Udhëzues i përdoruesit

Shkurtoret e shfaqura nga aplikacioni:

- `← →` faqja e mëparshme / e radhës; `↑ ↓` rrëshqitje
- `Esc` mbyll çdo dritare modale ose panel
- `/` ose `Ctrl+F` hap kërkimin
- `H` ballina; `D` ndërron temën ditore/natën
- `A` hap audiolibrin; `Space` luaj/pauzë e audiolibrit
- `?` shfaq listën e shkurtoreve

Hapat:

1. Lexoni nga menuja anësore: Prologu, Kapitujt 1-2, skenarët, recensionet, Epilogu.
2. Për audiolibrin shtypni `A` dhe përdorni Luaj/Pauzë.
3. Për një gjuhë tjetër hapni menunë “Përkthime” dhe zgjidhni gjuhën. 8 gjuhët e përfshira në skedar punojnë offline; të tjerat përdorin Google Translate (shih seksionin për rrjetin).
4. “✨ Recensioni yt” dhe “🚀 Fundi yt” e dërgojnë tekstin tuaj te një API e IA-së vetëm kur ju veproni (dhe konfirmoni).
5. Të dhënat lokale mund të fshihen me “🗑️ Fshi tani të gjitha të dhënat lokale” nga faqja e cookies/privatësisë.

## Privatësia dhe rrjeti

Lokalisht (`localStorage`/`sessionStorage`), sipas faqes së cookies të aplikacionit: preferencat pamore dhe zanore (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` etj.), ecuria dhe faqeshënuesit (`pi-progress`, `pi-bookmarks`), recensionet dhe fundet tuaja (`pi-reviews`, `pi-endings`, `c108entries`), konfirmimi i banerit ligjor dhe `nlSubs` (adresat e futura në formularin e buletinit ruhen vetëm lokalisht nga ky kod).

Hostet e palëve të treta që kontaktohen:

- `alexio.tf`: imazhe ilustruese (kërkohen gjatë ngarkimit; e vetmja kërkesë e jashtme pa veprim të përdoruesit) dhe pamje paraprake të ndarjes.
- `tts-proxy.chiuta.workers.dev` (Cloudflare Worker drejt Azure Neural TTS): **vetëm nëse shënoni shprehimisht** “Zëri online Azure Neural” te paneli i zërit të audiolibrit (opt-in, i çaktivizuar si parazgjedhje; preferenca ruhet te `pi_azure_tts`); atëherë bëhet një kërkesë provë dhe teksti që lexohet shkon te proxy për sintezë; pa opt-in përdoret zëri lokal i shfletuesit dhe gjatë ngarkimit nuk dërgohet asnjë kërkesë te ky shërbim.
- `translate.googleapis.com`: vetëm nëse nga “Përkthime” zgjidhni një gjuhë tjetër nga 8 të përfshirat në skedar (ro, en, fr, it, es, pt, de, hu); teksti i faqes dërgohet te Google Translate.
- Një API e IA-së përmes `/api/claude` (proxy `claude-proxy.worker.js` në depo, drejt API-t të Anthropic): vetëm nëse përdorni “Recensioni yt” / “Fundi yt”.
- Google Fonts: verifikuar në auditim (2026-10-10) — nuk ka kërkesë te `fonts.googleapis.com` / `fonts.gstatic.com`; faqja e privatësisë i përmend vetëm kushtimisht.
- Formulari “Tregimi i radhës” (buletini): adresa e e-mailit ruhet vetëm lokalisht, në `localStorage` (`nlSubs`); nuk dërgohet askund dhe askush nuk do të marrë njoftime mbi bazën e saj, megjithëse mesazhi i konfirmimit thotë “Do të të njoftoj kur të shfaqet diçka e re”.

Faqja e strehuar në GitHub Pages nuk ka rrugën `/api/claude`, prandaj funksionet gjeneruese ndoshta nuk përgjigjen atje, përveç nëse është konfiguruar `window.PI_API_ENDPOINT`.

## Shfajësim

Fiksion / spekulim: romani, skenarët dhe 108 recensionet janë vepra fiksioni; recensionet janë fiktive, dhe vlerat e “lexuesve aktivë” janë të simuluara (shënuar “~simulated” në faqe). Tregimi përdor emrat e vërtetë të anëtarëve të ekuipazhit të Artemis 2 (Koch, Wiseman, Glover, Hansen) si personazhe në një skenar tërësisht imagjinar; nuk ka lidhje me NASA-n, CSA-n, ESA-n ose ekuipazhin. Tekstet e gjeneruara përmes “Recensioni yt” / “Fundi yt” prodhohen nga një model IA dhe mund të përmbajnë gabime.

## Përdorimi lokal / offline

Shkarkoni depon dhe hapni `index.html`: teksti i librit është i përfshirë në skedar dhe mund të lexohet pa internet. Interneti nevojitet për: audiolibrin me zë online (opsional; përndryshe zëri lokal), përkthimet në gjuhë të tjera nga 8 të përfshirat, funksionet gjeneruese dhe imazhet nga alexio.tf. Service Worker regjistrohet në shtegun `/sw.js` dhe punon vetëm mbi http(s), jo nga një skedar lokal.

## Licenca

MIT — shihni skedarin [LICENSE](LICENSE). E drejta e autorit ruhet; kodi dhe teksti i librit mund të përdoren, kopjohen, modifikohen dhe rishpërndahen duke ruajtur njoftimin e licencës.

## Veçori të reja (v1.1.0)

- **Faqeshënues dhe shënime mbi pjesë** (butoni 📝 në shiritin e sipërm): zgjidhni një fragment nga një faqe (libri, skenarët, recensionet), shtoni një shënim; ruhet vetëm në shfletues (FFF.store), “Shko te fragmenti” ju çon te faqja dhe paragrafi përkatës, shënimet mund të fshihen dhe të eksportohen si Markdown. Ato janë të ndara nga faqeshënuesit ekzistues (`pi-bookmarks`), që mbeten të pandryshuar.
- **Kopje rezervë .fff.json** përmes etiketës “Transparenca” (klikoni te `v 1.1.0 · 2026-10-14` në “Kushtet dhe privatësia”): eksporton/importon (opsionalisht e enkriptuar me fjalëkalim) ecurinë, faqeshënuesit, shënimet dhe recensionet tuaja; tregon çelësat e ruajtur dhe rrjetin e deklaruar.
- Paketë e përbashkët (core, label, bundle). Kërkimi ekzistues (Ctrl+K), audiolibri dhe përkthimi nuk u modifikuan. Cache i Service Worker: pi-v15.
- Tekstet e reja janë në ro, en, fr, it, es, pt, hu, de; përkthimet fr/it/es/pt/hu/de janë automatike dhe nuk janë verifikuar nga folës amtarë.
- Teste: `tests/fff-r8.test.mjs` (rrjeti i bllokuar; imazhet nga alexio.tf, të kërkuara edhe më parë, përjashtohen nga numërimi; 1280 dhe 360 px, axe 0 shkelje me dialogun të hapur).

## Historiku / Regjistri i ndryshimeve

Regjistri i plotë i ndryshimeve: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (e mëparshme: v2.0.0)
- 2.2.0 (2026-10-27, e mëparshme: v2.1.0): harta e degëve tani i shënon 17 skenarët (dhe familjet D dhe E) si të parë pas ≥3 s në ekran; test i ri `tests/scenarii-vazute.test.mjs`.
- E re: “Harta e degëve” (5 familje, 17 skenarë, fillim/fund i përbashkët) në pemën e tregimit; lidhje e qartë me aplikacionin shoqërues NOMIA; shënime për statusin/offline. Cache i Service Worker: pi-v24.

### 2.0.0 — 2026-10-26
- Rruga e lexuesit: skenari i zgjedhur në Kapitullin 2 ruhet lokalisht, pema e tregimit (🌳) tregon degët e vizituara dhe historikun e zgjedhjeve, dhe rruga e zgjedhur mund të eksportohet si episod i pavarur (HTML/TXT) nga teksti i pandryshuar i librit.

### 1.2.9 — 2026-10-23

- Dialogët native `confirm()` u zëvendësuan me `FFF.dialog` të aksesueshëm e të përkthyer (kit 1.2.0); sjellja e pandryshuar.
- Çelësat e ruajtjes lokale tani kanë parashtesën `printreinteligente.` (`FFF.store.migrate` në nisje, para çdo leximi): të dhënat ekzistuese ruhen automatikisht, dhe kopjet e vjetra rezervë `.fff.json` mund të importohen ende.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.5 — 2026-10-22
- Ruajtja: çelësat e përgjithshëm të localStorage (sfondi, modaliteti Hëna, modaliteti i leximit, efektet zanore, zërat, recensioni 108 fjalë, buletini) tani mbajnë parashtesën unike `printreinteligente.`; vlerat ekzistuese migrohen automatikisht nga çelësat e vjetër.
- Aksesueshmëria: fusha e kërkimit ka emër të aksesueshëm; fokusi i tastierës është i dukshëm në panelin e kërkimit dhe në fushën e kërkimit të shiritit anësor.
- Mesazhet bllokuese `alert()` u zëvendësuan me njoftime jo-modale të përkthyera (role=status).

### 1.2.4 — 2026-10-22
- Vargjet e fundit të ndërfaqes që ende shfaqeshin në rumanisht në gjuhët e tjera tani janë përkthyer: indeksi i plotë i skenarëve, transmetimi përfundimtar me citatin mbyllës dhe shënimin e mbështetjes, dhe prapashtesa “imazhi kërkon lidhje interneti” te përshkrimet e figurave. Vetë romani dhe recensionet qëllimisht mbeten ashtu siç u përkthyen.

### 1.2.3 — 2026-10-22
- Titulli i faqes, titujt e kartave sociale dhe përshkrimet e imazheve tani ndjekin gjuhën e ndërfaqes (fragmenti i romanit në përshkrim mbetet në rumanisht, si tekst burimor).

### 1.2.2 — 2026-10-19
- I gjithë teksti narrativ (Epilogu, kapitujt, skenarët dhe 108 recensionet: 115 faqe) është i disponueshëm në 7 përkthime përveç origjinalit rumun (en, fr, it, es, pt, de, hu), pa rikthim te rumanishtja; kërkimi, eksporti A4, metadatat e faqes dhe audiolibri përdorin gjuhën e zgjedhur. Tekstet ligjore/demonstruese mbeten në rumanisht. Cache SW pi-v18.

### 1.1.0 — 2026-10-14
- E re: faqeshënues dhe shënime mbi pjesë me eksport Markdown; kopje rezervë .fff.json dhe etiketa e transparencës (paketë e përbashkët). Cache SW pi-v15.

### 1.0.0 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (dritarja “Kushtet dhe privatësia”).

### 11 tetor 2026 (raundi 7)
- Rregulluar: grupet e palosura në menunë anësore (LIBRI, SKENARËT, VEPRIMET etj.) i fshihnin lidhjet vetëm vizualisht (`max-height:0`); ato mbeteshin në radhën e Tab dhe nën elementët fqinjë (një klik i vërtetë ndërpritej nga titujt e grupeve). Tani grupet e palosura kanë `visibility:hidden` (me tranzicion), kështu që nuk mund të fokusohen më dhe nuk lexohen nga lexuesit e ekranit. Verifikuar: një klik i vërtetë te “Prologu” pas hapjes së grupit, 0 shkelje axe-core. Cache i Service Worker: pi-v14.
- Rregulluar: në pamjen e leximit, paneli i audiolibrit, shiriti “Shfajësim dhe kushte” dhe njoftimi “Veçori të reja” nuk ishin në asnjë landmark ARIA (axe-core `region`); tani kanë `role="region"`/`role="status"`.

### 11 tetor 2026 (raundi 6)
- Rregulluar: 354 trajtuesit inline (`onclick`, `onchange` etj.) u zëvendësuan me një dispeçer të deleguar (`data-on-*` + një dëgjues i vetëm, pa eval/Function; argumentet dinamike kalojnë përmes një liste të bardhë funksionesh). Barazia u verifikua në 495 elemente (0 dallime). CSP tani ka `script-src` me 16 hashe sha256, pa `'unsafe-inline'`.

### 11 tetor 2026
- Përditësuar: misioni real Artemis 2 nuk përshkruhet më si “i planifikuar”: fluturim provë rreth Hënës, nisur në prill 2026, ujëzim në Paqësor më 10 prill 2026 (ekuipazhi Wiseman, Glover, Koch, Hansen). Burimet u verifikuan më 11.10.2026: NBC Palm Springs (10.04.2026), NASA. Teksti fiktiv i romanit nuk u modifikua.
- Rregulluar: hyrja kinematografike mund të mbyllet nga tastiera (butoni × tani është `<button>`, plus tasti Escape); kohëzgjatja 18,35 s e hyrjes mbetet vendim artistik i autorit.
- Rregulluar: imazhet e librit (shërbyer nga alexio.tf) kanë një zëvendësim me tekstin alternativ kur mungon rrjeti, në vend të ikonës së thyer.
- Rregulluar: dritaret/mbivendosjet e mbyllura nuk mbeten më të fokusueshme (visibility:hidden); `<footer>`, elemente dekorative `aria-hidden`, pa `tabindex` pozitiv; 0 shkelje axe-core në 1280 dhe 360 px.
- Shtuar: politikë CSP (meta) me hostet e deklaruar (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev); cache i Service Worker pi-v12 (tani pi-v13).
- Pa ndryshim: numëruesi “po lexohet tani” mbetet i simuluar dhe i etiketuar si i tillë; licenca/e drejta e autorit nuk u modifikua (vendim i autorit).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje në anglisht

“Printre inteligențe” është një roman SF interaktiv (origjinal rumun, me përkthime në 7 gjuhë) i ndërtuar rreth misionit Artemis 2 të NASA-s, i botuar si aplikacion uebi: prolog, kapituj, epilog, 17 skenarë alternativë dhe 108 recensione fiktive, me audiolibër të integruar. Ruan preferencat, ecurinë e leximit dhe tekstet e përdoruesit në localStorage. Kontakton alexio.tf (imazhe), një proxy TTS në Cloudflare Workers, Google Translate (vetëm nëse zgjidhni një gjuhë jashtë 8 të përfshirave) dhe një pikë fundore API të IA-së (vetëm për funksionet gjeneruese). Licenca: MIT.

## Auditim

Raundi 2 (2026-10-11): kërkesa provë te proxy TTS gjatë ngarkimit u zëvendësua me një opt-in të shprehur te paneli i zërit; formulimet “offline / pa telemetri / punon tërësisht në shfletues” në kokë, FAQ, faqen e privatësisë dhe përmbledhjen EN u bënë më të sakta (teksti i librit mund të lexohet offline; imazhet, zëri online, përkthimi dhe funksionet e IA-së përdorin shërbime të jashtme); shënimi i fiksionit për emrat e vërtetë të anëtarëve të ekuipazhit u plotësua në faqe (RO dhe EN). Licenca: MIT.

Auditim: 2026-10-10 — pohimet për rrjetin në këtë README përputhen me kodin (fetch te `tts-proxy.chiuta.workers.dev` — përfshirë një kërkesë provë gjatë ngarkimit —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; imazhe nga `alexio.tf`). Koka e aplikacionit thotë “offline-first, no telemetry”, dhe faqja përmban formulime absolute (“punon tërësisht në shfletues”, në përmbledhjen angleze) që nuk i marrin parasysh këto thirrje; licenca u vendos më vonë si MIT. Aksesueshmëria u rregullua (kontrasti në të gjitha temat, etiketa te fushat e zgjedhjes).
