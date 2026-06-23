function clasificarNota(nota) {
    if (nota >= 4.0) {
        return "Aprobado"
    } else {
        return "Reprobado"
    }
}

console.log(clasificarNota(5.5));
console.log(clasificarNota(3.9));
console.log(clasificarNota(4.0));