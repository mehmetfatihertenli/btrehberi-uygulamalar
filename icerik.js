// Uygulamalar sayfasındaki liste buradan gelir.
//
// Yeni bir şey eklemek için:
//   1. Dosyalarını bu depoya bir klasör olarak at. Örnek: ornek-klasor/index.html
//   2. Aşağıdaki köşeli parantezin içine bir kayıt ekle:
//
//   { ad: 'Görünecek ad', aciklama: 'Kısa açıklama', adres: 'ornek-klasor/', konu: '7. sınıf', resim: 'ornek-klasor/kapak.jpg' },
//
// ad ve adres zorunlu. aciklama, konu ve tarih ('2027-01-15') isteğe bağlı.
// Konu yazarsan listenin üstünde filtre düğmeleri çıkar. Tarih yazarsan en yeni kayıt başa gelir.
//
// Kartta resim çıksın istersen klasörüne kapak.jpg koy (1280x800) ve satıra ekle: resim: 'ornek-klasor/kapak.jpg'

// Liste yazıldığı sırayla görünür. Yeni uygulamayı en üste yaz.
window.ICERIK = [
  { ad: 'Kâğıt piyano', aciklama: 'Piyano tuşlarını yazdır, telefonun ya da bilgisayarın kamerasıyla kâğıtta çal. Kolaydan zora 17 ders var.', adres: 'https://sinifpanosu.btrehberilab.com.tr/kagit-piyano/', konu: 'Müzik', resim: 'kagit-piyano/kapak.jpg' },
  { ad: '3B kabartma atölyesi', aciklama: 'Resmini, yazını ya da çizimini 3B kabartmaya çevir. Yüksekliğini ayarla, projeni kaydet, 3B yazıcı dosyasını indir.', adres: 'kabartma/', konu: '3B yazıcı', resim: 'kabartma/kapak.jpg' },
  { ad: 'MEB-KİT atölyesi', aciklama: 'Setin parçalarını tanı, devreyi ekranda kur, bloklarla programla. Arduino kodunu da indirebilirsin.', adres: 'mebkit/', konu: 'Robotik', resim: 'mebkit/kapak.jpg' },
  { ad: 'Gökyüzündeki komşularımız', aciklama: 'Güneş’i döndür, Ay’ın evrelerini izle. Güneş, Dünya ve Ay’ı bir arada gör.', adres: 'gokyuzu/', konu: '5. sınıf fen', resim: 'gokyuzu/kapak.jpg' },
  { ad: 'Kuvveti tanıyalım', aciklama: 'Dinamometreyi çek, kuvveti ölç. Kütleyi, ağırlığı ve sürtünmeyi dene.', adres: 'kuvvet/', konu: '5. sınıf fen', resim: 'kuvvet/kapak.jpg' },
  { ad: 'Canlıların yapısına yolculuk', aciklama: 'Bitki ve hayvan hücresinin içine bak. İskeleti ve kasları tanı.', adres: 'canlilar/', konu: '5. sınıf fen', resim: 'canlilar/kapak.jpg' },
  { ad: 'Işığın dünyası', aciklama: 'Ampulü ve cisimleri sürükle, ışığın nereye ulaştığını ve gölgenin nasıl oluştuğunu gör.', adres: 'isik/', konu: '5. sınıf fen', resim: 'isik/kapak.jpg' },
  { ad: 'Maddenin doğası', aciklama: 'Katı, sıvı ve gazın taneciklerini izle. Isıt, soğut, hâlini değiştir.', adres: 'madde/', konu: '5. sınıf fen', resim: 'madde/kapak.jpg' },
  { ad: 'Yaşamımızdaki elektrik', aciklama: 'Pili, duyu ve ampulü yerine tak, devreyi kur. Devre şemasını ve sembolleri öğren.', adres: 'elektrik/', konu: '5. sınıf fen', resim: 'elektrik/kapak.jpg' },
  { ad: 'Sürdürülebilir yaşam ve geri dönüşüm', aciklama: 'Atıkları doğru kutuya at, neyin geri dönüştüğünü öğren.', adres: 'geri-donusum/', konu: '5. sınıf fen', resim: 'geri-donusum/kapak.jpg' },
  { ad: 'Kalem isimliği', aciklama: 'Sınıf listesini yapıştır, her öğrenciye kalemine takacağı renkli bir isimlik çıksın.', adres: 'kalem-isimligi/', konu: '3B yazıcı', resim: 'kalem-isimligi/kapak.jpg' },
  { ad: '3B ısıl şekillendirme', aciklama: 'Düz bastığın ağı ısıtıp kalıpla top, kalp ya da yıldız süse çevir. Kalıbını da hazırlar.', adres: 'isil-sekillendirme/', konu: '3B yazıcı', resim: 'isil-sekillendirme/kapak.jpg' },
  { ad: '3B motif yapımı', aciklama: 'Petek, arabesk ya da Selçuklu motifi seç, adını yaz. Kapı süsü, bardak altlığı ya da kitap ayracı yap.', adres: 'motif/', konu: '3B yazıcı', resim: 'motif/kapak.jpg' },
  { ad: '3B harf yapımı', aciklama: 'Baş harfinden isimli tabela, ışıklı harf ya da kapaklı kutu yap.', adres: 'harf/', konu: '3B yazıcı', resim: 'harf/kapak.jpg' },
  { ad: 'Nörüyon', aciklama: 'Örgü motifi çizerek örüntü, simetri, kesir ve yüzde çalış. İlkokul ve ortaokul görevleri var.', adres: 'noruyon/', konu: 'Matematik', resim: 'noruyon/kapak.jpg' },
  { ad: '3B model bölme', aciklama: 'Tablaya sığmayan modeli geçmeli parçalara ayır. STL, OBJ ve 3MF açar.', adres: 'model-bolme/', konu: '3B yazıcı', resim: 'model-bolme/kapak.jpg' },
  { ad: '3B damga yapımı', aciklama: 'Yazı, simge, çizim ya da resimden kendi damganı tasarla.', adres: 'damga/', konu: '3B yazıcı', resim: 'damga/kapak.jpg' },
  { ad: '3B anahtarlık yapımı', aciklama: 'İsim, plaka ya da forma seç, yazını yaz, 3B yazıcı dosyasını indir.', adres: 'anahtarlik/', konu: '3B yazıcı', resim: 'anahtarlik/kapak.jpg' },
  { ad: '3B kutu yapımı', aciklama: 'Ölçüyü gir, kapağı ve bölmeleri seç. İstersen kutunun şeklini kendin çiz.', adres: 'kutu/', konu: '3B yazıcı', resim: 'kutu/kapak.jpg' },
];
