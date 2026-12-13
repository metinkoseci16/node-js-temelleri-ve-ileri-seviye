// Döngü (for): aynı işi tekrar tekrar yazmak yerine bilgisayara yaptırırız
//   let i = 1 -> saymaya 1'den başla
//   i <= 6    -> i 6 veya daha küçükken devam et
//   i++       -> her turdan sonra i'yi 1 artır
for (let i = 1; i <= 6; i++) {
    console.log(i)
}

// Dizi içinde nesneler: her eleman bir kart
let kartlar = [
    { sahip: "Ahmet", bakiye: 99 },
    { sahip: "Ayşe", bakiye: 50 },
    { sahip: "Veli", bakiye: 10 },
    { sahip: "Mehmet", bakiye: 200 }
]

function kartOku(kart) {
    console.log(kart.sahip + " kartını okuttu, bakiye: " + kart.bakiye)
}

// Dizide saymaya 0'dan başlanır, o yüzden i = 0
// kartlar.length = kart sayısı (4). Yeni kart eklenirse döngüyü değiştirmek gerekmez
for (let i = 0; i < kartlar.length; i++) {
    kartOku(kartlar[i]) // 1. tur: kartlar[0] = Ahmet, 2. tur: kartlar[1] = Ayşe ...
}