const btn = document.getElementById("btn");

btn.addEventListener("click", gerarTexto);

function gerarTexto() {
    const valor = document.getElementById("nvezes").value;

    for (let i = 1; i <= valor; i++) {
        texto = document.createElement("h1");
        texto.textContent = "2E a melhor sala do SENAI";
        document.body.appendChild(texto);
    }
}