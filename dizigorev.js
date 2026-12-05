
// İki dizi aynı sırayla eşleşiyor: isimler[0] <-> bakiyeler[0] gibi
let isimler = [
    "ahmet",
    "mehmet",
    "veli"
]
let ucret = 99
let bakiyeler = [500, 30, 200] // ahmet: 500, mehmet: 30, veli: 200

// index 2 -> veli ve onun bakiyesi
console.log(isimler[2] + " bakiyesi: " + bakiyeler[2])

if (bakiyeler[2] >= ucret) {

    // Dizideki elemanın değeri doğrudan güncellenebilir
    bakiyeler[2] = bakiyeler[2] - ucret // 200 - 99 = 101

    console.log(isimler[2] + "geç, kalan bakiye " + " " + bakiyeler[2] + " " + "TL")

} else {
    console.log(isimler[2] + " için yetersiz bakiye")
}
