 function validarTelefone() {
    const telefone = document.getElementById("telefone").value.trim();
    const mensagemErro = document.getElementById("erro-telefone");

    // Verifica se o campo está vazio
    if (telefone === "") {
        mensagemErro.textContent = "O telefone é obrigatório.";
        return false;
    }

    // Permite apenas números, parênteses, espaços e hífen
    const formatoPermitido = /^[0-9()\s-]+$/;

    if (!formatoPermitido.test(telefone)) {
        mensagemErro.textContent = "O telefone não pode conter letras ou caracteres inválidos.";
        return false;
    }

    // Remove espaços, parênteses e hífen, deixando apenas números
    const numeros = telefone.replace(/\D/g, "");

    // Verifica se possui 10 ou 11 dígitos
    if (numeros.length !== 10 && numeros.length !== 11) {
        mensagemErro.textContent = "O telefone deve possuir DDD e 10 ou 11 dígitos.";
        return false;
    }

    // Verifica se o DDD está dentro da faixa numérica permitida
    const ddd = Number(numeros.substring(0, 2));

    if (ddd < 11 || ddd > 99) {
        mensagemErro.textContent = "Informe um DDD válido.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;
}


