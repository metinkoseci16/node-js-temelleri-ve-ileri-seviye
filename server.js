const express = require("express")//garsonu cagir
const app = express()//garson hazır


app.get("/", (req, res) => { //biri ana sayfaya gelirse
    res.send("merhaba turnike sistemi açık.") // bunu söyle
})

app.listen(3000, () => {
    console.log("sunucu 300 portunda çalışıyor")
})

