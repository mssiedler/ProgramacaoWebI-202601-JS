function validar(){
    const txtNome = document.getElementById("txtNome");
    const txtIdade = document.getElementById("txtIdade");
    const txtEmail  = document.getElementById("txtEmail");
    const txtSenha = document.getElementById("txtSenha");

    const msg = document.getElementById("msg");
    if(txtNome.value ==="" || txtIdade.value ==="" ||
        txtEmail.value===""|| txtSenha.value==="")
        {
           msg.innerHTML = "Todos campos sao obrigatório"
           msg.style.color = "red"
           msg.style.fontWeight = "bold"
        }
        else
        {
             msg.innerHTML = "Tudo certo no formulário"
              msg.style.color = "black"
              msg.style.fontWeight = ""
        }

}
const btnValidar = document.getElementById("btnValidar");

btnValidar.addEventListener("click",validar);



btnValidar.addEventListener("mouseover", function () {
btnValidar.style.backgroundColor = "lightblue";
});

btnValidar.addEventListener("mouseout", function () {
btnValidar.style.backgroundColor = "gray";
});
