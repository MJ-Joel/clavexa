const longitud = document.getElementById("longitud");
const valorLongitud = document.getElementById("valor-longitud");

longitud.addEventListener("input", function(){
    valorLongitud.textContent = longitud.value;
});