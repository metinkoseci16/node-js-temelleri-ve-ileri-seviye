// Değişkenler
let isim = "Ahmet"
let bakiye = 85 // karttaki para
let ucret = 99  // geçiş ücreti



// if / else -> koşul doğruysa ilk blok, yanlışsa else bloğu çalışır
if (bakiye >= ucret) { // >= : büyük veya eşit mi?
    bakiye = bakiye - ucret // ücreti bakiyeden düş
    console.log("Bakiye düsüldü. Kalan bakiye" + " " + bakiye) // + ile metinler birleştirilir
} else {
    // bakiye ücretten küçükse burası çalışır (85 < 99 olduğu için bu satır yazdırılır)
    console.log("Yetersiz bakiye. Yüklü olması gereken bakiye en az " + ucret + " " + "TL olmalı")
}
