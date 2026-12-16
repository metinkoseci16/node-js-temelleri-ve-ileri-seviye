// map() -> dizideki HER elemandan istediğimizi alır, yeni bir dizi yapar
//   Yeni dizinin uzunluğu her zaman eskisiyle aynıdır (4 kart -> 4 değer)
//   Asıl dizi (kayitliKartlar) değişmez
const kayitliKartlar = [
    { isim: "Metin", rfid_no: 8050, bakiye: 400 },
    { isim: "Hakan", rfid_no: 3090, bakiye: 300 },
    { isim: "Veli", rfid_no: 8030, bakiye: 1100 },
    { isim: "Ali", rfid_no: 8040, bakiye: 400 },
]
/*
// Her karttan sadece ismi al -> [ 'Metin', 'Hakan', 'Veli', 'Ali' ]
const isimler = kayitliKartlar.map(kart => kart.isim)
console.log(isimler)

// Her karttan sadece bakiyeyi al -> [ 400, 300, 1100, 400 ]
const bakiyeler = kayitliKartlar.map(kart => kart.bakiye)
console.log(bakiyeler)
*/

// filter + map birlikte: önce ayır, sonra al
// 1) filter: bakiyesi 500'den az olan kartları ayır (Veli elenir)
const kucukMu = kayitliKartlar.filter(kart => kart.bakiye < 500)
console.log(kucukMu)
// 2) map: ayrılan kartlardan sadece rfid numarasını al -> [ 8050, 3090, 8040 ]
const kucukKartlar = kucukMu.map(kart => kart.rfid_no)
console.log(kucukKartlar)


// Özet:
//   find         -> ilk uyanı bulur, tek kart verir
//   filter       -> uyanların hepsini ayırır
//   map          -> her karttan istediğini alır, yeni liste yapar
//   filter + map -> önce ayır, sonra al
