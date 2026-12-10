export interface RegionalType {
  artifact: string;
  family: string;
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
      artifact: 'cma-172571', family: 'Düğümlü halılar', name: 'Uşak · Lotto desenli halı',
      material: 'Yün', technique: 'Simetrik halı düğümü',
      use: 'Yer halısı. Cleveland kaydı bu grubun ihracat için dokunduğunu ve Avrupa’da masa üzerinde de sergilendiğini anlatır.',
      reading: 'Kırmızı alanda sarı yapraklar tekrarlanır. Müze, İslam bağlamında bu bitkisel bezemeyi cenneti çağrıştıran bir düzen olarak yorumlar.',
    },
    {
      artifact: 'cma-109225', family: 'Düğümlü halılar', name: 'Bursa veya İstanbul’a atfedilen halı',
      material: 'Yün ve ipek', technique: 'Asimetrik düğüm (Senna)',
      reading: 'Parçanın koyu zemininde kıvrımlı bitkisel düzen, yeşil bordürden ayrılır.',
    },
    {
      artifact: 'cma-136909', family: 'Düz dokumalar', name: 'Anadolu · Nişli kilim',
      material: 'Yün ve pamuk', technique: 'Atkı yüzlü düz dokuma (tapestry weave)',
      reading: 'Orta alanın basamaklı nişi ile yan kuşaktaki baklavalar fotoğrafta ayrı ayrı izlenebilir.',
    },
  ],
  iran: [
    {
      artifact: 'cma-108857', family: 'Saray halıları', name: 'Safevî sarayı · Metal iplikli İsfahan halısı',
      material: 'Pamuk çözgü, pamuk ve ipek atkı, ipek hav, yaldızlı ve gümüş metal iplik',
      technique: 'Asimetrik düğüm ve metal iplikle brokar bezeme',
      use: 'Müze örneği Safevî sarayı için lüks dokumalar üreten atölyeler bağlamına yerleştirir.',
      reading: 'Dilimli büyük biçimler ve onları çevreleyen bitkisel kuşaklar ayrı ölçeklerde tekrar eder.',
    },
    {
      artifact: 'cma-121949', family: 'Saray halıları', name: 'Polonaise adıyla bilinen İran halısı',
      material: 'İpek, gümüş ve altın sarımlı metal iplik', technique: 'Asimetrik düğüm ve metal iplikli brokar',
      reading: 'Solmuş dış kuşak fotoğrafta halının zemin ve kenar ayrımını okumaya yardımcı olur.',
    },
    {
      artifact: 'cma-136906', family: 'Bölgesel halılar', name: 'Meşhed çevresi · Beluç halısı',
      material: 'Yün, pamuk ve deve kılı', technique: 'Asimetrik düğüm (Senna)',
      reading: 'Açık zemin, üstte daralan basamaklı bir niş oluşturur.',
    },
    {
      artifact: 'cma-130363', family: 'Bölgesel halılar', name: 'Kuzeybatı İran · Çiçekli halı parçası',
      material: 'Yün ve pamuk', technique: 'Düğümlü hav, jufti düğümü',
      reading: 'Büyük çiçek başları, zemindeki küçük bitkisel tekrarların arasından seçilir.',
    },
  ],
  kafkasya: [
    {
      artifact: 'cma-154908', family: 'Düğümlü havlı halılar', name: 'Kazak · Çift ışınlı madalyon',
      material: 'Boyasız yün çözgü, koyu kahverengi yün atkı ve boyalı yün hav',
      technique: 'Simetrik düğüm (Ghiordes)',
      use: 'Müze, bozkır topluluklarında kalın yün halıların hava koşullarına karşı koruma sağladığını anlatır.',
      reading: 'Müze ortadaki iki büyük figürü geometrik ışın demetleri olarak tanımlar.',
    },
    {
      artifact: 'cma-136912', family: 'Düğümlü havlı halılar', name: 'Şirvan · Baklavalı halı',
      material: 'Yün', technique: 'Simetrik düğüm (Ghiordes)',
      reading: 'Kızıl baklava, açık zemin ve daha küçük tekrar birimleri arasında seçilir.',
    },
    {
      artifact: 'cma-136914', family: 'Düğümlü havlı halılar', name: 'Şirvan · Nişli halı',
      material: 'Yün ve pamuk', technique: 'Simetrik düğüm (Ghiordes)',
      reading: 'Niş, iç panelin üst çizgisinde görülür. Eser kaydı bu örneğin kullanımını belirtmez.',
    },
    {
      artifact: 'cma-136915', family: 'Düğümlü havlı halılar', name: 'Dağıstan · Geometrik tekrarlı halı',
      material: 'Yün ve pamuk', technique: 'Simetrik düğüm (Ghiordes)',
      reading: 'Uzun, köşeli biçimler koyu zemin üzerinde düzenli sıralar oluşturur.',
    },
  ],
  'orta-asya': [
    {
      artifact: 'commons-3195948', family: 'Arkeolojik halılar', name: 'Altaylar · Pazyryk düğümlü hav halısı',
      technique: 'Düğümlü hav',
      use: 'Halı bir mezar kurganında bulundu. Kaynak, ilk kullanım amacını veya üretim yerini kesinleştirmez.',
      reading: 'Farklı hayvan dizileri ve atlı figür kuşağı, merkezdeki karelerden ayrı okunur.',
    },
    {
      artifact: 'cma-168367', family: 'Türkmen ana halıları', name: 'Yomud · Göl desenli ana halı',
      material: 'Yün', technique: 'Simetrik düğümlü hav',
      use: 'Müze bu halıyı yurdun, yani yuvarlak çadırın, yaşam bölümünde kullanılan değerli bir eşya olarak tanımlar.',
      reading: 'Göl denen dilimli birimler zeminde tekrarlanır. Müze iki uçtaki bitkisel etek kuşaklarına da dikkat çeker.',
    },
    {
      artifact: 'cma-164835', family: 'Türkmen ana halıları', name: 'Saryk · Dilimli göl desenli ana halı',
      material: 'Yün ve ipek', technique: 'Simetrik düğüm',
      use: 'Koleksiyon kaydında ana halı olarak sınıflandırılır.',
      reading: 'Müze, iç bölümlerinde üç yonca benzeri öğe bulunan ana gölü Salor örnekleriyle ilişkilendirir. Benzer göller başka Türkmen dokumalarında da görülür.',
    },
  ],
  'guney-asya': [
    {
      artifact: 'cma-115383', family: 'Babür dönemi halıları', name: 'Keşmir · Bin çiçekli paşmina halı',
      material: 'Paşmina (ince keçi lifi)', technique: 'Asimetrik düğüm',
      use: 'Müze, bu tür lüks halıların saray ve tören mekânlarında yalıtım sağladığını ve önemli kişilerin yerini vurguladığını aktarır.',
      reading: 'Sık çiçek düzeni millefleurs olarak tanımlanır. Saray tarihçisi Ebü’l-Fazl bu tür dokumaların etkisini çiçek tarhına benzetir.',
    },
    {
      artifact: 'cma-109571', family: 'Babür dönemi halıları', name: 'Hindistan · İpek ve yün çiçekli halı',
      material: 'İpek ve yün',
      reading: 'Koyu zemin üzerinde büyük turuncu çiçekler, sap ve yapraklarla birbirine bağlanır.',
    },
    {
      artifact: 'cma-111343', family: 'Havlı dokumalar', name: 'Hindistan · Kadife halı bordürü',
      material: 'İpek ve metal iplik', technique: 'Kadife (havlı dokuma)',
      use: 'Müze bu parçayı bir halının bordürü olarak kaydeder.',
      reading: 'Pembe bitkisel öğeler sarı kuşak boyunca tekrar eder.',
    },
  ],
  'dogu-asya': [
    {
      artifact: 'commons-8445078', family: 'Çin halıları', name: 'Qing · Ejderhalı tapınak sütunu halısı',
      material: 'Pamuk çözgü, yün hav', technique: 'Düğümlü hav',
      use: 'Tapınak sütunlarına sarılan mimari dokuma.',
      reading: 'Kıvrılan ejderhanın gövdesi, sarıldığı sütun boyunca izlenebilir.',
    },
    {
      artifact: 'commons-43152960', family: 'Çin halıları', name: 'Saray dokuması · Kral Mu’nun Sekiz Atı',
      use: 'Fotoğraf kaydı eseri Çin saray üretimi olarak tanımlar.',
      reading: 'Fotoğraf kaydı, manzara içindeki atları Kral Mu’nun Sekiz Atı anlatısıyla ilişkilendirir.',
    },
    {
      artifact: 'commons-6669677', family: 'Tibet halıları', name: 'Gau desenli yün halı',
      material: 'Yün',
      reading: 'Fotoğrafçı, tekrar eden deseni Gau (muska) adıyla tanımlar. Kullanım amacı fotoğraf kaydında belirtilmez.',
    },
  ],
  'kuzey-afrika': [
    {
      artifact: 'commons-8747839', family: 'Fas halıları', name: 'Rabat · Simetrik düğümlü yün halı',
      material: 'Yün temel ve yün hav', technique: 'Simetrik düğüm',
      reading: 'Kırmızı alanın üstünde basamaklı bir niş, altında büyük mavi baklava görülür.',
    },
    {
      artifact: 'commons-57854928', family: 'Memlük halıları', name: 'İç içe madalyonlu Memlük halısı',
      reading: 'Koyu mavi kuşak, ortadaki daireyi çevreler. Dış kanatlarda kartuşlar ve yuvarlak bezemeler tekrar eder.',
    },
    {
      artifact: 'commons-22938653', family: 'Memlük halıları', name: 'Sekiz uçlu merkezli Memlük seccadesi',
      use: 'Eser, koleksiyon fotoğrafı kaydında seccade olarak adlandırılır.',
      reading: 'Sekiz uçlu merkezin çevresinde katmanlı geometrik bezeme görülür. Kaynak bu biçime özel bir simgesel anlam vermez.',
    },
    {
      artifact: 'commons-24773279', family: 'Fas halıları', name: 'Marakeş’te fotoğraflanan madalyonlu halı',
      use: 'Fotoğraf halının bir iç mekânda duvarda sergilendiğini gösterir. İlk kullanım amacı bilinmiyor.',
      reading: 'Çokgen madalyon ve üst kuşaktaki baklavalar görülür. Fotoğraf kaydı bunlara simgesel bir anlam atfetmez.',
    },
  ],
  avrupa: [
    {
      artifact: 'commons-187844428', family: 'Fin havlı dokumaları', name: 'Ryijy · Kızak örtüsü',
      technique: 'Havlı dokuma. Müze kaydı bazı hav ipliklerinin kesilmediğini belirtir.',
      use: 'Kızak örtüsü olarak yapıldı. Daha sonra duvara asmak için bir ray eklendi.',
      reading: 'Müze, örtünün bir ucunda stilize bitkisel motif olduğunu belirtir.',
    },
    {
      artifact: 'cma-128056', family: 'Fransa saray halıları', name: 'Savonnerie · Kraliyet armalı halı',
      material: 'Yün ve kenevir', technique: 'Simetrik düğümlü Savonnerie havı',
      use: 'XV. Louis’nin La Muette şatosundaki yemek salonu için tasarlandı.',
      reading: 'Müze ortadaki kürede Fransa kraliyet armasını, üstünde taç ile kartal kanatlarını tanımlar.',
    },
    {
      artifact: 'cma-130131', family: 'İberya halıları', name: 'Alcaraz’a atfedilen yıldızlı halı',
      material: 'Yün', technique: 'İspanyol düğümüyle havlı dokuma',
      use: 'Müze, halının İspanya’da bir manastırdan gelmiş olabileceğini aktarır.',
      reading: 'Sekizgen içindeki yıldız dizisi, müze kaydında büyük desenli Holbein grubuyla ilişkilendirilir.',
    },
  ],
  amerika: [
    {
      artifact: 'commons-175486414', family: 'Oaxaca tapeteleri', name: 'Zapotek baklavalı tapete',
      reading: 'Fotoğraf kaydı deseni Zapotek baklavası olarak adlandırır ve dokumacıyı Bulmaro Pérez Mendoza olarak tanımlar. Kayıt bu desene simgesel bir karşılık vermez.',
    },
    {
      artifact: 'cma-97991', family: 'Diné yer halıları', name: 'Hubbell Revival · Moki şeritli halı',
      material: 'Germantown yünü', technique: 'Atkı yüzlü düz dokuma (tapestry weave)',
      use: 'Müze, örneği omuz örtüsü desenlerinin koleksiyon pazarı için halıya uyarlandığı dönemle ilişkilendirir.',
      reading: 'Moki şeritlerinin kökeni belirsizdir. Müze Pueblo ya da İspanyol etkisini olasılık olarak verir.',
    },
    {
      artifact: 'cma-117347', family: 'Diné yer halıları', name: 'Dördüncü evre omuz örtüsü üslubunda halı',
      material: 'El eğirmesi yün, Germantown ve bayeta yünü', technique: 'Atkı yüzlü düz dokuma (tapestry weave)',
      use: 'Müze bu halının omuzda taşınan bir Diné örtüsü tipine dayandığını belirtir.',
      reading: 'Ortadaki baklava yatay şeritleri böler. Müze bu baklavaya özel bir simgesel karşılık vermez.',
    },
    {
      artifact: 'cma-103617', family: 'Diné ve Zuni giyim dokumaları', name: 'Moki şeritli omuz örtüsü',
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
