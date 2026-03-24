let nome = prompt("Insira seu nome:");
let idade = Number(prompt("Insira a sua idade:"));

let possuiCadastro = prompt("Possui cadastro? (sim ou não)");

if (possuiCadastro !== "sim" ) {
    alert("Acesso negado: usuário não cadastrado.");
} else {
    if (idade >= 18) {
        alert(`Acesso liberado! Seja  bem-vindo ${nome}`);
    } else {
        let estaAcompanhado = prompt("Está acompanhado? (sim ou não)");
        let autorizacaoEspecial = prompt("Possui autorização especial? (sim ou não)");
        if (possuiCadastro == "sim" && estaAcompanhado == "sim" || autorizacaoEspecial == "sim") {
            alert("Acesso liberado!");
        } else {
            alert("Acesso negado: menor de idade desacompanhado ou sem autorização.");
        }
    }
}