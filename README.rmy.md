# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipe:** 2026-11-22

**Statuso:** stabilo · **Offline:** pesko — o lil, e 8 ćhibă ando fișiero, o ćerdipen, e notițe thaj i hartă e brankengiri kerena buti offline; trebul internet kaj e image katar alexio.tf, kaj e glaso online, kaj o prevodo ande aver ćhibă thaj kaj e funcții AI (dikh „Privatitate thaj rețea”)

Ćhibă le interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivo SF roman pa misia Artemis 2, „dikhlo katar e ćerhaja thaj e hipercivilizații”, e integrimo audiolilesa.

**Live:** https://chiuta.github.io/PrintreInteligente/

![Screenshot](screenshot.png)

## So si

„Printre inteligențe” si jekh dzivdo lil, publikuimo sar web aplicație (jekh baro fișiero `index.html`, thaj `sw.js`, `robots.txt`, `sitemap.xml` thaj image le dikhipnaske angle). O roman, inspirimo katar i misia NASA Artemis 2 (jekh proba phirdi pașo Ćhonuțo, zumavdi 10 aprilie 2026), thovel e ekipa ando jekh sasto gindimo scenario, kaj jekh tehnikano nasulipen mukhel len te ćeren jekh lași thaj sigo ućharipen pe Ćhonuț. Pala i pagina, o lil si jekh Prolog, duj kapitole, jekh Epilog, 17 aver scenarii ćidine ande 5 familii thaj 108 rodime recenzii ande 12 categorii (literarne, filosofikane, le cititorengire, katar e avutne AI, NHI, hipercivilizații thaj aver). I pagina phenel kaj si jekh gindimo buti, bi hramome le NASA vaj le CSA, thaj kaj si jekh khetane buti manuș–AI, phendi ando Epilog.

## Funcții

- Navigația pe sekțiuni (meniu rigate): o lil, e scenarii, e recenzii.
- Integrimo audiolil, e sintezasa le vorbakiri (online servisi vaj o lokalo glaso le browserosko), setări le glasoske thaj le redarea.
- Generative funcții „✨ Ťiri recenzia” thaj „🚀 Ťiro agorimos”, save vilin jekh API AI prekal jekh endpoint so šaj te setines (`/api/claude`).
- Rodipen, tema de zi/de rat, modo le cititnaske, opționale fundaluri thaj efekturi sunetosko, progreso le cititnaskoro thaj semne.
- O lil (Epilog, kapitole, 17 scenarii thaj 108 recenzii) si ande 8 ćhibă (romanesko originalo thaj anglicko, francuzo, italiko, spaniolo, portugalo, nemcko thaj ungro) ande o fișiero: i ćhib parudol andar o meniu „Prevoduri” bi nijekh rețeako rodipen, thaj o rodipen, o eksporto A4, e metadate la paginakere thaj o audiolil lena i alosardi ćhib. Pala e aver ćhibă le meniuske (62 sa) i pagina prevodisardol sar rodes prekal Google Translate.
- E prevoduri andar o fișiero sas ćerde e AI-sa thaj **trebun nativo verificipen**; e juridikane pagine thaj e demo teksturi ačhen ande romanes (si prevodime numai lengere titluri); o juridiko ćacipen thaj e medikale/fiziologikane pasaje (cifre le oxigenoske, doze) isi nevoja vi le specialistongere verificipnaski.
- Panelo le klaviaturakere skurtăturenge (putrdo e `?`-sa).
- Juridikane pagine ando aplicație: privatitate/GDPR, cookies, jekh buton „Mekh sa e lokale datele”.
- PWA: manifesto thaj Service Worker (`sw.js`).

## Harta le brankengiri thaj i aplicație amalipnaski (v2.1.0)

- **Harta le brankengiri.** Ando dialogo le arborosko le paramisako (🌳) jekh nevi sekțiune „Harta le brankengiri” sikavel i sasti struktura le lilesko: o jekhutno start (Prolog, Kapitole 1–2), e 5 familii le scenariengiri (A Poli le Dakhnesko, B Ekvatori, C 45°N, D Kosmos, E Extremuri) lengere 17 scenariesa, thaj o jekhutno agorimos (Epilog). Sako nodo si jekh buton so putrel i pagina vaj džal ando scenario andre late; e familii A–C save putrdan si semnuime sar dikhle. **Katar 2.2.0** sako katar e 17 scenarii lel vi jekh ✓ kana ačhilo ando maškarutni zona le ekranoskiri bar so kam 3 sekunde (jekh scenario dikhlo, na dovada kaj sas cititno), uzo kodoleske vi e familii D thaj E (andre ando Epilog) šaj te semnuin. E semne ačhen numai ande kado browseri thaj si phandle e „Mekh e salvuime alosaripen”-sa. Lel numai e datele le lilesere thaj o lokalo progreso; bi rețea.
- **NOMIA.** O ista dialogo si akana jekh sikavdo link kaj **NOMIA**, i amalipnaski aplicație la kale volumoski (protokolurile le kontaktoski Manuș·AI·NHI): https://chiuta.github.io/NOMIA/. Putrel ando nevo tab numai kana kliknines; NOMIA si ficțiune thaj konceptualne modelurya, na verificime faktură.
- E nevi interface teksturi si ande 8 ćhibă la aplicațiake; e versii fr/it/es/pt/de/hu si ćerde e AI-sa thaj na nativo verificime. Test: `tests/harta.test.mjs`.

## Ghid le userosko

Skurtături sikade katar i aplicație:

- `← →` angluni / piri pagina; `↑ ↓` scroll
- `Esc` phandel sako modal vaj panelo
- `/` vaj `Ctrl+F` putrel o rodipen
- `H` kher; `D` parudel i tema de zi/de rat
- `A` putrel o audiolil; `Space` play/pauză audiolil
- `?` sikavel i lista le skurtăturengiri

Pașia:

1. Citin andar o meniu rigate: Prolog, Kapitole 1-2, scenarii, recenzii, Epilog.
2. Le audiolileske pritisnin `A` thaj hasnavin Play/Pauză.
3. Pale aver ćhib putrav o meniu „Prevoduri” thaj aloso i ćhib. E 8 ćhibă andar o fișiero kerena buti offline; e aver hasnaven Google Translate (dikh i sekțiune la rețeaki).
4. „✨ Ťiri recenzia” thaj „🚀 Ťiro agorimos” bićhaven ťiro tekstos kaj jekh API AI numai kana ćereja ti buti (thaj konfirmin).
5. E lokale datele šaj te mekhen e „🗑️ Mekh sa e lokale datele akana”-sa andar i pagina le cookies/privatitateske.

## Privatitate thaj rețea

Lokalo (`localStorage`/`sessionStorage`), pala i pagina cookies la aplicațiaki: vizualne thaj audio preferințe (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` thaj aver), progreso thaj semne (`pi-progress`, `pi-bookmarks`), ťire vlastune recenzii thaj agorimata (`pi-reviews`, `pi-endings`, `c108entries`), konfirmipen le juridikane banerosko, thaj `nlSubs` (e adrese ande formulari le newsletterioske si ćerde sikle numai lokalo kale kodosa).

Trito hosturya save vilin:

- `alexio.tf`: ilustrativne image (rodine kana loadil; o jekh avrutno rodipen bi buti le userosko) thaj le sharing dikhipnaske angle.
- `tts-proxy.chiuta.workers.dev` (Cloudflare Worker kaj Azure Neural TTS): **numai te sikavdes sikado** „Azure Neural online glaso” ando panelo le glasoskoro le audilileskoro (opt-in, na si putrdo sar standard; i preferința ačhel ando `pi_azure_tts`); atunči si ćerdo jekh test rodipen thaj o tekstos so si citindo džal kaj o proxy le sintezake; bi opt-in hasnavdol o lokalo glaso le browserosko thaj kana loadil nijekh rodipen na bićhavdol kaj kado servisi.
- `translate.googleapis.com`: numai te alosines andar „Prevoduri” jekh ćhib avri katar e 8 andar o fișiero (ro, en, fr, it, es, pt, de, hu); o tekstos la paginakoro bićhavdol kaj Google Translate.
- Jekh API AI prekal `/api/claude` (o proxy `claude-proxy.worker.js` ando repozitorio, kaj o API Anthropic): numai te hasnavines „Ťiri recenzia” / „Ťiro agorimos”.
- Google Fonts: verificime ando audito (2026-10-10) — nane rodipen kaj `fonts.googleapis.com` / `fonts.gstatic.com`; i pagina le privatitateski phenel len numai pe kondiția.
- O formulari „Aver paramisi” (newsletter): o e-mail adresa si ćerdi sikli numai lokalo, ando `localStorage` (`nlSubs`); na bićhavdol khanikaj thaj khonik na lela notificări pe lakiri bazo, ako i konfirmipnaski mesaj phenel „Phenava tuke kana avela vareso nevo”.

I pagina le GitHub Pages-eskiri nane o drom `/api/claude`, de kodoleske e generativne funcții probabil na phenen khanči odothe, te na si setimo `window.PI_API_ENDPOINT`.

## Disclaimer

Ficțiune / speculația: o roman, e scenarii thaj e 108 recenzii si gindimata butya; e recenzii si gindime, thaj e valori „aktivne cititorengere” si simulime (semnuime „~simulated” pe pagina). O paramisi hasnavel e ćaće anava le ekipake Artemis 2 (Koch, Wiseman, Glover, Hansen) sar personaje ande jekh sasto fantastiko scenario; nane hramome le NASA-ja, CSA-ja, ESA-ja vaj e ekipa. E teksturi ćerde prekal „Ťiri recenzia” / „Ťiro agorimos” si ćerde katar jekh AI model thaj šaj te ovel ande lende greșale.

## Lokalo / offline hasnaripen

Skin o repozitorio thaj putr `index.html`: o tekstos le lilesko si ando fișiero thaj šaj te citines bi internet. Trebul internet kaj: o audiolil e online glasosa (opționalo; avere o lokalo glaso), prevodi ande aver ćhibă sar e 8 andar o fișiero, generativne funcții thaj e image katar alexio.tf. O Service Worker registrol pe drom `/sw.js` thaj kerel buti numai pe http(s), na andar jekh lokalo fișiero.

## Licența

MIT — dikh o fișiero [LICENSE](LICENSE). O autorsko ćacipen ačhel; o kodo thaj o tekstos le lilesko šaj te hasnaven, te kopiin, te parudelen thaj te ćhiven pale ando them, ačharipnaha i licența.

## Neve funcții (v1.1.0)

- **Semne thaj notițe pe pasaje** (o buton 📝 ando opral panelo): alosines jekh kotor andar jekh pagina (lil, scenarii, recenzii), ćhives jekh notiță; ačhel numai ando browseri (FFF.store), „Dža kaj o kotor” len tut kaj i pagina thaj o paragrafo, e notițe šaj te čhinen thaj te eksportin sar Markdown. Si alag katar e semne so si (`pi-bookmarks`), save ačhen bi parudipen.
- **Backup .fff.json** prekal o etiketa „Transparența” (klikin pe `v 1.1.0 · 2026-10-14` ande „Termeni & Privatitate”): eksportil/importil (opționalo e parola šifrimo) o progreso, e semne, e notițe thaj ťire vlastune recenzii; sikavel e ćidine klidurya thaj i deklarime rețea.
- Jekhutno kit (core, label, bundle). O rodipen so sas (Ctrl+K), o audiolil thaj o prevodo na sas parudine. Cache le Service Workerosko: pi-v15.
- E neve teksturi si ande ro, en, fr, it, es, pt, hu, de; e prevoduri fr/it/es/pt/hu/de si automatikane thaj na nativo verificime.
- Testurya: `tests/fff-r8.test.mjs` (rețea phandli; e image alexio.tf, rodine vi angleder, si avri katar o ginipen; 1280 thaj 360 px, axe 0 violări e putrdo dialogosa).

## Istoria / Changelog

Sasto changelog: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (angleder: v2.0.0)
- 2.2.0 (2026-10-27, angleder: v2.1.0): i harta le brankengiri akana semnuil e 17 scenarii (thaj e familii D thaj E) sar dikhle pala ≥3 s pe ekrano; neve test `tests/scenarii-vazute.test.mjs`.
- Nevo: „Harta le brankengiri” (5 familii, 17 scenarii, jekhutno start/agorimos) ando arboro le paramisako; sikavdo link kaj i amalipnaski aplicație NOMIA; notiți pa statuso/offline. Cache le Service Workerosko: pi-v24.

### 2.0.0 — 2026-10-26
- O drom le cititnaskoro: o scenario aloso ando Kapitolo 2 ačhel lokalo, o arboro le paramisako (🌳) sikavel e brankenge save sas dikhle thaj i istoria le alosaripnengiri, thaj o drom aloso šaj te eksportil sar jekh korkoro epizodo (HTML/TXT) andar o na parudo tekstos le lilesko.

### 1.2.9 — 2026-10-23

- E nativo dialogi `confirm()` si thode ande lenge thana e `FFF.dialog` so šaj te hasnaves, prevodime (kit 1.2.0); o ćeripen na parudilo.
- E klidurya le lokale ćidipnaske si akana e prefiksosa `printreinteligente.` (`FFF.store.migrate` ando start, angla sako cititipen): e datele so si ačhen korkoro, thaj e phurane backup-i `.fff.json` šaj te importin akana.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: thana le pipaipnaske thaj minimalo baripen le tekstosko; thana le pipaipnaske thaj baripen le tekstosko ćerde ćaće.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterații, apărare kontra clickjacking

### 1.2.5 — 2026-10-22
- Ćidipen: e generikane klidurya localStorage (fundal, modo Ćhon, modo le cititnaskoro, efekturi sunetosko, glasuri, recenzia 108-vorbakiri, newsletter) si akana e unikalo prefiksosa `printreinteligente.`; e valorile so si parudon korkoro andar e phurane klidurya.
- Accesibilitate: o ćerdipen o than le rodipnaske si les jekh nav so šaj te hasnaves; o fokuso le klaviaturakoro dikhel pe ando panelo le rodipnaskoro thaj ando than le rodipnaskoro le rigate.
- E phandle mesaje `alert()` si thode e na-modale prevodime notificări (role=status).

### 1.2.4 — 2026-10-22
- E ultime interface stringuri so ća sikavdile ande romanes ande e aver ćhibă si akana prevodime: o sasto indekso le scenariengoro, i agorutni transmisia e phandle citatosa thaj i notiță le sprijinoski, thaj o sufikso „e image rodel internet” le dikhipnaskere skriptengoro. O roman thaj e recenzii korkoro ačhen sar prevodime, ando gindo.

### 1.2.3 — 2026-10-22
- O titlu le paginakoro, e titluri le social-kartengoro thaj e vakeripnaskere pa image lena akana i ćhib le interfaceskiri (o kotor le romanosko ando vakeripen ačhel ande romanes, sar o sursa tekstos).

### 1.2.2 — 2026-10-19
- Sasto o naraativo tekstos (Epilog, kapitole, scenarii thaj e 108 recenzii: 115 pagine) si ande 7 prevoduri pašo romanesko originalo (en, fr, it, es, pt, de, hu), bi te peles pale ande romanes; o rodipen, o eksporto A4, e metadate la paginakere thaj o audiolil hasnaven i alosardi ćhib. E juridikane/demo teksturi ačhen ande romanes. SW cache pi-v18.

### 1.1.0 — 2026-10-14
- Nevo: semne thaj notițe pe pasaje e eksportosa Markdown; backup .fff.json thaj etiketa le transparențake (jekhutno kit). SW cache pi-v15.

### 1.0.0 — 2026-10-12
- I versia thaj i data le ultimo neviponi si sikavde ando aplicație (o prozori „Termeni & Privatitate”).

### 11 oktombre 2026 (runda 7)
- Ćerdo ćaće: e phandle grupe ando meniu rigate (O LIL, SCENARII, AKȚIUNI thaj aver) garadine e linkuri numai vizualno (`max-height:0`); ačhenas ando Tab-orderi thaj tel e pašutne elemente (jekh ćaći klikin sas lino katar e titluri le grupengere). Akana e phandle grupe si e `visibility:hidden` (tranzițiasa), uzo kodoleske na šaj te len fokusos vaj te citin len e ekranoskere cititorya. Verificimo: ćaći klikin pe „Prolog” palal o putripen le grupako, 0 violări axe-core. Cache le Service Workerosko: pi-v14.
- Ćerdo ćaće: ando modo le cititnaskoro, o panelo le audilileskoro, i linija „Disclaimer & Termeni” thaj i notificare „Neve funcții” sas ande nijekh ARIA landmark (axe-core `region`); akana si len `role="region"`/`role="status"`.

### 11 oktombre 2026 (runda 6)
- Ćerdo ćaće: e 354 inline handlerya (`onclick`, `onchange` thaj aver) si thode e delegimo dispatcheriha (`data-on-*` + jekh listener, bi eval/Function; e dinamikane argumenturya džan prekal jekh whitelist le funkciengiri). Paritatea verificime pe 495 elemente (0 diferențe). O CSP si akana `script-src` e 16 hashurya sha256, bi `'unsafe-inline'`.

### 11 oktombre 2026
- Nevipen: i ćaći misia Artemis 2 na si but diklji sar „planuime”: jekh proba phirdi pašo Ćhon, startime ando aprilie 2026, wodavipen ando Pacifiko 10 aprilie 2026 (ekipa Wiseman, Glover, Koch, Hansen). Surse verificime 11.10.2026: NBC Palm Springs (10.04.2026), NASA. O gindimo tekstos le romanosko na sas parudo.
- Ćerdo ćaće: o kinematografiko intro šaj te phandel katar i klaviatura (o buton × si akana jekh `<button>`, thaj o taste Escape); o 18,35 s le introske ačhel jekh artistikano zumavipen le autoroski.
- Ćerdo ćaće: e image le lilesere (anglo alexio.tf) si len jekh thaipe e alternativo tekstosa kana našti rețea, na jekh phagli ikona.
- Ćerdo ćaće: e phandle prozurya/overlay-ia na ačhen fokusabile (visibility:hidden); `<footer>`, e dekorativne elemente `aria-hidden`, nijekh pozitivo `tabindex`; 0 violări axe-core pe 1280 thaj 360 px.
- Thodo: politika CSP (meta) e deklarime hostosa (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev); cache Service Worker pi-v12 (akana pi-v13).
- Bi parudipen: o ginipen „citin akana” ačhel simulimo thaj semnuime sar kadava; i licența/autorsko ćacipen na sas parude (o gindo le autoroskoro).

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Anglicko rezumato

„Printre inteligențe” si jekh interaktivo SF roman (romanesko originalo, e prevodenca ande 7 ćhibă) ćerdo pašo misia NASA Artemis 2, publikuimo sar web aplicație: prolog, kapitole, epilog, 17 aver scenarii thaj 108 gindime recenzii, e integrimo audiolilesa. Ćidel e preferințe, o progreso le cititnaskoro thaj e teksturi le userosere ando localStorage. Vilil kaj alexio.tf (image), jekh TTS proxy pe Cloudflare Workers, Google Translate (numai te alosines jekh ćhib avri katar e 8 andar o fișiero) thaj jekh endpoint API AI (numai le generativne funcciengire). Licența: MIT.

## Audito

Runda 2 (2026-10-11): o test rodipen kaj o TTS proxy kana loadil sas thodo e jekh sikavdo opt-in ando panelo le glasoskoro; e vakeripnaskere „offline / bi telemetria / kerel buti sasto ando browseri” ando header, FAQ, i pagina le privatitateski thaj o EN rezumato si ćerde maj ćaće (o tekstos le lilesko šaj te citines offline; e image, o online glaso, o prevodo thaj e funcții AI hasnaven avrutne servisi); i notiță le ficțiunake pa ćaće anava le ekipake si kompletime pe pagina (RO thaj EN). Licența: MIT.

Audito: 2026-10-10 — e rețeako vakeripnaskere ande kado README si sar o kodo (fetch kaj `tts-proxy.chiuta.workers.dev` — e test rodipen kana loadil vi lo —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; image katar `alexio.tf`). O header la aplicațiako phenel „offline-first, no telemetry”, thaj i pagina ćidel absolutne vakeripnaskere („kerel buti sasto ando browseri”, ando anglicko rezumato) so na dikhen kale vilipnen; i licența sas pale thodi sar MIT. Accesibilitate ćerdi ćaće (kontrasto ande sa e teme, etikete pe e select fielduri).
