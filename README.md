# 🌤️ Weather Focus

Modern ve şık bir hava durumu uygulaması. Gerçek zamanlı hava durumu verilerini görüntüleyin, farklı temalar arasında geçiş yapın ve karanlık mod ile göz yorgunluğunu azaltın.

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-1572B6?style=flat-square&logo=css3)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-00A4E4?style=flat-square)

## ✨ Özellikler

- 🌡️ **Gerçek Zamanlı Hava Durumu** - Open-Meteo API ile anlık veriler
- 🔍 **Şehir Arama** - Dünya genelinde herhangi bir şehri arayın
- 🌍 **Popüler Şehirler** - Tek tıkla 8 popüler şehrin havasını görüntüleyin
- 🎨 **5 Benzersiz Tema** - Modern, Piksel, Neon, Dijital, Doğa
- 🌓 **Dark Mode** - Göz dostu karanlık tema (localStorage'da kaydedilir)
- 📱 **Responsive Tasarım** - Mobil, tablet ve masaüstü uyumlu
- 🇹🇷 **Türkçe Arayüz** - Tamamen Türkçe kullanıcı deneyimi

## 🎨 Temalar

| Tema | Açıklama |
|------|----------|
| ✨ Modern | Minimalist ve şık tasarım |
| 👾 Piksel | Retro 8-bit oyun tarzı |
| 💜 Neon | Cyberpunk neon efektleri |
| 🤖 Dijital | Matrix tarzı teknoloji teması |
| 🌿 Doğa | Organik ve doğal renkler |

## 🚀 Kurulum

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn

### Adımlar

1. **Projeyi klonlayın**
```bash
git clone https://github.com/kullaniciadi/weather-focus.git
cd weather-focus
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Uygulamayı başlatın**
```bash
npm start
```

4. **Tarayıcıda açın**
```
http://localhost:3000
```

## 🛠️ Teknolojiler

- **React.js** - UI framework
- **CSS Modules** - Scoped styling
- **Open-Meteo API** - Ücretsiz hava durumu verileri (API key gerektirmez)
- **localStorage** - Dark mode tercihi kaydetme

## 📂 Proje Yapısı

```
weather-focus/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Ana bileşen
│   ├── App.module.css  # Stiller ve temalar
│   └── index.js        # Giriş noktası
├── package.json
└── README.md
```

## 🌐 API

Bu proje [Open-Meteo](https://open-meteo.com/) API'sini kullanmaktadır:

- **Geocoding API** - Şehir adından koordinat bulma
- **Forecast API** - Hava durumu verileri

> 💡 Open-Meteo tamamen ücretsizdir ve API anahtarı gerektirmez!

## 📸 Ekran Görüntüleri

### Light Mode
Modern tema ile açık mod görünümü.

### Dark Mode
Göz dostu karanlık mod.

### Farklı Temalar
5 benzersiz tema seçeneği.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'i push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request açın

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 👤 Geliştirici

Portföy projesi olarak geliştirilmiştir.

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!
