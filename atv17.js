function categoriaProduto(codigo) {
    switch (codigo) {
        case 1:
            return "Alimentos";
        case 2:
            return "Eletrônicos";
        case 3:
            return "Roupas";
        default:
            return "Categoria inválida";
    }
}

console.log(categoriaProduto(2));