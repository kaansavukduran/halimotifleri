import { regionalMotifs } from './regional-motifs';
import data from './artifacts.json';

export const sources = {
  sarykMain: { title: 'Cleveland Museum of Art · Saryk Türkmen ana halısı', url: 'https://clevelandart.org/art/2006.201' },
  kermanVases: { title: 'Cleveland Museum of Art · Kirman’a atfedilen halı', url: 'https://clevelandart.org/art/1922.349' },
  mughalSecond: { title: 'Cleveland Museum of Art · Hindistan’dan halı parçası, 1928.205.a', url: 'https://clevelandart.org/art/1928.205.a' },
  hamburgBorder: { title: 'Museum für Kunst und Gewerbe · Kral Mu halısının bordür ayrıntısı', url: 'https://commons.wikimedia.org/wiki/File:Hamburg_MKG_Imperial_Chinese_carpet_02.jpg' },
  rabatWool: { title: 'Brooklyn Museum · Rabat halısı, 88.195', url: 'https://commons.wikimedia.org/wiki/File:WLA_brooklynmuseum_Rabat_Carpet_ca_19th_century.jpg' },
  finRyijy: { title: 'Lappeenranta Museums · Anna-Maria Ingholm’un ryijy dokuması', url: 'https://www.finna.fi/Record/lappeenrannanmuseot.DB72BDCA-F067-44E0-A068-AE3D54A19387' },
  dineDazzler: { title: 'Cleveland Museum of Art · Eyedazzler Style Rug, 1937.855', url: 'https://clevelandart.org/art/1937.855' },
  dineStripes: { title: 'Cleveland Museum of Art · Rug Banded with “Diamond Stripes”, 1937.761', url: 'https://clevelandart.org/art/1937.761' },
  dineSaddle: { title: 'Cleveland Museum of Art · Rug or Saddle Blanket, 1927.490', url: 'https://clevelandart.org/art/1927.490' },
  dilijanRugs: { title: 'Dilijan Tarih ve Kültür Müzesi · Halı sergisinin fotoğraf kaydı', url: 'https://commons.wikimedia.org/wiki/File:%D4%B4%D5%AB%D5%AC%D5%AB%D5%BB%D5%A1%D5%B6%D5%AB_%D5%A3%D5%B8%D6%80%D5%A3%D5%A5%D6%80.JPG' },
  iranCombat: { title: 'MAK Viyana · Hayvan mücadeleli halı, T 8334', url: 'https://sammlung.mak.at/sammlung_online?id=collect-98329' },
  karabaghCloud: { title: 'Karabağ · 1880 tarihli Vishapagorg halısının fotoğraf kaydı', url: 'https://commons.wikimedia.org/wiki/File:Armenian_Dragon_Rug_Vishapagorg_Kazak_242x138_1880_Chondoresk_Karabagh_Kar997.jpg' },
  oaxacaCodice: { title: 'Friends of Oaxacan Folk Art · Isaac Vásquez García’nın tapeteleri', url: 'https://commons.wikimedia.org/wiki/File:Codice_and_Zapotec_Diamond_tapetes_by_Isaac_V%C3%A1squez_Garc%C3%ADa,_Teotitlan_del_Valle.jpg' },
  frostBouquet: { title: 'The Met · Edward Sands Frost, Hooked Rug, 30.120.110', url: 'https://www.metmuseum.org/art/collection/search/13950' },
  ezineHolbein: { title: 'The Met · Holbein Ezine halısının arşiv fotoğrafı', url: 'https://commons.wikimedia.org/wiki/File:Holbein_Ezine_Carpet_MET_204477.jpg' },
  anatolianKilim: { title: 'Cleveland Museum of Art · Anadolu nişli kilimi', url: 'https://clevelandart.org/art/1961.388' },
  mughalFragments: { title: 'Cleveland Museum of Art · Hindistan’dan halı parçaları, 1928.205', url: 'https://clevelandart.org/art/1928.205' },
  metMamluk: { title: 'The Met · Memlük halısının açık erişimli fotoğrafı', url: 'https://commons.wikimedia.org/wiki/File:Mamluk_Carpet_MET_AR107.jpg' },
  kilimMotifs: { title: 'Kilim Motifs · Anadolu kilim motifleri ve kaynakçası', url: 'https://en.wikipedia.org/wiki/Kilim_motifs' },
  hullKilim: { title: 'Alastair Hull ve José Luczyc-Wyhowska · Kilim: The Complete Guide', url: 'https://openlibrary.org/isbn/9780811803595' },
  shyrdak: { title: 'UNESCO · Kırgız ala-kiyiz ve şırdak geleneği', url: 'https://ich.unesco.org/en/USL/ala-kiyiz-and-shyrdak-art-of-kyrgyz-traditional-felt-carpets-00693' },
  spanishOctagons: { title: 'Cleveland Museum of Art · Türk desenli İspanyol halısı', url: 'https://clevelandart.org/art/1952.511' },
  lotto: { title: 'Cleveland Museum of Art · Lotto desenli Uşak halısı', url: 'https://clevelandart.org/art/2015.61' },
  ardabilLacma: { title: 'LACMA · Erdebil halısı ve koleksiyon kaydı', url: 'https://collections.lacma.org/node/230372' },
  rayCarpet: { title: 'Cleveland Museum of Art · Rey halı parçası', url: 'https://clevelandart.org/art/1988.243' },
  wagner: { title: 'The Met · Wagner Bahçe Halısı', url: 'https://www.metmuseum.org/blogs/now-at-the-met/2018/eternal-springtime-wagner-garden-carpet' },
  kazakCarpet: { title: 'Cleveland Museum of Art · Kazak bölgesi halısı', url: 'https://clevelandart.org/art/1989.473' },
  azerCarpet: { title: 'Cleveland Museum of Art · Azerbaycan halısı', url: 'https://clevelandart.org/art/1961.383' },
  yomud: { title: 'Cleveland Museum of Art · Yomud ana halısı', url: 'https://clevelandart.org/art/2010.190' },
  cashmereRug: { title: 'Cleveland Museum of Art · Keşmir halısı', url: 'https://clevelandart.org/art/1936.17' },
  haliDhurrie: { title: 'HALI · Kuzey Hindistan pamuk dhurrie’si', url: 'https://hali.com/news/thread-of-time-a-qing-kesi-roundel-and-an-indian-cotton-dhurrie/' },
  hamburgHorses: { title: 'Kral Mu’nun Sekiz Atı · Hamburg koleksiyon fotoğrafı', url: 'https://commons.wikimedia.org/wiki/File:Hamburg_MKG_Imperial_Chinese_carpet_01.JPG' },
  qingPillar: { title: 'Qing sütun halısı · Victoria and Albert Museum fotoğraf kaydı', url: 'https://commons.wikimedia.org/wiki/File:WLA_vanda_Pillar_carpet_Qing_Dynasty.jpg' },
  berlinMamluk: { title: 'Museum für Islamische Kunst · Memlük seccadesi fotoğrafı', url: 'https://commons.wikimedia.org/wiki/File:Mamluk_Prayer_Rug_-_Google_Art_Project.jpg' },
  savonnerie: { title: 'Cleveland Museum of Art · Savonnerie halısı', url: 'https://clevelandart.org/art/1950.8' },
  oaxacaRug: { title: 'Friends of Oaxacan Folk Art · Zapotek tapetesi', url: 'https://commons.wikimedia.org/wiki/File:Zapotec_banner.jpg' },
  dineRug: { title: 'Cleveland Museum of Art · Moki şeritli Diné halısı', url: 'https://clevelandart.org/art/1917.62' },
  frostRug: { title: 'The Met · Edward Sands Frost, Hooked Rug', url: 'https://www.metmuseum.org/art/collection/search/13954' },
  artic: { title: 'Art Institute of Chicago · Koleksiyon verisi', url: 'https://github.com/art-institute-of-chicago/api-data' },
  gau: { title: 'Wikimedia Commons · Gau desenli Tibet halısı', url: 'https://commons.wikimedia.org/wiki/File:Tibetan_wool_rug_with_Gau_(amulet)_design,_woven_about_1900.jpg' },
  cma: { title: 'Cleveland Museum of Art · Açık koleksiyon ve CC0', url: 'https://github.com/ClevelandMuseumArt/openaccess' },
  rights: { title: 'Art Institute of Chicago · Açık erişim ilkesi', url: 'https://www.artic.edu/open-access' },
  met: { title: 'The Met · Islamic Carpets', url: 'https://www.metmuseum.org/essays/islamic-carpets' },
  court: { title: 'The Met · Carpets from the Islamic World, 1600–1800', url: 'https://www.metmuseum.org/essays/carpets-from-the-islamic-world-1600-1800' },
  design: { title: 'The Met · Study of Islamic Art and the History of the Carpet', url: 'https://www.metmuseum.org/essays/the-study-of-islamic-art-and-the-history-of-the-carpet' },
  vam: { title: 'V&A · The Ardabil Carpet', url: 'https://www.vam.ac.uk/articles/the-ardabil-carpet' },
  pazyryk: { title: 'Hermitage · Pazyryk Carpet', url: 'https://www.hermitagemuseum.org/wps/portal/hermitage/digital-collection/25.+Archaeological+Artifacts/879870' },
  textile: { title: 'The Textile Museum · Textile Learning Center', url: 'https://museum.gwu.edu/textile-learning-center' },
  navajo: { title: 'Art Institute of Chicago · Germantown Eye-Dazzler Rug', url: 'https://www.artic.edu/artworks/155968' },
  ria: { title: 'Art Institute of Chicago · Ryijy / Rya', url: 'https://www.artic.edu/artworks/12821' },
  pillars: { title: 'Art Institute of Chicago · Buddhist temple column carpet', url: 'https://www.artic.edu/artworks/149376' },
  maghreb: { title: 'The Met · The Art of the Almoravid and Almohad Periods', url: 'https://www.metmuseum.org/essays/the-art-of-the-almoravid-and-almohad-periods-ca-1060-1269' },
} as const;

export type SourceId = keyof typeof sources;

export interface Region {
  id: string;
  title: string;
  coordinates: [number, number];
  description: string;
  source: SourceId;
}
export const regions: Region[] = [
  { id: 'anadolu', title: 'Anadolu', coordinates: [480, 144], description: 'Uşak adıyla anılan eserlerde büyük madalyonlu düzenler ve seccade kompozisyonları görülebilir. Anadolu halılarının bazı düzenleri Avrupa resimlerine de yansımıştır.', source: 'met' },
  { id: 'iran', title: 'İran', coordinates: [531, 164], description: 'Safevî döneminden günümüze ulaşan örneklerde büyük madalyonlar, çiçekli zeminler ve hayvan figürleri öne çıkar. Erdebil halısında dokunmuş bir kitabe tarihlemeye yardımcı olur.', source: 'vam' },
  { id: 'kafkasya', title: 'Kafkasya', coordinates: [513, 127], description: 'Şirvan kilimleri ve Karabağ düğümlü halıları, yakın bölgelerde farklı dokuma yapılarının kullanıldığını gösterir.', source: 'artic' },
  { id: 'orta-asya', title: 'Orta Asya', coordinates: [572, 105], description: 'Altaylardaki bir kurgandan çıkarılan Pazyryk halısı, erken düğümlü dokuma için önemli bir arkeolojik örnektir. Buluntu yeri üretim yerini tek başına belirlemez.', source: 'pazyryk' },
  { id: 'guney-asya', title: 'Güney Asya', coordinates: [605, 189], description: 'Babür sarayı döneminde Hindistan’da üretilen halılarda bitkisel desenler ve kırmızı zeminler görülür. Saray atölyeleri ve bölgesel üretim aynı tarih içinde farklı örnekler verir.', source: 'court' },
  { id: 'dogu-asya', title: 'Doğu Asya', coordinates: [697, 153], description: 'Budist tapınakları için hazırlanmış sütun halıları, dokumanın yer döşemesi dışında mimari bir kullanımını gösterir.', source: 'pillars' },
  { id: 'kuzey-afrika', title: 'Kuzey Afrika', coordinates: [425, 199], description: 'Mağrip, Atlas Dağları ve çevresindeki dokuma gelenekleri bölgeye ve topluluğa göre değişir. Halı, çadır dokuması ve örtü farklı kullanım biçimleridir.', source: 'textile' },
  { id: 'avrupa', title: 'Avrupa', coordinates: [435, 106], description: 'İskandinav rya örnekleri, uzun havlı dokumaların farklı kullanım alanlarından birini gösterir. Avrupa koleksiyonlarında ayrıca masa için hazırlanmış dokumalar bulunur.', source: 'ria' },
  { id: 'amerika', title: 'Amerika', coordinates: [165, 179], description: 'Diné dokumalarında “Eye-Dazzler” olarak adlandırılan bazı örnekler, canlı renklerle tekrar eden geometrik düzenler kurar. Yerli dokuma gelenekleri topluluklara göre incelenmelidir.', source: 'navajo' },
];

export interface Artifact {
  id: string;
  museumId: number;
  museum?: string;
  title: string;
  sourceTitle: string;
  accession: string;
  region: string | null;
  motifs: string[];
  source: string;
  image?: Photo;
  back?: Photo;
  detail?: Photo;
  details?: MuseumDetails;
  marks?: Mark[];
}

export interface Photo {
  url: string;
  width: number;
  height: number;
  alt: string;
  rights: 'CC0' | 'Kamu malı' | `CC BY ${string}` | `CC BY-SA ${string}`;
  licenseUrl?: string;
  credit: string;
  source?: string;
}

export interface Mark {
  motif: string;
  x: number;
  y: number;
  label: string;
  note: string;
  source: string;
  view?: 'detail' | 'back';
}

export interface MuseumDetails {
  date: string;
  start: number | null;
  end: number | null;
  sortYear?: number;
  place: string;
  placeLabel?: 'Buluntu yeri' | 'Sergi yeri';
  medium: string;
  dimensions: string;
}

export const artifacts = data as Artifact[];

export const periods = [
  { id: 'early', start: -600, end: 500, title: 'Erken örnekler', text: 'Altaylardaki Pazyryk buluntusu, korunmuş bir düğümlü halının antik dünyada var olduğunu gösterir.', source: 'pazyryk' },
  { id: 'middle', start: 501, end: 1499, title: 'Orta Çağ', text: 'Anadolu’dan günümüze kalan erken İslam dönemi halıları ve Avrupa resimlerindeki örnekler, dolaşım tarihini anlamaya yardım eder.', source: 'met' },
  { id: 'court', start: 1500, end: 1799, title: 'Saray atölyeleri', text: 'Osmanlı, Safevî ve Babür çevrelerinde saray siparişleri teknik ve desen çeşitliliğine katkı sağladı.', source: 'court' },
  { id: 'exchange', start: 1800, end: 1899, title: 'Pazarlar ve dolaşım', text: 'İhracat ve ticaret, bazı üretim merkezlerinde ölçü, renk ve kompozisyon tercihlerine yansıdı.', source: 'met' },
  { id: 'modern', start: 1900, end: 2026, title: 'Modern üretim', text: 'Ev ve atölye dokumasının yanında fabrikada dokuma ve tufting gibi yöntemler günümüz halı üretiminde yer alır.', source: 'textile' },
] as const;

export interface Motif {
  id: string;
  title: string;
  form: string;
  note: string;
  source: SourceId;
  drawing: string;
  regions?: readonly string[];
  meaning?: string;
  aliases?: readonly string[];
  related?: readonly string[];
  referenceDrawing?: Photo;
}

export const motifs: Motif[] = [
  ...regionalMotifs,
  { id: 'yaprak', title: 'Stilize yaprak', form: 'Dala bağlı veya kıvrımlı bir kol olarak işlenen bitkisel biçim.', note: 'Uşak halısında birbirine bağlanan sarı yapraklar zeminin tamamında bir tekrar kurar.', source: 'cma', drawing: 'M18 85Q55 52 79 22M53 52Q29 15 82 14 96 57 53 52Z M36 64Q8 54 12 34 45 37 36 64Z' },
  { id: 'gol', title: 'Türkmen gölü', form: 'Türkmen halılarında görülen, iç bölmeleri ve dilimli kenarları olabilen tekrar birimi.', note: 'Kurum kayıtlarında gul veya göl olarak geçer. Bir örneği incelerken kenar biçimini, iç bölmelerini ve sıra düzenini birlikte izle.', source: 'cma', drawing: 'M32 13H68L75 24 87 29V71L75 76 68 87H32L25 76 13 71V29L25 24Z M50 26V74 M26 50H74' },
  { id: 'arma', title: 'Arma', form: 'Bir hanedan, kurum veya kişiyi temsil eden işaretlerin düzeni.', note: 'Fransız Savonnerie halısında arma, sipariş sahibine ve saray bağlamına ilişkin bir ipucu verir.', source: 'cma', drawing: 'M24 34H76V63Q72 78 50 88 28 78 24 63Z M26 24 30 12 42 20 50 10 58 20 70 12 74 24Z' },
  { id: 'moki', title: 'Moki şeritleri', form: 'Diné ve Güneybatı dokumalarında kataloglanan ince paralel çizgiler.', note: 'Kökeni kesinleşmiş değildir. Müze kayıtlarında Pueblo ve İspanyol etkisi ayrı olasılıklar olarak anılır.', source: 'cma', drawing: 'M12 15V85 M22 15V85 M36 15V85 M44 15V85 M55 15V85 M69 15V85 M77 15V85 M88 15V85' },
  { id: 'serit', title: 'Şerit', form: 'Yüzey boyunca kesintisiz uzanan ve tekrarlanabilen renk kuşağı.', note: 'Genişliği ve aralığı değişen şeritler düz dokumada desenin ritmini kurabilir.', source: 'cma', drawing: 'M10 16H90 M10 25H90 M10 40H90 M10 58H90 M10 68H90 M10 83H90' },
  { id: 'ejderha', title: 'Ejderha', form: 'Pullarla, pençelerle ve uzayan kıvrımlı gövdeyle tanınan figür.', note: 'Qing sütun halısında ejderhanın gövdesi, halının sarıldığı sütun boyunca kıvrılır.', source: 'pillars', drawing: 'M25 78Q78 80 72 54T33 50 37 22L46 17 58 25 67 20M37 22 29 13 21 22M58 75 66 85M57 58 49 66' },
  { id: 'gau', title: 'Gau', form: 'Bazı Tibet halılarında muska kutusuna benzetilerek adlandırılan geometrik biçim.', note: 'Ad, fotoğraf kaydında bu örneğin desenini tanımlamak için kullanılır.', source: 'gau', drawing: 'M50 10 65 25H75V35L90 50 75 65V75H65L50 90 35 75H25V65L10 50 25 35V25H35Z M50 34 66 50 50 66 34 50Z' },
  { id: 'madalyon', title: 'Madalyon', form: 'Zeminin ortasında ölçü ve yön duygusu veren büyük merkez biçimi.', note: 'Erdebil halısındaki büyük madalyon, çevresindeki asılı kandil biçimleriyle birlikte bir kompozisyon oluşturur.', source: 'vam', drawing: 'M50 7 59 26 75 24 74 40 93 50 74 60 75 76 59 74 50 93 41 74 25 76 26 60 7 50 26 40 25 24 41 26Z M50 33 67 50 50 67 33 50Z' },
  { id: 'yildiz', title: 'Yıldız', form: 'Uçları bir merkez çevresinde düzenlenen köşeli tekrar birimi.', note: 'AIC koleksiyonundaki yıldız kuşaklı kilimin katalog adı, yıldızın kuşak boyunca tekrar eden bir motif olduğunu belirtir.', source: 'artic', drawing: 'M50 8 60 35 84 19 71 44 94 50 71 56 84 81 60 65 50 92 40 65 16 81 29 56 6 50 29 44 16 19 40 35Z' },
  { id: 'mihrab', title: 'Mihrap ve niş', form: 'Bir uca yönelen kemer veya basamaklı çerçeve.', note: 'Niş, seccade düzeninde yönü vurgulayabilir. Çift mihraplı örnekte iki uç birbirine bakar.', source: 'artic', drawing: 'M20 91V49L50 15 80 49V91Z M31 79V53L50 32 69 53V79' },
  { id: 'bordur', title: 'Bordür', form: 'Zemini çevreleyen bir ya da birden çok bezeme kuşağı.', note: 'Köşede bir bordürün nasıl döndüğünü izlemek, tekrar kuralını görmenin bir yoludur.', source: 'met', drawing: 'M8 8H92V92H8Z M23 23H77V77H23Z M11 47 19 50 11 53 M47 11 50 19 53 11 M89 47 81 50 89 53 M47 89 50 81 53 89' },
  { id: 'cicek', title: 'Çiçek', form: 'Bir çiçek başı veya açılmış taç yapraklarıyla tanınan desen birimi.', note: 'Masa halısındaki çiçek çelengi ile saray halılarındaki bitkisel bezeme, çiçeğin farklı kompozisyonlarda kullanıldığını gösterir.', source: 'court', drawing: 'M50 12Q72 12 60 40 89 30 88 50 88 71 60 60 72 88 50 88 28 88 40 60 12 71 12 50 12 30 40 40 28 12 50 12Z M50 44a6 6 0 1 0 .1 0Z' },
  { id: 'bahce', title: 'Bahçe düzeni', form: 'Zeminin bölmelere ayrıldığı ve kimi örneklerde kanalların işlendiği düzen.', note: 'Bahçe adı, kimi halılarda dikdörtgen parseller ve su yollarını andıran düzeni tarif eder. Bir katalog başlığı tek başına simgesel anlamı doğrulamaz.', source: 'court', drawing: 'M12 12H88V88H12Z M45 12V88 M55 12V88 M12 45H88 M12 55H88 M25 25h8v8h-8Z M66 66h8v8h-8Z M25 66h8v8h-8Z M66 25h8v8h-8Z' },
  { id: 'kus', title: 'Kuş', form: 'Baş, gaga veya kanadı andıran çıkıntılarla okunan figür.', note: 'Bazı halı adlarında kuş benzerliği bir katalog terimidir. Biçimin bir canlıyı temsil ettiği, her örnekte ayrıca değerlendirilir.', source: 'artic', drawing: 'M15 69 30 57 48 61 61 39 60 25 73 19 88 30 77 36 82 54 68 72 39 77Z M62 46 41 41 50 63' },
  { id: 'hayvan', title: 'Hayvan figürü', form: 'Gövde, baş ve ayakları seçilebilen stilize canlı biçimi.', note: 'Pazyryk örneğinde hayvan ve binici sıraları farklı kuşaklarda okunabilir. Bir figürün ritmini ve yönünü izlemek bordür düzenini gösterir.', source: 'pazyryk', drawing: 'M11 35 31 49 64 49 70 34 86 37 92 47 80 50 75 69 71 79 61 79 64 66 40 65 33 79 24 79 28 65 17 61Z' },
  { id: 'baklava', title: 'Baklava', form: 'Köşesi yukarı bakan eşkenar dörtgene benzeyen geometrik birim.', note: 'Aynı biçim bir zemin tekrarı da olabilir, büyük bir merkez de. Motifin halı üzerindeki ölçeği ve yeri birlikte okunur.', source: 'navajo', drawing: 'M50 8 91 50 50 92 9 50Z M50 27 73 50 50 73 27 50Z' },
  { id: 'kanca', title: 'Kanca', form: 'Ucu kıvrılan veya basamak yaparak geri dönen geometrik çizgi.', note: 'Kıvrım, bir baklava veya köşe bezemesine eklenebilir. Bir adlandırmayı belirli topluluğa ait yorumla ilişkilendirmek için ayrıca kaynak gerekir.', source: 'textile', drawing: 'M16 72H38V32H75V48H58V57H91 M9 80H45V39H67V42' },
  { id: 'rozet', title: 'Rozet', form: 'Küçük bir merkez çevresinde yayılan yuvarlak çiçek biçimi.', note: 'Bir rozet, tek başına işlenebilir veya birbirine bağlı dallar üzerinde tekrar edebilir. Eser karşılaştırırken tekrarın yönü izlenebilir.', source: 'met', drawing: 'M50 17Q64 9 68 29 89 24 83 43 97 57 79 63 82 85 61 80 50 95 39 80 18 85 21 63 3 57 17 43 11 24 32 29 36 9 50 17Z M50 40a10 10 0 1 0 .1 0Z' },
  { id: 'bulut', title: 'Bulut şeridi', form: 'S biçiminde kıvrılan şerit veya birbiri üzerinden geçen kıvrımlar.', note: 'Bulut şeridi, İran saray sanatında görülen kıvrımlı bezemelerden biridir. Benzer kıvrımların farklı bağlamlarda farklı adları olabilir.', source: 'met', drawing: 'M9 65Q20 39 40 53t24-21q5-13 25-7-9 10-4 22 9 26-17 31-12 2-19-8-16-15-40-5Z' },
];

export const lessons = [
  { id: 'lif', title: 'Liften ipliğe', intro: 'Yünün nasıl ayrıldığını, büküldüğünü ve dokumaya hazırlandığını keşfet.', source: 'textile', steps: [
    ['Lifi ayır', 'Yün kırpılır, temizlenir ve lifler taranır. Lif demetleri çekilebilecek düzenli bir yapı kazanır.'],
    ['İpliği eğir', 'Eğirme sırasında dokumacı demetten azar azar lif çeker. Lifler büküldükçe birbirine tutunur ve uzun bir iplik oluşturur.'],
    ['Çileyi boya', 'İplik boyaya uygun biçimde hazırlanır. Bitkisel, hayvansal veya sentetik boyalar üretimin yeri ve tarihine göre değişir.'],
  ], example: {
    artifact: 'cma-103850', motif: 'baklava', title: 'Elde eğrilmiş yün',
    text: 'Bu Diné omuz örtüsünde dokumacı, elde eğrilmiş yün ipliklerle kırmızı zemini ve baklavaları birbirine bağlayan koyu çizgileri dokumuş.',
  } },
  { id: 'plan', title: 'Desenden tezgâha', intro: 'Kompozisyonu bir dokuma planına dönüştür ve çözgüyü tanı.', source: 'met', steps: [
    ['Zemini ve bordürü ayır', 'Zemin halının ana alanını kaplar. Bordür, zeminin çevresinde tekrar edebilir.'],
    ['Deseni ızgaraya aktar', 'Izgara üzerindeki her kutu renk konumunu belirtir. Gerçek dokumada kullanılacak birim seçilen tekniğe bağlıdır.'],
    ['Çözgüyü ger', 'Birbirine paralel çözgü ipleri kirişler arasında gerilir. Bunlar dokumanın taşıyıcısıdır.'],
  ], example: {
    artifact: 'cma-136912', motif: 'bordur', title: 'Desenin çerçevesi',
    text: 'Şirvan halısında büyük kızıl baklava ortada yer alıyor. Kenar boyunca tekrarlanan küçük geometrik biçimler ise bordürü oluşturuyor.',
  } },
  { id: 'duz', title: 'Düz dokuma', intro: 'Kilimde rengin yüzeyi nasıl oluşturduğunu gör.', source: 'textile', technique: 'flat', steps: [
    ['Çözgü aralığını aç', 'Dikey duran açık renkli ipler çözgüdür. Kırmızı atkı bir çözgünün üstünden, yanındakinin altından geçer. Dönüşte bu sıra tersine döner.'],
    ['Renk alanlarını oluştur', 'Kırmızı atkı ortada, mavi atkılar iki yanda gidip gelir. Kırmızı atkının döndüğü yer değiştikçe ortadaki alan daralır ve yeniden genişler.'],
    ['Atkıyı sıklaştır', 'Dokumacı her yeni atkıyı önceki sıraya doğru sıkıştırır. Atkılar sıklaştıkça çözgüleri örter ve renkli yüzey ortaya çıkar.'],
  ], example: {
    artifact: 'cma-136909', motif: 'basamakli-nis', title: 'Atkılarla çizilen basamaklar',
    text: 'Bu kilimde kırmızı atkının kapladığı alan yukarı doğru daralıyor. Renk sınırının birkaç sırada bir içeri kayması nişe basamaklı biçimini veriyor.',
  } },
  { id: 'dugum', title: 'Halı düğümleri', intro: 'İki çözgü etrafındaki simetrik ve asimetrik iplik yolunu karşılaştır.', source: 'met', technique: 'symmetric', steps: [
    ['Simetrik düğüme bak', 'İplik iki çözgüyü ayrı ayrı çevreler. İki uç da çözgülerin arasından yüzeye çıkar. Bu uçlar bir araya gelerek halının tüylü yüzeyini, yani havını oluşturur.'],
    ['Asimetrik düğümü karşılaştır', 'İplik bir çözgüyü tam çevreler ve komşu çözgünün yanından geçer. Düğüm sağa ya da sola açık olabilir.'],
    ['Bir sırayı tamamla', 'Dokumacı bir sıra düğüm bağladıktan sonra çözgülerin arasından zemin atkısını geçirir. Atkıyı sıkıştırınca düğümler yerlerine oturur.'],
  ], example: {
    artifact: 'cma-172571', motif: 'yaprak', title: 'Düğümlerden yapraklara',
    text: 'Bu Uşak halısında dokumacı sarı ve kırmızı yünleri simetrik düğümlerle bağlamış. Yan yana gelen sarı hav uçları, kırmızı zemin üzerinde kıvrılan yaprakları oluşturuyor.',
  } },
  { id: 'bitirme', title: 'Bitirme ve bakım', intro: 'Saçakların nasıl oluştuğunu ve hav uzunluğunun yüzeyi nasıl etkilediğini gör.', source: 'textile', steps: [
    ['Uçları sabitle', 'Dokuma tezgâhtan ayrılırken uçlar ve kenarlar çözülmeye karşı sabitlenir. Saçaklar çoğu zaman çözgü uçlarıdır.'],
    ['Havı düzle', 'Düğümlü halıda hav bazı yöntemlerle kesilip eşitlenir. Kesim yüksekliği desenin ve dokunun görünüşünü etkiler.'],
    ['Yapıya göre bakım yap', 'Lif, boya ve hasar durumu temizlik yöntemini belirler. Bir müze eserine yapılacak müdahale konservasyon değerlendirmesi gerektirir.'],
  ], example: {
    artifact: 'commons-187844428', motif: 'serit', title: 'Uzun bırakılan hav',
    text: 'Bu Fin kızak örtüsünün altındaki kırmızı kuşağın çevresinde uzun iplikler görülüyor. Dokumacı havın bir bölümünü kesmeden bırakmış.',
  } },
  { id: 'uretim', title: 'El ve makine üretimi', intro: 'Düğümlü, dokuma ve tufting halılarının yapısal farklarını oku.', source: 'textile', steps: [
    ['El düğümünü incele', 'Her renkli hav ipliği çözgülere elle bağlanır. Düğümler ve atkılar birlikte dokumanın yapısına katılır.'],
    ['Makine dokumasını incele', 'Mekanik tezgâh iplik hareketlerini denetler. Kullanılan sisteme göre taban ve hav birlikte dokunabilir.'],
    ['Tufting yapısını karşılaştır', 'İğneler ipliği hazır bir taşıyıcı zemine geçirir. İlmekler kesilebilir veya bırakılabilir ve arka katman ipliklerin yerinde kalmasına yardımcı olabilir.'],
  ], example: {
    artifact: 'commons-58728114', motif: 'kartal', title: 'Kancayla çekilen ilmekler',
    text: 'Bu halıda kartalın kanatlarını oluşturan ilmekleri dokumacı bir kancayla zeminden yukarı çekmiş. Tufting işleminde ise iğne ipliği zemine iterek öbür yüzde ilmek oluşturur.',
  } },
  { id: 'kusak', title: 'Kuşakları sırayla okumak', intro: 'Pazyryk halısında aynı yüzeyi çevreleyen figür sıralarını izle.', source: 'pazyryk', focus: ['hayvan','bordur','atli-alay'], steps: [
    ['İç kuşak', 'Ortadaki alanı çevreleyen boynuzlu hayvanlar aynı yöne bakıyor. Dokumacı tek bir figürü yan yana tekrarlayarak uzun bir şerit kurmuş.'],
    ['Dış kuşak', 'Biraz dışarıda insan ve at figürleri görünüyor. Bu sıra daha geniş. Figürlerin ayaklarıyla üst kenar arasındaki mesafe, şeridin genişliğini gösteriyor.'],
    ['Dokumanın yönü', 'Atın gövdesinden bacaklarına doğru inince figürün bastığı çizgi belirginleşiyor. Halıyı çevreleyen şeridi bu çizgi boyunca takip edebilirsin.'],
  ], example: { artifact: 'commons-3195948', motif: 'atli-alay', title: 'Bir deseni köşeden döndürmek', text: 'Altaylar’da bir kurganda bulunan bu halının dış kuşağında figürler her kenara göre yön değiştiriyor. Tam fotoğrafta dört kenarı birlikte görebilirsin.' } },
  { id: 'siklik', title: 'Düğüm sıklığı', intro: 'Yomud halısında birim alan, desen tekrarı ve kenar bitişini birbirinden ayırt et.', source: 'yomud', focus: ['gol','bordur','elem'], technique: 'symmetric', steps: [
    ['Göl ve düğüm', 'Göl, zeminde sıralanan büyük desen biriminin adı. Her bir gölü çok sayıda küçük düğüm oluşturur. Müze bu halıda bir inç karede 128–136 simetrik düğüm kaydetmiş.'],
    ['Aynı alanda farklı desenler', 'Kenar kuşağındaki desenler ortadaki göllerden küçük. Desenin küçülmesi tek başına daha sık düğüm atıldığını göstermez. Sıklık için eşit büyüklükte iki alanı karşılaştırırız.'],
    ['Uç kuşağı', 'Dar bordürün dışında bitkisel biçimlerin yer aldığı ayrı bir bölüm var. Bu tür Türkmen halılarında uçtaki desenli bölüme elem denir.'],
  ], example: { artifact: 'cma-168367', motif: 'gol', title: 'Bir inç kareyi gözünde canlandır', text: 'Bir kenarı 2,54 cm olan kare düşün. Her santimetrekareye düşen ortalama düğüm sayısını bulmak için müzenin verdiği sayıyı 6,45’e böleriz. Bu örnekte sonuç yaklaşık 20–21 düğümdür.' } },
  { id: 'renk', title: 'Kilimde renk birleşimleri', intro: 'Kuzey Hindistan’dan bir pamuklu dhurrie üzerinde renk alanlarının sınırlarını izle.', source: 'haliDhurrie', focus: ['tavus-kusu','papagan','bordur'], technique: 'flat', steps: [
    ['Kuyruktaki renk alanları', 'Tavus kuşunun kuyruğu kırmızı zemin üzerinde yelpaze gibi açılıyor. Renkli atkılar kendi alanları içinde gidip gelerek desenin sınırlarını kurar.'],
    ['İki atkının buluştuğu yer', 'Yeşil kuşun kenarını izle. Bu dokumada komşu renklerin atkıları dönüş yerlerinde birbirine kenetlenir. İpliklerin bu bağlantısı iki renk arasında yarık açılmasını önler.'],
    ['Küçük ölçekte tekrar', 'Dokumacı kenar kuşağındaki tavus kuşlarına daha az yer ayırmış. Kuyrukların ana biçimi korunduğu için küçük kuşlar da uzaktan seçilebiliyor.'],
  ], example: { artifact: 'commons-89921933', motif: 'bordur', title: 'Atkının örttüğü çözgü', text: 'Bu örnekte sık geçen renkli atkılar, boyuna uzanan çözgüleri büyük ölçüde örter. Buna atkı yüzlü düz dokuma denir.' } },
  { id: 'simetri', title: 'Ağacın iki yanında simetri', intro: 'Azerbaycan halısındaki karşılıklı figürlerden bir desen planı okumayı öğren.', source: 'azerCarpet', focus: ['dallanan-agac','hayvan','cicek'], technique: 'symmetric', steps: [
    ['Orta eksen', 'Ağacın gövdesi alttan yukarıya uzanır. Gövdenin ortasından geçen hayalî bir çizgi, dokumacının desen için kullandığı iki alanı ayırır.'],
    ['Karşılıklı figürler', 'Gövdenin bir yanındaki hayvanı önce başından, sonra ayaklarından izle. Diğer tarafta ona dönük bir eşinin bulunması denge hissi verir.'],
    ['Dallanan çizgi', 'Dallar ana gövdeden ayrılırken renk değişimleri küçük basamaklar oluşturuyor. Sıra sıra değişen düğüm renkleri uzaktan eğik bir çizgi gibi görünür.'],
  ], example: { artifact: 'cma-136904', motif: 'dallanan-agac', title: 'Desen ve iplik yolu', text: 'Desendeki simetri, biçimlerin yerleşimini anlatır. Simetrik düğüm ise ipin iki çözgünün çevresinde izlediği yoldur. Bu eserin müze kaydında düğüm için Gördes adı kullanılır.' } },
  { id: 'merkez', title: 'Madalyonun katmanları', intro: 'Memlük halısındaki merkezden dışa doğru büyüyen geometrik düzeni çözümle.', source: 'metMamluk', focus: ['madalyon','madalyon-cevresi-dizisi','kartus'], steps: [
    ['Ortak merkez', 'Ortadaki daireyi çevreleyen mavi çokgenin köşelerini izle. İç içe geçen şekillerin merkezleri aynı yerde buluşur.'],
    ['Rozet sırası', 'Mavi kuşağın dışında yuvarlak kırmızı birimler sıralanıyor. Şeklin merkezden uzaklığı ve komşusuyla arasındaki boşluk, tekrarın ritmini belirliyor.'],
    ['Çerçeveye geçiş', 'Kenar kuşağında uzun kartuşlar ve küçük yuvarlaklar dönüşümlü sıralanıyor. Merkezde daire boyunca ilerleyen tekrar, burada düz bir hat izliyor.'],
  ], example: { artifact: 'commons-57854928', motif: 'kartus', title: 'İki farklı tekrar', text: 'Madalyonda bir biçimi merkez çevresinde döndürerek, bordürde ise aynı biçimi kenar boyunca kaydırarak çoğaltabilirsin.' } },
  { id: 'savonnerie', title: 'Savonnerie’de renk ve hacim', intro: 'Fransız saray halısında düğüm renklerinin kıvrım ve derinlik etkisini incele.', source: 'savonnerie', focus: ['arma','cicek','bolluk-boynuzu'], technique: 'symmetric', steps: [
    ['Açık ve koyu alanlar', 'Merkezdeki koyu mavi ovali açık renkli bir çerçeve sarıyor. Komşu renkler arasındaki açıklık farkı armayı zeminden ayırıyor.'],
    ['Çiçeğin kıvrımı', 'Bir çiçek yaprağının açık renkli kenarından koyu iç bölümüne ilerle. Yan yana gelen farklı tonlardaki hav iplikleri, yüzeye kıvrılmış bir yaprak görünümü verir.'],
    ['Köşedeki ayrıntı', 'Köşede kıvrılan biçim, meyve ve yapraklarla genişliyor. Cleveland Müzesi bu biçimi bolluk boynuzu olarak tanımlıyor.'],
  ], example: { artifact: 'cma-128056', motif: 'kraliyet-kuresi', title: 'Armanın çevresinde', text: 'Mavi kürenin üstündeki taç küçük bir ayrıntı. Fotoğrafta işaretli noktayı açtığında açık renkli kanatların tacı iki yandan çevrelediğini görebilirsin.' } },
] as const;
