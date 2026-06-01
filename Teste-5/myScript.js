const botao = document.getElementById("meuBotao");
const input = document.getElementById("meuInput");
const resultadoInput = document.getElementById("resultado");

function myFunction() {
    const valorEscrito = input.value;
    if (valorEscrito === "") {
        resultadoInput.textContent = ``;
    } else {
        resultadoInput.textContent = `Você digitou: ${valorEscrito}`;
    }
    console.log(valorEscrito);
}

botao.addEventListener('click', myFunction);

const secao1 = document.getElementById("Seção_1");
const secao2 = document.getElementById("Seção_2");
const secao3 = document.getElementById("Seção_3");
const MenuNav = document.getElementById("menu");

function mySection1() {
    MenuNav.style.display = "none";
    secao1.style.display = "block";
    secao2.style.display = "none";
    secao3.style.display = "none";
}

function mySection2() {
    MenuNav.style.display = "none";
    secao1.style.display = "none";
    secao2.style.display = "block";
    secao3.style.display = "none";
}

function mySection3() {
    MenuNav.style.display = "none";
    secao1.style.display = "none";
    secao2.style.display = "none";
    secao3.style.display = "block";
}

function Menu() {
    MenuNav.style.display = "block";
    secao1.style.display  = "none";
    secao2.style.display  = "none";
    secao3.style.display  = "none";
}

const On = document.getElementById("lampada");

function lampadaON() {
    On.src = "LampadaOn.png";
}

function lampadaOFF() {
    On.src = "LampadaOff.png";
}