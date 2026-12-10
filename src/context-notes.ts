interface ContextNote {
  artifact: string;
  motif: string;
  heading: string;
  text: string;
  source?: string;
}

export const contextNotes: ContextNote[] = [
  {
    artifact: 'commons-7670163', motif: 'kanca', heading: 'Kırgız evinde şırdak',
    text: 'UNESCO, şırdak ve ala-kiyizi Kırgız keçe halısı gelenekleri arasında kaydeder ve desenlerin kültürel bilgi taşıdığını belirtir. Bu fotoğraf, Kızıl-Car’da ev zeminine serilmiş bir şırdağı gösterir. Görseldeki kıvrımlara özel bir anlam fotoğraf kaydında verilmez.',
    source: 'https://ich.unesco.org/en/USL/ala-kiyiz-and-shyrdak-art-of-kyrgyz-traditional-felt-carpets-00693',
  },
  {
    artifact: 'commons-89921933', motif: 'kus', heading: 'Dhurrie’de tavus kuşu ve papağan',
    text: 'HALI incelemesi, Kuzey Hindistan’ın bu pamuk dokumasında ağaca konmuş tavus kuşlarını ve papağanları tanımlar. Tavus kuşunu Hint tekstillerinde zarafet, gurur ve güzellik çağrışımlarıyla, papağanı ise aşk tanrısı Kamadeva anlatısındaki yeri üzerinden kur yapmayla ilişkilendirir.',
    source: 'https://hali.com/news/thread-of-time-a-qing-kesi-roundel-and-an-indian-cotton-dhurrie/',
  },
  {
    artifact: 'commons-146044736', motif: 'bahce', heading: 'Wagner halısında su ve bahçe',
    text: 'The Met, halının desenini su kanallarıyla bölümlenen bir bahçe olarak ele alır. Halıda kanal hatları ve bitkiler, büyük ölçekli bir bahçe planının parçaları olarak birlikte okunabilir.',
    source: 'https://www.metmuseum.org/blogs/now-at-the-met/2018/eternal-springtime-wagner-garden-carpet',
  },
  {
    artifact: 'commons-27305189', motif: 'madalyon', heading: 'Erdebil halısındaki tarih',
    text: 'LACMA, yün havlı ve ipek temelli bu örneği Hicrî 946 olarak kaydeder. Bu tarih 1539–1540’a karşılık gelir. Eserde tarih bilgisi, madalyon kompozisyonunun biçimine ek olarak tarihlemeyi destekler.',
    source: 'https://collections.lacma.org/node/230372',
  },
  {
    artifact: 'commons-187844428', motif: 'yaprak', heading: 'Fin ryijy’sinde kullanım değişikliği',
    text: 'Lappeenranta Müzelerinin kaydı, Anna-Maria Ingholm’un dokumasının kızak örtüsü olarak yapıldığını ve daha sonra duvara asılacak biçimde düzenlendiğini anlatır. Bir uçtaki bezemeyi stilize bitki olarak tanımlar.',
    source: 'https://www.finna.fi/Record/lappeenrannanmuseot.DB72BDCA-F067-44E0-A068-AE3D54A19387',
  },
  {
    artifact: 'commons-175486414', motif: 'baklava', heading: 'Oaxaca’da Zapotek baklavası',
    text: 'Friends of Oaxacan Folk Art fotoğraf kaydında bu tapete, Oaxaca’lı Bulmaro Pérez Mendoza’nın Zapotek baklavalı dokuması olarak tanımlanır. Kayıt, baklavanın yerel adlandırmasını belgeler.',
    source: 'https://commons.wikimedia.org/wiki/File:Zapotec_banner.jpg',
  },
  {
    artifact: 'commons-57854928', motif: 'madalyon', heading: 'Memlük halısında merkez düzeni',
    text: 'Met’in açık erişim kaydı bu halıyı Memlük dönemi örneği olarak tanımlar. Küçük geometrik birimler merkez çevresinde katmanlar kurar. Eser kaydı bu madalyona belirli bir simgesel anlam atfetmez.',
    source: 'https://commons.wikimedia.org/wiki/File:Mamluk_Carpet_MET_AR107.jpg',
  },
  {
    artifact: 'commons-22938653', motif: 'madalyon', heading: 'Berlin’deki Memlük seccadesi',
    text: 'Koleksiyon fotoğrafının kaydı eseri seccade olarak tanımlar. Bu ad kullanım bağlamını verir. Ortadaki sekiz uçlu motifin bu esere özgü simgesel anlamı kaynakta belirtilmez.',
    source: 'https://commons.wikimedia.org/wiki/File:Mamluk_Prayer_Rug_-_Google_Art_Project.jpg',
  },
  {
    artifact: 'commons-24773279', motif: 'madalyon', heading: 'Fas örneğinde fotoğrafın belgelediği ayrıntılar',
    text: 'Fotoğrafçı dokumayı Fas halısı olarak tanımlar. Görselde merkez madalyonu ve çevre kuşakları seçilebilir. Kayıt, dokuma tarihini, atölyeyi veya motiflerin anlamını belirtmez.',
    source: 'https://commons.wikimedia.org/wiki/File:Moroccan_carpet_(2845992204).jpg',
  },
  {
    artifact: 'commons-8445078', motif: 'ejderha', heading: 'Qing tapınağı için sütun halısı',
    text: 'Victoria and Albert Museum’a ait nesnenin fotoğraf kaydı bu ejderhalı halının tapınak sütunlarına sarılmak için kullanıldığını belirtir. Ejderhanın uzayan gövdesi, figürü yuvarlak yüzey çevresinde izlemeyi sağlar.',
    source: 'https://commons.wikimedia.org/wiki/File:WLA_vanda_Pillar_carpet_Qing_Dynasty.jpg',
  },
  {
    artifact: 'commons-43152960', motif: 'hayvan', heading: 'Çin saray halısında Kral Mu’nun atları',
    text: 'Fotoğraf kaydı, atları Kral Mu’nun Sekiz Atı olarak tanımlar. Bu adlandırma, at figürlerinin bu eserde belirli bir anlatıya bağlandığını gösterir.',
    source: 'https://commons.wikimedia.org/wiki/File:Hamburg_MKG_Imperial_Chinese_carpet_01.JPG',
  },
  {
    artifact: 'commons-6669677', motif: 'gau', heading: 'Tibet halısında Gau adı',
    text: 'Fotoğrafçı, koleksiyonundaki bu yün halının tekrarlanan desenini “Gau” (muska) olarak tanımlar. Yorum bu fotoğraf kaydındaki adlandırmaya dayanır.',
    source: 'https://commons.wikimedia.org/wiki/File:Tibetan_wool_rug_with_Gau_(amulet)_design,_woven_about_1900.jpg',
  },
  {
    artifact: 'cma-172571', motif: 'yaprak', heading: 'Uşak’ta ve Avrupa’da Lotto deseni',
    text: 'Cleveland Museum of Art, Uşak halısındaki bitkisel desenleri İslam bağlamında cenneti çağrıştıran bir bezeme olarak yorumlar. Müze ayrıca bu halıların Avrupa’da masaya serildiğini ve zenginlik göstergesi olarak resmedildiğini belirtir.',
  },
  {
    artifact: 'cma-115383', motif: 'cicek', heading: 'Keşmir halısında bin çiçek',
    text: 'Müze, sık çiçek düzenini millefleurs adıyla kaydeder. Babür saray tarihçisi Ebü’l-Fazl, saray dokumalarının etkisini bir çiçek tarhına benzetir. İnce keçi lifi olan paşmina, sarayda değer verilen bir malzemeydi.',
  },
  {
    artifact: 'cma-128056', motif: 'arma', heading: 'Fransa’da kraliyet arması',
    text: 'Bu Savonnerie deseni XV. Louis’nin La Muette şatosundaki yemek salonu için tasarlandı. Müze, ortadaki kürede Fransa kraliyet armasını, üstünde taç ve kartal kanatlarını tanımlar.',
  },
  {
    artifact: 'cma-130131', motif: 'yildiz', heading: 'İberya halısında yıldız ve sekizgen',
    text: 'Müze bu 15. yüzyıl İspanyol halısındaki ışınlı yıldızları çevreleyen sekizgen düzeni, ithal Türk halılarından etkilenen tasarımlarla ve Avrupa resimlerinde görülen büyük desenli Holbein grubuyla ilişkilendirir.',
  },
  {
    artifact: 'cma-168367', motif: 'gol', heading: 'Yomud dokumasında göller',
    text: 'Müze, kırmızı tonları ile “gul” denen dilimli birimleri Türkmen halılarının ayırt edici özellikleri arasında görür. Bu Yomud ana halısında göller, çadırın yaşam alanında kullanılan dokumanın zemininde tekrarlanır. Kurum kaydı bu örnekte figürlere tek tek simgesel anlam yüklemez.',
  },
  {
    artifact: 'cma-97991', motif: 'moki', heading: 'Diné dokumasında Moki şeritleri',
    text: 'Müze, bu halıda basamaklı baklavalar ile Moki şeritlerini iki ayrı tasarım olarak tanımlar. Moki’nin kökeni belirsizdir. Katalog, Pueblo veya İspanyol etkisini olası açıklamalar olarak verir.',
  },
  {
    artifact: 'cma-103617', motif: 'moki', heading: 'Omuz örtüsünde Moki şeritleri',
    text: 'Eser, Diné veya Zuni Pueblo dokumacılığına atfedilir. Müze kaydı, benzer omuz örtülerinin 19. yüzyıl sonuna doğru koleksiyon pazarında halı olarak da alındığını anlatır.',
  },
  {
    artifact: 'cma-117347', motif: 'baklava', heading: 'Giyim dokumasından halıya',
    text: 'Müze bu halıyı, omuzda taşınan bir Diné örtüsü tipine dayandırır. Katalogdaki “chief’s blanket” adı bu örtülerin ticaret tarihindeki bir adlandırmadır. Katalog merkezdeki baklavaya özel bir simgesel karşılık vermez.',
  },
];
