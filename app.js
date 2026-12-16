const longitud = document.getElementById("longitud");
const valorLongitud = document.getElementById("valor-longitud");

longitud.addEventListener("input", function(){
    valorLongitud.textContent = longitud.value;
});

const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$!@%&*?";

function generarContrasena(largo) {
    let resultado = "";

    for(let i = 0; i < largo; i++){
        const posicion = Math.floor(Math.random() * caracteres.length);
        resultado = resultado + caracteres[posicion];
    }

    return resultado;
}

const contrasena = document.getElementById("contrasena");
const botonForjar = document.getElementById("boton-forjar");

botonForjar.addEventListener("click", function() {
    contrasena.textContent = generarContrasena(Number(longitud.value));
});