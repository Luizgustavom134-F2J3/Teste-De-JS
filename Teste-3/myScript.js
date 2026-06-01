function start() {
    document.getElementById("idade").style.display = "block";
    document.getElementById("verificar").style.display = "block";
    document.getElementById("start").style.display = "none";
}
function verificarIdade() {
    document.getElementById("resultado").style.display = "block";
    document.getElementById("verificar").style.display = "none";
    document.getElementById("restart").style.display = "block";

    let idade = parseInt(document.getElementById("idade").value);
    let resultado = document.getElementById("resultado").value;

    if (isNaN(idade)) {
        resultado = "Por favor, insira um número válido.";
        console.log(resultado);
        document.getElementById("idade").style.backgroundColor = "rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.display = "block";
        document.getElementById("restart").style.display = "none";
        document.getElementById("verificar").style.display = "block";
        document.getElementById("idade").style.boxShadow = "0 0 20px rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.transform = "scale(1.30)";
        document.getElementById("idade").style.transition = "transform 0.3s ease";

    } else if (idade < 18) {
        resultado = "Você é menor de idade.";
        console.log(resultado);
        document.getElementById("idade").style.display = "none";
        document.getElementById("idade").style.backgroundColor = "white";
        document.getElementById("idade").style.boxShadow = "none";
        document.getElementById("idade").style.transform = "none";

    } else if (idade >= 18) {
        resultado = "Você é maior de idade.";
        console.log(resultado);
        document.getElementById("idade").style.display = "none";
        document.getElementById("idade").style.backgroundColor = "white";
        document.getElementById("idade").style.boxShadow = "none";
        document.getElementById("idade").style.transform = "none";
    } if (idade > 110) {
        resultado = "Idade inválida.";
        console.log(resultado);
        document.getElementById("idade").style.backgroundColor = "rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.display = "block";
        document.getElementById("restart").style.display = "none";
        document.getElementById("verificar").style.display = "block";
        document.getElementById("idade").style.boxShadow = "0 0 20px rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.transform = "scale(1.30)";
        document.getElementById("idade").style.transition = "transform 0.3s ease";

    } if (idade <= 0) {
        resultado = "Idade inválida.";
        console.log(resultado);
        document.getElementById("idade").style.backgroundColor = "rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.display = "block";
        document.getElementById("restart").style.display = "none";
        document.getElementById("verificar").style.display = "block";
        document.getElementById("idade").style.boxShadow = "0 0 20px rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.transform = "scale(1.30)";
        document.getElementById("idade").style.transition = "transform 0.3s ease";

    } if (document.getElementById("idade").value === "") {
        resultado = "Por favor, insira algum número.";
        console.log(resultado);
        document.getElementById("idade").style.backgroundColor = "rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.display = "block";
        document.getElementById("restart").style.display = "none";
        document.getElementById("verificar").style.display = "block";
        document.getElementById("idade").style.boxShadow = "0 0 20px rgba(255, 0, 0, 0.7)";
        document.getElementById("idade").style.transform = "scale(1.30)";
        document.getElementById("idade").style.transition = "transform 0.3s ease";
    }
    document.getElementById("resultado").innerHTML = resultado;
}
function restart() {
    document.getElementById("resultado").style.display = "none";
    document.getElementById("restart").style.display = "none";
    document.getElementById("idade").style.display = "none";
    document.getElementById("start").style.display = "block";
}
function menu() {
    // Menu functionality can be implemented here
    alert("Área Não Disponível");
}