# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** čiastočne — text knihy, 8 zahrnutých jazykov, vyhľadávanie, poznámky a mapa vetiev fungujú offline; internet je potrebný na obrázky z alexio.tf, online hlas, preklad do iných jazykov a funkcie AI (pozri „Súkromie a sieť“)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktívny sci-fi román o misii Artemis 2, „zrecenzovaný hviezdami a hypercivilizáciami“, s integrovanou audiokničkou.

**Naživo:** https://chiuta.github.io/PrintreInteligente/

![Snímka obrazovky](screenshot.png)

## Čo to je

„Printre inteligențe“ je živá kniha vydaná ako webová aplikácia (jeden veľký súbor `index.html` plus `sw.js`, `robots.txt`, `sitemap.xml` a náhľadové obrázky). Román, inšpirovaný misiou NASA Artemis 2 (testovací let okolo Mesiaca, ukončený 10. apríla 2026), stavia posádku do celkom fiktívneho scenára, v ktorom ju technická porucha prinúti k núdzovému pristátiu na Mesiaci. Podľa stránky kniha obsahuje Prológ, dve kapitoly, Epilóg, 17 alternatívnych scenárov zoskupených do 5 rodín a 108 fiktívnych recenzií v 12 kategóriách (literárne, filozofické, čitateľské, od budúcich AI, NHI, hypercivilizácií atď.). Stránka deklaruje, že ide o fikciu, bez prepojenia s NASA alebo CSA, a že ide o spoluprácu človeka a AI, o ktorej sa hovorí v Epilógu.

## Funkcie

- Navigácia podľa sekcií (bočné menu): kniha, scenáre, recenzie.
- Integrovaná audiokniha so syntézou reči (online služba alebo lokálny hlas prehliadača), nastavenia hlasu a prehrávania.
- Generatívne funkcie „✨ Vaša recenzia“ a „🚀 Váš koniec“, ktoré volajú API umelej inteligencie cez konfigurovateľný koncový bod (`/api/claude`).
- Vyhľadávanie, denná/nočná téma, režim čítania, voliteľné pozadia a zvukové efekty, postup čítania a záložky.
- Kniha (Epilóg, kapitoly, 17 scenárov a 108 recenzií) existuje v 8 jazykoch (rumunský originál plus angličtina, francúzština, taliančina, španielčina, portugalčina, nemčina a maďarčina) zahrnutých v súbore: jazyk sa prepína z menu „Preklady“ bez akejkoľvek sieťovej požiadavky a vyhľadávanie, export do A4, metaúdaje stránky a audiokniha sledujú zvolený jazyk. Pre ostatné jazyky v menu (spolu 62) sa stránka prekladá na požiadanie cez Google Translate.
- Preklady zahrnuté v súbore vznikli s pomocou AI a **potrebujú kontrolu rodenými hovoriacimi**; právne stránky a ukážkové texty zostávajú v rumunčine (prekladajú sa len ich názvy); právny obsah a lekárske/fyziologické pasáže (hodnoty kyslíka, dávky) tiež potrebujú odbornú kontrolu.
- Panel klávesových skratiek (otvára sa klávesom `?`).
- Právne stránky v aplikácii: súkromie/GDPR, cookies, tlačidlo „Odstrániť všetky lokálne údaje“.
- PWA: manifest a Service Worker (`sw.js`).

## Mapa vetiev a sprievodná aplikácia (v2.1.0)

- **Mapa vetiev.** V dialógu stromu príbehu (🌳) nová sekcia „Mapa vetiev“ rozkladá celú štruktúru knihy: spoločný začiatok (Prológ, kapitoly 1–2), 5 rodín scenárov (A Južný pól, B Rovník, C 45° s. š., D Vesmír, E Extrémy) s ich 17 scenármi a spoločný záver (Epilóg). Každý uzol je tlačidlo, ktoré otvorí stránku alebo preskočí na scenár v nej; rodiny A–C, ktoré ste otvorili, sú označené ako navštívené. **Od verzie 2.2.0** každý zo 17 scenárov dostane aj značku ✓, keď zostane v strednom pásme obrazovky aspoň 3 sekundy (scenár videný, nie dôkaz, že bol prečítaný), takže sa dajú označiť aj rodiny D a E (v Epilógu). Značky sa uchovávajú len v tomto prehliadači a vymažú sa príkazom „Odstrániť uložené voľby“. Používa len vlastné údaje knihy a lokálny postup; žiadna sieť.
- **NOMIA.** Rovnaký dialóg má teraz výslovný odkaz na **NOMIA**, sprievodnú aplikáciu tohto zväzku (protokoly kontaktu Človek·AI·NHI): https://chiuta.github.io/NOMIA/. Otvára sa v novej karte len po kliknutí; NOMIA je fikcia a koncepčné modely, nie overené fakty.
- Nové texty rozhrania sú v 8 jazykoch aplikácie; verzie fr/it/es/pt/de/hu vznikli s pomocou AI a neboli overené rodenými hovoriacimi. Test: `tests/harta.test.mjs`.

## Používateľská príručka

Skratky zobrazené aplikáciou:

- `← →` predchádzajúca / nasledujúca stránka; `↑ ↓` posúvanie
- `Esc` zatvorí akékoľvek modálne okno alebo panel
- `/` alebo `Ctrl+F` otvorí vyhľadávanie
- `H` domov; `D` prepína dennú/nočnú tému
- `A` otvorí audioknihu; `Space` prehrať/pozastaviť audioknihu
- `?` zobrazí zoznam skratiek

Kroky:

1. Čítajte z bočného menu: Prológ, kapitoly 1–2, scenáre, recenzie, Epilóg.
2. Pre audioknihu stlačte `A` a použite Play/Pause.
3. Pre iný jazyk otvorte menu „Preklady“ a vyberte jazyk. 8 jazykov zahrnutých v súbore funguje offline; ostatné používajú Google Translate (pozri sekciu o sieti).
4. „✨ Vaša recenzia“ a „🚀 Váš koniec“ odošlú váš text do API umelej inteligencie len vtedy, keď konáte vy (a potvrdíte).
5. Lokálne údaje možno odstrániť tlačidlom „🗑️ Odstrániť všetky lokálne údaje teraz“ na stránke o cookies/súkromí.

## Súkromie a sieť

Lokálne (`localStorage`/`sessionStorage`) podľa stránky aplikácie o cookies: vizuálne a zvukové predvoľby (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` atď.), postup a záložky (`pi-progress`, `pi-bookmarks`), vaše vlastné recenzie a konce (`pi-reviews`, `pi-endings`, `c108entries`), potvrdenie právneho bannera a `nlSubs` (adresy zadané vo formulári newslettera tento kód ukladá len lokálne).

Kontaktované hostiteľské servery tretích strán:

- `alexio.tf`: ilustračné obrázky (žiadané pri načítaní; jediná externá požiadavka bez akcie používateľa) a náhľady na zdieľanie.
- `tts-proxy.chiuta.workers.dev` (Cloudflare Worker k Azure Neural TTS): **len ak výslovne zaškrtnete** „Online hlas Azure Neural“ v paneli hlasu audioknihy (opt-in, predvolene vypnuté; preferencia sa uchováva v `pi_azure_tts`); potom sa odošle testovacia požiadavka a čítaný text ide na proxy na syntézu; bez opt-in sa používa lokálny hlas prehliadača a pri načítaní sa tejto službe neposiela žiadna požiadavka.
- `translate.googleapis.com`: len ak v „Prekladoch“ vyberiete iný jazyk ako 8 zahrnutých v súbore (ro, en, fr, it, es, pt, de, hu); text stránky sa odosiela do Google Translate.
- API umelej inteligencie cez `/api/claude` (proxy `claude-proxy.worker.js` v repozitári, k API Anthropic): len ak použijete „Vaša recenzia“ / „Váš koniec“.
- Google Fonts: overené v audite (2026-10-10) — neexistuje žiadna požiadavka na `fonts.googleapis.com` / `fonts.gstatic.com`; stránka o súkromí ich spomína len podmienečne.
- Formulár „Ďalší príbeh“ (newsletter): e-mailová adresa sa ukladá len lokálne v `localStorage` (`nlSubs`); nikam sa neodosiela a nikto na jej základe nebude dostávať upozornenia, hoci potvrdzujúca správa hovorí „Dám ti vedieť, keď sa objaví niečo nové“.

Stránka hostovaná na GitHub Pages nemá trasu `/api/claude`, takže generatívne funkcie tam pravdepodobne neodpovedajú, pokiaľ nie je nakonfigurovaný `window.PI_API_ENDPOINT`.

## Vylúčenie zodpovednosti

Fikcia / špekulácia: román, scenáre a 108 recenzií sú fiktívne diela; recenzie sú vymyslené a hodnoty „aktívni čitatelia“ sú simulované (na stránke označené „~simulated“). Príbeh používa skutočné mená členov posádky Artemis 2 (Koch, Wiseman, Glover, Hansen) ako postavy v celkom vymyslenom scenári; nie je prepojený s NASA, CSA, ESA ani s posádkou. Texty generované cez „Vaša recenzia“ / „Váš koniec“ vytvára model AI a môžu obsahovať chyby.

## Lokálne použitie / offline

Stiahnite repozitár a otvorte `index.html`: text knihy je zahrnutý v súbore a dá sa čítať bez internetu. Internet je potrebný na: audioknihu s online hlasom (voliteľné; inak lokálny hlas), preklady do iných jazykov než 8 zahrnutých, generatívne funkcie a obrázky z alexio.tf. Service Worker sa registruje na ceste `/sw.js` a funguje len cez http(s), nie z lokálneho súboru.

## Licencia

MIT — pozri súbor [LICENSE](LICENSE). Autorské práva sú zachované; kód a text knihy možno používať, kopírovať, upravovať a redistribuovať pri zachovaní oznamu o licencii.

## Nové funkcie (v1.1.0)

- **Záložky a poznámky k pasážam** (tlačidlo 📝 v hornej lište): vyberiete úryvok zo stránky (kniha, scenáre, recenzie) a pridáte poznámku; uchováva sa len v prehliadači (FFF.store), „Prejsť na úryvok“ vás privedie na príslušnú stránku a odsek, poznámky možno odstraňovať a exportovať ako Markdown. Sú oddelené od existujúcich záložiek (`pi-bookmarks`), ktoré zostávajú nezmenené.
- **Záloha .fff.json** cez štítok „Transparentnosť“ (kliknite na `v 1.1.0 · 2026-10-14` v „Podmienky a súkromie“): exportuje/importuje (voliteľne šifrované heslom) postup, záložky, poznámky a vaše vlastné recenzie; zobrazuje uložené kľúče a deklarovanú sieť.
- Spoločná súprava (core, label, bundle). Existujúce vyhľadávanie (Ctrl+K), audiokniha a preklad neboli zmenené. Cache Service Workera: pi-v15.
- Nové texty sú v ro, en, fr, it, es, pt, hu, de; preklady fr/it/es/pt/hu/de sú automatické a neboli overené rodenými hovoriacimi.
- Testy: `tests/fff-r8.test.mjs` (sieť zablokovaná; obrázky z alexio.tf, žiadané aj predtým, sú z počtu vylúčené; 1280 a 360 px, axe 0 porušení pri otvorenom dialógu).

## História / Zoznam zmien

Úplný zoznam zmien: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (predchádzajúca: v2.0.0)
- 2.2.0 (2026-10-27, predchádzajúca: v2.1.0): mapa vetiev teraz označuje 17 scenárov (a rodiny D a E) ako videné po ≥3 s na obrazovke; nový test `tests/scenarii-vazute.test.mjs`.
- Nové: „Mapa vetiev“ (5 rodín, 17 scenárov, spoločný začiatok/záver) v strome príbehu; výslovný odkaz na sprievodnú aplikáciu NOMIA; poznámky o stave/offline. Cache Service Workera: pi-v24.

### 2.0.0 — 2026-10-26
- Cesta čitateľa: scenár zvolený v kapitole 2 sa ukladá lokálne, strom príbehu (🌳) ukazuje navštívené vetvy a históriu volieb a zvolenú cestu možno exportovať ako samostatnú epizódu (HTML/TXT) z nezmeneného textu knihy.

### 1.2.9 — 2026-10-23

- Natívne dialógy `confirm()` boli nahradené prístupným, preloženým `FFF.dialog` (kit 1.2.0); správanie sa nezmenilo.
- Kľúče lokálneho úložiska teraz používajú predponu `printreinteligente.` (`FFF.store.migrate` pri štarte, pred akýmkoľvek čítaním): existujúce údaje sa uchovajú automaticky a staré zálohy `.fff.json` sa dajú stále importovať.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.5 — 2026-10-22
- Úložisko: generické kľúče localStorage (pozadie, režim Moon, režim čítania, zvukové efekty, hlasy, 108-slovná recenzia, newsletter) teraz nesú jedinečnú predponu `printreinteligente.`; existujúce hodnoty sa automaticky migrujú zo starých kľúčov.
- Prístupnosť: pole vyhľadávania má prístupný názov; fokus klávesnice je viditeľný v paneli vyhľadávania a v poli vyhľadávania bočného panela.
- Blokujúce správy `alert()` boli nahradené neblokujúcimi preloženými oznámeniami (role=status).

### 1.2.4 — 2026-10-22
- Posledné reťazce rozhrania, ktoré sa v iných jazykoch ešte zobrazovali v rumunčine, sú teraz preložené: úplný index scenárov, záverný prenos so záverečným citátom a poznámkou o podpore a prípona „obrázok vyžaduje internetové pripojenie“ v popisoch obrázkov. Samotný román a recenzie zámerne zostávajú tak, ako boli preložené.

### 1.2.3 — 2026-10-22
- Názov stránky, názvy sociálnych kariet a popisy obrázkov teraz sledujú jazyk rozhrania (úryvok románu v popise zostáva v rumunčine ako zdrojový text).

### 1.2.2 — 2026-10-19
- Celý naratívny text (Epilóg, kapitoly, scenáre a 108 recenzií: 115 stránok) je dostupný v 7 prekladoch okrem rumunského originálu (en, fr, it, es, pt, de, hu), bez návratu k rumunčine; vyhľadávanie, export do A4, metaúdaje stránky a audiokniha používajú zvolený jazyk. Právne/ukážkové texty zostávajú v rumunčine. Cache SW pi-v18.

### 1.1.0 — 2026-10-14
- Nové: záložky a poznámky k pasážam s exportom do Markdownu; záloha .fff.json a štítok transparentnosti (spoločná súprava). Cache SW pi-v15.

### 1.0.0 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (okno „Podmienky a súkromie“).

### 11. októbra 2026 (kolo 7)
- Opravené: zbalené skupiny v bočnom menu (KNIHA, SCENÁRE, AKCIE atď.) skrývali odkazy len vizuálne (`max-height:0`); zostávali v poradí Tab a pod susednými prvkami (skutočné kliknutie zachytili nadpisy skupín). Teraz majú zbalené skupiny `visibility:hidden` (s prechodom), takže sa na ne už nedá zamerať fokus ani ich nečítajú čítačky obrazovky. Overené: skutočné kliknutie na „Prológ“ po otvorení skupiny, 0 porušení axe-core. Cache Service Workera: pi-v14.
- Opravené: v režime čítania panel audioknihy, pruh „Vylúčenie zodpovednosti a podmienky“ a oznámenie „Nové funkcie“ neboli v žiadnej orientačnej oblasti ARIA (axe-core `region`); teraz majú `role="region"`/`role="status"`.

### 11. októbra 2026 (kolo 6)
- Opravené: 354 inline obslužných rutín (`onclick`, `onchange` atď.) nahradil delegovaný dispečer (`data-on-*` + jeden poslucháč, bez eval/Function; dynamické argumenty prechádzajú cez zoznam povolených funkcií). Parita overená na 495 prvkoch (0 rozdielov). CSP má teraz `script-src` so 16 hashmi sha256, bez `'unsafe-inline'`.

### 11. októbra 2026
- Aktualizované: skutočná misia Artemis 2 sa už nepopisuje ako „plánovaná“: testovací let okolo Mesiaca, štart v apríli 2026, dopad do Tichého oceána 10. apríla 2026 (posádka Wiseman, Glover, Koch, Hansen). Zdroje overené 11. 10. 2026: NBC Palm Springs (10. 4. 2026), NASA. Fiktívny text románu sa nezmenil.
- Opravené: kinematografické intro sa dá zatvoriť z klávesnice (tlačidlo × je teraz `<button>`, plus kláves Escape); trvanie intra 18,35 s zostáva umeleckým rozhodnutím autora.
- Opravené: obrázky knihy (poskytované z alexio.tf) majú pri chýbajúcej sieti náhradu alternatívnym textom namiesto pokazenej ikony.
- Opravené: zatvorené okná/prekrytia už nezostávajú zaostriteľné (visibility:hidden); `<footer>`, dekoratívne prvky `aria-hidden`, žiadny kladný `tabindex`; 0 porušení axe-core pri 1280 a 360 px.
- Pridané: politika CSP (meta) s deklarovanými hostiteľmi (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev); cache Service Workera pi-v12 (teraz pi-v13).
- Nezmenené: počítadlo „práve číta“ zostáva simulované a ako také označené; licencia/autorské práva sa nezmenili (rozhodnutie autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Anglické zhrnutie

„Printre inteligențe“ je interaktívny sci-fi román (rumunský originál, s prekladmi do 7 jazykov) postavený okolo misie NASA Artemis 2, vydaný ako webová aplikácia: prológ, kapitoly, epilóg, 17 alternatívnych scenárov a 108 fiktívnych recenzií, s integrovanou audiokničkou. Predvoľby, postup čítania a texty používateľa ukladá do localStorage. Kontaktuje alexio.tf (obrázky), TTS proxy na Cloudflare Workers, Google Translate (len ak zvolíte jazyk mimo 8 zahrnutých) a koncový bod API umelej inteligencie (len pre generatívne funkcie). Licencia: MIT.

## Audit

Kolo 2 (2026-10-11): testovacia požiadavka na TTS proxy pri načítaní bola nahradená výslovným opt-in v paneli hlasu; formulácie „offline / bez telemetrie / beží celé v prehliadači“ v hlavičke, FAQ, stránke o súkromí a anglickom zhrnutí boli spresnené (text knihy sa dá čítať offline; obrázky, online hlas, preklad a funkcie AI používajú externé služby); poznámka o fikcii o skutočných menách členov posádky bola na stránke doplnená (RO a EN). Licencia: MIT.

Audit: 2026-10-10 — sieťové tvrdenia v tomto README zodpovedajú kódu (fetch na `tts-proxy.chiuta.workers.dev` — vrátane testovacej požiadavky pri načítaní —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; obrázky z `alexio.tf`). Hlavička aplikácie hovorí „offline-first, no telemetry“ a stránka obsahuje absolútne formulácie („beží celé v prehliadači“, v anglickom zhrnutí), ktoré tieto volania nezohľadňujú; licencia bola neskôr nastavená na MIT. Prístupnosť opravená (kontrast vo všetkých témach, popisky na poliach select).
