# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** qısmen — kitabnıñ metni, ekleñen 8 til, qıdırma, notlar ve dal haritası oflayn çalışa; alexio.tf'teki resimler, onlayn ses, öger tillerge tercime ve suni zekâ imkânları içün internet kerek (bak. “Mahremiyet ve ağ”)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Artemis 2 vazifesi aqqında, “yıldızlar ve ipermedeniyetler tarafından tenqitlengen”, birleştirilgen sesli kitablı etkileşimli ilmiy hayalıy roman.

**Canlı:** https://chiuta.github.io/PrintreInteligente/

![Ekran körünişi](screenshot.png)

## Bu nedir

“Printre inteligențe” — veb ilâve olaraq neşir etilgen (bir büyük `index.html` dosyası, ayrıca `sw.js`, `robots.txt`, `sitemap.xml` ve ögünden körüw resimleri) yaşağan kitaptır. NASA'nıñ Artemis 2 vazifesinden (2026 senesi 10 aprelde tamamlanğan Ay sınav uçuşı) ilham alğan roman, ekipajnı bir teknik arızanıñ olarnı acele Ay'ğa inmege mecbur etken büsbütün hayalıy senariyağa yerleştire. Saifege köre kitab Prolog, eki bölük, Epilog, 5 ailege toplanğan 17 alternativ senariya ve 12 kategoriyada (edebiy, felsefiy, okuyıcı, kelecek suni zekâlardan, NHI, ipermedeniyetler ve ilâhre) 108 hayalıy tenqit ihtiva eter. Saife bunıñ NASA yaki CSA ile bağlı olmağan bedii eser olğanını ve Epilog'da bildirilgen insan–suni zekâ bile işbirliği olğanını bildire.

## İmkânlar

- Bölüklerge köre gezinüv (yan menyu): kitab, senariyalar, tenqitler.
- Nutuq sintezi (onlayn hızmet yaki brauzerniñ yerli sesi), ses ve oynatuv sazlamaları ile birleştirilgen sesli kitab.
- Sazlanılabilir bir soñ nöqta (`/api/claude`) vasıtasınen suni zekâ API'sini çağıran “✨ Seniñ tenqidiñ” ve “🚀 Seniñ soñuñ” üretici imkânları.
- Qıdırma, kündüz/gece teması, oquw rejimi, ihtiyariy arqa fonlar ve ses effektleri, oquw ilerlemesi ve işaretler.
- Kitab (Epilog, bölüklerı, 17 senariya ve 108 tenqit) dosyağa ekleñen 8 tilde (Rumın aslı ve ingliz, fransuz, italyan, ispan, portugal, alman ve macar) bar: til, hiç bir ağ talebi olmadan “Tercimeler” menyusından deñiştirile; qıdırma, A4 ihraç, saife meta-malümatı ve sesli kitab saylanğan tilni ketirle. Menyudaki öger tiller içün (cemi 62) saife talep üzerine Google Translate vasıtasınen tercime etile.
- Dosyağa ekleñen tercimeler suni zekâ yardımınen yapılğan ve **ana tilni bilgenler tarafından tekşerilmesi kerek**; yuridik saifeler ve demo metinler Rumın tilinde qala (tek serlevalar tercime etilgen); yuridik mezmun ve tıbbiy/fiziologik parçalar (oksigen ölçüleri, dozalar) da mütehassıs tekşerüvini talap eter.
- Klaviatura qısqa yollarınıñ paneli (`?` ile açıla).
- Ilâve içinde yuridik saifeler: mahremiyet/GDPR, cookies, “Cümle yerli malümatnı sil” düymesi.
- PWA: manifest ve Service Worker (`sw.js`).

## Dal haritası ve yoldaş ilâve (v2.1.0)

- **Dal haritası.** Hikâye ağacı diyalogında (🌳) yañı “Dal haritası” bölügi kitabnıñ bütün yapısını köstere: ortaq başlanğıç (Prolog, 1–2-nci bölükler), 17 senariyası ile 5 senariya ailesi (A Cenüp Qutub, B Ekvator, C 45°Ş, D Uzay, E Aşırılıqlar) ve ortaq soñ (Epilog). Er bir düğüm saifeni açqan yaki saife içindeki senariyağa atlağan düymedir; siz açqan A–C aileleri ziyaret etilgen olaraq işaretlene. **2.2.0'dan berli** 17 senariyanıñ er biri ekranıñ orta şeridinde eñ az 3 saniye qalğanda ✓ ala (körülgen senariya, oqulğanınıñ isbatı degil); bunıñ içün D ve E aileleri (Epilog içinde) de endi işaretlenip olalar. İşaretler tek bu brauzerde saqlana ve “Saqlanğan saylavlarnı sil” ile temizlene. Tek kitabnıñ öz malümatını ve yerli ilerlemeni qullana; ağ yoq.
- **NOMIA.** Şu diyalogda endi bu ciltniñ yoldaş ilâvesi **NOMIA**'ğa (İnsan·SZ·NHI temas protokolları) açıq bağ bar: https://chiuta.github.io/NOMIA/. Tek tıqlağanıñızda yañı sekmede açıla; NOMIA — hayal ve kontseptual modeller, tasdiqlengen aqiqatlar degil.
- Yañı arayüz metinleri ilâvenıñ 8 tilindedir; fr/it/es/pt/de/hu versiyaları suni zekâ yardımınen ve ana tilni bilgenler tarafından tasdiqlenmegen. Sınav: `tests/harta.test.mjs`.

## Qullanıcı rehberi

İlâve tarafından köstergen qısqa yollar:

- `← →` evelki / soñraki saife; `↑ ↓` aydav
- `Esc` er bir modal pencereni yaki panelni qapata
- `/` yaki `Ctrl+F` qıdırmanı aça
- `H` baş saife; `D` kündüz/gece temasını deñiştire
- `A` sesli kitabnı aça; `Space` sesli kitabnı oynata/toqtata
- `?` qısqa yollar cedvelini köstere

Adımlar:

1. Yan menyudan oquñız: Prolog, 1-2-nci bölükler, senariyalar, tenqitler, Epilog.
2. Sesli kitab içün `A` tuşuna basıñız ve Oynat/Toqtat'nı qullanıñız.
3. Öger til içün “Tercimeler” menyusını açıñız ve tilni saylañız. Dosyağa ekleñen 8 til oflayn çalışa; ögerleri Google Translate qullana (bak. ağ bölügi).
4. “✨ Seniñ tenqidiñ” ve “🚀 Seniñ soñuñ” metniñizni suni zekâ API'sine tek siz areket etkeninizde (ve tasdiqlağanıñızda) yibere.
5. Yerli malümat cookies/mahremiyet saifesindeki “🗑️ Cümle yerli malümatnı şimdi sil” ile silinip ola.

## Mahremiyet ve ağ

İlâvenıñ cookies saifesine köre yerli (`localStorage`/`sessionStorage`): körünüv ve ses tercihleri (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` ve ilâhre), ilerleme ve işaretler (`pi-progress`, `pi-bookmarks`), öz tenqitleriñiz ve soñlarıñız (`pi-reviews`, `pi-endings`, `c108entries`), yuridik banner tasdiğı ve `nlSubs` (bülten formasına kirsetilgen adresler bu kod tarafından tek yerli saqlana).

Temas etilgen üçünci taraf hostlar:

- `alexio.tf`: tasvirli resimler (yüklengende talap etile; qullanıcı areketi olmadan yapılğan yalğız tış talap) ve paylaşuv ögünden körüwleri.
- `tts-proxy.chiuta.workers.dev` (Azure Neural TTS'ge Cloudflare Worker): **tek sesli kitabnıñ ses panelinde** “Azure Neural onlayn ses” **açıqça işaretlegeniñizde** (ihtiyariy qoşulma, ögünden ketken alda sönük; tercih `pi_azure_tts` içinde saqlana); o vaqıt sınav talabı yapıla ve oqulğan metin sintez içün proxy'ge bara; qoşulmasız brauzerniñ yerli sesi qullanıla ve yüklengende bu hızmetke hiç bir talap yiberilmey.
- `translate.googleapis.com`: tek “Tercimeler” menyusından dosyağa ekleñen 8 tilden (ro, en, fr, it, es, pt, de, hu) başqa til saylağanıñızda; saife metni Google Translate'ke yiberile.
- `/api/claude` vasıtasınen suni zekâ API'si (depodaki `claude-proxy.worker.js` proxy'si arqalı Anthropic API'sine): tek “Seniñ tenqidiñ” / “Seniñ soñuñ” qullansañız.
- Google Fonts: tekşerüvde tasdiqlengen (2026-10-10) — `fonts.googleapis.com` / `fonts.gstatic.com`'ğa talap yoq; mahremiyet saifesi olarnı tek şartlı surette añdıra.
- “Soñraki ikâye” forması (bülten): e-poçta adresi tek yerli, `localStorage` içinde (`nlSubs`) saqlana; hiç bir yerge yiberilmey ve tasdiq haberi “Yañı bir şey çıqqanda saña haber bererim” dese de, buña esaslanıp kimse haber almaycaq.

GitHub Pages'te yerleştirilgen saifede `/api/claude` yolu yoq; bunıñ içün `window.PI_API_ENDPOINT` sazlanmağan oldıqça üretici imkânlar orada büyük ihtimal cevap bermeyler.

## Mesuliyetten feragat

Hayal / spekülâsiya: roman, senariyalar ve 108 tenqit bedii eserlerdir; tenqitler hayalıydır ve “faal okuyıcılar” kıymetleri simulâsiyalıdır (saifede “~simulated” olaraq işaretlengen). Ikâye Artemis 2 ekipajınıñ aqiqiy adlarını (Koch, Wiseman, Glover, Hansen) büsbütün hayalıy senariyada qaraqterler olaraq qullana; NASA, CSA, ESA yaki ekipaj ile bağlı degil. “Seniñ tenqidiñ” / “Seniñ soñuñ” ile yaratılğan metinler suni zekâ modeli tarafından yaratıla ve yañlışlıqlar ihtiva etip ola.

## Yerli / oflayn qullanuv

Depoyı yükleñiz ve `index.html` dosyasını açıñız: kitabnıñ metni dosyağa ekleñen ve internetsiz oqulıp ola. İnternet bular içün kerek: onlayn sesli sesli kitab (ihtiyariy; aksi alda yerli ses), ekleñen 8 tilden başqa tillerge tercimeler, üretici imkânlar ve alexio.tf'teki resimler. Service Worker `/sw.js` yolunda tizile ve tek http(s) üzerinden çalışa, yerli dosyadan degil.

## Lisenziya

MIT — [LICENSE](LICENSE) dosyasına bakıñız. Müellif aqları saqlana; kod ve kitabnıñ metni lisenziya haberi saqlanğan ekende qullanılıp, kopiyalanıp, deñiştirilip ve qayta taqsim etilip ola.

## Yañı imkânlar (v1.1.0)

- **Parçalarğa işaretler ve notlar** (üst çubuqtaki 📝 düymesi): saifeden (kitab, senariyalar, tenqitler) bir parça saylaysıñız, bir not ilâve etesiñiz; tek brauzerde saqlana (FFF.store), “Parçağa bar” sizni ilgili saifege ve abzağa alıp bara, notlar silinip ve Markdown olaraq ihraç etilip ola. Olar bar olğan işaretlerden (`pi-bookmarks`) ayrıdır; olar deñişmey qala.
- “Şeffaflıq” etiketi vasıtasınen **.fff.json zapası** (“Şartlar ve Mahremiyet” içindeki `v 1.1.0 · 2026-10-14` üstüne tıqlañ): ilerlemeni, işaretlerni, notlarnı ve öz tenqitleriñizni (ihtiyariy suretle parol ile şifrelengen) ihraç/idhal ete; saqlanğan açqıçlarnı ve bildirilgen ağnı köstere.
- Ortaq tüzlem (core, label, bundle). Bar olğan qıdırma (Ctrl+K), sesli kitab ve tercime deñiştirilmedi. Service Worker keşi: pi-v15.
- Yañı metinler ro, en, fr, it, es, pt, hu, de tillerindedir; fr/it/es/pt/hu/de tercimeleri otomatik ve ana tilni bilgenler tarafından tasdiqlenmegen.
- Sınavlar: `tests/fff-r8.test.mjs` (ağ bloklanğan; evelden de talap etilgen alexio.tf resimleri sayımdan çıqarılğan; 1280 ve 360 px, diyalog açıq ekende axe 0 bozuv).

## Tarih / Deñişikliklär jurnalı

Tam deñişikliklär jurnalı: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (evelki: v2.0.0)
- 2.2.0 (2026-10-27, evelki: v2.1.0): dal haritası endi 17 senariyanı (ve D ile E ailelerini) ekranda ≥3 san. qalğandan soñ körülgen olaraq işaretley; yañı sınav `tests/scenarii-vazute.test.mjs`.
- Yañı: hikâye ağacında “Dal haritası” (5 aile, 17 senariya, ortaq başlanğıç/soñ); yoldaş NOMIA ilâvesine açıq bağ; vaziyet/oflayn notları. Service Worker keşi: pi-v24.

### 2.0.0 — 2026-10-26
- Okuyıcınıñ yolu: 2-nci bölükte saylanğan senariya yerli saqlana, hikâye ağacı (🌳) ziyaret etilgen dallarnı ve saylav tarihını köstere, saylanğan yol ise deñiştirilmegen kitab metninden ayrı bir epizod olaraq (HTML/TXT) ihraç etilip ola.

### 1.2.9 — 2026-10-23

- Yerli `confirm()` diyalogları añlaşılır ve tercime etilgen `FFF.dialog` ile deñiştirildi (tüzlem 1.2.0); areket deñişmedi.
- Yerli saqlav açqıçları endi `printreinteligente.` ögünligini taşıy (açılışta, er oquwdan evel `FFF.store.migrate`): bar olğan malümat avtomatik saqlana ve eski `.fff.json` zapasları yine idhal etilip ola.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: tuşuv maqsatları ve eñ az metin büyüklüği; tuşuv maqsatları ve metin büyüklüği tüzetildi.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrarlama, clickjacking'ke qarşı qorçalav

### 1.2.5 — 2026-10-22
- Saqlav: umumiy localStorage açqıçları (arqa fon, Ay rejimi, oquw rejimi, ses effektleri, sesler, 108 sözlük tenqit, bülten) endi biricik `printreinteligente.` ögünligini taşıy; bar olğan kıymetler eski açqıçlardan avtomatik köçürile.
- Qolaylıq: qıdırma alanınıñ añlaşılır adı bar; qıdırma panelinde ve yan paneldeki qıdırma alanında klaviatura fokusı körüne.
- Bloklayıcı `alert()` haberleri modal olmağan tercime etilgen bildirimlerge (role=status) deñiştirildi.

### 1.2.4 — 2026-10-22
- Öger tillerde yine Rumın tilinde köstergen soñki arayüz satırları endi tercime etildi: tam senariya fihristi, qapatuv sözü ve destek notu ile soñki ketirim ve şekil yazılarındaki “resim internet bağlantısını talap eter” soñ eki. Romannıñ ve tenqitlerniñ özü qasten tercime etilgenı kibi qala.

### 1.2.3 — 2026-10-22
- Saife serlevası, içtimaiy kart serlevaları ve resim tasvirleri endi arayüz tilini ketirle (tasvirdeki roman parçası ana metin olaraq Rumın tilinde qala).

### 1.2.2 — 2026-10-19
- Bütün anlatuv metni (Epilog, bölüklerı, senariyalar ve 108 tenqit: 115 saife) Rumın aslından ğayrı 7 tercimede (en, fr, it, es, pt, de, hu) Rumın tiline qaytmadan bar; qıdırma, A4 ihraç, saife meta-malümatı ve sesli kitab saylanğan tilni qullana. Yuridik/demo metinler Rumın tilinde qala. SW keşi pi-v18.

### 1.1.0 — 2026-10-14
- Yañı: Markdown ihraçlı parçalarğa işaretler ve notlar; .fff.json zapası ve şeffaflıq etiketi (ortaq tüzlem). SW keşi pi-v15.

### 1.0.0 — 2026-10-12
- Sürüm ve soñki yañartma tarihi ilâvede köstergen (“Şartlar ve Mahremiyet” penceresi).

### 2026 senesi 11 oktâbr (7-nci devir)
- Tüzetildi: yan menyudaki yıyılğan gruplar (KİTAB, SENARİYALAR, AREKETLER ve ilâhre) bağlarnı tek körünüv cihetinden yaşıra edi (`max-height:0`); olar Tab sırasında ve qomşu elementler astında qalalar edi (aqiqiy tıqlav grup serlevaları tarafından tutula edi). Endi yıyılğan gruplar `visibility:hidden` (keçiş ile) halındadır, bunıñ içün fokuslanmaylar ve ekran oquyıcıları tarafından oqulmaylar. Tekşerildi: grupnı açqandan soñ “Prolog” üzerinde aqiqiy tıqlav, 0 axe-core bozuvı. Service Worker keşi: pi-v14.
- Tüzetildi: oquw körünişinde sesli kitab paneli, “Mesuliyetten feragat ve Şartlar” şeridi ve “Yañı imkânlar” bildirüvi hiç bir ARIA landmark içinde degil edi (axe-core `region`); endi olarda `role="region"`/`role="status"` bar.

### 2026 senesi 11 oktâbr (6-ncı devir)
- Tüzetildi: 354 satır içi işleyici (`onclick`, `onchange` ve ilâhre) vekâlet etilgen dispetçer ile (`data-on-*` + bir dinleyici, eval/Function yoq; dinamik argumentler funktsiyalarnıñ aq cedveli arqalı keçe) deñiştirildi. Eşdeğerlik 495 elementte tekşerildi (0 fark). CSP endi `'unsafe-inline'` olmadan 16 sha256 hash'li `script-src` ihtiva ete.

### 2026 senesi 11 oktâbr
- Yañartıldı: aqiqiy Artemis 2 vazifesi endi “rejelengen” olaraq tasvirlenmey: Ay etrafında sınav uçuşı, 2026 senesi aprelde başlatılğan, 2026 senesi 10 aprelde Pasifik okyanusına inüv (ekipaj Wiseman, Glover, Koch, Hansen). Menbalar 11.10.2026 tarihinde tekşerildi: NBC Palm Springs (10.04.2026), NASA. Romannıñ hayalıy metni deñiştirilmedi.
- Tüzetildi: kinematografik kirişni klaviaturadan qapatıp ola (× düymesi endi `<button>`, ayrıca Escape tuşu); kirişniñ 18,35 san. devamlığı müellifniñ sanat qararı olaraq qala.
- Tüzetildi: kitabnıñ resimleri (alexio.tf'ten berilgen) ağ olmağanda sınıq nışan yerine alternativ metin ile deñiştirile.
- Tüzetildi: qapalı pencereler/qatlamlar endi fokuslanıp olmaylar (visibility:hidden); `<footer>`, bezekli `aria-hidden` elementleri, müsbet `tabindex` yoq; 1280 ve 360 px'te 0 axe-core bozuvı.
- Ekleñdi: bildirilgen hostlar (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev) ile CSP siyaseti (meta); Service Worker keşi pi-v12 (endi pi-v13).
- Deñişmedi: “şimdi oquyalar” sayğıçı simulâsiyalı ve öyle işaretlengen olaraq qala; lisenziya/müellif aqları deñiştirilmedi (müellifniñ qararı).

## Müellif

Alexio — Alexandru-Ionuț Chiuță, temas: alexio@trom.tf

## İngliz tilinde qısqa mezmun

“Printre inteligențe” NASA'nıñ Artemis 2 vazifesi etrafında qurulğan, veb ilâve olaraq neşir etilgen etkileşimli ilmiy hayalıy romandır (Rumın aslı, 7 tilge tercime ile): prolog, bölüklerı, epilog, 17 alternativ senariya ve 108 hayalıy tenqit, birleştirilgen sesli kitab ile. Tercihlerni, oquw ilerlemesini ve qullanıcı metinlerini localStorage'da saqlay. alexio.tf (resimler), Cloudflare Workers üzerinde TTS proxy, Google Translate (tek ekleñen 8 tilden başqa til saylağanıñızda) ve suni zekâ API soñ nöqtası (tek üretici imkânlar içün) ile temasqa kire. Lisenziya: MIT.

## Tekşerüv

2-nci devir (2026-10-11): yüklengende TTS proxy'ge yapılğan sınav talabı ses panelindeki açıq ihtiyariy qoşulma ile deñiştirildi; başlıqtaki, SSS'teki, mahremiyet saifesindeki ve ingliz tilindeki qısqa mezmundaki “oflayn / telemetriya yoq / bütünley brauzerde çalışa” ifadeleri daa anıq yapıldı (kitab metnini oflayn oqup ola; resimler, onlayn ses, tercime ve suni zekâ imkânları tış hızmetlerni qullana); ekipaj azalarınıñ aqiqiy adları aqqındaki hayal notu saifede tamamlandı (RO ve EN). Lisenziya: MIT.

Tekşerüv: 2026-10-10 — bu README'deki ağ beyanları kodğa muvafıqtır (`tts-proxy.chiuta.workers.dev`'ge fetch — yüklengendeki sınav talabı da kirip —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; `alexio.tf`'ten resimler). İlâve başlığı “offline-first, no telemetry” dey ve saife bu çağırışlarnı hesapqa almağan mutlaq ifadelerni (ingliz tilindeki qısqa mezmundaki “bütünley brauzerde çalışa”) ihtiva ete; lisenziya soñra MIT olaraq belgilendi. Qolaylıq tüzetildi (er temada kontrast, saylav alanlarında etiketler).
