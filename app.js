const longitud = document.getElementById("longitud");
const valorLongitud = document.getElementById("valor-longitud");
const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "#$!@%&*?";
const contrasena = document.getElementById("contrasena");
const botonForjar = document.getElementById("boton-forjar");
const botonCopiar = document.getElementById("boton-copiar");
const casillaMayusculas = document.getElementById("casilla-mayusculas");
const casillaMinusculas = document.getElementById("casilla-minusculas");
const casillaNumeros = document.getElementById("casilla-numeros");
const casillaSimbolos = document.getElementById("casilla-simbolos");
let borradoPendiente = false;
let temporizadorBorrado = null;
let temporizadorTexto = null;

function montarAlfabeto() {
    let alfabeto = "";
    if (casillaMayusculas.checked) {
        alfabeto += mayusculas;
    }
    if (casillaMinusculas.checked) {
        alfabeto += minusculas;
    }
    if (casillaNumeros.checked) {
        alfabeto += numeros;
    }
    if (casillaSimbolos.checked) {
        alfabeto += simbolos;
    }
    return alfabeto;
}

function forjar() {
    const alfabeto = montarAlfabeto();
    if (alfabeto === "") {
        contrasena.textContent = "Marca al menos un tipo de carácter.";
        botonCopiar.disabled = true;
        return;
    }
    contrasena.textContent = generarContrasena(Number(longitud.value), alfabeto);
    botonCopiar.disabled = false;
}

function numeroSeguro(maximo) {
    const caja = new Uint32Array(1);
    crypto.getRandomValues(caja);
    return caja[0] % maximo;
}

function generarContrasena(largo, alfabeto) {
    let resultado = "";

    for (let i = 0; i < largo; i++) {
        const posicion = numeroSeguro(alfabeto.length);
        resultado = resultado + alfabeto[posicion];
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