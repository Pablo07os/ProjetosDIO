const cards = document.querySelectorAll('.cardCarreira')
const btnMudar = document.getElementById('btnMudar')

let indice = 0; 
let direcao = 1; 

// troca de card 

function mudarCard() {
    cards.forEach(card => {
        card.classList.remove('ativo'); 
    }); 

    cards[indice].classList.add('ativo')
}

// botao ida e vinda

btnMudar.addEventListener('click', () => {
    indice += direcao; 

    if (indice === cards.length - 1 ){
        direcao = -1; 
    }
    else if (indice === 0) {
        direcao = 1; 
    }

    mudarCard(); 
}); 
