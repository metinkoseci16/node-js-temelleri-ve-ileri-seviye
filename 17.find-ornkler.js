// find'in kısa yazılışı: ok fonksiyonu (=>)
//   function (kart) { }  ile  (kart) => { }  burada aynı işi yapar
//   Önce parantez, sonra ok gelir
let kartSahipleri = [
    { sahip: "Ahmet", bakiye: 99, aktif: true },
    { sahip: "Mehmet", bakiye: 99, aktif: true }
]

let bulunan = kartSahipleri.find((kart) => {
    // kart === "Mehmet" olmaz: kart koca bir nesne, isim kart.sahip içinde
    return kart.sahip === "Mehmet"
})


// Aranan kişi listede yoksa (örneğin "Veli") bulunan = undefined olur
// O durumda bulunan.sahip yazmak hata verir, önce if ile kontrol etmek gerekir
console.log(bulunan)