const btnLogin = document.getElementById("btnLogin");

btnLogin.addEventListener("click", ()=>{
    const nome = document.getElementById("nome");
    const idade2= document.getElementById("idade");
    const email = document.getElementById("email");
    const tipoUsuario = document.getElementById("tipoUsuario");

    const login = localStorage.getItem("usuario");
    const id = localStorage.getItem("idade");
    const mail = localStorage.getItem("email");
    const tipo = localStorage.getItem("tipoUsuario");

    if (login === nome.value && id === idade2.value && mail === email.value && tipo === tipoUsuario.value) {
        alert("teste");
        window.location.href="../pages/dashboard.html"
    } else {
        alert ("deu errado!");
    }
});