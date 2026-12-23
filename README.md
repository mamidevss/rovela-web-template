# Rovela Web Template

Rovela, React ve Vite ile geliştirilmiş, mobil uyumlu bir fintech tanıtım sitesi şablonudur.

[Canlı demo](https://rovela-for-repo.vercel.app/) · [GitHub deposu](https://github.com/mamidevss/rovela-web-template)

## Projenin amacı

Rovela, bir dijital finans ürününün ziyaretçilere tek sayfada nasıl tanıtılabileceğini gösterir. Sayfa, ziyaretçiyi ürünün sunduğu avantajlardan üyelik seçeneklerine yönlendirir ve sık sorulan sorulara yanıt verir. Düzen, benzer ürün tanıtım siteleri için başlangıç noktası olarak kullanılabilir.

Bu bir ön yüz demosudur. Ekrandaki bakiyeler, işlemler ve destek yazışmaları örnek içeriktir.

## Öne çıkan özellikler

- Mobil ve masaüstü ekranlara uyarlanan sayfa düzeni ve gezinme menüsü
- Dijital hesap, telefon arayüzü ve metal kart önizlemeleri
- Standard, Premium ve Platinum üyelik kartları ve detay pencereleri
- Açılır sık sorulan sorular bölümü
- WebP görseller ve ertelenmiş görsel yükleme

## Teknolojiler

React, Vite, CSS, Lucide React ve ESLint.

## Yerelde çalıştırma

Node.js 20 kullanıyorsanız sürüm 20.19 veya üzeri gerekir. Node.js 22 ve sonrası için asgari sürüm 22.12’dir.

```sh
git clone https://github.com/mamidevss/rovela-web-template.git
cd rovela-web-template
npm ci
npm run dev
```

Tarayıcıda terminalde gösterilen yerel adresi açın.

## Derleme ve önizleme

```sh
npm run lint
npm run build
npm run preview
```

Üretim derlemesi `dist/` klasörüne yazılır. `npm run preview` bu derlemeyi yerelde önizler.
