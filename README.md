# 🎒 Sınıf Macerası

10-11 yaş grubundaki çocuklar için tasarlanmış, eğlenceli ve öğretici bir eğitim oyunu. Kullanıcılar kendi profillerini oluşturur, sanal bir sınıfa katılır ve beş farklı branşta (Matematik, Türkçe, Resim, Beden Eğitimi, İngilizce) ünite ünite ilerleyerek konu anlatımlarını, testleri, boşluk doldurma ve eşleştirme etkinliklerini tamamlar.

**🔗 Canlı Demo:** [sinif-macerasi.vercel.app](https://sinif-macerasi.vercel.app)

## ✨ Özellikler

- **Profil Sistemi** — Ad-soyad, benzersiz kullanıcı adı ve özelleştirilebilir avatar ile hesap oluşturma; kullanıcı adıyla tekrar giriş yapabilme
- **5 Branş, 5'er Ünite** — Her dersin kendine özgü bir öğretmen karakteri var; toplam 25 ünite, her biri konu anlatımı + 3 farklı etkinlik türü içeriyor
- **Ünite Kilit Sistemi** — Bir sonraki üniteye geçmek için önceki ünitenin tamamlanması gerekiyor
- **Etkileşimli Etkinlikler** — Çoktan seçmeli test, boşluk doldurma ve sürükle-bırak tarzı eşleştirme oyunları
- **Tekrar Kutusu** — Yanlış cevaplanan sorular ünite sonunda otomatik olarak tekrar soruluyor
- **Yıldız ve İlerleme Takibi** — Her ünite performansa göre 1-3 yıldızla puanlanıyor, kişisel ilerleme paneli tüm dersleri özetliyor
- **Günlük Görevler** — Her gün otomatik yenilenen, her dersten birer görev ve sosyal gelişim odaklı görevler içeren işaretlenebilir bir to-do listesi

## 🛠️ Teknoloji

| Katman | Teknoloji |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Server Actions) |
| Dil | TypeScript |
| Stil | Tailwind CSS 4 |
| Veritabanı | PostgreSQL ([Neon](https://neon.tech)) |
| ORM | [Prisma](https://www.prisma.io) (driver adapters) |
| Deploy | [Vercel](https://vercel.com) |

## 🚀 Yerelde Çalıştırma

```bash
# Bağımlılıkları kur
npm install

# .env dosyasına bir PostgreSQL bağlantı adresi tanımla
# DATABASE_URL="postgresql://..."

# Veritabanı şemasını uygula
npx prisma migrate dev

# Geliştirme sunucusunu başlat
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışmaya başlayacaktır.

## 📁 Proje Yapısı

```
src/
├── app/
│   ├── profil/          # Profil oluşturma ve giriş
│   └── sinif/            # Sınıf, ders, ünite ve görev sayfaları
├── components/            # Paylaşılan UI bileşenleri ve etkinlik türleri
└── lib/                   # İçerik verisi, veritabanı erişimi, iş mantığı
prisma/
└── schema.prisma          # Veritabanı şeması
```

## 📄 Lisans

Bu proje kişisel bir portföy çalışmasıdır.
