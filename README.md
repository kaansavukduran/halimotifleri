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
