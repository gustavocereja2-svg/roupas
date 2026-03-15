function verClima(){

fetch("https://api.openweathermap.org/data/2.5/weather?lat=-23.627545460694332&lon=-46.595027748425814&appid=b87a86458d3b4d65e9031b0acf1ff52f&units=metric&lang=pt_br")

.then(res => res.json())

.then(dados => {

let temperatura = dados.main.temp
let clima = dados.weather[0].description

let cidade = "São João Clímaco - SP"

document.getElementById("cidade").innerText = cidade

document.getElementById("temperatura").innerText =
"Temperatura: " + temperatura + "°C"

document.getElementById("clima").innerText =
"Clima: " + clima

let roupa = ""
let imagem = ""
let link = ""

if(temperatura <= 18){

roupa = "Está muito frio! Use um casaco"
imagem = "./img/casaco.png"
link = "https://shopee.com.br/search?keyword=casaco"

}

else if(temperatura <= 21){

roupa = "Está frio! Use uma blusa"
imagem = "./img/blusa.png"
link = "https://shopee.com.br/search?keyword=blusa"

}

else if(temperatura <= 29){

roupa = "Clima agradável! Use uma camisa"
imagem = "./img/camisa.png"
link = "https://shopee.com.br/search?keyword=camisa"

}

else{

roupa = "Está quente! Use uma regata"
imagem = "./img/regata.png"
link = "https://shopee.com.br/search?keyword=regata"

}

document.getElementById("roupa").innerText = roupa
document.getElementById("imagemRoupa").src = imagem
document.getElementById("linkShopee").href = link
document.getElementById("linkShopee").style.display = "block"
document.getElementById("btnClima").style.display = "none"
document.getElementById("btnVoltar").style.display = "block"

})

}

function voltar(){

location.reload()

}