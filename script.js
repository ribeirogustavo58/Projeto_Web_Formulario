function validar() {
    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let msg = document.getElementById("mensagem");

    msg.className = "";  
    msg.textContent = ""; 

    if (email === "") {
        return mostrarErro("E-mail não pode estar vazio");
    }

    if (email.length < 10) {
        return mostrarErro("E-mail deve ter pelo menos 10 caracteres");
    }

    if (!email.includes("@") || !email.includes(".")) {
        return mostrarErro("E-mail deve conter '@' e '.'");
    }

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        return mostrarErro("Formato de e-mail inválido");
    }

    if (senha === "") {
        return mostrarErro("Senha não pode estar vazia");
    }

    if (senha.length < 6) {
        return mostrarErro("Senha deve ter no mínimo 6 caracteres");
    }

    if (!/[0-9]/.test(senha)) {
        return mostrarErro("Senha precisa conter pelo menos um número");
    }

    if (!/[A-Z]/.test(senha)) {
        return mostrarErro("Senha precisa conter uma letra maiúscula");
    }

    if (!/[a-z]/.test(senha)) {
        return mostrarErro("Senha precisa conter uma letra minúscula");
    }

    msg.textContent = "Login realizado com sucesso!";
    msg.classList.add("success");
}

function mostrarErro(texto) {
    let msg = document.getElementById("mensagem");
    msg.textContent = texto;
    msg.classList.add("error");
}
