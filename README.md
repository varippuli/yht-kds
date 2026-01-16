# Tren Rotaları Yönetim Sistemi

Bu proje, öğrencilerin sunucu taraflı yazılım geliştirme, MVC mimarisi, REST API tasarımı ve yazılım projelerinde okunabilirlik, sürdürülebilirlik ve ölçeklenebilirlik becerilerini kazanmalarını sağlamak amacıyla geliştirilmiştir.

## Proje Hakkında

Tren rotaları yönetim sistemi, tren rotalarının CRUD işlemleri ile yönetilmesini sağlayan bir REST API uygulamasıdır. Proje, katı MVC mimarisine uygun olarak tasarlanmıştır ve iş kuralları içeren özel senaryoları destekler.

## Teknolojiler

- Node.js
- Express.js
- MySQL2
- dotenv
- CORS

## Proje Yapısı

```
KDS/
├── app.js                      # Ana uygulama dosyası
├── config.js                   # Yapılandırma dosyası
├── package.json                # Proje bağımlılıkları
├── .env.example                # Ortam değişkenleri örneği
├── controllers/               # Controller katmanı
│   └── trainRouteController.js
├── routes/                     # Route tanımlamaları
│   ├── index.js
│   ├── trainRouteRoutes.js
│   ├── routeCostsRoutes.js
│   └── hizliTrenRoutes.js
├── models/                     # Model katmanı
│   ├── database.js
│   └── trainRoute.js
├── utils/                      # Yardımcı fonksiyonlar
│   └── costCalculator.js
└── public/                     # Frontend dosyaları (Views)
    ├── index.html
    ├── app.js
    └── ...
```

## Kurulum

1. Projeyi klonlayın:
```bash
git clone <repository-url>
cd KDS
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env.example` dosyasını `.env` olarak kopyalayın ve kendi veritabanı bilgilerinizi girin:
```bash
cp .env.example .env
```

4. `.env` dosyasını düzenleyin:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=train_routes
DB_PORT=3306
SERVER_PORT=3001
```

5. Veritabanını oluşturun ve gerekli tabloları import edin.

6. Uygulamayı başlatın:
```bash
npm start
```

Geliştirme modunda çalıştırmak için:
```bash
npm run dev
```

## API Endpoints

### Tren Rotaları

#### Tüm rotaları listele
```
GET /api/train-routes
```

#### Tek bir rotayı getir
```
GET /api/train-routes/:id
```

#### Yeni rota oluştur
```
POST /api/train-routes
Content-Type: application/json

{
  "route_name": "İstanbul-Ankara",
  "distance_km": 563,
  "current_duration_hours": 4.5,
  "fast_train_duration_hours": 3.5,
  "time_saving_percentage": 22.2
}
```

#### Rota güncelle
```
PUT /api/train-routes/:id
Content-Type: application/json

{
  "route_name": "İstanbul-Ankara",
  "distance_km": 563,
  "current_duration_hours": 4.5,
  "fast_train_duration_hours": 3.5,
  "time_saving_percentage": 22.2
}
```

#### Rota sil
```
DELETE /api/train-routes/:id
```

### Rota Maliyetleri

#### Tüm rota maliyetlerini listele
```
GET /api/route-costs
```

### Hızlı Tren Tasarruf Verileri

#### Hızlı tren tasarruf verilerini listele
```
GET /api/hizli-tren-tasarruf
```

## İş Kuralları

### 1. Aktif Rezervasyon Kontrolü
Aktif rezervasyonu olan rotalar güncellenemez veya silinemez. Bu kural, `updateRoute` ve `deleteRoute` metodlarında kontrol edilir.

### 2. Maliyet Limiti Kontrolü
Rota oluşturulurken hesaplanan yıllık toplam maliyet 10.000.000 TL'yi aşamaz. Bu kural, `createRoute` metodunda kontrol edilir.

## MVC Mimarisi

Proje, katı MVC (Model-View-Controller) mimarisine uygun olarak tasarlanmıştır:

- **Model**: Veritabanı işlemleri ve veri modelleri (`models/`)
  - `database.js`: Veritabanı bağlantı yönetimi
  - `trainRoute.js`: Tren rotası veri modeli ve işlemleri
- **View**: Frontend dosyaları (`public/`)
  - HTML, CSS ve JavaScript dosyaları
- **Controller**: İş mantığı ve istek yönetimi (`controllers/`)
  - `trainRouteController.js`: Tren rotası iş mantığı
- **Routes**: Endpoint tanımlamaları (`routes/`)
  - `trainRouteRoutes.js`: Tren rotası endpoint'leri
  - `routeCostsRoutes.js`: Rota maliyetleri endpoint'leri
  - `hizliTrenRoutes.js`: Hızlı tren tasarruf endpoint'leri
  - `index.js`: Ana route yönlendirme dosyası

## REST Prensipleri

API, REST prensiplerine uygun olarak tasarlanmıştır:
- HTTP metodları doğru kullanılmıştır (GET, POST, PUT, DELETE)
- Resource-based URL yapısı kullanılmıştır
- JSON formatında veri alışverişi yapılmaktadır
- Uygun HTTP status kodları döndürülmektedir

## Veritabanı

Proje MySQL veritabanı kullanmaktadır. Gerekli tablolar:
- `train_routes`: Tren rotaları bilgileri
- `route_costs`: Rota maliyet bilgileri
- `hizli_tren_tasarruf`: Hızlı tren tasarruf verileri
- `bookings`: Rezervasyon bilgileri (iş kuralı kontrolü için)

## Geliştirme

Proje geliştirme sırasında aşağıdaki prensiplere uyulmuştur:
- Okunabilirlik
- Sürdürülebilirlik
- Ölçeklenebilirlik
- Kod tekrarının önlenmesi
- Katmanlar arası ayrıştırma

## Lisans

Bu proje eğitim amaçlı geliştirilmiştir.
