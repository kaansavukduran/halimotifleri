# Halı Motifleri

Türkçe dünya halı atlası, müze koleksiyonu ve tarayıcıda çalışan dokuma atölyesi.

## Ders anlatımı

Her ders bir üretim aşamasını çizimlerle açıklar ve koleksiyonda o tekniğin izlenebileceği bir ayrıntıya bağlanır. Okur adımlar arasında serbestçe gezebilir ve dilediğinde atölyede deneyebilir. Açıkça istenmedikçe derslere sınav, puanlama veya ilerlemek için cevap verme koşulu eklemeyin.

## Geliştirme

Node.js 24 ve npm gerektirir.

```sh
npm ci
npm run dev
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Bir yerel Chromium kullanmak için `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e` komutunu çalıştır. Uygulamanın üretim derlemesi `dist` dizinine yazılır. Doğrudan bağlantılar, GitHub Pages proje yolunda da çalışan hash tabanlı yolları kullanır.

## Koleksiyon

Sabit envanter, [Art Institute of Chicago](https://github.com/art-institute-of-chicago/api-data/blob/master/getting-started/allArtworks.jsonl) açık veri kümesindeki eser kimliklerini, envanter numaralarını ve özgün başlıklarını içerir. Türkçe başlıklar bu proje için çevrilmiştir. Müze API’sinden gelen tarihleme ve malzeme özgün dilinde gösterilir.

`node scripts/museum-snapshot.mjs` üretim derlemesine müze metadata’sını ve yalnızca açıkça kamu malı olarak işaretlenen IIIF fotoğraflarını ekler. Yayın iş akışı bu adımı her derlemede çalıştırır. Yerel anlık görüntü yoksa tarayıcı müzenin açık API’sini kullanır. Müze sunucusu erişilemezse sabit envanter ve kaynak bağlantıları çalışmaya devam eder. Görselin kaynağı ve kullanım koşulu eser sayfasında görünür. Eğitim desenleri ve 3B modeller proje için hazırlanmıştır.

## GitHub Pages

Depo ayarlarında **Pages → Source → GitHub Actions** etkin olduğunda, `main` dalına yapılan gönderimler testlerden geçen üretim derlemesini [GitHub Pages](https://kaansavukduran.github.io/halimotifleri/) sitesine yayımlar.

Cleveland Museum of Art eserlerinin CC0 fotoğrafları `public/media/museum` altında saklanır. Kaynak görsel, lisans, tarih ve görsel üzerinde incelenerek işaretlenen motifler `src/artifacts.json` dosyasındadır. Fotoğraflar kırpılmadan WebP biçimine dönüştürülmüştür. [Cleveland Museum of Art Open Access](https://github.com/ClevelandMuseumArt/openaccess)

The East Asian and North African photos from Wikimedia Commons retain their individual CC0, Public Domain Mark, CC BY, or CC BY-SA designation and attribution. The source file page and license are linked from each artifact. The locally served WebP files preserve the original framing.

## Dünya koleksiyonu

`#/koleksiyon` arşivi, elle işaretlenmiş atlas seçkisinden ayrı yüklenir. Her kayıt için özgün başlık, kurum, numara ve kaynak bağlantısı saklanır. Fotoğraf varsa dönüştürülmüş WebP dosyası ve lisans bilgisi birlikte yayımlanır. Arşivdeki fotoğraf sayısı kayıt sayısından bağımsızdır.

The Met kayıtları [Open Access CSV](https://github.com/metmuseum/openaccess) verisinden alınmıştır. Halı ve kilim nesne adları üzerinden çizimler, aletler, numuneler ve mevcut seçkideki envanter numaraları elenmiştir. [Koleksiyon API’si](https://metmuseum.github.io/) üzerinden envanter numarası eşleşen kamu malı fotoğraflar CC0 kapsamında kullanılır. Tarih aralıkları müzenin katalog tarihleridir.

Ek kaynaklar [Minneapolis Institute of Art](https://collections.artsmia.org/), [Smithsonian Open Access](https://www.si.edu/openaccess) ve [Finna](https://api.finna.fi/). Smithsonian kayıtları CC0 üstverisinden gelir. Finna kayıtlarındaki tarihler arama dizininde kullanılan yıllardır ve yaklaşık dönem başlangıcını gösterebilir. Ryijy örtüleri ve eyer dokumaları kullanım türleriyle listelenir. Finna görsellerinin kurum, katkı sahibi ve açık lisans bilgileri fotoğrafın altında yer alır.

### 1.0.0 arşiv kapsamı

Dünya koleksiyonunda 5.200 kaynak kaydı, bunların 2.136’sında yerel fotoğraf var. Kayıt sayısı eksiksiz yer halısı sayısı olarak yorumlanmamalı. Arşivdeki gruplar kaynak başlığının ve nesne türünün Türkçe sınıflandırılmasıyla oluşturuldu.

| Kayıt grubu | Kayıt | Fotoğraf |
| --- | ---: | ---: |
| Halı ve yaygılar | 2.487 | 771 |
| Ryijy dokumaları | 1.807 | 1.267 |
| Halı ve dokuma parçaları | 227 | 90 |
| Örtüler ve diğer dokumalar | 679 | 8 |

Kayıt kaynakları Finna (2.578), Smithsonian (1.475), The Met (632), Art Institute of Chicago (201), Fransız müzeleri (159) ve Minneapolis Institute of Art (155). Fransız kayıtları [Ministère de la Culture, POP / Joconde](https://pop.culture.gouv.fr/) tarafından yayımlanan [Joconde veri kümesinden](https://ministere-culture.s3.sbg.io.cloud.ovh.net/POP/joconde.csv) alındı (Licence Ouverte 2.0, 11 Aralık 2026). Müze kaydında verilmeyen alanlar boş bırakıldı. Yer bilgisi bir geleneği, yapım yerini veya kullanım bölgesini gösterebilir. Lif ve teknik etiketleri özgün malzeme tanımındaki terimlerden türetilir.

`npm run validate` her kaydın kimliğini, kaynak adresini, kurum ve numara çiftini, fotoğraf dosyasını, atıf ve lisans alanlarını denetler. Aynı dosyanın iki kez kullanılması, kayda bağlı olmayan fotoğraflar ve yinelenen kaynak adresleri derlemeyi durdurur. Bağlantıların güncel erişim durumu ve farklı kurumlardaki kayıtların aynı nesneyi temsil edip etmediği bu yerel denetimle belirlenemez.

### Keşif yolları

- `#/turler` dokuz bölgedeki 61 işaretli örneği gelenek, grup ve alt türle listeler.
- `#/tarih` on iki tarihsel örneği ve yakın dönem ryijy dokumasını arşive bağlar.
- `#/koleksiyon?grup=hali` halı ve yaygıları açar. İki kaydı karşılaştırırken ilk seçimi koruyarak filtreleri değiştirebilirsin.
- `#/dersler` on iki ders ve 36 anlatım adımı içerir. Tezgâhta simetrik, asimetrik, İspanyol ve Jufti düğümleri ile düz dokuma uygulanabilir.

## 1.1.0 · Mobil kullanım ve erişilebilirlik

Üst menüdeki **Arşiv** bağlantısı dünya koleksiyonuna gider. **Eserler** bölümünde işaretli seçki ve müze bilgileri yer alır. Uzun listelerde sonuç sayısı ve filtrelere dönüş düğmesi görünür kalır. Eserden geri dönüşte önceki konum ve seçilen bağlantı tarayıcı geçmişinden alınır. Arşiv görsellerini aynı ekranda büyütebilir, kaydırabilir ve Escape tuşuyla kapatabilirsin.

Derslerin son okunan adımı ve fotoğraf görünümü bu tarayıcıdaki `halimotifleri.son-ders` kaydında saklanır. Tarayıcı depolaması kapalıyken de dersler serbestçe okunabilir. Rehberli tezgâh sıradaki ipliği seçer ve boş konumu işaretler. Serbest çalışmada iplik seçimi kullanıcıya aittir.

Arayüzdeki değişiklikler ve görsel kullanım koşulları [CREDITS.md](CREDITS.md) dosyasında açıklanmıştır.

### 1.1.1 · Chicago fotoğrafları

`scripts/chicago` içinde saklanan 17 CC0 fotoğraf, 1.0.0 Pages dağıtımından alınmıştır. Yayın sırasında kurumun güncel bilgileri önceliklidir. Kimlik, envanter numarası, fotoğraf kimliği ve kamu malı işareti eşleşiyorsa mevcut fotoğraf kullanılır. Diğer uygun fotoğraflar için müzenin IIIF servisi denenir. Müze API’si erişilemezse doğrulanmış son katalog devreye girer. Yerelde `npm run build` ardından `node scripts/museum-snapshot.mjs dist --offline` ile ağ bağlantısı olmadan aynı kopyalar hazırlanabilir.

## 1.2.0 – 1.2.4 · Keşif ve kişisel koleksiyon

Kapaktaki Saryk halısı işaretli göl motifine açılır. Ana sayfadan arama sonuçlarına ve son okunan derse gidilebilir. Arşivde gruplar arasında geçiş yaparken filtreler korunur. Uşak, Ushak ve Oushak aynı kayıtları bulur. İlk açılışta hazırlanan arama dizini sayfa geçişlerinde yeniden kullanılır.

Arşiv ve eser seçkisindeki tam ekran fotoğraflarda iki parmakla büyütme, sürükleme ve yön tuşları kullanılabilir. + ve − ölçeği değiştirir, 0 görüntüyü sığdırır, Esc fotoğrafı kapatır.

Listem, kaydedilen eserlerin ve en son açılan 24 eserin kimliklerini tarayıcıda `halimotifleri:listem:v1` anahtarı altında tutar. Geçmiş duraklatılabilir ve kaydedilen eserlere dokunmadan temizlenebilir. Site verileri silinirse listeler de silinir.

## 1.3.0 · Tür dizininde arşiv okumaları

Tür dizininde dokuz bölgeden 103 fotoğraflı örnek yer alır. 61 seçki eserinde motifler fotoğraf üzerinde işaretlidir. [42 arşiv okuması](src/archive-studies.ts) The Met’in açık erişimli eserlerine bağlıdır. Bunlar 5.200 mevcut kayıttan seçilmiştir. Bir tür birden fazla eserle örneklendirilebilir. Derleme, her okumanın bölge, kaynak bağlantısı, fotoğraf ve lisans bilgilerini arşivle karşılaştırır.

### 1.3.1 · Tür dizininde gezinme

Her sayfada en fazla 36 örnek gösterilir. Sayfa, arama ve filtreler bağlantıda saklanır. Bir eserden dönüldüğünde seçilen kart yeniden odaklanır.

### 1.3.2 – Bölgesel okumalar

| Sürüm | Bölge | Eklenen fotoğraflı eser | Örnekler |
| --- | --- | --- | --- |
| 1.3.2 | Anadolu | 22 | Kuşlu, madalyonlu Uşak, Lotto, Milas ve Kula |
| 1.3.3 | İran | 22 | Bahçe, Polonaise, ağaçlı desenler ve Horasan |
| 1.3.4 | Kafkasya | 17 | Sumak, Şirvan, Kazak, ejderhalı halılar ve Kuba |
| 1.3.5 | Orta Asya | 11 | Teke ve Yomud ana halıları, Semerkant ve Herat |
| 1.3.6 | Güney Asya | 17 | Keşmir ve Lahor, paşmina, kadife ve beş karşılaştırmalı okuma |
| 1.3.7 | Doğu Asya | 18 | Kaşgar, Hoten, kang ve eyer halıları |
| 1.3.8 | Kuzey Afrika | 17 | Mısır, Fustat ve Kahire, parça boyutları ve malzeme atıfları |
| 1.3.9 | Avrupa | 18 | İspanyol düğümü, Paris saray halıları, masa dokumaları ve Gördes düğümü |
| 1.3.10 | Amerika | 18 | Peru Moche-Wari, Kanada, ABD’de kanca işi ve çapraz dikiş |

1.3.10 itibarıyla dizinde 263 açıklamalı örnek vardır. Seçkideki 61 işaretli fotoğrafa 202 arşiv okuması eşlik eder. Bu sayılar eser örneklerini gösterir. Aynı teknik veya alt tür birden fazla eserle anlatılabilir. Kayıtların tümü mevcut koleksiyondan gelir.

Tür dizininde “İki halıyı yan yana oku” bölümündeki dokuz karşılaştırma paylaşıma açık bağlantılarla açılır. Arşivde Görsel filtresinden “Açıklamalı fotoğraflar” seçilince yalnızca Türkçe okuması olan arşiv eserleri görünür. Arama, özgün müze bilgilerinin yanında bu okumaların metnini de tarar.
