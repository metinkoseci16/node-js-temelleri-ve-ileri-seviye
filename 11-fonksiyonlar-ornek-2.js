let ahmetinKarti = { sahip: "Ahmet", bakiye: 40, aktif: false }
let mehmetKarti = { sahip: "Mehmet", bakiye: 150, aktif: true }
let ayseninKarti = { sahip: "Ayse", bakiye: 200, aktif: true }

// Ücret dışarıda tanımlı: herkes aynı ücreti öder
// (12. dosyada ücret de parantezin içine alınıyor)
let ucret = 99


// kart = kart okuma yuvası. Kimin kartı girerse içeride kart o olur
function kartOku(kart) {
    if (kart.aktif === false) {
        console.log(kart.sahip + "e ait kart yok")
    } else if (kart.bakiye < ucret) {
        console.log(kart.sahip + " in bakiyesi yetersiz")
    } else {
        kart.bakiye = kart.bakiye - ucret // ücreti düş, sonucu karta geri yaz
        console.log(kart.sahip + " geçiş yaptı kalan bakiye" + " " + kart.bakiye + " TL")
    }
}
kartOku(ahmetinKarti) // kart pasif, geçemez
kartOku(mehmetKarti) // 150 - 99 = 51
kartOku(ayseninKarti) // 200 - 99 = 101



