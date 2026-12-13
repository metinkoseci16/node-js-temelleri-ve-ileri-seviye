// Dizi + nesne + fonksiyon + döngü bir arada: bütün kartlar sırayla turnikeden geçiyor
// Elemanların arasına virgül konur, son elemandan sonra gerekmez
let gelenKartlar = [
    { sahip: "Metin", bakiye: 99, aktif: true },
    { sahip: "Ahmet", bakiye: 10, aktif: false },
    { sahip: "Veli", bakiye: 120, aktif: true },
    { sahip: "Hakan", bakiye: 10, aktif: true }
]

// 1. sıraya kart, 2. sıraya ücret girer
// Sırayla bakılır: kart aktif mi? -> bakiye yetiyor mu? -> geçiş yap
function gecisYap(kart, ucret) {

    if (kart.aktif === false) {
        console.log(kart.sahip + " e ait kart bulunumadı")
    } else if (kart.bakiye < ucret) {
        console.log(kart.sahip + " için yetersiz bakiye yükleme yapsın bakiye ucreti" + ucret)
    } else {
        kart.bakiye = kart.bakiye - ucret // bakiyeden ücreti düş, sonucu karta geri yaz
        console.log(kart.sahip + " geçiş yaptı kalan bakiye" + "  " + kart.bakiye + " " + " TL")
    }



}

// Döngü her turda sıradaki kartı makineye verir
// 30 yazılmazsa ucret = undefined olur, bakiye NaN (sayı değil) çıkar
for (let i = 0; i < gelenKartlar.length; i++) {
    gecisYap(gelenKartlar[i], 30)
}