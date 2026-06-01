function menu() {
    alert("Área Não Disponível");
}
function Ensolarado() {
    document.getElementById("seção-principal").style.backgroundImage = "url('Ensolarado_Image.jpg')";
    document.getElementById("seção-principal").style.backgroundSize = "cover";
    document.getElementById("seção-principal").style.transition = "background-image 0.5s ease-in-out";
    document.getElementById("seção-principal").style.boxShadow = "0 7px 15px rgb(255, 255, 0)";
}
function Chuvoso() {
    document.getElementById("seção-principal").style.backgroundImage = "url('Chuvoso_Image.jpg')";
    document.getElementById("seção-principal").style.backgroundSize = "cover";
    document.getElementById("seção-principal").style.transition = "background-image 0.5s ease-in-out";
    document.getElementById("seção-principal").style.boxShadow = "0 10px 15px rgb(87, 87, 255)";
}1
function Nublado() {
    document.getElementById("seção-principal").style.backgroundImage = "url('Nublado_Image.jpg')";
    document.getElementById("seção-principal").style.backgroundSize = "cover";
    document.getElementById("seção-principal").style.transition = "background-image 0.5s ease-in-out";
    document.getElementById("seção-principal").style.boxShadow = "0 10px 15px rgb(128, 128, 128)";
}
function Tempestuoso() {
    document.getElementById("seção-principal").style.backgroundImage = "url('Tempestuoso_Image.jpg')";
    document.getElementById("seção-principal").style.backgroundSize = "cover";
    document.getElementById("seção-principal").style.transition = "background-image 0.5s ease-in-out";
    document.getElementById("seção-principal").style.boxShadow = "0 10px 15px rgb(0, 0, 0)";
}
function Nada() {
    document.getElementById("seção-principal").style.backgroundColor = "rgba(72, 255, 72, 0.5)";
    document.getElementById("seção-principal").style.backgroundImage = "none";
    document.getElementById("seção-principal").style.backgroundSize = "cover";
    document.getElementById("seção-principal").style.boxShadow = "0 10px 15px rgb(0, 255, 0)";
    document.getElementById("seção-principal").style.transition = "background 0.5s ease-in";
}