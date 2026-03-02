function calcularFrete(valorCompra) {
    let frete = 20;

    if (valorCompra > 100) {
        return "Frete grátis";
    } else {
        return `Frete: R$${frete}`;
    }
}

console.log(calcularFrete(200));