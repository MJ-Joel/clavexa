const longitud = document.getElementById("longitud");
let valorLongitud = document.getElementById("valor-longitud");

longitud.addEventListener("input", function(){
    valorLongitud.textContent = longitud.value;
})