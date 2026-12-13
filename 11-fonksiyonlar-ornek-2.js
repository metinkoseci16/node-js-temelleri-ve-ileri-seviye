let ahmetinKarti = { sahip: "Ahmet", bakiye: 40, aktif: false }
let mehmetKarti = { sahip: "Mehmet", bakiye: 150, aktif: true }
let ayseninKarti = { sahip: "Ayse", bakiye: 200, aktif: true }

let ucret = 99


function kartOku(kart) {
    if (kart.aktif === false) {
        console.log(kart.sahip + "e ait kart yok")
    } else if (kart.bakiye < ucret) {
        console.log(kart.sahip + " in bakiyesi yetersiz")
    } else {
        kart.bakiye = kart.bakiye - ucret
        console.log(kart.sahip + " geçiş yaptı kalan bakiye" + " " + kart.bakiye + " TL")
    }
}
kartOku(ahmetinKarti)
kartOku(mehmetKarti)
kartOku(ayseninKarti)



