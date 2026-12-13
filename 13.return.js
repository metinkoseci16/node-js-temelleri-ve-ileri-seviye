// return = makinenin cevabı geri vermesi
// Makine işini yapar, sonucu kendisini çağıran yere verir. Biz de o sonucu kullanırız.
//
// console.log -> sonucu sadece ekrana yazar
// return      -> sonucu bize verir, let ile saklayıp başka hesapta kullanabiliriz


// ÖRNEK 1: Boş makine (parantez boş), sadece cevap veriyor
function biletFiyati() {
    return 30 // "Bilet kaç para?" sorusunun cevabı: 30
}

let cebimdekiPara = 99
let fiyat = biletFiyati()         // makine 30 verdi -> fiyat = 30
let kalan = cebimdekiPara - fiyat // 99 - 30 = 69

console.log("Bilet: " + fiyat)
console.log("Kalan param: " + kalan)


// ÖRNEK 2: Tek kutulu makine, para alıyor ve kalanı geri veriyor
function kalanHesapla(para) {
    return para - 30 // önce hesaplar, sonra sonucu geri verir

}


// Her çağırmada kutuya başka para girer, başka cevap gelir
let ahmetinKalani = kalanHesapla(99)  // para = 99  -> 69 geri geldi
let aysininKalani = kalanHesapla(50)  // para = 50  -> 20 geri geldi
let velininKalani = kalanHesapla(120) // para = 120 -> 90 geri geldi


// Buraya kadar Örnek 2 ekrana bir şey yazmadı, cevaplar değişkenlerde duruyordu
console.log("Ahmet'in kalan parası: " + ahmetinKalani)
console.log("Ayşe'nin kalan parası: " + aysininKalani)
console.log("Veli'nin kalan parası: " + velininKalani)


// FONKSİYONLAR ÖZET
// bipSesi()             -> boş makine, sadece işini yapar
// hosgeldin(isim)       -> tek kutu
// odemeYap(isim, ucret) -> iki kutu, sıra önemli
// kartOku(kart, ucret)  -> kutuya kart girer, kartın bakiyesinden düşer
// return                -> cevabı geri verir
