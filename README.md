# node-js-temelleri-ve-ileri-seviye

Node.js'i sıfırdan öğrenirken yazdığım alıştırmalar. Her dosyada kodun yanında Türkçe açıklamalar var.

## Nasıl çalıştırılır?

Bilgisayarında [Node.js](https://nodejs.org) kurulu olmalı. Terminalde:

```bash
node 01-merhaba.js
```

## Gün 1 – Temeller

| # | Dosya | Konu |
|---|---|---|
| 01 | [01-merhaba.js](01-merhaba.js) | `console.log` ile ekrana yazı yazdırma |
| 02 | [02-degiskenler.js](02-degiskenler.js) | `let` ile değişken tanımlama, string ve number, değer güncelleme |
| 03 | [03-kosul-if-else.js](03-kosul-if-else.js) | `if / else` ile koşul kontrolü (bakiye yeterli mi?) |
| 04 | [04-ic-ice-if.js](04-ic-ice-if.js) | İç içe `if`, boolean (`true/false`) ve `===` (koşulun ters kurulduğu örnek) |
| 05 | [05-else-if-zinciri.js](05-else-if-zinciri.js) | `if / else if / else` zinciri ile sıralı kontrol |
| 06 | [06-diziler.js](06-diziler.js) | Diziler (array): index, `push()`, `length`, `undefined` |
| 07 | [07-dizi-gorev.js](07-dizi-gorev.js) | İki diziyi index ile eşleştirip koşulla kullanma |
| 08 | [08-nesneler.js](08-nesneler.js) | Nesneler (object): `anahtar: değer`, nokta ile erişim ve güncelleme |
| 09 | [09-fonksiyonlar.js](09-fonksiyonlar.js) | Fonksiyon tanımlama ve çağırma |
| 10 | [10-fonksiyonlar-ornek-1.js](10-fonksiyonlar-ornek-1.js) | Parametreler: tek ve iki parametreli fonksiyonlar |
| 11 | [11-fonksiyonlar-ornek-2.js](11-fonksiyonlar-ornek-2.js) | Fonksiyona nesne verme, bakiyeden ücret düşme |
| 12 | [12-fonksiyonlar-ornek-3.js](12-fonksiyonlar-ornek-3.js) | Nesne ve ücreti birlikte parametre olarak verme |
| 13 | [13-return.js](13-return.js) | `return` ile sonucu geri verme |
| 14 | [14-dongu.js](14-dongu.js) | `for` döngüsü, diziyi `length` ile dolaşma |
| 15 | [15-dongu-ornek.js](15-dongu-ornek.js) | Dizi, nesne, fonksiyon ve döngüyü birlikte kullanma |
| 16 | [16-find.js](16-find.js) | `find()` ile dizide eleman arama |
| 17 | [17-find-ornek.js](17-find-ornek.js) | `find()` ve ok fonksiyonu (`=>`) |
| 18 | [18-filter.js](18-filter.js) | `filter()` ile koşula uyan bütün elemanları ayırma, `find()` ile farkı |
| 19 | [19-map.js](19-map.js) | `map()` ile her elemandan bir değer alma, `filter + map` birlikte, alt alta zincirleme |

> Bütün örnekler aynı senaryo üzerinden ilerliyor: **ulaşım kartı ile geçiş** (bakiye, ücret, kartın aktif olup olmaması).
