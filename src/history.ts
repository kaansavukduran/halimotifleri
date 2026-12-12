import { artifacts } from './content';
import { escape, sourceLink } from './dom';
import { imageTag } from './exhibits';

const stops = [
  ['commons-3195948','Altaylar’da bir kurgan','Pazyryk halısının iç ve dış kuşaklarında farklı figürler sıralanır. Bulunduğu yer bilinse de halının hangi atölyeden çıktığı kesinleşmemiştir.'],
  ['cma-142301','İki yüzlü dokuma','Selçuklu dönemine tarihlenen bu küçük parça, iki yüzünde de desen taşıyor. Bir parçanın korunması, halının ilk boyutlarını her zaman göstermez.'],
  ['cma-130131','İberya’da Anadolu desenleri','Sekizgen ve yıldız düzeni tanıdık gelebilir. Müzenin kaydettiği tek çözgülü İspanyol düğümü, desenle yapım tekniğinin ayrı ayrı incelenmesi gerektiğini gösterir.'],
  ['commons-27305189','Takvimde yeri olan bir halı','Erdebil halısının kitabesindeki Hicrî 946 tarihi iki Miladî yıla denk gelir. Bu nedenle müze kayıtlarında 1539–1540 aralığı görülür.'],
  ['cma-108857','Saray için ipek ve metal','İsfahan’a atfedilen halıda pamuk çözgüler, ipek hav ve metal iplikler aynı yüzeyde farklı görevler üstlenir.'],
  ['cma-115383','Keşmir’in ince yünü','Paşmina yününden çiçekler sık bir düzen oluşturur. Aynı yüzyılın İran halısıyla karşılaştırıldığında ortak bitki teması ile farklı malzeme seçimleri yan yana görülebilir.'],
  ['cma-129250','Savonnerie’de mevsimler','İlkbahar panosunda renk geçişleri biçimlere hacim verir. Fransa’daki bu atölyede simetrik düğümle resimsel bir yüzey kurulmuş.'],
  ['commons-8747839','Rabat’ta niş ve baklava','Fas’taki bu örnekte kırmızı alanın üst kenarı basamaklarla daralır. Desendeki niş biçimi, eserin kullanımını tek başına açıklamaz.'],
  ['cma-168367','Türkmen ana halılarında tekrar','Yomud örneğinin zeminini tekrarlanan göller kaplar. Uçlarda ise farklı bir bezeme dizisi başlar.'],
  ['cma-103617','Diné dokumalarında şerit','Moki adıyla anılan ince şeritler, omuzda taşınan bu örtüde ve daha sonra yer halısı olarak kaydedilmiş dokumalarda görülebilir.'],
  ['commons-8445078','Bir sütunu saran desen','Çin’deki tapınak sütunlarına yönelik bu uzun halı, mimariye göre biçimlenir. Ejderhanın gövdesi dikey alan boyunca kıvrılır.'],
  ['commons-187844428','Kızak örtüsünde uzun hav','Finlandiya’daki ryijy örneğinde havın bir bölümü uzun bırakılmış. Desen, bir örtünün dokusuyla birlikte biçimlenir.'],
] as const;

export function renderHistory() {
  return `<a class="back-link" href="#/atlas">← Dünya Halı Atlası</a>
    <div class="section-heading"><div><p class="kicker">DOKUMA TARİHİ</p><h1>Çağlar boyunca halı</h1>
    <p>Buluntu, kitabe ve müze tarihlemesi farklı türde kanıtlar sunar. Tarihler örtüştüğünde örnekler aralığın başlangıcına göre sıralanır.</p></div></div>
    <ol class="history-walk">${stops.map(([id,title,text])=>{
      const r = artifacts.find(item=>item.id===id)!;
      return `<li><a href="#/eser/${id}">${imageTag(r.image!,false)}</a>
        <div><p class="kicker">${escape(r.details!.date)}</p><h2>${title}</h2><p>${text}</p>
        <p class="text-link"><a href="#/eser/${id}">${escape(r.title)}</a> · ${sourceLink(r.source,'Kaynak')}</p></div></li>`;
    }).join('')}</ol>
    <section class="home-lesson"><div><h2>20. ve 21. yüzyılda dokuma</h2>
      <p>El tezgâhlarında üretim sürerken makine dokuması ve tufting yaygınlaştı. Finna’da 2010 yılıyla dizinlenen <a href="#/koleksiyon/fin-7c3fc4cf50b7e1">Vellamo ryijysi</a>, uzun hav geleneğinin yakın tarihli örneklerinden biri.</p>
      <a class="text-link" href="#/ders/uretim">Yapım yöntemlerini incele</a></div>
      <a class="button primary" href="#/koleksiyon?bas=1900&amp;sira=Yeni">1900 sonrası kayıtlar</a></section>`;
}
