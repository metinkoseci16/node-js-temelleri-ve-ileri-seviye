let ahmetinKarti = { sahip: "Ahmet", bakiye: 40, aktif: false }
let mehmetKarti = { sahip: "Mehmet", bakiye: 150, aktif: true }
let ayseninKarti = { sahip: "Ayse", bakiye: 200, aktif: true }


// Parantez = turnikedeki kart okuma yuvası. Burada iki yuva var: 1. kart, 2. ucret
// Yuvaya kimin kartı girerse, içeride "kart" o kişinin kartı olur.
// Yuva olmasaydı mehmetKarti.bakiye yazardık, makine sadece Mehmet'i tanırdı.
//
// Eşleşme isme göre değil SIRAYA göre yapılır:
//   function kartOku(kart,         ucret)
//   kartOku(         mehmetKarti,  99)
//                    1. -> kart    2. -> ucret
function kartOku(kart, ucret) {
    if (kart.aktif === false) {
        console.log(kart.sahip + "e ait kart yok")
    } else if (kart.bakiye < ucret) {
        // Bu kontrol olmasaydı bakiye eksiye düşerdi (9 - 30 = -21)
        console.log(kart.sahip + " in bakiyesi yetersiz")
    } else {
        // Sağdan sola oku: önce bakiyeden ücreti çıkar, sonra sonucu karta geri yaz
        // Kart yeni bakiyeyi hatırlar, tekrar okutulursa kaldığı yerden devam eder
        kart.bakiye = kart.bakiye - ucret
        console.log(kart.sahip + " geçiş yaptı kalan bakiye" + " " + kart.bakiye + " TL")
    }
}

// Ücret artık dışarıdaki bir değişkenden değil, çağırdığımız satırdaki 2. sıradan geliyor
kartOku(ahmetinKarti, 99) // kart = ahmetinKarti, ucret = 99 -> kart pasif
kartOku(mehmetKarti, 99)  // kart = mehmetKarti,  ucret = 99 -> 150 - 99 = 51
kartOku(ayseninKarti, 99) // kart = ayseninKarti, ucret = 99 -> 200 - 99 = 101
