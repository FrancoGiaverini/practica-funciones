function esMayorDeEdad(edad) {
    if (edad >= 18) {
        return true;
    } else {
        return false;
    }
}

function mensajeAcceso(edad) {
    if (esMayorDeEdad(edad)) {
        console.log("Acceso permitido");
    } else {
        console.log("Acceso denegado");
    }
}

console.log(mensajeAcceso(20));
console.log(mensajeAcceso(15));