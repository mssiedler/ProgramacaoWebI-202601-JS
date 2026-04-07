/*
Retorna uma saudação de acordo com:
◦ Manhã: 6–11
◦ Tarde: 12–17
◦ Noite: 18–5

o usuário digita o nome(prompt)
exibe num alert a saudacao:
Marcelo, Boa Noite!!
*/
function Bom(){
    const nome = prompt("digita o nome");
    const escreveaqui = document.getElementById("escreveaqui");
    escreveaqui.innerHTML = saudarComHorario(nome);
}



function saudarComHorario(nome) {
    let agora = new Date();
    let hora = agora.getHours();
    let saudacao;
    if(hora>=6 && hora<=11)
    {
        saudacao = "Bom Dia"
    }else if(hora>=12 && hora<=17){
        saudacao = "Boa Tarde"
    }
    else{
        saudacao = "Boa Noite";
    }
    return `${nome} , ${saudacao}`
    //return nome + ", "+ saudacao;
}