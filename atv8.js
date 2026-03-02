function calculadora(num1, num2, operacao){
    let resultado;

    switch (operacao){
        case 1: "+"
            resultado = num1 + num2;
            break;
        case 4: "-"
            resultado = num1 - num2;
            break;
        case 3: "*" 
            resultado = num1 * num2;
            break;
        case 4:  "/"
            if (num2 === 0) {
                return "Erro: divisão por zero!";
            }
            resultado = num1 / num2;
            break;
        default:
            return "Operação inválida!";
    }

    return resultado;
}

console.log(calculadora(10, 20, 1));