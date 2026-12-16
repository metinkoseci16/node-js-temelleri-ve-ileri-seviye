// filter() -> koşula uyan BÜTÜN elemanları ayırır, yeni bir dizi verir
//   find() ilk uyanı bulur ve tek eleman verir
//   filter() uyanların hepsini verir (hiçbiri uymazsa boş dizi [] verir)
const kartlar = [
    { isim: "Ahmet", rfid_no: 101, aktif: true, bakiye: 50 },
    { isim: "Mehmet", rfid_no: 102, aktif: true, bakiye: 50 },
    { isim: "Ayşe", rfid_no: 103, aktif: false, bakiye: 100 },
    { isim: "Hamza", rfid_no: 104, aktif: false, bakiye: 150 }
]


// Aktif olan kartların hepsi -> Ahmet ve Mehmet
const aktifKartlar = kartlar.filter(bul => bul.aktif === true)
console.log(aktifKartlar)



// Bakiyesi 100 veya daha fazla olanlar -> Ayşe ve Hamza
const yeterliKartlar = kartlar.filter(kart => kart.bakiye >= 100)
console.log(yeterliKartlar)

// Karşılaştırma: find() dizi değil, tek bir kart (nesne) verir
const kartBulma = kartlar.find(kartbul => kartbul.isim === "Ahmet")
console.log(kartBulma)


// Özet:
//   find   -> ilk uyanı bulur, tek kart verir
//   filter -> uyanların hepsini ayırır, yeni liste verir
