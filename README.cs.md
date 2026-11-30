# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** částečně — text knihy, 8 zahrnutých jazyků, vyhledávání, poznámky a mapa větvení fungují offline; internet je potřeba pro obrázky z alexio.tf, online hlas, překlad do dalších jazyků a funkce umělé inteligence (viz „Soukromí a síť”)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivní sci-fi román o misi Artemis 2, „recenzovaný hvězdami a hypercivilizacemi”, s integrovanou audioknihou.

**Živě:** https://chiuta.github.io/PrintreInteligente/

![Snímek obrazovky](screenshot.png)

## Co to je

„Printre inteligențe” je živá kniha vydaná jako webová aplikace (jeden velký soubor `index.html` plus `sw.js`, `robots.txt`, `sitemap.xml` a náhledové obrázky). Román, inspirovaný misí NASA Artemis 2 (zkušební let kolem Měsíce, ukončený 10. dubna 2026), staví posádku do zcela fiktivního scénáře, v němž ji technická porucha nutí k nouzovému přistání na Měsíci. Podle stránky kniha obsahuje Prolog, dvě kapitoly, Epilog, 17 alternativních scénářů seskupených do 5 rodin a 108 fiktivních recenzí ve 12 kategoriích (literární, filozofické, čtenářské, od budoucích umělých inteligencí, NHI, hypercivilizací atd.). Stránka prohlašuje, že jde o dílo fikce, bez vazby na NASA nebo CSA, a že jde o spolupráci člověka a umělé inteligence, což je odhaleno v Epilogu.

## Funkce

- Navigace podle sekcí (boční nabídka): kniha, scénáře, recenze.
- Integrovaná audiokniha se syntézou řeči (online služba nebo místní hlas prohlížeče), nastavením hlasu a přehrávání.
- Generativní funkce „✨ Tvoje recenze” a „🚀 Tvůj konec”, které volají API umělé inteligence přes konfigurovatelný koncový bod (`/api/claude`).
- Vyhledávání, denní/noční motiv, režim čtení, volitelná pozadí a zvukové efekty, postup čtení a záložky.
- Kniha (Epilog, kapitoly, 17 scénářů a 108 recenzí) existuje v 8 jazycích (rumunský originál plus angličtina, francouzština, italština, španělština, portugalština, němčina a maďarština) zahrnutých v souboru: jazyk se přepíná z nabídky „Překlady” bez jakéhokoli síťového požadavku a vyhledávání, export do A4, metadata stránky a audiokniha následují zvolený jazyk. U ostatních jazyků v nabídce (celkem 62) se stránka překládá na požádání přes Google Translate.
- Překlady zahrnuté v souboru vznikly s pomocí umělé inteligence a **potřebují kontrolu rodilými mluvčími**; právní stránky a ukázkové texty zůstávají v rumunštině (překládají se pouze jejich názvy); právní obsah a lékařské/fyziologické pasáže (údaje o kyslíku, dávky) také potřebují odbornou kontrolu.
- Panel klávesových zkratek (otevírá se klávesou `?`).
- Právní stránky v aplikaci: soukromí/GDPR, cookies, tlačítko „Smazat všechna místní data”.
- PWA: manifest a Service Worker (`sw.js`).

## Mapa větvení a doprovodná aplikace (v2.1.0)

- **Mapa větvení.** V dialogu stromu příběhu (🌳) nová sekce „Mapa větvení” zobrazuje celou strukturu knihy: společný začátek (Prolog, kapitoly 1–2), 5 rodin scénářů (A Jižní pól, B Rovník, C 45° s. š., D Vesmír, E Extrémy) s jejich 17 scénáři a společný konec (Epilog). Každý uzel je tlačítko, které otevře stránku nebo skočí na scénář uvnitř ní; rodiny A–C, které jste otevřeli, jsou označeny jako navštívené. **Od 2.2.0** dostane každý ze 17 scénářů také ✓, jakmile zůstal ve střední části obrazovky alespoň 3 sekundy (scénář byl spatřen, ne důkaz, že byl přečten), takže lze nyní označit i rodiny D a E (uvnitř Epilogu). Značky se uchovávají pouze v tomto prohlížeči a mažou se tlačítkem „Smazat uložené volby”. Používá pouze data samotné knihy a místní postup; žádná síť.
- **NOMIA.** Stejný dialog má nyní výslovný odkaz na **NOMIA**, doprovodnou aplikaci tohoto svazku (protokoly kontaktu Člověk·UI·NHI): https://chiuta.github.io/NOMIA/. Otevře se v nové záložce, jen když kliknete; NOMIA je fikce a koncepční modely, ne ověřená fakta.
- Nové texty rozhraní jsou v 8 jazycích aplikace; verze fr/it/es/pt/de/hu vznikly s pomocí umělé inteligence a nebyly ověřeny rodilými mluvčími. Test: `tests/harta.test.mjs`.

## Uživatelská příručka

Zkratky zobrazené aplikací:

- `← →` předchozí / další stránka; `↑ ↓` posun
- `Esc` zavře jakékoli modální okno nebo panel
- `/` nebo `Ctrl+F` otevře vyhledávání
- `H` domů; `D` přepne denní/noční motiv
- `A` otevře audioknihu; `Space` spustí/pozastaví audioknihu
- `?` zobrazí seznam zkratek

Kroky:

1. Čtěte z bočního menu: Prolog, kapitoly 1-2, scénáře, recenze, Epilog.
2. Pro audioknihu stiskněte `A` a použijte Přehrát/Pozastavit.
3. Pro jiný jazyk otevřete nabídku „Překlady” a vyberte jazyk. 8 jazyků zahrnutých v souboru funguje offline; ostatní používají Google Translate (viz část o síti).
4. „✨ Tvoje recenze” a „🚀 Tvůj konec” odešlou váš text do API umělé inteligence, jen když tak učiníte (a potvrdíte).
5. Místní data lze smazat tlačítkem „🗑️ Smazat všechna místní data nyní” na stránce o cookies/soukromí.

## Soukromí a síť

Místně (`localStorage`/`sessionStorage`), podle stránky o cookies v aplikaci: vizuální a zvukové předvolby (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` atd.), postup a záložky (`pi-progress`, `pi-bookmarks`), vaše vlastní recenze a konce (`pi-reviews`, `pi-endings`, `c108entries`), potvrzení právního upozornění a `nlSubs` (adresy zadané ve formuláři newsletteru tento kód ukládá pouze místně).

Kontaktované servery třetích stran:

- `alexio.tf`: ilustrační obrázky (požadované při načtení; jediný externí požadavek bez akce uživatele) a náhledy sdílení.
- `tts-proxy.chiuta.workers.dev` (Cloudflare Worker k Azure Neural TTS): **pouze pokud výslovně zaškrtnete** „Online hlas Azure Neural” v panelu hlasu audioknihy (výslovný souhlas, ve výchozím stavu vypnuto; předvolba se uchovává v `pi_azure_tts`); poté se provede zkušební požadavek a čtený text jde proxy k syntéze; bez souhlasu se používá místní hlas prohlížeče a při načtení se do této služby neodesílá žádný požadavek.
- `translate.googleapis.com`: pouze pokud v „Překlady” zvolíte jiný jazyk než 8 zahrnutých v souboru (ro, en, fr, it, es, pt, de, hu); text stránky se odešle do Google Translate.
- API umělé inteligence přes `/api/claude` (proxy `claude-proxy.worker.js` v repozitáři, k API Anthropic): pouze pokud použijete „Tvoje recenze” / „Tvůj konec”.
- Google Fonts: ověřeno při auditu (2026-10-10) — neprobíhá žádný požadavek na `fonts.googleapis.com` / `fonts.gstatic.com`; stránka o soukromí je zmiňuje jen podmíněně.
- Formulář „Další příběh” (newsletter): e-mailová adresa se ukládá pouze místně, do `localStorage` (`nlSubs`); nikam se neodesílá a nikdo na jejím základě nebude dostávat oznámení, ačkoli potvrzovací zpráva říká „Dám ti vědět, až se objeví něco nového”.

Stránka hostovaná na GitHub Pages nemá trasu `/api/claude`, takže generativní funkce tam pravděpodobně nereagují, pokud není nastaveno `window.PI_API_ENDPOINT`.

## Prohlášení

Fikce / spekulace: román, scénáře a 108 recenzí jsou díla fikce; recenze jsou smyšlené a hodnoty „aktivních čtenářů” jsou simulované (na stránce označené „~simulováno”). Příběh používá skutečná jména členů posádky Artemis 2 (Koch, Wiseman, Glover, Hansen) jako postavy ve zcela imaginárním scénáři; nemá vazbu na NASA, CSA, ESA ani na posádku. Texty vytvořené přes „Tvoje recenze” / „Tvůj konec” generuje model umělé inteligence a mohou obsahovat chyby.

## Místní použití / offline

Stáhněte repozitář a otevřete `index.html`: text knihy je zahrnut v souboru a lze jej číst bez internetu. Internet je potřeba pro: audioknihu s online hlasem (volitelné; jinak místní hlas), překlady do jiných jazyků než 8 zahrnutých, generativní funkce a obrázky z alexio.tf. Service Worker se registruje na cestě `/sw.js` a funguje pouze přes http(s), ne z místního souboru.

## Licence

MIT — viz soubor [LICENSE](LICENSE). Autorská práva jsou zachována; kód a text knihy lze používat, kopírovat, upravovat a dále šířit při zachování licenčního oznámení.

## Nové funkce (v1.1.0)

- **Záložky a poznámky k pasážím** (tlačítko 📝 v horní liště): vyberete úryvek ze stránky (kniha, scénáře, recenze) a přidáte poznámku; uchovává se pouze v prohlížeči (FFF.store), „Přejít na úryvek” vás přenese na příslušnou stránku a odstavec, poznámky lze mazat a exportovat jako Markdown. Jsou oddělené od stávajících záložek (`pi-bookmarks`), které zůstávají beze změny.
- **Záloha .fff.json** přes štítek „Transparentnost” (kliknutí na `v 1.1.0 · 2026-10-14` v „Podmínky a soukromí”): exportuje/importuje (volitelně šifrovaně heslem) postup, záložky, poznámky a vaše vlastní recenze; zobrazuje uložené klíče a deklarovanou síť.
- Společná sada (core, label, bundle). Stávající vyhledávání (Ctrl+K), audiokniha a překlad nebyly změněny. Cache Service Workeru: pi-v15.
- Nové texty jsou v ro, en, fr, it, es, pt, hu, de; překlady fr/it/es/pt/hu/de jsou automatické a nebyly ověřeny rodilými mluvčími.
- Testy: `tests/fff-r8.test.mjs` (síť zablokována; obrázky z alexio.tf, které se požadovaly i dříve, jsou z počtu vyloučeny; 1280 a 360 px, axe 0 porušení při otevřeném dialogu).

## Historie / Seznam změn

Úplný seznam změn: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (předchozí: v2.0.0)
- 2.2.0 (2026-10-27, předchozí: v2.1.0): mapa větvení nyní označuje 17 scénářů (a rodiny D a E) jako viděné po ≥3 s na obrazovce; nový test `tests/scenarii-vazute.test.mjs`.
- Nově: „Mapa větvení” (5 rodin, 17 scénářů, společný začátek/konec) ve stromu příběhu; výslovný odkaz na doprovodnou aplikaci NOMIA; poznámky o stavu/offline. Cache Service Workeru: pi-v24.

### 2.0.0 — 2026-10-26
- Cesta čtenáře: scénář zvolený v kapitole 2 se ukládá místně, strom příběhu (🌳) ukazuje navštívené větve a historii voleb a zvolenou cestu lze exportovat jako samostatnou epizodu (HTML/TXT) z nezměněného textu knihy.

### 1.2.9 — 2026-10-23

- Nativní dialogy `confirm()` nahrazeny přístupným, přeloženým `FFF.dialog` (kit 1.2.0); chování beze změny.
- Klíče místního úložiště nyní používají předponu `printreinteligente.` (`FFF.store.migrate` při spuštění, před jakýmkoli čtením): stávající data se zachovají automaticky a staré zálohy `.fff.json` lze stále importovat.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu; dotykové cíle a velikost textu opraveny.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.5 — 2026-10-22
- Úložiště: obecné klíče localStorage (pozadí, Měsíční režim, režim čtení, zvukové efekty, hlasy, recenze o 108 slovech, newsletter) nyní nesou jedinečnou předponu `printreinteligente.`; stávající hodnoty se automaticky migrují ze starých klíčů.
- Přístupnost: vyhledávací pole má přístupný název; fokus klávesnice je viditelný v panelu vyhledávání a ve vyhledávacím poli bočního menu.
- Blokující zprávy `alert()` byly nahrazeny nemodálními přeloženými oznámeními (role=status).

### 1.2.4 — 2026-10-22
- Poslední řetězce rozhraní, které se v ostatních jazycích stále zobrazovaly rumunsky, jsou nyní přeloženy: úplný rejstřík scénářů, závěrečný přenos se závěrečným citátem a poznámkou o podpoře a přípona „obrázek vyžaduje připojení k internetu” v popiscích obrázků. Samotný román a recenze záměrně zůstávají tak, jak byly přeloženy.

### 1.2.3 — 2026-10-22
- Název stránky, názvy sociálních karet a popisy obrázků nyní následují jazyk rozhraní (úryvek románu v popisu zůstává rumunsky, jako zdrojový text).

### 1.2.2 — 2026-10-19
- Celý vyprávěcí text (Epilog, kapitoly, scénáře a 108 recenzí: 115 stránek) je k dispozici v 7 překladech vedle rumunského originálu (en, fr, it, es, pt, de, hu), bez návratu k rumunštině; vyhledávání, export do A4, metadata stránky a audiokniha používají zvolený jazyk. Právní/ukázkové texty zůstávají rumunsky. Cache SW pi-v18.

### 1.1.0 — 2026-10-14
- Nově: záložky a poznámky k pasážím s exportem do Markdownu; záloha .fff.json a štítek transparentnosti (společná sada). Cache SW pi-v15.

### 1.0.0 — 2026-10-12
- Verze a datum poslední aktualizace se zobrazují v aplikaci (okno „Podmínky a soukromí”).

### 11. října 2026 (7. kolo)
- Opraveno: sbalené skupiny v bočním menu (KNIHA, SCÉNÁŘE, AKCE atd.) skrývaly odkazy pouze vizuálně (`max-height:0`); zůstávaly v pořadí klávesy Tab a pod sousedními prvky (skutečné kliknutí zachytily nadpisy skupin). Nyní jsou sbalené skupiny `visibility:hidden` (s přechodem), takže je již nelze zaměřit ani je čtečky obrazovky nečtou. Ověřeno: skutečné kliknutí na „Prolog” po otevření skupiny, 0 porušení axe-core.
- Opraveno: v režimu čtení nebyl panel audioknihy, pruh „Prohlášení a podmínky” a oznámení „Nové funkce” v žádném orientačním bodě ARIA (axe-core `region`); nyní mají `role="region"`/`role="status"`.

### 11. října 2026 (6. kolo)
- Opraveno: 354 vložených obslužných funkcí (`onclick`, `onchange` atd.) bylo nahrazeno delegovaným dispečerem (`data-on-*` + jediný posluchač, bez eval/Function; dynamické argumenty procházejí seznamem povolených funkcí). Shoda ověřena na 495 prvcích (0 rozdílů). CSP má nyní `script-src` s 16 hashi sha256, bez `'unsafe-inline'`.

### 11. října 2026
- Aktualizováno: skutečná mise Artemis 2 se již nepopisuje jako „plánovaná”: zkušební let kolem Měsíce, start v dubnu 2026, přistání na hladině Tichého oceánu 10. dubna 2026 (posádka Wiseman, Glover, Koch, Hansen). Zdroje ověřeny 11. 10. 2026: NBC Palm Springs (10. 4. 2026), NASA. Fiktivní text románu nebyl změněn.
- Opraveno: kinematografický úvod lze zavřít z klávesnice (tlačítko × je nyní `<button>`, plus klávesa Escape); délka úvodu 18,35 s zůstává uměleckým rozhodnutím autora.
- Opraveno: obrázky knihy (poskytované z alexio.tf) mají při chybějící síti náhradu alternativním textem místo rozbité ikony.
- Opraveno: zavřená okna/překryvy již nezůstávají zaměřitelná (visibility:hidden); `<footer>`, dekorativní prvky `aria-hidden`, žádný kladný `tabindex`; 0 porušení axe-core při 1280 a 360 px.
- Přidáno: politika CSP (meta) s deklarovanými servery (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev); cache Service Workeru pi-v12 (nyní pi-v13).
- Beze změny: počítadlo „právě čtou” zůstává simulované a tak označené; licence/autorská práva nebyla změněna (rozhodnutí autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Anglické shrnutí

„Printre inteligențe” je interaktivní sci-fi román (rumunský originál, s překlady do 7 jazyků) postavený kolem mise NASA Artemis 2, vydaný jako webová aplikace: prolog, kapitoly, epilog, 17 alternativních scénářů a 108 fiktivních recenzí, s integrovanou audioknihou. Ukládá předvolby, postup čtení a uživatelské texty do localStorage. Kontaktuje alexio.tf (obrázky), TTS proxy na Cloudflare Workers, Google Translate (pouze pokud zvolíte jazyk mimo 8 zahrnutých) a koncový bod API umělé inteligence (pouze pro generativní funkce). Licence: MIT.

## Audit

2. kolo (2026-10-11): zkušební požadavek na TTS proxy při načtení byl nahrazen výslovným souhlasem v panelu hlasu; formulace „offline / bez telemetrie / běží zcela v prohlížeči” v záhlaví, v nejčastějších dotazech, na stránce o soukromí a v anglickém shrnutí byly upřesněny (text knihy lze číst offline; obrázky, online hlas, překlad a funkce umělé inteligence používají externí služby); poznámka o fikci ohledně skutečných jmen členů posádky byla na stránce doplněna (RO a EN). Licence: MIT.

Audit: 2026-10-10 — síťová tvrzení v tomto README odpovídají kódu (fetch na `tts-proxy.chiuta.workers.dev` — včetně zkušebního požadavku při načtení —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; obrázky z `alexio.tf`). Záhlaví aplikace říká „offline-first, bez telemetrie” a stránka obsahuje absolutní formulace („běží zcela v prohlížeči”, v anglickém shrnutí), které tato volání nezohledňují; licence byla později stanovena jako MIT. Přístupnost opravena (kontrast ve všech motivech, popisky u výběrových polí).
