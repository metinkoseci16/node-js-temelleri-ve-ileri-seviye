// Dizi (array): birden fazla değeri tek değişkende sırayla tutar -> [ ]
let isimler = [
    "ahmet",  // index 0
    "mehmet", // index 1
    "veli"    // index 2
]
console.log(isimler)    // dizinin tamamı: [ 'ahmet', 'mehmet', 'veli' ]
console.log(isimler[0]) // index 0'dan başlar -> ahmet
console.log(isimler[1]) // mehmet
console.log(isimler[2]) // veli
isimler.push("zeynep")  // push() -> dizinin SONUNA yeni eleman ekler
console.log(isimler)    // [ 'ahmet', 'mehmet', 'veli', 'zeynep' ]
console.log(isimler[10]) // olmayan index -> undefined (hata vermez)
console.log(isimler.length) // length -> eleman sayısı: 4
console.log(isimler[3]) // zeynep (son eleman = length - 1)
