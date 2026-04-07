


function mostrarCraque(time){
    let jogador;
    switch (time) {
        case "Suns":
            jogador = "Devin Booker"
            break;
         case "Bulls":
            jogador = "J. Giddy"
            break;
        case "Heat":
            jogador = "Bam Adebayo"
        default:
            jogador = "time n encontrado"
            break;
    }
    document.getElementById('C'+time).innerHTML 
    = jogador
}

function mostrarIdolo(time){
    
     let jogador;
    switch (time) {
        case "Suns":
            jogador = "Nash"
            break;
         case "Bulls":
            jogador = "Jordan"
            break;
        case "Heat":
            jogador = "Wade"
        default:
            jogador = "time n encontrado"
            break;
    }
    document.getElementById('I'+time).innerHTML 
    = jogador
}
