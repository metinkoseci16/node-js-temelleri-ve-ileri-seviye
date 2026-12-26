const express = require("express")//garsonu cagir
const app = express()//garson hazır


app.get("/", (req, res) => { //biri ana sayfaya gelirse
    res.send("merhaba turnike sistemi açık.") // bunu söyle
})


// kayıtlı kartlar (şimdilik veritabanı yerine dizi kullanıyoruz)
const kartlar = [
    { no: "1001", sahip: "Ali", bakiye: 100, aktif: true },
    { no: "1002", sahip: "Ayşe", bakiye: 5, aktif: true },
    { no: "1003", sahip: "Mehmet", bakiye: 80, aktif: false },
    { no: "1004", sahip: "Metin", bakiye: 99, aktif: true }

];

const ucret = 15; // bir geçişin ücreti (TL)









// biri turnikeden geçmek isterse
// örnek: http://localhost:3000/gecis?kartNo=1001
app.get("/gecis", (req, res) => {
    const kartNo = req.query.kartNo;// turnikeden gelen kart numarası

    const kart = kartlar.find(k => k.no === kartNo)//geleni  kartlar içinden bul

    if (!kart) { // kart listede yoksa
        return res.send("tanımsız kart");

    }
    if (!kart.aktif) { // kart var ama iptal edilmişse
        return res.send("kart aktif değil iptal edilmiş");
    }
    if (kart.bakiye < ucret) { // parası yetmiyorsa
        return res.send("Yetersiz bakiye");
    }

    // buraya geldiyse sorun yok: ücreti düş, geçişe izin ver
    kart.bakiye = kart.bakiye - ucret;
    res.send("Geçiş Başarılı")


});





















// sunucuyu başlat, 3000 portunu dinle
app.listen(3000, () => {
    console.log("sunucu 3000 portunda çalışıyor")
})

