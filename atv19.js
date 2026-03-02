function verificarNota(nota) {
    if (nota < 0 || nota > 10) {
        return "Nota inválida";
    }

    if (nota >= 9) {
        return "Conceito A";
    } else if (nota >= 7) {
        return "Conceito B";
    } else if (nota >= 5) {
        return "Conceito C";
    } else {
        return "Conceito D";
    }
}

console.log(verificarNota(8));