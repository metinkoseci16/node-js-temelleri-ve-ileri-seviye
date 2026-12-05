let isim = "Ahmet"
let kart_aktif = false // kart iptal edilmiş durumda
let bakiye = 500
let ucret = 99



// if / else if / else zinciri: yukarıdan aşağı kontrol edilir,
// ilk doğru olan koşulun bloğu çalışır, diğerleri atlanır
if (kart_aktif === false) {
    // 1. kontrol: kart pasifse diğer kontrollere hiç bakılmaz
    console.log("Kart iptal edilmiş yeni kart alın")

} else if (bakiye < ucret) {
    // 2. kontrol: kart aktif ama para yetmiyorsa
    console.log("Yetersiz bakiye yükleme yapın")
} else {
    // Hiçbir engel yoksa: ücreti düş ve geçişe izin ver
    bakiye = bakiye - ucret
    console.log("Geçiniz kalan bakiyeniz" + " " + bakiye + " " + "TL")
}
