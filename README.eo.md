# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** parte — la teksto de la libro, la 8 inkluzivitaj lingvoj, serĉado, notoj kaj la branĉomapo funkcias senrete; interreto necesas por la bildoj el alexio.tf, la reta voĉo, la tradukado en aliajn lingvojn kaj la artefarit-inteligentaj funkcioj (vidu “Privateco kaj reto”)

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaga sf-romano pri la misio Artemis 2, “recenzita de steloj kaj hipercivilizoj”, kun integrita aŭdlibro.

**Rete:** https://chiuta.github.io/PrintreInteligente/

![Ekrankopio](screenshot.png)

## Kio ĝi estas

“Printre inteligențe” estas viva libro, publikigita kiel retaplikaĵo (unu granda dosiero `index.html`, plus `sw.js`, `robots.txt`, `sitemap.xml` kaj antaŭrigardaj bildoj). La romano, inspirita de la misio Artemis 2 de NASA (luna provflugo, finita la 10-an de aprilo 2026), metas la skipon en tute fikcian scenaron, en kiu teknika paneo devigas ilin al urĝa luna surteriĝo. Laŭ la paĝo, la libro enhavas Prologon, du ĉapitrojn, Epilogon, 17 alternativajn scenarojn grupigitajn en 5 familiojn, kaj 108 fikciajn recenzojn en 12 kategorioj (literaturaj, filozofiaj, de legantoj, de estontaj artefaritaj inteligentoj, NHI, hiperciviliza ktp.). La paĝo deklaras, ke ĝi estas fikcia verko, ne ligita kun NASA aŭ CSA, kaj ke ĝi estas kunlaboro inter homo kaj artefarita inteligento, malkaŝita en la Epilogo.

## Funkcioj

- Navigado laŭ sekcioj (flanka menuo): libro, scenaroj, recenzoj.
- Integrita aŭdlibro, kun parolsintezo (reta servo aŭ la loka voĉo de la retumilo), agordoj de voĉo kaj de ludado.
- Generaj funkcioj “✨ Via recenzo” kaj “🚀 Via fino”, kiuj vokas API de artefarita inteligento tra agordebla finpunkto (`/api/claude`).
- Serĉado, taga/nokta temo, legreĝimo, laŭvolaj fonoj kaj sonefektoj, leg-progreso kaj legosignoj.
- La libro (Epilogo, ĉapitroj, 17 scenaroj kaj 108 recenzoj) ekzistas en 8 lingvoj (rumana originalo plus angla, franca, itala, hispana, portugala, germana kaj hungara) inkluzivitaj en la dosiero: la lingvo ŝanĝiĝas per la menuo “Tradukoj” sen ia reta peto, kaj la serĉado, la A4-eksporto, la metadatenoj de la paĝo kaj la aŭdlibro sekvas la elektitan lingvon. Por la aliaj lingvoj de la menuo (62 entute) la paĝo estas tradukata laŭpete per Google Translate.
- La tradukoj inkluzivitaj en la dosiero estis produktitaj kun helpo de artefarita inteligento kaj **bezonas revizion de denaskaj parolantoj**; la juraj paĝoj kaj la demonstraj tekstoj restas en la rumana (tradukiĝas nur iliaj titoloj); la jura enhavo kaj la medicinaj/fiziologiaj pasaĵoj (oksigenaj datumoj, dozoj) ankaŭ bezonas fakan revizion.
- Panelo de klavkombinoj (malfermata per `?`).
- Juraj paĝoj en la aplikaĵo: privateco/GDPR, kuketoj, butono “Forigi ĉiujn lokajn datumojn”.
- PWA: manifesto kaj Service Worker (`sw.js`).

## Branĉomapo kaj kunulo-aplikaĵo (v2.1.0)

- **Branĉomapo.** En la dialogo de la rakonta arbo (🌳) nova sekcio “Branĉomapo” prezentas la tutan strukturon de la libro: la komuna komenco (Prologo, Ĉapitroj 1–2), la 5 scenarfamilioj (A Suda Poluso, B Ekvatoro, C 45°N, D Kosmo, E Ekstremoj) kun iliaj 17 scenaroj, kaj la komuna fino (Epilogo). Ĉiu nodo estas butono, kiu malfermas la paĝon aŭ saltas al la scenaro en ĝi; la malfermitaj familioj A–C estas markitaj kiel vizititaj. **Ekde 2.2.0** ĉiu el la 17 scenaroj ricevas ankaŭ ✓, kiam ĝi restis en la meza zono de la ekrano almenaŭ 3 sekundojn (vidita scenaro, ne pruvo de legado), tiel ke ankaŭ la familioj D kaj E (en la Epilogo) nun povas esti markitaj. La markoj estas konservataj nur en ĉi tiu retumilo kaj forviŝiĝas per “Forigi konservitajn elektojn”. Ĝi uzas nur la proprajn datumojn de la libro kaj la lokan progreson; neniu reto.
- **NOMIA.** La sama dialogo nun havas eksplicitan ligon al **NOMIA**, la kunula aplikaĵo de ĉi tiu volumo (kontaktaj protokoloj Homo·AI·NHI): https://chiuta.github.io/NOMIA/. Ĝi malfermiĝas en nova langeto nur kiam vi klakas; NOMIA estas fikcio kaj konceptaj modeloj, ne kontrolitaj faktoj.
- La novaj interfacaj tekstoj estas en la 8 lingvoj de la aplikaĵo; la versioj fr/it/es/pt/de/hu estas faritaj kun helpo de AI kaj ne kontrolitaj de denaskaj parolantoj. Testo: `tests/harta.test.mjs`.

## Uzogvidilo

Klavkombinoj montrataj de la aplikaĵo:

- `← →` antaŭa / sekva paĝo; `↑ ↓` rulumi
- `Esc` fermas ĉiun modalon aŭ panelon
- `/` aŭ `Ctrl+F` malfermas la serĉadon
- `H` hejmo; `D` ŝanĝas la tagan/noktan temon
- `A` malfermas la aŭdlibron; `Space` ludi/paŭzi la aŭdlibron
- `?` montras la liston de klavkombinoj

Paŝoj:

1. Legu el la flanka menuo: Prologo, Ĉapitroj 1-2, scenaroj, recenzoj, Epilogo.
2. Por la aŭdlibro premu `A` kaj uzu Ludi/Paŭzi.
3. Por alia lingvo malfermu la menuon “Tradukoj” kaj elektu la lingvon. La 8 lingvoj inkluzivitaj en la dosiero funkcias senrete; la aliaj uzas Google Translate (vidu la sekcion pri reto).
4. “✨ Via recenzo” kaj “🚀 Via fino” sendas vian tekston al API de artefarita inteligento nur kiam vi agas (kaj konfirmas).
5. Lokaj datumoj povas esti forigitaj per “🗑️ Forigi ĉiujn lokajn datumojn nun” el la paĝo pri kuketoj/privateco.

## Privateco kaj reto

Loke (`localStorage`/`sessionStorage`), laŭ la kuketa paĝo de la aplikaĵo: vidaj kaj aŭdaj preferoj (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` ktp.), progreso kaj legosignoj (`pi-progress`, `pi-bookmarks`), viaj propraj recenzoj kaj finoj (`pi-reviews`, `pi-endings`, `c108entries`), la konfirmo de la jura rubando, kaj `nlSubs` (la adresoj enskribitaj en la informilan formularon estas konservataj nur loke de ĉi tiu kodo).

Kontaktataj triaj gastigantoj:

- `alexio.tf`: ilustraj bildoj (petataj dum ŝargo; la sola ekstera peto sen ago de la uzanto) kaj kunhavigaj antaŭrigardoj.
- `tts-proxy.chiuta.workers.dev` (Cloudflare Worker al Azure Neural TTS): **nur se vi eksplicite markas** “Azure Neural reta voĉo” en la voĉa panelo de la aŭdlibro (laŭvola, defaŭlte malŝaltita; la prefero estas konservata en `pi_azure_tts`); tiam estas farata provpeto kaj la legata teksto iras al la prokurilo por sintezo; sen konsento oni uzas la lokan voĉon de la retumilo kaj neniu peto estas sendata al ĉi tiu servo dum ŝargo.
- `translate.googleapis.com`: nur se vi elektas el “Tradukoj” lingvon alian ol la 8 inkluzivitaj en la dosiero (ro, en, fr, it, es, pt, de, hu); la teksto de la paĝo estas sendata al Google Translate.
- API de artefarita inteligento tra `/api/claude` (la prokurilo `claude-proxy.worker.js` en la deponejo, al la Anthropic API): nur se vi uzas “Via recenzo” / “Via fino”.
- Google Fonts: kontrolite en la revizio (2026-10-10) — ne ekzistas peto al `fonts.googleapis.com` / `fonts.gstatic.com`; la privateca paĝo mencias ilin nur kondiĉe.
- La formularo “Sekva rakonto” (informilo): la retpoŝta adreso estas konservata nur loke, en `localStorage` (`nlSubs`); ĝi ne estas sendata ien kaj neniu ricevos sciigojn surbaze de ĝi, kvankam la konfirma mesaĝo diras “Mi sciigos vin, kiam aperos io nova”.

La paĝo gastigata en GitHub Pages ne havas la vojon `/api/claude`, tial la generaj funkcioj verŝajne ne respondas tie, krom se `window.PI_API_ENDPOINT` estas agordita.

## Rezigno de respondeco

Fikcio / spekulado: la romano, la scenaroj kaj la 108 recenzoj estas fikciaj verkoj; la recenzoj estas fikciaj, kaj la valoroj de “aktivaj legantoj” estas simulitaj (markitaj “~simulated” en la paĝo). La rakonto uzas la realajn nomojn de la skipanoj de Artemis 2 (Koch, Wiseman, Glover, Hansen) kiel roluloj en tute imaga scenaro; ĝi ne estas ligita kun NASA, CSA, ESA aŭ la skipo. La tekstoj generitaj per “Via recenzo” / “Via fino” estas produktitaj de modelo de artefarita inteligento kaj povas enhavi erarojn.

## Loka / senreta uzo

Elŝutu la deponejon kaj malfermu `index.html`: la teksto de la libro estas inkluzivita en la dosiero kaj legeblas sen interreto. Interreto necesas por: la aŭdlibro kun reta voĉo (laŭvola; alie la loka voĉo), tradukoj en aliajn lingvojn ol la 8 inkluzivitaj, generaj funkcioj kaj la bildoj el alexio.tf. La Service Worker registriĝas ĉe la vojo `/sw.js` kaj funkcias nur per http(s), ne el loka dosiero.

## Licenco

MIT — vidu la dosieron [LICENSE](LICENSE). La aŭtorrajto estas retenata; la kodo kaj la teksto de la libro povas esti uzataj, kopiataj, modifataj kaj redistribuataj konservante la licencan avizon.

## Novaj funkcioj (v1.1.0)

- **Legosignoj kaj notoj pri pasaĵoj** (la butono 📝 en la supra breto): vi elektas fragmenton el paĝo (libro, scenaroj, recenzoj), aldonas noton; ĝi estas konservata nur en la retumilo (FFF.store), “Iri al fragmento” kondukas vin al la koncerna paĝo kaj alineo, notoj povas esti forigataj kaj eksportataj kiel Markdown. Ili estas apartaj de la ekzistantaj legosignoj (`pi-bookmarks`), kiuj restas neŝanĝitaj.
- **Savkopio .fff.json** per la etikedo “Travidebleco” (klako sur `v 1.1.0 · 2026-10-14` en “Terminoj kaj privateco”): eksportas/importas (laŭvole ĉifrite per pasvorto) la progreson, legosignojn, notojn kaj viajn recenzojn; ĝi montras la konservitajn ŝlosilojn kaj la deklaritan reton.
- Komuna ilaro (core, label, bundle). La ekzistantaj serĉado (Ctrl+K), aŭdlibro kaj tradukado ne estis modifitaj. Kaŝmemoro de Service Worker: pi-v15.
- La novaj tekstoj estas en ro, en, fr, it, es, pt, hu, de; la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.
- Testoj: `tests/fff-r8.test.mjs` (reto blokita; la bildoj el alexio.tf, petataj ankaŭ antaŭe, estas ekskluditaj de la kalkulo; 1280 kaj 360 px, axe 0 malobservoj kun malfermita dialogo).

## Historio / Ŝanĝoprotokolo

Plena ŝanĝoprotokolo: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (antaŭa: v2.0.0)
- 2.2.0 (2026-10-27, antaŭa: v2.1.0): la branĉomapo nun markas la 17 scenarojn (kaj la familiojn D kaj E) kiel viditajn post ≥3 s sur la ekrano; nova testo `tests/scenarii-vazute.test.mjs`.
- Nova: “Branĉomapo” (5 familioj, 17 scenaroj, komuna komenco/fino) en la rakonta arbo; eksplicita ligo al la kunula aplikaĵo NOMIA; notoj pri stato/senreta uzo. Kaŝmemoro de Service Worker: pi-v24.

### 2.0.0 — 2026-10-26
- La vojo de la leganto: la scenaro elektita en Ĉapitro 2 estas konservata loke, la rakonta arbo (🌳) montras vizititajn branĉojn kaj la historion de elektoj, kaj la elektita vojo povas esti eksportata kiel memstara epizodo (HTML/TXT) el la nemodifita teksto de la libro.

### 1.2.9 — 2026-10-23

- La denaskaj dialogoj `confirm()` estis anstataŭigitaj per la alirebla, tradukita `FFF.dialog` (ilaro 1.2.0); konduto neŝanĝita.
- La ŝlosiloj de la loka konservado nun uzas la prefikson `printreinteligente.` (`FFF.store.migrate` ĉe starto, antaŭ ĉiu legado): ekzistantaj datumoj estas konservataj aŭtomate, kaj malnovaj savkopioj `.fff.json` ankoraŭ povas esti importataj.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando; tuŝcelaj areoj kaj teksta grando korektitaj.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.5 — 2026-10-22
- Konservado: la ĝeneralaj ŝlosiloj de localStorage (fono, Moon-reĝimo, legreĝimo, sonefektoj, voĉoj, recenzo de 108 vortoj, informilo) nun portas la unikan prefikson `printreinteligente.`; ekzistantaj valoroj migras aŭtomate el la malnovaj ŝlosiloj.
- Alirebleco: la serĉkampo havas alireblan nomon; klavara fokuso estas videbla en la serĉpanelo kaj en la serĉkampo de la flanka breto.
- La blokaj mesaĝoj `alert()` estis anstataŭigitaj per nemodalaj tradukitaj sciigoj (role=status).

### 1.2.4 — 2026-10-22
- La lastaj interfacaj ĉenoj, ankoraŭ montrataj en la rumana en la aliaj lingvoj, nun estas tradukitaj: la kompleta scenara indekso, la fina transsendo kun la fina citaĵo kaj la subtena noto, kaj la sufikso “bildo bezonas interretan konekton” de la bildotitoloj. La romano kaj la recenzoj mem intence restas kiel tradukitaj.

### 1.2.3 — 2026-10-22
- La titolo de la paĝo, la titoloj de la sociaj kartoj kaj la bildaj priskriboj nun sekvas la lingvon de la interfaco (la eltiraĵo de la romano en la priskribo restas en la rumana, kiel fonta teksto).

### 1.2.2 — 2026-10-19
- La tuta rakonta teksto (Epilogo, ĉapitroj, scenaroj kaj la 108 recenzoj: 115 paĝoj) disponeblas en 7 tradukoj krom la rumana originalo (en, fr, it, es, pt, de, hu), sen retrofalo al la rumana; la serĉado, la A4-eksporto, la metadatenoj de la paĝo kaj la aŭdlibro uzas la elektitan lingvon. La juraj/demonstraj tekstoj restas en la rumana. SW-kaŝmemoro pi-v18.

### 1.1.0 — 2026-10-14
- Nova: legosignoj kaj notoj pri pasaĵoj kun Markdown-eksporto; savkopio .fff.json kaj travidebleca etikedo (komuna ilaro). SW-kaŝmemoro pi-v15.

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (fenestro “Terminoj kaj privateco”).

### 11-a de oktobro 2026 (rondo 7)
- Riparita: la maldiplojitaj grupoj en la flanka menuo (LA LIBRO, SCENAROJ, AGOJ ktp.) kaŝis la ligilojn nur vide (`max-height:0`); ili restis en la Tab-ordo kaj sub najbaraj elementoj (reala klako estis kaptita de la grupaj titoloj). Nun la maldiplojitaj grupoj estas `visibility:hidden` (kun transiro), do ili ne plu povas ricevi fokuson nek esti legataj de ekranlegiloj. Kontrolite: reala klako sur “Prologo” post malfermo de la grupo, 0 malobservoj de axe-core.
- Riparita: en leg-vido, la panelo de la aŭdlibro, la strio “Rezigno kaj terminoj” kaj la sciigo “Novaj funkcioj” estis en neniu ARIA-orientilo (axe-core `region`); nun ili havas `role="region"`/`role="status"`.

### 11-a de oktobro 2026 (rondo 6)
- Riparita: la 354 enliniaj traktiloj (`onclick`, `onchange` ktp.) estis anstataŭigitaj per delegita dispeĉero (`data-on-*` + unu aŭskultanto, sen eval/Function; dinamikaj argumentoj pasas tra blanka listo de funkcioj). Egaleco kontrolita sur 495 elementoj (0 diferencoj). La CSP nun havas `script-src` kun 16 sha256-haŝoj, sen `'unsafe-inline'`.

### 11-a de oktobro 2026
- Ĝisdatigita: la reala misio Artemis 2 ne plu estas priskribata kiel “planita”: provflugo ĉirkaŭ la Luno, lanĉita en aprilo 2026, surakviĝo en la Pacifiko la 10-an de aprilo 2026 (skipo Wiseman, Glover, Koch, Hansen). Fontoj kontrolitaj la 11.10.2026: NBC Palm Springs (10.04.2026), NASA. La fikcia teksto de la romano ne estis modifita.
- Riparita: la kinematografia enkonduko povas esti fermita per klavaro (la butono × nun estas `<button>`, plus la klavo Escape); la daŭro de 18,35 s de la enkonduko restas arta decido de la aŭtoro.
- Riparita: la bildoj de la libro (servataj de alexio.tf) havas anstataŭon per la alternativa teksto kiam mankas reto, anstataŭ rompita ikono.
- Riparita: fermitaj fenestroj/surtavoloj ne plu restas fokuseblaj (visibility:hidden); `<footer>`, dekoraciaj `aria-hidden` elementoj, neniu pozitiva `tabindex`; 0 malobservoj de axe-core ĉe 1280 kaj 360 px.
- Aldonita: CSP-politiko (meta) kun la deklaritaj gastigantoj (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev); kaŝmemoro de Service Worker pi-v12 (nun pi-v13).
- Neŝanĝita: la nombrilo “legata nun” restas simulita kaj tiel etikedita; la licenco/aŭtorrajto ne estis modifita (decido de la aŭtoro).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Angla resumo

“Printre inteligențe” estas interaga sf-romano (rumana originalo, kun tradukoj en 7 lingvojn) konstruita ĉirkaŭ la misio Artemis 2 de NASA, publikigita kiel retaplikaĵo: prologo, ĉapitroj, epilogo, 17 alternativaj scenaroj kaj 108 fikciaj recenzoj, kun integrita aŭdlibro. Ĝi konservas preferojn, leg-progreson kaj uzantajn tekstojn en localStorage. Ĝi kontaktas alexio.tf (bildoj), TTS-prokurilon en Cloudflare Workers, Google Translate (nur se vi elektas lingvon ekster la 8 inkluzivitaj) kaj finpunkton de API de artefarita inteligento (nur por la generaj funkcioj). Licenco: MIT.

## Revizio

Rondo 2 (2026-10-11): la provpeto al la TTS-prokurilo dum ŝargo estis anstataŭigita per eksplicita konsento en la voĉa panelo; la formuloj “senrete / sen telemetrio / funkcias tute en la retumilo” en la kaplinio, la oftaj demandoj, la privateca paĝo kaj la angla resumo estis faritaj pli precizaj (la teksto de la libro estas legebla senrete; bildoj, reta voĉo, tradukado kaj AI-funkcioj uzas eksterajn servojn); la fikcia noto pri la realaj nomoj de la skipanoj estis kompletigita en la paĝo (RO kaj EN). Licenco: MIT.

Revizio: 2026-10-10 — la retaj asertoj en ĉi tiu README kongruas kun la kodo (fetch al `tts-proxy.chiuta.workers.dev` — inkluzive de provpeto dum ŝargo —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; bildoj el `alexio.tf`). La kaplinio de la aplikaĵo diras “offline-first, no telemetry”, kaj la paĝo enhavas absolutajn formulojn (“funkcias tute en la retumilo”, en la angla resumo), kiuj ne konsideras ĉi tiujn vokojn; la licenco poste estis fiksita kiel MIT. Alirebleco riparita (kontrasto en ĉiuj temoj, etikedoj sur select-kampoj).
