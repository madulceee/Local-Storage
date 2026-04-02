const btn = document.getElementById("btn");
const final = document.getElementById("final");

btn.addEventListener("click", ()=>{
    const texto = document.getElementById("texto");
    const idade = document.getElementById("idade");
    const email = document.getElementById("email");
    const tipoUsuario = document.getElementById("tipoUsuario");

    localStorage.setItem("usuario", texto.value);
    localStorage.setItem("idade", idade.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("tipoUsuario", tipoUsuario.value);

    alert("Salvo com sucesso");
    texto.value="";
    idade.value="";
});

