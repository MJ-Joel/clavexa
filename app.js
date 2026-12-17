const longitud = document.getElementById("longitud");
const valorLongitud = document.getElementById("valor-longitud");
const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$!@%&*?";
const contrasena = document.getElementById("contrasena");
const botonForjar = document.getElementById("boton-forjar");
const botonCopiar = document.getElementById("boton-copiar");
let borradoPendiente = false;
let temporizadorBorrado = null;
let temporizadorTexto = null;

function forjar() {
    contrasena.textContent = generarContrasena(Number(longitud.value));
}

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

function vaciarPortapapeles() {
    navigator.clipboard.writeText("").then(function () {
        borradoPendiente = false;
    }).catch(function () {
        borradoPendiente = true;
    });
}

longitud.addEventListener("input", function () {
    valorLongitud.textContent = longitud.value;
});

botonForjar.addEventListener("click", forjar);

botonCopiar.addEventListener("click", function () {
    navigator.clipboard.writeText(contrasena.textContent).then(function () {
        botonCopiar.textContent = "¡Copiada!";
        clearTimeout(temporizadorTexto);
        temporizadorTexto = setTimeout(function () {
            botonCopiar.textContent = "Copiar";
        }, 2000);
        clearTimeout(temporizadorBorrado);
        temporizadorBorrado = setTimeout(vaciarPortapapeles, 30000);
    });

});

window.addEventListener("focus", function () {
    if (borradoPendiente) {
        vaciarPortapapeles();
    }
});

forjar();