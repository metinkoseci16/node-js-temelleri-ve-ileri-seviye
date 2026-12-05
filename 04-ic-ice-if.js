let isim = "Ahmet"
let kart_aktif = true // boolean (true / false) türünde değişken
let bakiye = 500
let ucret = 99



// === : hem değeri hem türü karşılaştırır (katı eşitlik)
// NOT: Burada mantık ters kurulmuş: kart PASİF (false) iken bakiye düşülüyor,
// kart AKTİF iken "tanımsız kart" deniyor. Doğrusu: if (kart_aktif === true) olmalı.
// Düzeltilmiş hali 05-else-if-zinciri.js dosyasında.
if (kart_aktif === false) {

    // İç içe (nested) if: dış koşul sağlanırsa bu kontrol yapılır
    if (bakiye >= ucret) {
        bakiye = bakiye - ucret
        console.log("Bakiye düsüldü. Kalan bakiye" + " " + bakiye)

    } else if (bakiye < ucret) { // else if -> ilk koşul yanlışsa yeni bir koşul dener
        console.log("yetersiz bakiye")
    }



} else { console.log("tanımsız kart geçemez") } // kart_aktif true olduğu için bu yazdırılır
