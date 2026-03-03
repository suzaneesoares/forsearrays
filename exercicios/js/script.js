const btn = document.getElementById("btn");
btn.addEventListener("click", gerarQuadrado);

function gerarQuadrado(){
    const valor = document.getElementById("nVezes").value;
    const container = document.getElementById("quad");

    for (let i = 1; i <= valor; i++){
        const quadrado = document.createElement("div");
        quadrado.classList.add('quadrado');
        container.appendChild(quadrado); 
    }
}

const nome = ["Ana", "João", "Carlos"];
const lista = document.getElementById('lista-saudacao');
const btn2 = document.getElementById("inicio");
btn2.addEventListener("click", atividade02);

function atividade02(){
    nome.forEach((nomes) =>{

    const item = document.createElement('li');
    item.textContent = `Olá, ${nomes}! Seja bem-vinda(o)!`;
    lista.appendChild(item);
});
}

const nums = [1, 4, 7, 10, 13, 16];
const list = document.getElementById('lista-num');
const btn3 = document.getElementById("inicio2");
btn3.addEventListener("click", atividade03);

function atividade03(){
    nums.forEach((num) => {
        if (num % 2 === 0){
            const item = document.createElement('li');
            item.textContent = `${num}`;
            list.appendChild(item);
        }
    })
}
