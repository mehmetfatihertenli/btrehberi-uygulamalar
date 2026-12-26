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
