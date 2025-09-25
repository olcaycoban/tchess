# Timur Satrancı - Türkçe Web Oyunu

Timurlenk'in efsanevi Timur Satrancı oyununun modern web uygulaması. 14. yüzyılda Türk-Moğol hükümdarı Timur tarafından geliştirilmiş olan bu büyük satranç varyantını web tarayıcınızda oynayın.

## 🎮 Özellikler

- **Otantik Oyun**: Orijinal Timur satrancı kurallarına uygun
- **10×11 Tahta**: 112 kareli büyük oyun tahtası
- **25+ Taş Türü**: Şah, Vezir, Zürafa, Deve, Savaş Motoru ve daha fazlası
- **Saray Alanları**: Özel kurallarla saray (citadel) alanları
- **Türkçe Arayüz**: Tam Türkçe dil desteği
- **Modern Tasarım**: Responsive ve kullanıcı dostu arayüz
- **Hamle Geçmişi**: Tüm hamleler kaydedilir ve görüntülenir
- **Oyun İstatistikleri**: Süre, hamle sayısı, alma istatistikleri
- **Geri Alma**: Hamle geri alma özelliği

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v18 veya üzeri)
- pnpm (önerilen) veya npm

### Kurulum
```bash
# Proje dizinine gidin
cd timur-satranci

# Bağımlılıkları yükleyin
pnpm install

# Geliştirme sunucusunu başlatın
pnpm run dev

# Tarayıcınızda açın
http://localhost:5173
```

### Production Build
```bash
# Production build oluşturun
pnpm run build

# Build'i önizleyin
pnpm run preview
```

## 🎯 Nasıl Oynanır

### Temel Kurallar
1. **Amaç**: Rakip şahı şah mat etmek
2. **Pat Durumu**: Modern satrançtan farklı olarak pat durumu kazanç sayılır
3. **Saray Kuralı**: Şah rakip sarayına girerse beraberlik ilan edilebilir
4. **Sıra**: Beyaz başlar, sırayla oynanır

### Taş Hareketleri
- **Şah (♔/♚)**: Her yöne bir kare
- **Vezir (♕/♛)**: Yatay/dikey bir kare (modern vezir değil!)
- **General (👑)**: Çapraz bir kare
- **Kale (♖/♜)**: Yatay/dikey sınırsız
- **At (♘/♞)**: L şeklinde (2+1)
- **Fil (♗/♝)**: İki kare çapraz
- **Zürafa (🦒)**: Çapraz 1 + düz 3+ kare
- **Deve (🐪)**: 3×1 L şekli
- **Savaş Motoru (⚔️)**: İki kare yatay/dikey
- **Piyon (♙/♟)**: İleri bir, çapraz alır

### Oyun Arayüzü
- 🟢 **Yeşil kareler**: Geçerli hamle pozisyonları
- 🟡 **Sarı kareler**: Son yapılan hamle
- 🔵 **Mavi kareler**: Seçili taş
- 🟣 **Mor kareler**: Saray alanları

## 🛠️ Teknik Detaylar

### Teknoloji Stack
- **Frontend**: React.js + Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Hooks

### Proje Yapısı
```
src/
├── components/
│   ├── GameBoard.jsx      # Ana oyun tahtası
│   ├── PieceInfo.jsx      # Taş bilgileri paneli
│   ├── GameControls.jsx   # Oyun kontrol butonları
│   ├── GameStats.jsx      # Oyun istatistikleri
│   └── MoveHistory.jsx    # Hamle geçmişi
├── utils/
│   └── gameLogic.js       # Oyun mantığı ve kuralları
├── App.jsx                # Ana uygulama bileşeni
└── App.css                # Global stiller
```

## 📱 Responsive Tasarım

Oyun tüm cihazlarda sorunsuz çalışır:
- **Masaüstü**: Tam özellikli deneyim
- **Tablet**: Optimize edilmiş layout
- **Mobil**: Dokunmatik uyumlu kontroller

## 🎨 Özelleştirme

### Tema Değişiklikleri
Tailwind CSS kullanılarak kolayca özelleştirilebilir:
```css
/* App.css içinde */
:root {
  --amber-50: #fffbeb;
  --amber-600: #d97706;
  /* Diğer renkler... */
}
```

### Yeni Taş Türleri Ekleme
`gameLogic.js` dosyasında yeni taş türleri tanımlanabilir:
```javascript
// PIECE_TYPES objesine yeni taş ekleyin
// isValid[TaşAdı]Move fonksiyonu oluşturun
```

## 🐛 Bilinen Sorunlar ve Sınırlamalar

- Yapay zeka rakip bulunmuyor (sadece iki oyunculu)
- Çevrimiçi multiplayer desteği yok
- Oyun kaydetme/yükleme özelliği yok
- Ses efektleri bulunmuyor

## 🤝 Katkıda Bulunma

1. Projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🙏 Teşekkürler

- Timur (Tamerlane) - Orijinal oyunun yaratıcısı
- Satranç tarihçileri ve araştırmacıları
- Modern web teknolojilerinin geliştiricileri

## 📞 İletişim

Sorularınız veya önerileriniz için GitHub Issues kullanabilirsiniz.

---

**Timur Satrancı** - Tarihin derinliklerinden modern web'e taşınan efsanevi oyun! 🏰♟️
