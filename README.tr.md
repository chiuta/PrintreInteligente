# Printre inteligențe

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** kısmen — kitabın metni, dahil edilen 8 dil, arama, notlar ve dal haritası çevrimdışı çalışır; alexio.tf'deki görseller, çevrimiçi ses, diğer dillere çeviri ve yapay zekâ özellikleri için internet gerekir (bkz. “Gizlilik ve ağ”)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Artemis 2 görevi hakkında, “yıldızlar ve hipermedeniyetler tarafından eleştirilen”, bütünleşik sesli kitaplı etkileşimli bir bilimkurgu romanı.

**Canlı:** https://chiuta.github.io/PrintreInteligente/

![Ekran görüntüsü](screenshot.png)

## Nedir

“Printre inteligențe”, bir web uygulaması olarak yayımlanan (tek bir büyük `index.html` dosyası, ayrıca `sw.js`, `robots.txt`, `sitemap.xml` ve önizleme görselleri) yaşayan bir kitaptır. NASA'nın Artemis 2 görevinden (10 Nisan 2026'da tamamlanan bir Ay test uçuşu) esinlenen roman, mürettebatı, teknik bir arızanın onları acil bir Ay inişine zorladığı tamamen kurgusal bir senaryoya yerleştirir. Sayfaya göre kitap bir Prolog, iki bölüm, bir Epilog, 5 aileye ayrılmış 17 alternatif senaryo ve 12 kategoride (edebi, felsefi, okur, gelecekteki yapay zekâlardan, NHI, hipermedeniyetler vb.) 108 kurgusal eleştiri içerir. Sayfa, bunun NASA veya CSA ile bağlantısı olmayan bir kurgu eseri olduğunu ve Epilog'da açıklanan bir insan–yapay zekâ iş birliği olduğunu beyan eder.

## Özellikler

- Bölümlere göre gezinme (yan menü): kitap, senaryolar, eleştiriler.
- Konuşma sentezi (çevrimiçi hizmet veya tarayıcının yerel sesi), ses ve oynatma ayarlarıyla bütünleşik sesli kitap.
- Yapılandırılabilir bir uç nokta (`/api/claude`) üzerinden bir yapay zekâ API'sini çağıran “✨ Senin eleştirin” ve “🚀 Senin sonun” üretken özellikleri.
- Arama, gündüz/gece teması, okuma modu, isteğe bağlı arka planlar ve ses efektleri, okuma ilerlemesi ve yer imleri.
- Kitap (Epilog, bölümler, 17 senaryo ve 108 eleştiri) dosyaya dahil 8 dilde (Romence orijinal ile birlikte İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca) mevcuttur: dil, hiçbir ağ isteği yapılmadan “Çeviriler” menüsünden değiştirilir; arama, A4 dışa aktarımı, sayfa üst verileri ve sesli kitap seçilen dili izler. Menüdeki diğer diller için (toplam 62) sayfa, istek üzerine Google Translate aracılığıyla çevrilir.
- Dosyaya dahil edilen çeviriler yapay zekâ yardımıyla üretilmiştir ve **ana dili konuşanlar tarafından gözden geçirilmelidir**; yasal sayfalar ve demo metinleri Romence kalır (yalnızca başlıkları çevrilmiştir); yasal içerik ile tıbbi/fizyolojik pasajlar (oksijen değerleri, dozlar) da uzman incelemesi gerektirir.
- Klavye kısayolları paneli (`?` ile açılır).
- Uygulama içi yasal sayfalar: gizlilik/GDPR, çerezler, bir “Tüm yerel verileri sil” düğmesi.
- PWA: manifest ve Service Worker (`sw.js`).

## Dal haritası ve eşlik eden uygulama (v2.1.0)

- **Dal haritası.** Hikâye ağacı iletişim kutusunda (🌳) yeni bir “Dal haritası” bölümü kitabın tüm yapısını gösterir: ortak başlangıç (Prolog, Bölüm 1–2), 17 senaryosuyla 5 senaryo ailesi (A Güney Kutbu, B Ekvator, C 45°K, D Uzay, E Uçlar) ve ortak son (Epilog). Her düğüm, sayfayı açan veya sayfanın içindeki senaryoya atlayan bir düğmedir; açtığınız A–C aileleri ziyaret edilmiş olarak işaretlenir. **2.2.0'dan beri** 17 senaryonun her biri, ekranın orta bandında en az 3 saniye kaldığında ✓ alır (görülmüş bir senaryo, okunduğunun kanıtı değildir); böylece D ve E aileleri (Epilog içinde) de artık işaretlenebilir. İşaretler yalnızca bu tarayıcıda tutulur ve “Kaydedilmiş seçimleri sil” ile temizlenir. Yalnızca kitabın kendi verilerini ve yerel ilerlemeyi kullanır; ağ yoktur.
- **NOMIA.** Aynı iletişim kutusunda artık bu cildin eşlik eden uygulaması **NOMIA**'ya (İnsan·YZ·NHI iletişim protokolleri) açık bir bağlantı vardır: https://chiuta.github.io/NOMIA/. Yalnızca tıkladığınızda yeni sekmede açılır; NOMIA kurgu ve kavramsal modellerdir, doğrulanmış gerçekler değildir.
- Yeni arayüz metinleri uygulamanın 8 dilindedir; fr/it/es/pt/de/hu sürümleri yapay zekâ destekli olup ana dili konuşanlarca doğrulanmamıştır. Test: `tests/harta.test.mjs`.

## Kullanım kılavuzu

Uygulamanın gösterdiği kısayollar:

- `← →` önceki / sonraki sayfa; `↑ ↓` kaydırma
- `Esc` herhangi bir kipli pencereyi veya paneli kapatır
- `/` veya `Ctrl+F` aramayı açar
- `H` ana sayfa; `D` gündüz/gece temasını değiştirir
- `A` sesli kitabı açar; `Space` sesli kitabı oynatır/duraklatır
- `?` kısayolların listesini gösterir

Adımlar:

1. Yan menüden okuyun: Prolog, Bölüm 1-2, senaryolar, eleştiriler, Epilog.
2. Sesli kitap için `A` tuşuna basın ve Oynat/Duraklat'ı kullanın.
3. Başka bir dil için “Çeviriler” menüsünü açın ve dili seçin. Dosyaya dahil 8 dil çevrimdışı çalışır; diğerleri Google Translate kullanır (bkz. ağ bölümü).
4. “✨ Senin eleştirin” ve “🚀 Senin sonun”, metninizi yalnızca siz işlem yaptığınızda (ve onayladığınızda) bir yapay zekâ API'sine gönderir.
5. Yerel veriler, çerezler/gizlilik sayfasındaki “🗑️ Tüm yerel verileri şimdi sil” ile silinebilir.

## Gizlilik ve ağ

Uygulamanın çerezler sayfasına göre yerel (`localStorage`/`sessionStorage`): görsel ve ses tercihleri (`bgfxMode`, `bgfxActive`, `moonMode`, `rdMode`, `sfx_prefs`, `ab_voice_prefs` vb.), ilerleme ve yer imleri (`pi-progress`, `pi-bookmarks`), kendi eleştirileriniz ve sonlarınız (`pi-reviews`, `pi-endings`, `c108entries`), yasal afiş onayı ve `nlSubs` (bülten formuna girilen adresler bu kod tarafından yalnızca yerel olarak kaydedilir).

İletişime geçilen üçüncü taraf ana bilgisayarlar:

- `alexio.tf`: açıklayıcı görseller (yüklenirken istenir; kullanıcı eylemi olmadan yapılan tek harici istek) ve paylaşım önizlemeleri.
- `tts-proxy.chiuta.workers.dev` (Azure Neural TTS'ye giden Cloudflare Worker): **yalnızca sesli kitabın ses panelinde** “Azure Neural çevrimiçi ses” seçeneğini **açıkça işaretlerseniz** (isteğe bağlı katılım, varsayılan olarak kapalı; tercih `pi_azure_tts` içinde tutulur); bu durumda bir test isteği yapılır ve okunan metin sentez için proxy'ye gider; katılım olmadan tarayıcının yerel sesi kullanılır ve yüklenirken bu hizmete hiçbir istek gönderilmez.
- `translate.googleapis.com`: yalnızca “Çeviriler” menüsünden dosyaya dahil 8 dilin (ro, en, fr, it, es, pt, de, hu) dışında bir dil seçerseniz; sayfa metni Google Translate'e gönderilir.
- `/api/claude` üzerinden bir yapay zekâ API'si (depodaki `claude-proxy.worker.js` proxy'si aracılığıyla Anthropic API'sine): yalnızca “Senin eleştirin” / “Senin sonun” özelliğini kullanırsanız.
- Google Fonts: denetimde doğrulandı (2026-10-10) — `fonts.googleapis.com` / `fonts.gstatic.com` adreslerine istek yoktur; gizlilik sayfası bunlardan yalnızca koşullu olarak söz eder.
- “Sonraki hikâye” formu (bülten): e-posta adresi yalnızca yerel olarak, `localStorage` içinde (`nlSubs`) kaydedilir; hiçbir yere gönderilmez ve onay mesajı “Yeni bir şey çıktığında sana haber vereceğim” dese de buna dayanarak kimse bildirim almayacaktır.

GitHub Pages üzerinde barındırılan sayfada `/api/claude` yolu yoktur; bu nedenle `window.PI_API_ENDPOINT` yapılandırılmadıkça üretken özellikler orada büyük olasılıkla yanıt vermez.

## Yasal uyarı

Kurgu / spekülasyon: roman, senaryolar ve 108 eleştiri kurgu eserleridir; eleştiriler kurgusaldır ve “aktif okur” değerleri simüle edilmiştir (sayfada “~simulated” olarak işaretlenmiştir). Hikâye, Artemis 2 mürettebatının gerçek isimlerini (Koch, Wiseman, Glover, Hansen) tamamen hayali bir senaryoda karakter olarak kullanır; NASA, CSA, ESA veya mürettebatla bağlantılı değildir. “Senin eleştirin” / “Senin sonun” ile üretilen metinler bir yapay zekâ modeli tarafından üretilir ve hata içerebilir.

## Yerel / çevrimdışı kullanım

Depoyu indirin ve `index.html` dosyasını açın: kitabın metni dosyaya dahildir ve internetsiz okunabilir. İnternet şunlar için gereklidir: çevrimiçi sesli sesli kitap (isteğe bağlı; aksi hâlde yerel ses), dahil edilen 8 dil dışındaki dillere çeviriler, üretken özellikler ve alexio.tf'deki görseller. Service Worker `/sw.js` yoluna kaydolur ve yalnızca http(s) üzerinden çalışır, yerel bir dosyadan çalışmaz.

## Lisans

MIT — [LICENSE](LICENSE) dosyasına bakın. Telif hakkı saklıdır; kod ve kitabın metni, lisans bildirimi korunarak kullanılabilir, kopyalanabilir, değiştirilebilir ve yeniden dağıtılabilir.

## Yeni özellikler (v1.1.0)

- **Pasajlara yer imleri ve notlar** (üst çubuktaki 📝 düğmesi): bir sayfadan (kitap, senaryolar, eleştiriler) bir parça seçersiniz, bir not eklersiniz; yalnızca tarayıcıda tutulur (FFF.store), “Parçaya git” sizi ilgili sayfa ve paragrafa götürür, notlar silinebilir ve Markdown olarak dışa aktarılabilir. Mevcut yer imlerinden (`pi-bookmarks`) ayrıdırlar; onlar değişmeden kalır.
- “Şeffaflık” etiketi üzerinden **.fff.json yedeği** (“Şartlar ve Gizlilik” içindeki `v 1.1.0 · 2026-10-14` üzerine tıklayın): ilerlemeyi, yer imlerini, notları ve kendi eleştirilerinizi (isteğe bağlı olarak parola ile şifrelenmiş) dışa/içe aktarır; saklanan anahtarları ve beyan edilen ağı gösterir.
- Ortak takım (core, label, bundle). Mevcut arama (Ctrl+K), sesli kitap ve çeviri değiştirilmedi. Service Worker önbelleği: pi-v15.
- Yeni metinler ro, en, fr, it, es, pt, hu, de dillerindedir; fr/it/es/pt/hu/de çevirileri otomatiktir ve ana dili konuşanlarca doğrulanmamıştır.
- Testler: `tests/fff-r8.test.mjs` (ağ engellendi; daha önce de istenen alexio.tf görselleri sayımdan hariç tutuldu; 1280 ve 360 px, iletişim kutusu açıkken axe 0 ihlal).

## Geçmiş / Değişiklik günlüğü

Tam değişiklik günlüğü: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (önceki: v2.0.0)
- 2.2.0 (2026-10-27, önceki: v2.1.0): dal haritası artık 17 senaryoyu (ve D ile E ailelerini) ekranda ≥3 sn kaldıktan sonra görülmüş olarak işaretler; yeni test `tests/scenarii-vazute.test.mjs`.
- Yeni: hikâye ağacında “Dal haritası” (5 aile, 17 senaryo, ortak başlangıç/son); eşlik eden NOMIA uygulamasına açık bağlantı; durum/çevrimdışı notları. Service Worker önbelleği: pi-v24.

### 2.0.0 — 2026-10-26
- Okurun yolu: Bölüm 2'de seçilen senaryo yerel olarak kaydedilir, hikâye ağacı (🌳) ziyaret edilen dalları ve seçim geçmişini gösterir, seçilen yol da değiştirilmemiş kitap metninden bağımsız bir bölüm olarak (HTML/TXT) dışa aktarılabilir.

### 1.2.9 — 2026-10-23

- Yerel `confirm()` iletişim kutuları, erişilebilir ve çevrilmiş `FFF.dialog` ile değiştirildi (kit 1.2.0); davranış değişmedi.
- Yerel depolama anahtarları artık `printreinteligente.` önekini taşıyor (açılışta, herhangi bir okumadan önce `FFF.store.migrate`): mevcut veriler otomatik olarak korunur ve eski `.fff.json` yedekleri hâlâ içe aktarılabilir.

### 1.2.7 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

### 1.2.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama gaspına (clickjacking) karşı koruma

### 1.2.5 — 2026-10-22
- Depolama: genel localStorage anahtarları (arka plan, Ay modu, okuma modu, ses efektleri, sesler, 108 kelimelik eleştiri, bülten) artık benzersiz `printreinteligente.` önekini taşıyor; mevcut değerler eski anahtarlardan otomatik olarak taşınır.
- Erişilebilirlik: arama alanının erişilebilir bir adı var; arama panelinde ve yan paneldeki arama alanında klavye odağı görünür.
- Engelleyici `alert()` iletileri, kipli olmayan çevrilmiş bildirimlerle (role=status) değiştirildi.

### 1.2.4 — 2026-10-22
- Diğer dillerde hâlâ Romence gösterilen son arayüz dizgeleri artık çevrildi: tam senaryo dizini, kapanış alıntısı ve destek notuyla birlikte son iletim ve şekil açıklamalarının “görsel internet bağlantısı gerektirir” eki. Romanın ve eleştirilerin kendisi kasıtlı olarak çevrildiği gibi kalır.

### 1.2.3 — 2026-10-22
- Sayfa başlığı, sosyal kart başlıkları ve görsel açıklamaları artık arayüz dilini izler (açıklamadaki roman alıntısı, kaynak metin olarak Romence kalır).

### 1.2.2 — 2026-10-19
- Tüm anlatı metni (Epilog, bölümler, senaryolar ve 108 eleştiri: 115 sayfa), Romence orijinalin yanı sıra 7 çeviride (en, fr, it, es, pt, de, hu) Romenceye geri düşmeden mevcuttur; arama, A4 dışa aktarımı, sayfa üst verileri ve sesli kitap seçilen dili kullanır. Yasal/demo metinleri Romence kalır. SW önbelleği pi-v18.

### 1.1.0 — 2026-10-14
- Yeni: Markdown dışa aktarımlı pasajlara yer imleri ve notlar; .fff.json yedeği ve şeffaflık etiketi (ortak takım). SW önbelleği pi-v15.

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (“Şartlar ve Gizlilik” penceresi).

### 11 Ekim 2026 (7. tur)
- Düzeltildi: yan menüdeki daraltılmış gruplar (KİTAP, SENARYOLAR, EYLEMLER vb.) bağlantıları yalnızca görsel olarak gizliyordu (`max-height:0`); bağlantılar Tab sırasında ve komşu öğelerin altında kalıyordu (gerçek bir tıklama grup başlıkları tarafından yakalanıyordu). Artık daraltılmış gruplar `visibility:hidden` (geçişle) durumundadır; böylece odaklanamaz ve ekran okuyucularla okunamaz. Doğrulandı: grubu açtıktan sonra “Prolog” üzerinde gerçek bir tıklama, 0 axe-core ihlali. Service Worker önbelleği: pi-v14.
- Düzeltildi: okuma görünümünde sesli kitap paneli, “Yasal uyarı ve Şartlar” şeridi ve “Yeni özellikler” bildirimi hiçbir ARIA landmark'ı içinde değildi (axe-core `region`); artık `role="region"`/`role="status"` taşıyorlar.

### 11 Ekim 2026 (6. tur)
- Düzeltildi: 354 satır içi işleyici (`onclick`, `onchange` vb.), devredilmiş bir dağıtıcıyla (`data-on-*` + tek bir dinleyici, eval/Function yok; dinamik argümanlar bir işlev beyaz listesinden geçer) değiştirildi. Eşdeğerlik 495 öğede doğrulandı (0 fark). CSP artık `'unsafe-inline'` olmadan 16 sha256 özetli `script-src` içerir.

### 11 Ekim 2026
- Güncellendi: gerçek Artemis 2 görevi artık “planlanmış” olarak tanımlanmıyor: Ay çevresinde bir test uçuşu, Nisan 2026'da fırlatıldı, 10 Nisan 2026'da Pasifik'e iniş (mürettebat Wiseman, Glover, Koch, Hansen). Kaynaklar 11.10.2026'da doğrulandı: NBC Palm Springs (10.04.2026), NASA. Romanın kurgusal metni değiştirilmedi.
- Düzeltildi: sinematik giriş klavyeden kapatılabilir (× düğmesi artık bir `<button>`, ayrıca Escape tuşu); girişin 18,35 sn süresi yazarın sanatsal kararı olarak kalır.
- Düzeltildi: kitabın görselleri (alexio.tf'den sunulan), ağ olmadığında bozuk simge yerine alternatif metinle değiştirilir.
- Düzeltildi: kapalı pencereler/katmanlar artık odaklanabilir kalmaz (visibility:hidden); `<footer>`, dekoratif `aria-hidden` öğeleri, pozitif `tabindex` yok; 1280 ve 360 px'de 0 axe-core ihlali.
- Eklendi: beyan edilen ana bilgisayarlarla (alexio.tf, translate.googleapis.com, tts-proxy.chiuta.workers.dev, claude-proxy.alexio.workers.dev) CSP ilkesi (meta); Service Worker önbelleği pi-v12 (şimdi pi-v13).
- Değişmedi: “şu an okuyan” sayacı simüle edilmiş ve öyle etiketlenmiş olarak kalır; lisans/telif hakkı değiştirilmedi (yazarın kararı).

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## İngilizce özet

“Printre inteligențe”, NASA'nın Artemis 2 görevi etrafında kurulmuş, web uygulaması olarak yayımlanan etkileşimli bir bilimkurgu romanıdır (Romence orijinal, 7 dile çeviriyle): prolog, bölümler, epilog, 17 alternatif senaryo ve 108 kurgusal eleştiri, bütünleşik bir sesli kitapla birlikte. Tercihleri, okuma ilerlemesini ve kullanıcı metinlerini localStorage'da saklar. alexio.tf (görseller), Cloudflare Workers üzerinde bir TTS proxy'si, Google Translate (yalnızca dahil edilen 8 dilin dışında bir dil seçerseniz) ve bir yapay zekâ API uç noktası (yalnızca üretken özellikler için) ile iletişime geçer. Lisans: MIT.

## Denetim

2. tur (2026-10-11): yüklenirken TTS proxy'sine yapılan test isteği, ses panelinde açık bir isteğe bağlı katılımla değiştirildi; başlıktaki, SSS'deki, gizlilik sayfasındaki ve İngilizce özetteki “çevrimdışı / telemetri yok / tamamen tarayıcıda çalışır” ifadeleri daha kesin hâle getirildi (kitap metni çevrimdışı okunabilir; görseller, çevrimiçi ses, çeviri ve yapay zekâ özellikleri harici hizmetler kullanır); mürettebat üyelerinin gerçek isimlerine ilişkin kurgu notu sayfada tamamlandı (RO ve EN). Lisans: MIT.

Denetim: 2026-10-10 — bu README'deki ağ beyanları kodla uyuşuyor (`tts-proxy.chiuta.workers.dev`'e fetch — yüklenirken yapılan test isteği dâhil —, `translate.googleapis.com`, `window.PI_API_ENDPOINT`; `alexio.tf`'den görseller). Uygulama başlığı “offline-first, no telemetry” diyor ve sayfa, bu çağrıları hesaba katmayan mutlak ifadeler (İngilizce özetteki “tarayıcıda tamamen çalışır”) içeriyor; lisans daha sonra MIT olarak belirlendi. Erişilebilirlik düzeltildi (tüm temalarda kontrast, seçim alanlarında etiketler).
