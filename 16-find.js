// find: dizide aradığımız İLK elemanı bulur ve bize geri verir
let gelenKartlar = [
    { sahip: "Metin", bakiye: 99 },
    { sahip: "Ahmet", bakiye: 50 },
    { sahip: "Veli", bakiye: 120 },
    { sahip: "Hakan", bakiye: 10 }
]

// find kartlara sırayla bakar, her kart için içindeki fonksiyonu çalıştırır
//   false -> sonraki karta geç
//   true  -> bu kartı ver ve dur
let bulunan = gelenKartlar.find(function (kart) {
    return kart.sahip === "Veli" // bu kartın sahibi Veli mi?
})

// Sonuç kartın tamamıdır. Sadece bakiye için: bulunan.bakiye
console.log(bulunan)