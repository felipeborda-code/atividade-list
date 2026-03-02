function verificarLogin(usuario, senha) {
    let usuarioCorreto = "felipe";
    let senhaCorreta = "1234";

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        return "Login realizado com sucesso!";
    } else {
        return "Usuário ou senha incorretos!";
    }
}

console.log(verificarLogin("felipe", "124"));