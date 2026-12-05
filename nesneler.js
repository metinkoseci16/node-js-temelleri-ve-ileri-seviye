// Nesne (object): ilgili bilgileri anahtar: değer çiftleri olarak tutar -> { }
let kart = {
    isim: "ahmet",        // string
    kartId: "1028",       // string (numara ama hesaplama yapılmayacağı için metin)
    bakiye: 85,           // number
    telefon: "234324324", // string
    aktif: true           // boolean
}

let ucret = 99

// Nokta (.) ile nesnenin özelliklerine erişilir: kart.isim, kart.bakiye
console.log(kart.isim + " " + "in" + " " + "bakiyesi" + " " + " " + kart.bakiye + " " + "TL")
console.log(kart.telefon + " " + "e aşt telefon numarasıdır")


// Kart kontrolü: önce aktiflik, sonra bakiye kontrol edilir
if (kart.aktif === false) {
    console.log("KART BULUNAMADI")
} else if (kart.bakiye < ucret) {
    console.log("YÜKLEME YAPINIZ") // 85 < 99 olduğu için bu yazdırılır

} else {
    // Nesnenin özelliği de değişken gibi güncellenebilir
    kart.bakiye = kart.bakiye - ucret
    console.log("GEÇİŞ YAPABİLİRSİNİZ KALAN BAKİYE " + " " + kart.bakiye)
}
