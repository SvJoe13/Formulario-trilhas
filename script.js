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

function validarCPF(){
    const cpf=document.getElementById("cpf").value;
    const mensagemErro= document.getElementById("erro-cpf");

    const numeros = cpf.replace(/\D/g, "");

    if (numeros ==="") {
        mensagemErro.textContent = "O CPF é obrigatório.";
        return false;
    }

    if (numeros.length !== 11) {
        mensagemErro.textContent = "O CPF deve possuir 11 digitos";
        return false;
    }

    if (/^(\d)\1{10}$/.test(numeros)) {
        mensagemErro.textContent = "Informe um CPF válido.";
        return false;
    }

    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += Number(numeros[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;
    let primeiroDigito = resto === 10 ? 0 : resto;

    if (primeiroDigito !== Number(numeros[9])) {
        mensagemErro.textContent = "CPF inválido.";
        return false;
    }

     soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numeros[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;
    let segundoDigito = resto === 10 ? 0 : resto;

    if (segundoDigito !== Number(numeros[10])) {
        mensagemErro.textContent = "CPF inválido.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;

}

function validarDataNascimento() {
    const data = document.getElementById("dataNascimento").value;
    const mensagemErro = document.getElementById("erro-data");

    
    if (data === "") {
        mensagemErro.textContent = "A data de nascimento é obrigatória.";
        return false;
    }
const [ano, mes, dia] = data.split("-").map(Number);

const nascimento = new Date(ano, mes - 1, dia);

    if (
        nascimento.getFullYear() !== ano ||
        nascimento.getMonth() !== mes - 1 ||
        nascimento.getDate() !== dia
    ) {
        mensagemErro.textContent = "Informe uma data válida.";
        return false;
    }
 const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

   
    if (nascimento > hoje) {
        mensagemErro.textContent = "A data não pode ser futura.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;

}

const formulario = document.getElementById("formulario");


function atualizarEstiloCampo(idCampo, valido) {
    const campo = document.getElementById(idCampo);

    campo.classList.remove("campo-invalido", "campo-valido");

    if (valido) {
        campo.classList.add("campo-valido");
    } else {
        campo.classList.add("campo-invalido");
    }
}


formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nomeValido = validarNome();
    const telefoneValido = validarTelefone();
    const emailValido = validarEmail();
    const cpfValido = validarCPF();
    const dataValida = validarDataNascimento();
    const sexoValido = validarSexo();
    const termosValidos = validarTermos();

    atualizarEstiloCampo("nome", nomeValido);
    atualizarEstiloCampo("telefone", telefoneValido);
    atualizarEstiloCampo("email", emailValido);
    atualizarEstiloCampo("cpf", cpfValido);
    atualizarEstiloCampo("dataNascimento", dataValida);
    atualizarEstiloCampo("sexo", sexoValido);

    if (
        nomeValido &&
        telefoneValido &&
        emailValido &&
        cpfValido &&
        dataValida &&
        sexoValido &&
        termosValidos
    ) {
        alert("Formulário validado com sucesso!");
    }

});

function validarEmail() {
    const email = document.getElementById("email").value.trim();
    const mensagemErro = document.getElementById("erro-email");

    if (email === "") {
        mensagemErro.textContent = "O e-mail é obrigatório.";
        return false;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        mensagemErro.textContent = "Informe um e-mail válido.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;
}

function validarNome() {
    const nome = document.getElementById("nome").value.trim();
    const mensagemErro = document.getElementById("erro-nome");

    if (nome === "") {
        mensagemErro.textContent = "O nome completo é obrigatório.";
        return false;
    }

    if (nome.length < 3) {
        mensagemErro.textContent = "Digite um nome com pelo menos 3 caracteres.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;
}

function validarSexo() {
    const sexo = document.getElementById("sexo").value;
    const mensagemErro = document.getElementById("erro-sexo");

    if (sexo === "") {
        mensagemErro.textContent = "Selecione uma opção.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;
}

function validarTermos() {
    const termos = document.getElementById("termos").checked;
    const mensagemErro = document.getElementById("erro-termos");

    if (!termos) {
        mensagemErro.textContent = "Você precisa aceitar os termos de inscrição.";
        return false;
    }

    mensagemErro.textContent = "";
    return true;
}

const campoTermos = document.getElementById("termos");

campoTermos.classList.remove("campo-invalido", "campo-valido");

if (termosValidos) {
    campoTermos.classList.add("campo-valido");
} else {
    campoTermos.classList.add("campo-invalido");
}

const campoTelefone = document.getElementById("telefone");
const campoEmail = document.getElementById("email");
const campoCPF = document.getElementById("cpf");
const campoData = document.getElementById("dataNascimento");

campoTelefone.addEventListener("input", function() {
    document.getElementById("erro-telefone").textContent = "";
    campoTelefone.classList.remove("campo-invalido", "campo-valido");
});

campoEmail.addEventListener("input", function() {
    document.getElementById("erro-email").textContent = "";
    campoEmail.classList.remove("campo-invalido", "campo-valido");
});

campoCPF.addEventListener("input", function() {
    document.getElementById("erro-cpf").textContent = "";
    campoCPF.classList.remove("campo-invalido", "campo-valido");
});

campoData.addEventListener("input", function() {
    document.getElementById("erro-data").textContent = "";
    campoData.classList.remove("campo-invalido", "campo-valido");
});