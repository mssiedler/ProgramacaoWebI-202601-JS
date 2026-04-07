let dano1,dano2;
let resist1, resist2;
let forca1, forca2;
let velocidade1,velocidade2
let nome1, nome2

//pegar via prompt os dados
nome1 = prompt("Nome P1")
velocidade1 = parseInt(prompt("Velocidade P1"))
resist1 = parseInt(prompt("Resistência P1"))
dano1 = parseInt(prompt("Dano P1"))
forca1 = parseInt(prompt("Força P1"))

nome2 = prompt("Nome P2")
velocidade2 = parseInt(prompt("Velocidade P2"))
resist2 = parseInt(prompt("Resistência P2"))
dano2 = parseInt(prompt("Dano P2"))
forca2 = parseInt(prompt("Força P2"))

const h4Lutador1 =
 document.getElementById("h4Lutador1")
h4Lutador1.innerHTML = nome1

const h4Lutador2 =
 document.getElementById("h4Lutador2")
h4Lutador2.innerHTML = nome2
function cDano()
{
    let resultado
    if(dano1>dano2)
    {
        resultado = `${nome1} venceu`
    }else if(dano1<dano2)
    {
        resultado = `${nome2} venceu`
    }else{
        resultado = 'Empate'
    }
    const h4Resultado = 
    document.getElementById("h4Resultado")
    h4Resultado.innerHTML = resultado;
}