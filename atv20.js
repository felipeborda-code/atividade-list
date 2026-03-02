function menuOpcao(opcao) {
    switch (opcao) {
        case 1:
            return "Você escolheu: Cadastrar usuário";
        case 2:
            return "Você escolheu: Listar produtos";
        case 3:
            return "Você escolheu: Realizar compra";
        case 4:
            return "Você escolheu: Sair";
        default:
            return "Opção inválida";
    }
}

console.log(menuOpcao(4));