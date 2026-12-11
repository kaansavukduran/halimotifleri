export interface RegionalType {
  artifact: string;
  family: string;
  tradition: string;
  subtype: string;
  name: string;
  material?: string;
  technique?: string;
  use?: string;
  reading?: string;
}

// Each entry describes the linked example. An omitted field means the source does not establish it.
export const regionalTypes: Record<string, RegionalType[]> = {
  anadolu: [
    {
      artifact: 'commons-60925133', family: 'Düğümlü halılar', name: 'Holbein · The Met koleksiyonundaki parça',
      tradition: 'Anadolu', subtype: 'Holbein',
      material: 'Yün', technique: 'Düğümlü hav. The Met, simetrik düğümü olası olarak kaydeder.',
      reading: 'Arşiv fotoğrafının alt bölümünde kırmızı zeminin bir kısmı ve dar bordür korunmuştur.',
    },
    {
      artifact: 'commons-2671530', family: 'Hereke halıları', name: 'Hereke · İpekli, manzaralı halı',
      tradition: 'Hereke geleneği', subtype: 'İpekli Hereke',
      material: 'İpek temel ve ipek hav', technique: 'Düğümlü hav',
      reading: 'Fotoğraf kaydı malzemeyi ipek olarak tanımlar. Halının iç alanı, hayvanların ve yapıların yer aldığı bir manzara olarak düzenlenmiştir.',
    },
    {
      artifact: 'commons-6643019', family: 'Düğümlü halılar', name: 'Küçük desenli Holbein tipi',
      tradition: 'Anadolu', subtype: 'Holbein',
      reading: 'Rosamond Mack’in yayını ve fotoğraf kaydı bu 16. yüzyıl Anadolu örneğini küçük desenli Holbein grubuna yerleştirir. Zemindeki küçük birimler düzenli sıralar oluşturur.',
    },
    {
      artifact: 'commons-60894260', family: 'Düğümlü halılar', name: 'Ezine · Holbein düzeninin geç örneği',
      tradition: 'Ezine', subtype: 'Holbein',
      material: 'Yün çözgü, atkı ve hav', technique: 'Simetrik düğüm',
      reading: 'Met kaydının muhtemelen 19. yüzyıl başına tarihlendirdiği bu halı, Holbein adı verilen geometrik düzenin daha geç bir örneğidir.',
    },
    {
      artifact: 'cma-172571', family: 'Düğümlü halılar', name: 'Uşak · Lotto desenli halı',
      tradition: 'Uşak', subtype: 'Lotto',
      material: 'Yün', technique: 'Simetrik halı düğümü',
      use: 'Yer halısı. Cleveland kaydı bu grubun ihracat için dokunduğunu ve Avrupa’da masa üzerinde de sergilendiğini anlatır.',
      reading: 'Kırmızı alanda sarı yapraklar tekrarlanır. Müze, İslam bağlamında bu bitkisel bezemeyi cenneti çağrıştıran bir düzen olarak yorumlar.',
    },
    {
      artifact: 'cma-109225', family: 'Düğümlü halılar', name: 'Bursa veya İstanbul’a atfedilen halı',
      tradition: 'Bursa veya İstanbul', subtype: 'Saray dokuması',
      material: 'Yün ve ipek', technique: 'Asimetrik düğüm (Senna)',
      reading: 'Parçanın koyu zemininde kıvrımlı bitkisel düzen, yeşil bordürden ayrılır.',
    },
    {
      artifact: 'cma-136909', family: 'Düz dokumalar', name: 'Anadolu · Nişli kilim',
      tradition: 'Anadolu', subtype: 'Nişli kilim',
      material: 'Yün ve pamuk', technique: 'Atkı yüzlü düz dokuma (tapestry weave)',
      reading: 'Orta alanın basamaklı nişi ile yan kuşaktaki baklavalar fotoğrafta ayrı ayrı izlenebilir.',
    },
    {
      artifact: 'commons-56574051', family: 'Düz dokumalar', name: 'Elibelinde motifli kilim',
      tradition: 'Yöre belirtilmemiş', subtype: 'Figürlü kilim',
      reading: 'Commons kaydı, kilim yüzeyinin yakın planındaki turuncu figürü elibelinde olarak adlandırır.',
    },
  ],
  iran: [
    {
      artifact: 'cma-104187', family: 'Safevî dönemi halıları', name: 'Kirman’a atfedilen çiçek ağlı halı',
      tradition: 'Kirman atfı', subtype: 'Çiçek ağı',
      material: 'Yün ve pamuk', technique: 'Asimetrik düğüm (Senna)',
      reading: 'Müze eseri muhtemelen 17. yüzyılın Kirman dokuması olarak kaydeder. Koyu zemindeki ince dallar farklı büyüklükteki çiçekleri birbirine bağlar.',
    },
    {
      artifact: 'commons-119446841', family: 'Safevî dönemi halıları', name: 'Güney İran’a atfedilen hayvan mücadeleli halı',
      tradition: 'Güney İran atfı', subtype: 'Hayvan mücadeleli',
      reading: 'MAK kaydı, hayvan figürlerinin yatay ve dikey eksenlere göre yansıtıldığını ve eşlik eden bordürde nestalik yazıyla şiir bulunduğunu belirtir.',
    },
    {
      artifact: 'cma-142301', family: 'Selçuklu dönemi halıları', name: 'İki yüzü desenli halı parçası',
      tradition: 'İran atfı', subtype: 'Çift yüzlü',
      technique: 'Asimetrik düğüm (Senna)',
      reading: 'Cleveland kaydı, yüzlerden birinde stilize lale, diğerinde iki kanatlı dağkeçisi tanımlar.',
    },
    {
      artifact: 'commons-27305189', family: 'Safevî dönemi halıları', name: 'Erdebil · Kitabeli madalyonlu halı',
      tradition: 'Tebriz atfı', subtype: 'Madalyonlu',
      material: 'İpek temel, yün hav', technique: 'Düğümlü hav',
      reading: 'LACMA kaydı eseri Hicrî 946’ya, 1539–1540’a tarihler. Ortadaki büyük madalyon çevresinde daha küçük bezemeler sıralanır.',
    },
    {
      artifact: 'commons-146044736', family: 'Safevî dönemi halıları', name: 'Wagner · Bahçe düzenli halı',
      tradition: 'Kirman geleneği', subtype: 'Bahçe düzeni',
      reading: 'Kanallar zemini parseller halinde böler. The Met’in eser incelemesi bu düzeni, halıya aktarılan bahçe tasarımıyla ilişkilendirir.',
    },
    {
      artifact: 'cma-154198', family: 'Bölgesel halılar', name: 'Rey · Hayvan ve yazı bezemeli parça',
      tradition: 'Rey', subtype: 'Hayvan figürlü',
      material: 'İpek', technique: 'Düğümlü hav',
      reading: 'Cleveland kaydı köşe bezemelerinde hayvan ve kuş biçimlerini, iç karelerde yazıyı tanımlar.',
    },
    {
      artifact: 'cma-108857', family: 'Saray halıları', name: 'Safevî sarayı · Metal iplikli İsfahan halısı',
      tradition: 'İsfahan', subtype: 'Metal iplikli',
      material: 'Pamuk çözgü, pamuk ve ipek atkı, ipek hav, yaldızlı ve gümüş metal iplik',
      technique: 'Asimetrik düğüm ve metal iplikle brokar bezeme',
      use: 'Müze örneği Safevî sarayı için lüks dokumalar üreten atölyeler bağlamına yerleştirir.',
      reading: 'Dilimli büyük biçimler ve onları çevreleyen bitkisel kuşaklar ayrı ölçeklerde tekrar eder.',
    },
    {
      artifact: 'cma-121949', family: 'Saray halıları', name: 'Polonaise adıyla bilinen İran halısı',
      tradition: 'İran', subtype: 'Polonaise',
      material: 'İpek, gümüş ve altın sarımlı metal iplik', technique: 'Asimetrik düğüm ve metal iplikli brokar',
      reading: 'Solmuş dış kuşak fotoğrafta halının zemin ve kenar ayrımını okumaya yardımcı olur.',
    },
    {
      artifact: 'cma-136906', family: 'Bölgesel halılar', name: 'Meşhed çevresi · Beluç halısı',
      tradition: 'Meşhed çevresi', subtype: 'Beluç',
      material: 'Yün, pamuk ve deve kılı', technique: 'Asimetrik düğüm (Senna)',
      reading: 'Açık zemin, üstte daralan basamaklı bir niş oluşturur.',
    },
    {
      artifact: 'cma-130363', family: 'Bölgesel halılar', name: 'Kuzeybatı İran · Çiçekli halı parçası',
      tradition: 'Kuzeybatı İran', subtype: 'Çiçekli',
      material: 'Yün ve pamuk', technique: 'Düğümlü hav, jufti düğümü',
      reading: 'Büyük çiçek başları, zemindeki küçük bitkisel tekrarların arasından seçilir.',
    },
  ],
  kafkasya: [
    {
      artifact: 'commons-18159833', family: 'Bölgesel sergi örnekleri', name: 'Dilijan · Dizili motifleri olan sergi halısı',
      tradition: 'Dilijan sergisi', subtype: 'Sıralı bezeme',
      reading: 'Müze sergi fotoğrafında küçük birimlerin düzenli sıralar oluşturduğu yeşil zeminli halı görülür.',
    },
    {
      artifact: 'commons-27835655', family: 'Karabağ ve çevresi', name: 'Hndzoresk · 1880 tarihli çift madalyonlu örnek',
      tradition: 'Karabağ', subtype: 'Çift madalyonlu',
      reading: 'Fotoğraf kaydı bu halıyı Vishapagorg adıyla, 1892 tarihli örnekle aynı grup içinde verir. İki fotoğrafta kıvrımların dizilişini karşılaştırabilirsin.',
    },
    {
      artifact: 'commons-27835652', family: 'Karabağ ve çevresi', name: 'Hndzoresk · Kıvrımlı çokgen madalyonlar',
      tradition: 'Karabağ', subtype: 'Çokgen madalyonlu',
      reading: 'Fotoğraf kaydının 1892’ye tarihlediği halıda iki çokgen madalyon ve içlerinde kıvrımlı şeritler görülür.',
    },
    {
      artifact: 'cma-136904', family: 'Düğümlü havlı halılar', name: 'Azerbaycan · Ağaç ve hayvan desenli halı',
      tradition: 'Azerbaycan', subtype: 'Ağaç ve hayvan figürlü',
      material: 'Yün ve pamuk', technique: 'Simetrik düğüm (Ghiordes)',
      reading: 'Orta eksendeki bitki biçiminin iki yanında açık renkli hayvan figürleri yer alır.',
    },
    {
      artifact: 'cma-154908', family: 'Düğümlü havlı halılar', name: 'Kazak · Çift ışınlı madalyon',
      tradition: 'Kazak bölgesi', subtype: 'Işınlı madalyon',
      material: 'Boyasız yün çözgü, koyu kahverengi yün atkı ve boyalı yün hav',
      technique: 'Simetrik düğüm (Ghiordes)',
      use: 'Müze, bozkır topluluklarında kalın yün halıların hava koşullarına karşı koruma sağladığını anlatır.',
      reading: 'Müze ortadaki iki büyük figürü geometrik ışın demetleri olarak tanımlar.',
    },
    {
      artifact: 'cma-136912', family: 'Düğümlü havlı halılar', name: 'Şirvan · Baklavalı halı',
      tradition: 'Şirvan', subtype: 'Baklavalı',
      material: 'Yün', technique: 'Simetrik düğüm (Ghiordes)',
      reading: 'Kızıl baklava, açık zemin ve daha küçük tekrar birimleri arasında seçilir.',
    },
    {
      artifact: 'cma-136914', family: 'Düğümlü havlı halılar', name: 'Şirvan · Nişli halı',
      tradition: 'Şirvan', subtype: 'Nişli',
      material: 'Yün ve pamuk', technique: 'Simetrik düğüm (Ghiordes)',
      reading: 'Niş, iç panelin üst çizgisinde görülür. Eser kaydı bu örneğin kullanımını belirtmez.',
    },
    {
      artifact: 'cma-136915', family: 'Düğümlü havlı halılar', name: 'Dağıstan · Geometrik tekrarlı halı',
      tradition: 'Dağıstan', subtype: 'Geometrik tekrarlı',
      material: 'Yün ve pamuk', technique: 'Simetrik düğüm (Ghiordes)',
      reading: 'Uzun, köşeli biçimler koyu zemin üzerinde düzenli sıralar oluşturur.',
    },
  ],
  'orta-asya': [
    {
      artifact: 'commons-34946843', family: 'Kırgız keçe halıları', name: 'Şırdak · Yurt içinde kullanılan örnekler',
      tradition: 'Kırgız geleneği', subtype: 'Şırdak',
      technique: 'Parçalı keçe', use: 'Yurt zemini. Fotoğraf dokumaların yan yana kullanımını belgeliyor.',
      reading: 'Karşılıklı kıvrımlar, açık renkli çizgilerle ayrılan baklava alanlarının içinde tekrarlanır.',
    },
    {
      artifact: 'commons-7670163', family: 'Kırgız keçe halıları', name: 'Şırdak · Renkli parçalı keçe halı',
      tradition: 'Kırgız geleneği', subtype: 'Şırdak',
      material: 'Keçe', technique: 'Renkli keçe parçalarının kesilip birleştirildiği şırdak geleneği',
      use: 'Fotoğraftaki halı Kırgızistan’ın Kızıl-Car köyünde bir evin zeminine serilmiş.',
      reading: 'Dönerek geri gelen kıvrımlar ve baklava alanları, farklı renkli keçe parçalarının kenarlarında belirginleşir.',
    },
    {
      artifact: 'commons-3195948', family: 'Arkeolojik halılar', name: 'Altaylar · Pazyryk düğümlü hav halısı',
      tradition: 'Altaylar buluntusu', subtype: 'Pazyryk',
      technique: 'Düğümlü hav',
      use: 'Halı bir mezar kurganında bulundu. Kaynak, ilk kullanım amacını veya üretim yerini kesinleştirmez.',
      reading: 'Farklı hayvan dizileri ve atlı figür kuşağı, merkezdeki karelerden ayrı okunur.',
    },
    {
      artifact: 'cma-168367', family: 'Türkmen ana halıları', name: 'Yomud · Göl desenli ana halı',
      tradition: 'Türkmen geleneği', subtype: 'Yomud',
      material: 'Yün', technique: 'Simetrik düğümlü hav',
      use: 'Müze bu halıyı yurdun, yani yuvarlak çadırın, yaşam bölümünde kullanılan değerli bir eşya olarak tanımlar.',
      reading: 'Göl denen dilimli birimler zeminde tekrarlanır. Müze iki uçtaki bitkisel etek kuşaklarına da dikkat çeker.',
    },
    {
      artifact: 'cma-164835', family: 'Türkmen ana halıları', name: 'Saryk · Dilimli göl desenli ana halı',
      tradition: 'Türkmen geleneği', subtype: 'Saryk',
      material: 'Yün ve ipek', technique: 'Simetrik düğüm',
      use: 'Koleksiyon kaydında ana halı olarak sınıflandırılır.',
      reading: 'Müze, göllerdeki küçük yonca biçimlerini Salor geleneğiyle, kenardaki zıt renkli küçük üçgenleri de Saryk örnekleriyle ilişkilendirir.',
    },
  ],
  'guney-asya': [
    {
      artifact: 'cma-109572', family: 'Babür dönemi halıları', name: 'Hindistan · Karşılıklı çiçekli halı parçası',
      tradition: 'Hindistan', subtype: 'Çiçekli',
      material: 'İpek ve yün',
      reading: '1600–1650’ye tarihlenen parça, farklı yönlere bakan turuncu çiçekleri koyu bir dal ağı üzerinde birleştirir. Cleveland bunu 1928.205 numaralı diğer halı parçalarıyla ilişkili olarak kaydeder.',
    },
    {
      artifact: 'commons-89921933', family: 'Dhurrie düz dokumaları', name: 'Kuzey Hindistan · Tavus kuşlu pamuk dhurrie',
      tradition: 'Kuzey Hindistan', subtype: 'Dhurrie',
      material: 'Pamuk', technique: 'Kenetlemeli atkı yüzlü düz dokuma',
      use: 'HALI, bu dokuma grubunda oda ve tören zemini, örtü ve ibadet yaygısı kullanımlarını belgeler. Fotoğraftaki bu eserin tekil kullanımı belirtilmez.',
      reading: 'HALI, Hindistan tekstillerinde tavus kuşunu zarafet, gurur ve güzellikle; papağanı ise bazı anlatılarda kur yapma ile ilişkilendirir.',
    },
    {
      artifact: 'cma-115383', family: 'Babür dönemi halıları', name: 'Keşmir · Bin çiçekli paşmina halı',
      tradition: 'Keşmir', subtype: 'Bin çiçek',
      material: 'Paşmina (ince keçi lifi)', technique: 'Asimetrik düğüm',
      use: 'Müze, bu tür lüks halıların saray ve tören mekânlarında yalıtım sağladığını ve önemli kişilerin yerini vurguladığını aktarır.',
      reading: 'Sık çiçek düzeni millefleurs olarak tanımlanır. Saray tarihçisi Ebü’l-Fazl bu tür dokumaların etkisini çiçek tarhına benzetir.',
    },
    {
      artifact: 'cma-109571', family: 'Babür dönemi halıları', name: 'Hindistan · İpek ve yün çiçekli halı',
      tradition: 'Hindistan', subtype: 'Çiçekli',
      material: 'İpek ve yün',
      reading: 'Koyu zemin üzerinde büyük turuncu çiçekler, sap ve yapraklarla birbirine bağlanır.',
    },
    {
      artifact: 'cma-111343', family: 'Havlı dokumalar', name: 'Hindistan · Kadife halı bordürü',
      tradition: 'Hindistan', subtype: 'Kadife',
      material: 'İpek ve metal iplik', technique: 'Kadife (havlı dokuma)',
      use: 'Müze bu parçayı bir halının bordürü olarak kaydeder.',
      reading: 'Pembe bitkisel öğeler sarı kuşak boyunca tekrar eder.',
    },
  ],
  'dogu-asya': [
    {
      artifact: 'commons-185491043', family: 'Çin halıları', name: 'Ningxia · Ejderha ve hazineler',
      tradition: 'Ningxia', subtype: 'Ejderhalı',
      material: 'Yün ve pamuk',
      reading: 'Asian Art Museum’da çekilen fotoğrafta, sarı zemin üzerinde kıvrılan koyu renk ejderha ve çevresindeki bezemeler görülür.',
    },
    {
      artifact: 'commons-8445078', family: 'Çin halıları', name: 'Qing · Ejderhalı tapınak sütunu halısı',
      tradition: 'Çin', subtype: 'Sütun halısı',
      material: 'Pamuk çözgü, yün hav', technique: 'Düğümlü hav',
      use: 'Tapınak sütunlarına sarılan mimari dokuma.',
      reading: 'Kıvrılan ejderhanın gövdesi, sarıldığı sütun boyunca izlenebilir.',
    },
    {
      artifact: 'commons-43152960', family: 'Çin halıları', name: 'Saray dokuması · Kral Mu’nun Sekiz Atı',
      tradition: 'Çin', subtype: 'Figürlü saray halısı',
      use: 'Fotoğraf kaydı eseri Çin saray üretimi olarak tanımlar.',
      reading: 'Fotoğraf kaydı, manzara içindeki atları Kral Mu’nun Sekiz Atı anlatısıyla ilişkilendirir. Bordürün yakın planında çapraz geçen koyu şeritler ayrı bir bezeme oluşturur.',
    },
    {
      artifact: 'commons-6669677', family: 'Tibet halıları', name: 'Gau desenli yün halı',
      tradition: 'Tibet', subtype: 'Gau',
      material: 'Yün',
      reading: 'Fotoğrafçı, tekrar eden deseni Gau (muska) adıyla tanımlar. Kullanım amacı fotoğraf kaydında belirtilmez.',
    },
  ],
  'kuzey-afrika': [
    {
      artifact: 'commons-108822419', family: 'Fas halıları', name: 'Amazigh halısı · Tezgâhta görülen yapım',
      tradition: 'Fas', subtype: 'Amazigh',
      technique: 'Fotoğrafta çözgü ipleri ve tezgâh üzerindeki dokuma yüzeyi görülüyor.',
      reading: '2009 tarihli fotoğraf dokuma sırasındaki görünümü kaydeder. Renkli bezeme kuşakları birbirinden ayırt edilebilir.',
    },
    {
      artifact: 'commons-8747839', family: 'Fas halıları', name: 'Rabat · Simetrik düğümlü yün halı',
      tradition: 'Rabat', subtype: 'Nişli',
      material: 'Yün temel ve yün hav', technique: 'Simetrik düğüm',
      reading: 'Kırmızı alanın üstünde basamaklı bir niş, altında büyük mavi baklava görülür. Yakın plan, niş çevresinde dönüşümlü kullanılan renkleri gösterir.',
    },
    {
      artifact: 'commons-57854928', family: 'Memlük halıları', name: 'İç içe madalyonlu Memlük halısı',
      tradition: 'Mısır geleneği', subtype: 'Madalyonlu',
      reading: 'Koyu mavi kuşak, ortadaki daireyi çevreler. Dış kanatlarda kartuşlar ve yuvarlak bezemeler tekrar eder.',
    },
    {
      artifact: 'commons-22938653', family: 'Memlük halıları', name: 'Sekiz uçlu merkezli Memlük seccadesi',
      tradition: 'Mısır geleneği', subtype: 'Sekiz uçlu',
      use: 'Eser, koleksiyon fotoğrafı kaydında seccade olarak adlandırılır.',
      reading: 'Sekiz uçlu merkezin çevresinde katmanlı geometrik bezeme görülür. Kaynak bu biçime özel bir simgesel anlam vermez.',
    },
    {
      artifact: 'commons-24773279', family: 'Fas halıları', name: 'Marakeş’te fotoğraflanan madalyonlu halı',
      tradition: 'Fas', subtype: 'Madalyonlu',
      use: 'Fotoğraf halının bir iç mekânda duvarda sergilendiğini gösterir. İlk kullanım amacı bilinmiyor.',
      reading: 'Çokgen madalyon ve üst kuşaktaki baklavalar görülür. Fotoğraf kaydı bunlara simgesel bir anlam atfetmez.',
    },
  ],
  avrupa: [
    {
      artifact: 'commons-60950121', family: 'İspanyol halıları', name: 'İspanya · Bitkisel desenli geç Orta Çağ halısı',
      tradition: 'İspanya', subtype: 'Bitkisel bezeme',
      material: 'Keten ve yün hav',
      reading: 'The Met’in detay fotoğrafı, dış bezeme kuşağının zemindeki bitkisel tekrardan nasıl ayrıldığını gösterir.',
    },
    {
      artifact: 'cma-129250', family: 'Savonnerie', name: 'Fransa · Savonnerie İlkbahar panosu',
      tradition: 'Fransa', subtype: 'Savonnerie',
      material: 'Yün ve kenevir', technique: 'Simetrik düğümlü hav',
      use: 'Dokuma pano. Cleveland kaydı bunu dört mevsimi anlatan bir dizinin parçası olarak tanımlar.',
    },
    {
      artifact: 'commons-187844428', family: 'Fin havlı dokumaları', name: 'Ryijy · Kızak örtüsü',
      tradition: 'Finlandiya', subtype: 'Ryijy',
      technique: 'Havlı dokuma. Müze kaydı bazı hav ipliklerinin kesilmediğini belirtir.',
      use: 'Kızak örtüsü olarak yapıldı. Daha sonra duvara asmak için bir ray eklendi.',
      reading: 'Müze örtünün bir ucunda stilize bitkisel motif olduğunu belirtir. Yakın planda görülen havlı yüzey ile arka yüzdeki iplik sıraları karşılaştırılabilir.',
    },
    {
      artifact: 'cma-128056', family: 'Fransa saray halıları', name: 'Savonnerie · Kraliyet armalı halı',
      tradition: 'Fransa', subtype: 'Savonnerie',
      material: 'Yün ve kenevir', technique: 'Simetrik düğümlü Savonnerie havı',
      use: 'XV. Louis’nin La Muette şatosundaki yemek salonu için tasarlandı.',
      reading: 'Müze ortadaki kürede Fransa kraliyet armasını, üstünde taç ile kartal kanatlarını tanımlar.',
    },
    {
      artifact: 'cma-130131', family: 'İberya halıları', name: 'Alcaraz’a atfedilen yıldızlı halı',
      tradition: 'Alcaraz atfı', subtype: 'Yıldızlı',
      material: 'Yün', technique: 'İspanyol düğümüyle havlı dokuma',
      use: 'Müze, halının İspanya’da bir manastırdan gelmiş olabileceğini aktarır.',
      reading: 'Sekizgen içindeki yıldız dizisi, müze kaydında büyük desenli Holbein grubuyla ilişkilendirilir.',
    },
  ],
  amerika: [
    {
      artifact: 'cma-117289', family: 'Diné yer halıları', name: 'Eye-dazzler · İç içe zikzaklı halı',
      tradition: 'Diné geleneği', subtype: 'Eye-dazzler',
      material: 'El eğirmesi yün', technique: 'Atkı yüzlü düz dokuma',
      reading: 'Açık ve koyu ince hatların çapraz yönde birbirini izlemesi, kırmızı zeminde büyük zikzaklar oluşturur.',
    },
    {
      artifact: 'cma-117205', family: 'Diné yer halıları', name: 'Diamond Stripes · Baklavalı şerit halısı',
      tradition: 'Diné geleneği', subtype: 'Diamond Stripes',
      material: 'El eğirmesi yün', technique: 'Atkı yüzlü düz dokuma',
      reading: 'Kurumun “Diamond Stripes” adını verdiği yoğun siyah-beyaz tekrarlar, düz kırmızı şeritlerle ayrılır.',
    },
    {
      artifact: 'cma-109344', family: 'Diné yer ve eyer dokumaları', name: 'Dalgalı kuşaklı halı veya eyer örtüsü',
      tradition: 'Diné geleneği', subtype: 'Eyer dokuması atfı',
      material: 'Pamuk ve el eğirmesi yün', technique: 'Atkı yüzlü düz dokuma',
      use: 'Müze halı veya eyer örtüsü olarak kataloglar.',
      reading: 'Enine dalgalı kuşaklarla üç açık renkli dikdörtgen alan aynı yüzeyde görülür.',
    },
    {
      artifact: 'cma-103614', family: 'Diné yer halıları', name: 'Pound Blanket üslubunda şeritli halı',
      tradition: 'Diné geleneği', subtype: 'Pound Blanket',
      material: 'Yün', technique: 'Atkı yüzlü düz dokuma',
      reading: 'Müze şeritli düzeni Pound Blanket üslubu altında kaydeder. Geniş renk şeritleri küçük basamaklarla kesilir.',
    },
    {
      artifact: 'commons-58728103', family: 'ABD kancalı halıları', name: 'Frost · Çiçek buketli kancalı halı',
      tradition: 'ABD', subtype: 'Çiçekli kancalı',
      material: 'Yün', technique: 'Kancayla ilmek çekme (hooked rug)',
      reading: 'Açık renkli oval alanda ortadaki buketi çiçekli ve yapraklı bir kuşak çerçeveler.',
    },
    {
      artifact: 'commons-32955233', family: 'Oaxaca tapeteleri', name: 'Teotitlán del Valle · Códice ve Zapotek baklavası',
      tradition: 'Oaxaca', subtype: 'Zapotek tapete',
      reading: 'Fotoğrafın solundaki Códice adlı figürlü dokuma ile sağındaki baklavalı dokuma Isaac Vásquez García’ya aittir.',
    },
    {
      artifact: 'commons-58728114', family: 'ABD kancalı halıları', name: 'Frost · Kartal desenli kancalı halı',
      tradition: 'ABD', subtype: 'Figürlü kancalı',
      material: 'Yün ve pamuk', technique: 'Kancayla temel yüzeyden ilmek çekme (hooked rug)',
      reading: 'Açık kanatlı kartal, merkezdeki manzaranın üzerinde gösterilir. Kurum kaydı bu örneği yaklaşık 1870’e tarihler.',
    },
    {
      artifact: 'commons-175486414', family: 'Oaxaca tapeteleri', name: 'Zapotek baklavalı tapete',
      tradition: 'Oaxaca', subtype: 'Zapotek tapete',
      reading: 'Fotoğraf kaydı deseni Zapotek baklavası olarak adlandırır ve dokumacıyı Bulmaro Pérez Mendoza olarak tanımlar. Kayıt bu desene simgesel bir karşılık vermez.',
    },
    {
      artifact: 'cma-97991', family: 'Diné yer halıları', name: 'Hubbell Revival · Moki şeritli halı',
      tradition: 'Diné geleneği', subtype: 'Hubbell Revival',
      material: 'Germantown yünü', technique: 'Atkı yüzlü düz dokuma (tapestry weave)',
      use: 'Müze, örneği omuz örtüsü desenlerinin koleksiyon pazarı için halıya uyarlandığı dönemle ilişkilendirir.',
      reading: 'Moki şeritlerinin kökeni belirsizdir. Müze Pueblo ya da İspanyol etkisini olasılık olarak verir.',
    },
    {
      artifact: 'cma-117347', family: 'Diné yer halıları', name: 'Dördüncü evre omuz örtüsü üslubunda halı',
      tradition: 'Diné geleneği', subtype: 'Dördüncü evre',
      material: 'El eğirmesi yün, Germantown ve bayeta yünü', technique: 'Atkı yüzlü düz dokuma (tapestry weave)',
      use: 'Müze bu halının omuzda taşınan bir Diné örtüsü tipine dayandığını belirtir.',
      reading: 'Ortadaki baklava yatay şeritleri böler. Müze bu baklavaya özel bir simgesel karşılık vermez.',
    },
    {
      artifact: 'cma-103617', family: 'Diné ve Zuni giyim dokumaları', name: 'Moki şeritli omuz örtüsü',
      tradition: 'Diné veya Zuni', subtype: 'Moki',
      material: 'El eğirmesi yün, Germantown ve bayeta yünü', technique: 'Atkı yüzlü düz dokuma (tapestry weave)',
      use: 'Omuzda taşınan örtü. Müze, benzer örtülerin sonradan halı olarak da alındığını anlatır.',
      reading: 'İnce Moki şeritleri geniş koyu alanlar arasında tekrarlanır.',
    },
  ],
};

export const typeByArtifact = new Map(Object.values(regionalTypes).flat().map(type => [type.artifact, type]));

export function regionalFacts(type: RegionalType) {
  return [
    ['Malzeme', type.material],
    ['Dokuma tekniği', type.technique],
    ['Kullanım amacı', type.use],
  ] as const;
}
