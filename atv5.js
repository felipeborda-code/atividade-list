function calcularDesconto(valor, porcentagem) {
    let desconto = valor * (porcentagem / 100);
    return valor - desconto;
}   

console.log(calcularDesconto(100, 20));