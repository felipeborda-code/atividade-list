function situacaoAluno(media) {
    if (media >= 7) {
        return "Aprovado";
    } else {
        return "Reprovado";
    }
}

console.log(situacaoAluno(8));