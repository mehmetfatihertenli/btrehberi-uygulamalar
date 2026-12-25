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

window.ICERIK = [
  { ad: '3B anahtarlık yapımı', aciklama: 'İsim, plaka ya da forma seç, yazını yaz, 3B yazıcı dosyasını indir.', adres: 'anahtarlik/', konu: '3B yazıcı', resim: 'anahtarlik/kapak.jpg' },
  { ad: '3B damga yapımı', aciklama: 'Yazı, simge, çizim ya da resimden kendi damganı tasarla.', adres: 'damga/', konu: '3B yazıcı', resim: 'damga/kapak.jpg' },
  { ad: '3B kutu yapımı', aciklama: 'Ölçüyü gir, kapağı ve bölmeleri seç. İstersen kutunun şeklini kendin çiz.', adres: 'kutu/', konu: '3B yazıcı', resim: 'kutu/kapak.jpg' },
  { ad: '3B model bölme', aciklama: 'Tablaya sığmayan modeli geçmeli parçalara ayır. STL, OBJ ve 3MF açar.', adres: 'model-bolme/', konu: '3B yazıcı', resim: 'model-bolme/kapak.jpg' },
  { ad: 'Nörüyon', aciklama: 'Örgü motifi çizerek örüntü, simetri, kesir ve yüzde çalış. İlkokul ve ortaokul görevleri var.', adres: 'noruyon/', konu: 'Matematik', resim: 'noruyon/kapak.jpg' },
];
