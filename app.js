const longitud = document.getElementById("longitud");
const valorLongitud = document.getElementById("valor-longitud");

longitud.addEventListener("input", function () {
    valorLongitud.textContent = longitud.value;
});

const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$!@%&*?";

function numeroSeguro(maximo) {
    const caja = new Uint32Array(1);
    crypto.getRandomValues(caja);
    return caja[0] % maximo;
}

function generarContrasena(largo) {
    let resultado = "";

    for (let i = 0; i < largo; i++) {
        const posicion = numeroSeguro(caracteres.length);
        resultado = resultado + caracteres[posicion];
    }

    return resultado;
}

const contrasena = document.getElementById("contrasena");
const botonForjar = document.getElementById("boton-forjar");

botonForjar.addEventListener("click", function () {
    contrasena.textContent = generarContrasena(Number(longitud.value));
});

const botonCopiar = document.getElementById("copiar");

copiar.addEventListener("click" , function() {
    navigator.clipboard.writeText(contrasena.textContent).then(function(){
        botonCopiar.textContent = "¡Copiada!";
        setTimeout(function(){
            botonCopiar.textContent = "Copiar";
        }, 2000);
    });
});