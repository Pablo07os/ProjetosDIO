
const iniciais = {
    1: [1, 4, 7],
    2: [152, 155, 158],
    3: [252, 255, 258],
    4: [387, 390, 393],
    5: [495, 498, 501],
    6: [650, 653, 656],
    7: [722, 725, 728],
    8: [810, 813, 816],
    9: [906, 909, 912]
};

async function buscarIniciais() {

    const geracao = document.getElementById('geracaoEscolhida').value;

    const idsPokemons = iniciais[geracao];

    try {

        const requisicoes = idsPokemons.map(async (id) => {

            const response = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${id}/`
            );

            if (!response.ok) {
                throw new Error('Erro ao buscar Pokémon');
            }

            return await response.json();

        });

        const pokemons = await Promise.all(requisicoes);

        const resultado = document.getElementById('resultadoPkm');

        resultado.innerHTML = '';

        pokemons.forEach((pokemon) => {

            resultado.innerHTML += `
                <div>

                 <img
                        src="${pokemon.sprites.versions["generation-v"]["black-white"]. animated.front_default}"
                        class="pokemon-Sprite"
                    >
                    <h2 class="pokemon-Nome">${pokemon.name}</h2>

                   
                </div>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

const botao = document.getElementById('verPkm');

botao.addEventListener('click', buscarIniciais);
