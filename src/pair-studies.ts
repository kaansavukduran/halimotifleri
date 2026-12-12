// Each comparison describes two identified archive objects. The first id
// determines the display order, including when the link is opened from the second.
export interface PairStudy {
  ids: [number,number];
  title: string;
  text: string;
}
export const pairStudies: PairStudy[] = [
  {ids:[445364,445311],title:'Uşak’ta yıldız ve madalyon',
    text:'Yıldızlı örnekte göz bir büyük biçimden yanındakine geçer. Madalyonlu halıda ise en geniş biçim merkezde durur. İkisinde de yün ve simetrik düğüm kullanılmış. Yerleşimi değiştirince aynı teknikle iki ayrı düzen kurulabiliyor.'},
  {ids:[451940,448423],title:'Bahçe halısının bütünü ve bir parça',
    text:'Uzun halıdaki yolları gözle izle. Diğer halıdan kalan parçada aynı türden bir kesişimi daha yakından görebilirsin. Bu iki ayrı eseri birlikte incelemek, bir parçadaki küçük işaretlerin bütündeki görevini anlamayı kolaylaştırır.'},
  {ids:[447577,452312],title:'Ejderha deseni, iki teknik',
    text:'Kuba’ya atfedilen halının yüzeyini simetrik düğümlerin uçları oluşturur. Kırmızı zeminli örnekte desen, atkıların çözgülere sarılmasıyla eklenir. Müze iki eserde de ejderha adını kullanıyor.'},
  {ids:[447506,452597],title:'İki Yomud halısının düğümleri',
    text:'Her iki örnekte de göller sıralanıyor. Müze dar kuşaklı örnekte simetrik, diğerinde asimetrik düğüm kaydetmiş. Benzer desenli halıların düğüm yapısını öğrenmek için malzeme kaydına da bakmak gerekir.'},
  {ids:[452554,452192],title:'Bir nişin içinde tek bitki ve bin çiçek',
    text:'İlk halıda göz tek bir büyük gövdeyi aşağıdan yukarıya izler. Diğerinde kapı biçimindeki alan, çok sayıda küçük çiçekle dolar. Dış sınırı takip ettikten sonra içindeki şekillerin ölçeğine bak.'},
  {ids:[634531,70553],title:'Eyer halısında iki farklı kesim',
    text:'İç Moğolistan’a atfedilen örneğin ortası daralıyor. Çin örneğinde köşeli girintiler var. İki dokumanın dış çizgilerini izleyerek eyerin biçimine uyum sağlamak için seçilmiş iki farklı çözümü görebilirsin.'},
  {ids:[451052,448135],title:'Mısır’da iki küçük parça',
    text:'9. yüzyıldan kalan küçük parçada çizgiler kesişiyor. Fustat parçasında dar bir şerit korunmuş. Yüzyıllar ayrı olsa da müze her iki parçada yün ve simetrik düğüm saptamış. Fotoğraflar ayrı ölçeklerde, gerçek boylar aşağıdaki tabloda.'},
  {ids:[206500,227588],title:'Paris’te iki farklı düğüm sıklığı',
    text:'Müze aynı büyüklükte bir alanda XIII. Louis halısı için yaklaşık 44, Müzik halısı için 90 düğüm sayıyor. Bir inçkare yaklaşık 6,45 santimetrekaredir. Bu sayılar birim alandaki düğüm miktarını verir. Halının toplam boyutunu ölçmek için uzunluk ve genişliğe bakılır.'},
  {ids:[13935,13958],title:'Bir yüzeyde çapraz dikiş ve kanca işi',
    text:'Çiçekli örnekte renkli iplikler küçük çapraz dikişler oluşturur. Manzaralı halıda ise kanca ile yüzeye ilmekler çekilmiştir. Ayrıntıya yaklaştığında çiçek yapraklarının ve yapıların kenarlarını oluşturan küçük renk değişimlerini izleyebilirsin.'},
];

export function pairLink(pair: PairStudy) {
  return `#/koleksiyon?ilk=met-${pair.ids[0]}&amp;ikinci=met-${pair.ids[1]}`;
}
