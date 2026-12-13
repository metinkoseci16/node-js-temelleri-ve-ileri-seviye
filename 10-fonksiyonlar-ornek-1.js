// Parantezin içindeki isim = yuva. Çağırırken ne verirsek içeride isim o olur
function hosgeldin(isim) {
    console.log(isim + " " + "Hosgeldin")
}
hosgeldin("Ahmet") // isim = "Ahmet"
hosgeldin("Ayşe")
hosgeldin("Veli")


function guleGule(isim) {
    console.log(isim + " " + "Yine bekleriz")
}
guleGule("Ahmet")
guleGule("Ayşe")
guleGule("Veli")

// İki yuva var, sıraya göre eşleşir: 1. -> isim, 2. -> ucret
function odemeYap(isim, ucret) {
    console.log(isim + ", " + ucret + " TL ödendi")
}

odemeYap("Ahmet", 30) // isim = "Ahmet", ucret = 30
odemeYap("Ayşe", 15)
odemeYap("Veli", 30)